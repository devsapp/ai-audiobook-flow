# -*- coding: utf-8 -*-
import logging
import json
import io
import os
import sys
import oss2
import dashscope
from dashscope.audio.tts_v2 import *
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
    print(f"File {object_name} uploaded to OSS bucket.")
    return signed_url
def sound_synthesis(content,voice):
   dashscope.api_key = os.environ.get('DASHSCOPE_API_KEY')
   model = "cosyvoice-v1"
   voice = voice
   speech_rate = 0.8
   synthesizer = SpeechSynthesizer(model=model, voice=voice,speech_rate=speech_rate)
   audio = synthesizer.call(content)
   audio_file = '/code/output.mp3'
   print('requestId: ', synthesizer.get_last_request_id())
   with open(audio_file, 'wb') as f:
        f.write(audio)
   return audio_file


def handler(event, context):
    logger = logging.getLogger()
    evt = json.loads(event)
    content = evt["content"]
    voice = evt.get("voice", "longtong")
    logger.info(f"content: {content}")
    access_key_id = os.environ.get('ALIBABA_CLOUD_ACCESS_KEY_ID')
    access_key_secret = os.environ.get('ALIBABA_CLOUD_ACCESS_KEY_SECRET')
    stsToken = os.environ.get('ALIBABA_CLOUD_SECURITY_TOKEN')
    logger.info(access_key_id)
    bucket_name = os.environ.get('OSS_BUCKET_NAME')
    bucket_object_path = os.environ.get('OSS_BUCKET_OBJECT_PATH')
    region = os.environ.get('REGION')
    result = sound_synthesis(content,voice)
    file_name = generate_filename(extension='.mp3', length=10)
    oss_url = upload_to_oss(result, f"""{bucket_object_path}/{file_name}""", access_key_id, access_key_secret,stsToken, bucket_name, region)
    result = f"""https://{bucket_name}.oss-{region}.aliyuncs.com{bucket_object_path}/{file_name}"""
    return oss_url
