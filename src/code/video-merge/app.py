import logging
import json
from moviepy import VideoFileClip, concatenate_videoclips
import os
import tempfile
import requests
import io
import os
import sys
import oss2
from http import HTTPStatus
import random
import string
from flask import Flask
from flask import request

REQUEST_ID_HEADER = 'x-fc-request-id'


def generate_filename(extension='', length=10):
    """
    生成随机文件名

    :param extension: 文件扩展名（例如 '.txt'）
    :param length: 文件名的长度（不包括扩展名）
    :return: 随机生成的文件名
    """
    letters_and_digits = string.ascii_letters + string.digits
    filename = ''.join(random.choice(letters_and_digits) for _ in range(length))
    return f"{filename}{extension}"
# 将内容上传到oss
# 将内容上传到oss
def upload_to_oss(content, object_name, access_key_id, access_key_secret,stsToken, bucket_name, region):
    """
    将内容上传到阿里云OSS

    :param content: 要上传的内容（字符串）
    :param object_name: 存储在OSS上的文件名
    :param access_key_id: 阿里云AccessKey ID
    :param access_key_secret: 阿里云AccessKey Secret
    :param stsToken: 阿里云STS
    :param bucket_name: OSS存储桶名称
    :param endpoint: OSS服务端点
    """
    internal_endpoint = f"""https://oss-{region}-internal.aliyuncs.com"""
    external_endpoint = f"""https://oss-{region}.aliyuncs.com"""
    # 创建Auth实例
    auth = oss2.StsAuth(access_key_id, access_key_secret, stsToken)
    # 创建Bucket实例
    internal_bucket = oss2.Bucket(auth, internal_endpoint, bucket_name)
    # 内网上传内容到OSS
    internal_bucket.put_object_from_file(object_name, content)
    # 创建Bucket实例，使用公网Endpoint生成签名URL
    external_bucket = oss2.Bucket(auth, external_endpoint, bucket_name)

    signed_url = external_bucket.sign_url('GET', object_name, 3600)
  
    return signed_url
def concatenate_local_videos(video_paths, output_path):
    clips = []
    for index, video_path in enumerate(video_paths):
        clip = VideoFileClip(video_path)
        # 跳过第一帧，但第一个视频不跳过
        if index > 0 and clip.duration > 10 / clip.fps:  # 确保视频时长足够长
            clip = clip.subclipped(10 / clip.fps)
        clips.append(clip)
    final_clip = concatenate_videoclips(clips)
    final_clip.write_videofile(output_path, codec='libx264', audio_codec="aac", threads=4, logger=None)
# 下载视频文件
def download_video(url, local_path):
    response = requests.get(url, stream=True)
    if response.status_code == 200:
        with open(local_path, 'wb') as f:
            for chunk in response.iter_content(chunk_size=8192):
                f.write(chunk)
    else:
        raise Exception(f"Failed to download file from {url}, status code: {response.status_code}")

app = Flask(__name__)

@app.route('/invoke', methods=['GET', 'POST', 'PUT', 'DELETE'])
def merge():
        rid = request.headers.get(REQUEST_ID_HEADER)
        data = request.stream.read()
        data_str = data.decode('utf-8')
        evt = json.loads(data_str)
        oss_video_paths = evt["videos"]
        access_key_id = os.environ.get('ALIBABA_CLOUD_ACCESS_KEY_ID')
        access_key_secret = os.environ.get('ALIBABA_CLOUD_ACCESS_KEY_SECRET')
        stsToken = os.environ.get('ALIBABA_CLOUD_SECURITY_TOKEN')
        bucket_name = os.environ.get('OSS_BUCKET_NAME')
        bucket_object_path = os.environ.get('OSS_BUCKET_OBJECT_PATH')
        region = os.environ.get('REGION')
        file_name = generate_filename(extension='.mp4', length=10)
        # 创建临时目录存储下载的视频文件
        merged_video_url = ''
        local_video_paths = []
        for oss_path in oss_video_paths:
                if(oss_path != None):
                    local_path = os.path.basename(oss_path).split('?')[0]
                    download_video(oss_path, local_path)
                    local_video_paths.append(local_path)
        output_path = f""""output.mp4"""
        concatenate_local_videos(local_video_paths, output_path)
        merged_video_url = upload_to_oss(output_path, f"""{bucket_object_path}/{file_name}""", access_key_id, access_key_secret,stsToken, bucket_name, region)
        return merged_video_url

if __name__ == '__main__':
        app.run(host='0.0.0.0',port=9000)
