export interface FlowExecutionDetail {
    executionName: string,
    flowName: string,
    status: string,
    startedTime: string,
    stoppedTime: string,
    videoUrl: string,
    bannerUrl: string,
    text: string,
    bucketName: string,
    bucketObject: string
}

export interface AudioBookInput {
    text: string,
    language: string,
    voice: string,
    promptTemplate: string,
    style: string,
    aspectRatio: string
}


export const enum VoiceMap {
    'GIRL' = 'longxiaochun',
    'BOY' = 'longxiaocheng',
    'CHILD' = 'longtong'
}

export const enum AspectRatioMap {
    'V' = '9:16',
    'H' = '16:9'
}

export const enum LanguageMap {
    'CHINESE' = 'zh',
    'ENGLISH' = 'en'
}

export const enum ExecutionStep {
    'EMPTY' = -1,
    'ONE' = 0,
    'TWO' = 1,
    'THREE' = 2
}

export const enum ExecutionStatus {
    'SUCCEEDED' = 'Succeeded',
    'RUNNING' = 'Running',
    'FAILED' = 'Failed'
}

export const ExecutionStatusMap = {
    [ExecutionStatus.SUCCEEDED]: '执行成功',
    [ExecutionStatus.RUNNING]: '执行中',
    [ExecutionStatus.FAILED]: '执行失败'
}

export const enum PromptTemplateValueMap {
    'RANDOM' = '根据用户输入的内容进行150字文章的生成',
    'KNOWLEDGE' = '根据用户输入的内容进行科普知识形式的改造，输出150字左右的文本',
    'PICTUREBOOK' = '根据用户输入的内容进行儿童绘本形式的内容改造，输出150字左右的文本'
}

export const enum StyleValueMap {
    'RANDOM' = '不定提示词',
    'CHILD' = '儿童绘本风格',
    '3D' = '3D风格',
    'ANIME' = '宫崎骏风格',
    'OILPAINT' = '油画风格',
    'PHOTOGRAPHY' = '摄影风格',
    'CARTOON' = '皮克斯风格',
}

export const TextMaxLength = 200;
export const ImgServerUrl = 'https://help-static-aliyun-doc.aliyuncs.com/res/ai-audiobook-flow/images';
