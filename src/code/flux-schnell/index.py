# -*- coding: utf-8 -*-
import logging
import json
import io
import os
import sys
import oss2
import random
import string
from http import HTTPStatus
from urllib.parse import urlparse, unquote
from pathlib import PurePosixPath
import requests
from dashscope import ImageSynthesis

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
def generate_image(input_prompt,aspect_ratio):
    model = "flux-dev"
    file_name = ''
    size = '1024*1024'
    if aspect_ratio != "9:16":
        size = '1024*576'
    rsp = ImageSynthesis.call(model=model,
                              prompt=input_prompt,
                              size=size)
    if rsp.status_code == HTTPStatus.OK:
        # save file to current directory
        for result in rsp.output.results:
            file_name = PurePosixPath(unquote(urlparse(result.url).path)).parts[-1]
            with open('./%s' % file_name, 'wb+') as f:
                f.write(requests.get(result.url).content)
    else:
        print('Failed, status_code: %s, code: %s, message: %s' %
              (rsp.status_code, rsp.code, rsp.message))
    return file_name


def handler(event, context):
    logger = logging.getLogger()
    evt = json.loads(event)
    prompt = evt["prompt"]
    aspect_ratio = evt.get("aspectRatio", "16:9")
    logger.info(f"prompt: {prompt}")
    access_key_id = os.environ.get('ALIBABA_CLOUD_ACCESS_KEY_ID')
    access_key_secret = os.environ.get('ALIBABA_CLOUD_ACCESS_KEY_SECRET')
    stsToken = os.environ.get('ALIBABA_CLOUD_SECURITY_TOKEN')
    logger.info(access_key_id)
    bucket_name = os.environ.get('OSS_BUCKET_NAME')
    bucket_object_path = os.environ.get('OSS_BUCKET_OBJECT_PATH')
    region = os.environ.get('REGION')
    result = generate_image(prompt,aspect_ratio)
    logger.info(f"result: {result}")
    file_name = generate_filename(extension='.png', length=10)
    oss_url = upload_to_oss(result, f"""{bucket_object_path}/{file_name}""", access_key_id, access_key_secret,stsToken, bucket_name, region)
    result = f"""https://{bucket_name}.oss-{region}.aliyuncs.com/{bucket_object_path}/{file_name}"""
    return oss_url
