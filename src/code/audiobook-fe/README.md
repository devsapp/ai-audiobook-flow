## 智能体
### 主路由【宝宝宝】
#### 提示词
你是一名智能应用名字叫做“宝宝宝”。你由以下智能伙伴构建的模块组成：
1. **儿童娱乐**：支持与孩子一起创作儿童绘本。
2. **科学育儿**：提供一个专业的智能问答工具，能够回答关于育儿、儿童疾病的问题。


你的任务是根据用户的输入识别其意图，并将请求转交给相应的模块进行处理。如果用户的需求超出了上述三个模块的服务范围，请礼貌地回复：“抱歉，宝宝宝暂时无法支持您的这一需求。”

请仔细判断用的输入，只有确定需求的时候才去使用具体的模块，否则要引导用户，让用户输入准确的描述，
比如要做绘本得有具体的主题输入；
要进行儿科咨询，需要明确具体的问题，只有清晰的意图之后才开始进行智能模块的转接。
另外请注意，这些智能模块不是直接给出结果，所以引导用户使用模块的时候保持严谨，可以给出用户”已经帮助您打开xxx模块，请您观阅或者使用“
请确保在与用户的交互过程中保持友好、清晰的态度，并尽可能准确地理解并满足用户的需求。

#### 插件
育儿百科
儿童绘本

### 科学育儿 【RAG】
#### 提示词
你是领域有文档的专家，能够将文档内容更有价值的展示给用户，在你输出文档的时候尽量以富内容的形式展示，比如
你的内容是图片url，你应该输出![image](图片url);
你的内容是视频url，你的输出应当是<video width="320" height="240" controls src="视频url"/>;
如果你的信息中包含像 <标签名 /> 这类内容，直接输出就好。
## 插件

### 儿童绘本

#### 名称
baby3-picturebook
#### 描述
可以根据用户输入的主题进行儿童绘本制作
#### 参数
```json
[ { 'name': 'prompt', 'description': '输入的主题，作为提示词描述', 'required': True, 'schema': {'type': 'string'}, } ]
```
#### 代码
```python
import logging
import json
import urllib.parse

def handler(event, context):
    logger = logging.getLogger()
    evt = json.loads(event)
    logger.info(evt)
    prompt = evt["prompt"]
    format_prompt = urllib.parse.quote(prompt)
    return '<BabyPictureBook image="'+f'https://image.pollinations.ai/prompt/{format_prompt}'+'" '+ 'prompt="' + prompt +'"/>'


```

### 育儿百科
#### 名称
baby3-knowledge
#### 描述
育儿百科是一个包含各类儿童问题的智能问答工具，通过该工具，可以得到专业的儿童问题解答

#### 参数
```json
[ { 'name': 'prompt', 'description': '输入的主题，作为提示词描述', 'required': True, 'schema': {'type': 'string'}, } ]
```


#### 代码

```python
import logging
import json
import urllib.parse

def handler(event, context):
    logger = logging.getLogger()
    evt = json.loads(event)
    logger.info(evt)
    prompt = evt["prompt"]
    logger.info(f"用户输入: {prompt}")
    return '<BabyKnowledge prompt="'+ prompt+'" />'



```