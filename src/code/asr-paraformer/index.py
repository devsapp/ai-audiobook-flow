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
from concurrent.futures import ThreadPoolExecutor
import random
import string
from itertools import repeat

logger = logging.getLogger()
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
def llm(origin_content,sentence):
    logging.info(f"origin_content:{origin_content}")
    sentence = json.dumps(sentence,ensure_ascii=False)
    messages = [
        {'role': 'system', 'content': f""""#任务：\n 已知原文内容内容{origin_content},请根据用户输入的信息进行仔细的逐字校验，严格按照原文内容，修复其中的错别字，##格式限制：\n 输出的结果为json格式，格式如下： [[<开始时间>,<结束时间>,<文字>,<标点符号>],[<开始时间>,<结束时间>,<文字>,<标点符号>]] ##\n 直接出结果 不管有没有错别字，都不需要额外的解释"""},
        {'role': 'user', 'content': f"""{sentence}"""},
        {'role': 'user', 'content': f"""请确保我给你的要求是正确的"""}
    ]
    response = dashscope.Generation.call(
        api_key = os.environ.get('DASHSCOPE_API_KEY'),
        model = "qwen-max-latest", # 模型列表：https://help.aliyun.com/zh/model-studio/getting-started/models
        messages = messages,
        result_format='message',
        max_tokens=8192
    )
    content = response.output.choices[0].message.content
    content = content.replace('json```','').replace('```','').replace('json','')
    logging.info(f"llm result:{content}")
    try:
        content = json.loads(content)
    except Exception as error:
        print(error)
    return content
def process_sentences_in_parallel(origin_content,sentences):
    with ThreadPoolExecutor() as executor:
        # 使用 map 方法并行处理每个句子
        results = list(executor.map(llm, repeat(origin_content),sentences))
    return results
def check_subtitles(origin_content,subtitle_text):
    data = json.loads(subtitle_text)
    transcripts = data["transcripts"]
    # 将transcript_text转换为json格式
    sentences = transcripts[0].get("sentences",[])
    q = []
    for sentence in sentences:
        # 继续遍历words
        sentence_q = []
        words = sentence.get("words",[])
        for word in words:
            word_q = [word.get("begin_time"),word.get("end_time"),word.get("text"),word.get("punctuation")]
            word_q = json.dumps(word_q,ensure_ascii=False)
            sentence_q.append(word_q)
        q.append(sentence_q)

    # q 按照数组切分 q = [[<开始时间>,<结束时间>,<文字>,<标点符号>],[<开始时间>,<结束时间>,<文字>,<标点符号>]],[<开始时间>,<结束时间>,<文字>,<标点符号>],[<开始时间>,<结束时间>,<文字>,<标点符号>]]]
    # 将q的内容进行并行调用 llm进行处理
    json_format_sentences = process_sentences_in_parallel(origin_content,q)
    # q_string = json.dumps(q,ensure_ascii=False)
    # messages = [
    #     {'role': 'system', 'content': f""""已知文本内容{origin_content},请根据输入的信息进行校验，修复信息中的错误字，如果遇到阿拉伯数字，请转换为中文汉字,请将结果按照《[[[<开始时间>,<结束时间>,<文字>,<标点符号>],[<开始时间>,<结束时间>,<文字>,<标点符号>]],[[<开始时间>,<结束时间>,<文字>,<标点符号>],[<开始时间>,<结束时间>,<文字>,<标点符号>]]]》这种json格式直接返回，不要做解释"""},
    #     {'role': 'user', 'content': q_string}
    # ]
    # response = dashscope.Generation.call(
    #     api_key = os.environ.get('DASHSCOPE_API_KEY'),
    #     model = "qwen-max-latest", # 模型列表：https://help.aliyun.com/zh/model-studio/getting-started/models
    #     messages = messages,
    #     result_format='message',
    #     max_tokens=8192
    # )

    # checked_sentences = response.output.choices[0].message.content
    try:
        # json_format_sentences = json.loads(checked_sentences)
        # json_format_sentences 的格式为 [[[<开始时间>,<结束时间>,<文字>,<标点符号>],[<开始时间>,<结束时间>,<文字>,<标点符号>]],[[<开始时间>,<结束时间>,<文字>,<标点符号>],[<开始时间>,<结束时间>,<文字>,<标点符号>]]]
        # 需要将json_format_sentences 转换为 {sentences: [{"begin_time":"","end_time":"","text":"","words":[{"text":"","begin_time":0,"end_time":0,"punctuation":""},{"text":"","begin_time":0,"end_time":0,"punctuation":""}}]}]}
        # 转换代码
        new_sentences =  [
                {
                    "begin_time": str(sublist[0][0]),  # 第一个单词的开始时间
                    "end_time": str(sublist[-1][1]),  # 最后一个单词的结束时间
                    "text": "".join(f"{word[2]}{word[3]}" for word in sublist),  # 合并所有单词的文本
                    "words": [
                        {"text": word[2], "begin_time": word[0], "end_time": word[1], "punctuation": word[3]}
                        for word in sublist
                    ]
                }
                for sublist in json_format_sentences
        ]
        converted_sentences = {
            "sentences": new_sentences,
            "text": "".join(f"""{sentence["text"]}""" for sentence in new_sentences),
        }
        data["transcripts"][0]  = converted_sentences
    except Exception as error:
        print(error)
    
    return json.dumps(data,ensure_ascii=False)

def extport_subtitles(url,content):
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
                    final_text = check_subtitles(content,response.text)
                    logger.info(f"checked subtitles: {final_text}")
                    with open(local_filename, 'w', encoding='utf-8') as f:
                        f.write(final_text)
                    subtitles_path = local_filename
                    logger.info(f'Transcription saved to {local_filename}')
                else:
                    logger.info(f'Failed to download transcription from {transcription_url}')
            else:
                logger.info('No transcription_url found in results')
    else:
        logger.info(f'Transcription failed with status code {transcribe_response.status_code}')
    return subtitles_path


def handler(event, context):
    
    evt = json.loads(event)
    url = evt["url"]
    content = evt["content"]
    logger.info(f"url: {url}")
    access_key_id = os.environ.get('ALIBABA_CLOUD_ACCESS_KEY_ID')
    access_key_secret = os.environ.get('ALIBABA_CLOUD_ACCESS_KEY_SECRET')
    stsToken = os.environ.get('ALIBABA_CLOUD_SECURITY_TOKEN')
    logger.info(access_key_id)
    bucket_name = os.environ.get('OSS_BUCKET_NAME')
    bucket_object_path = os.environ.get('OSS_BUCKET_OBJECT_PATH')
    region = os.environ.get('REGION')
    result = extport_subtitles(url,content)
    logger.info(f"result: {result}")
    file_name = generate_filename(extension='.json', length=10)
    oss_url = upload_to_oss(result, f"""{bucket_object_path}/{file_name}""", access_key_id, access_key_secret,stsToken, bucket_name, region)
    return oss_url
