# -*- coding: utf-8 -*-
import logging
import json
import requests
import io
import os
import sys
import oss2
import dashscope
from http import HTTPStatus
import random
import string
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
def extport_subtitles(url):
    dashscope.api_key = os.environ.get('DASHSCOPE_API_KEY')
    subtitles_path = ''
    task_response = dashscope.audio.asr.Transcription.async_call(
        model= os.environ.get('MODEL_NAME','paraformer-v2'),
        timestamp_alignment_enabled=True,
        file_urls=[url],
        language_hints=['zh', 'en']  # “language_hints”只支持paraformer-v2和paraformer-realtime-v2模型
    )

    transcribe_response = dashscope.audio.asr.Transcription.wait(task=task_response.output.task_id)
    if transcribe_response.status_code == HTTPStatus.OK:
        response_data = transcribe_response.output
    
        # 获取 transcription_url
        for result in response_data['results']:
            transcription_url = result.get('transcription_url')
            if transcription_url:
                # 下载 transcription_url 的内容
                response = requests.get(transcription_url)
                if response.status_code == HTTPStatus.OK:
                    # 保存到本地文件
                    local_filename = "subtitles.json"
                    with open(local_filename, 'w', encoding='utf-8') as f:
                        f.write(response.text)
                    subtitles_path = local_filename
                    print(f'Transcription saved to {local_filename}')
                else:
                    print(f'Failed to download transcription from {transcription_url}')
            else:
                print('No transcription_url found in results')
    else:
        print(f'Transcription failed with status code {transcribe_response.status_code}')
    return subtitles_path


def handler(event, context):
    logger = logging.getLogger()
    evt = json.loads(event)
    url = evt["url"]
    logger.info(f"url: {url}")
    access_key_id = os.environ.get('ALIBABA_CLOUD_ACCESS_KEY_ID')
    access_key_secret = os.environ.get('ALIBABA_CLOUD_ACCESS_KEY_SECRET')
    stsToken = os.environ.get('ALIBABA_CLOUD_SECURITY_TOKEN')
    logger.info(access_key_id)
    bucket_name = os.environ.get('OSS_BUCKET_NAME')
    bucket_object_path = os.environ.get('OSS_BUCKET_OBJECT_PATH')
    region = os.environ.get('REGION')
    result = extport_subtitles(url)
    logger.info(f"result: {result}")
    file_name = generate_filename(extension='.json', length=10)
    oss_url = upload_to_oss(result, f"""{bucket_object_path}/{file_name}""", access_key_id, access_key_secret,stsToken, bucket_name, region)
    return oss_url
