import type { NextApiRequest, NextApiResponse } from 'next';

import fnf20190315, * as $fnf20190315 from '@alicloud/fnf20190315';
import * as $OpenApi from '@alicloud/openapi-client';
import * as $Util from '@alicloud/tea-util';
import { uuid } from '@/commons/helper';
import { LanguageMap, PromptTemplateValueMap, StyleValueMap } from '@/types/audioBook'

export class Client {

    client: fnf20190315;
    constructor() {
        const credentials: any = {
            accessKeyId: process.env['ALIBABA_CLOUD_ACCESS_KEY_ID'],
            accessKeySecret: process.env['ALIBABA_CLOUD_ACCESS_KEY_SECRET']
        }
        if (process.env['ALIBABA_CLOUD_SECURITY_TOKEN']) {
            credentials['securityToken'] = process.env['ALIBABA_CLOUD_SECURITY_TOKEN'];
        }
        const config = new $OpenApi.Config(credentials);
        const region = process.env['REGION'];
        config.endpoint = `${region}.fnf.aliyuncs.com`;
        const client = new fnf20190315(config);
        this.client = client;
    }


    async invoke(flowName: string, executionName: string, args: object): Promise<any> {
        let client = this.client;
        let startSyncExecutionRequest = new $fnf20190315.StartSyncExecutionRequest({
            flowName,
            executionName,
            input: JSON.stringify(args),
        });
        let runtime = new $Util.RuntimeOptions({
            autoretry: true,
            maxAttempts: 3,
            readTimeout: 60000,
            connectTimeout: 60000
        });
        let data = {}
        try {
            // 复制代码运行请自行打印 API 的返回值
            data = await client.startExecutionWithOptions(startSyncExecutionRequest, runtime);
            console.log('data:', data);
        } catch (error: any) {
            console.log('error:', error.message);
        }
        return data;
    }

}

const client = new Client();
const DEFAULT_PROMPT_TEMPLATE = process.env.DEFAULT_PROMPT_TEMPLATE || PromptTemplateValueMap.KNOWLEDGE;
const DEFAULT_STYLE = process.env.DEFAULT_STYLE || StyleValueMap.CHILD;
export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const flowName = process.env['FLOW_NAME'] || "";
    const { input, lang, voice, promptTemplate = DEFAULT_PROMPT_TEMPLATE, style = DEFAULT_STYLE, aspectRatio = '16:9' } = req.body;
    let language = '中文';
    if (lang === LanguageMap.CHINESE) {
        language = '中文';
    } else {
        language = '英文';
    };
    const executionName = `${flowName}-${uuid()}`;
    try {

        await client.invoke(flowName, executionName, { input, lang, voice, language, promptTemplate, style, aspectRatio });
        res.status(200).json({ flowName, executionName });
    } catch (e: any) {
        res.status(500).json({ error: e.message });
    }

}
