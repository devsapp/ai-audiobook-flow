import type { NextApiRequest, NextApiResponse } from 'next';
import fnf20190315, * as $fnf20190315 from '@alicloud/fnf20190315';
import * as $OpenApi from '@alicloud/openapi-client';
import * as $Util from '@alicloud/tea-util';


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


    async invoke(flowName: string, executionName: string): Promise<any> {
        let client = this.client;
        let describeExecutionRequest = new $fnf20190315.DescribeExecutionRequest({
            flowName,
            executionName,
        });
        let runtime = new $Util.RuntimeOptions({});
        let data: any = { body: {} }
        try {
            // 复制代码运行请自行打印 API 的返回值
            data = await client.describeExecutionWithOptions(describeExecutionRequest, runtime);

        } catch (error: any) {
            console.log(error.message);
        }
        return data.body;
    }

}

const client = new Client();

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const flowName = process.env['FLOW_NAME'] || "";
    const { executionName } = req.body;
    let flowRespData = {
        videoUrl:'',
        text: '',
        bannerUrl: '',
        bucketName: '',
        bucketObject: '',
        status: '',
        startedTime: '',
        stoppedTime: '',
        executionName: executionName,
        flowName
    }
   
    
    try {
        const data: any = await client.invoke(flowName, executionName);
        const { output, status, startedTime, stoppedTime } = data;
        flowRespData.status = status;
        flowRespData.startedTime = startedTime;
        flowRespData.stoppedTime = stoppedTime;
        try {
            const _flowRespData = JSON.parse(JSON.parse(output).Body);
            flowRespData.bannerUrl = _flowRespData.bannerUrl;
            flowRespData.videoUrl = _flowRespData.videoUrl;
            flowRespData.text = _flowRespData.text;
            flowRespData.bucketName = _flowRespData.bucketName;
            flowRespData.bucketObject = _flowRespData.bucketObject;
        } catch(e) {

        }
        res.status(200).json(flowRespData);
    } catch (e: any) {
        res.status(500).json({ error: e.message });
    }

}
