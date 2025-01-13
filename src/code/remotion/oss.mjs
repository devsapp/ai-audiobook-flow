import OSS from 'ali-oss';
import path from 'path';

class OSSUploader {
    internalClient;
    publicClient;

    constructor() {
    }
    initOssClient({ region, accessKeyId, accessKeySecret, securityToken, bucket }) {
        if (!this.internalClient) {
            this.internalClient = new OSS({
                region,
                accessKeyId,
                accessKeySecret,
                stsToken: securityToken,
                bucket,
                endpoint: `https://oss-${region}-internal.aliyuncs.com`
            });
        }

        if (!this.publicClient) {
            this.publicClient = new OSS({
                region,
                accessKeyId,
                accessKeySecret,
                stsToken: securityToken,
                bucket,
                endpoint: `https://oss-${region}.aliyuncs.com`
            });
        }

        return { internalClient: this.internalClient, publicClient: this.publicClient };
    }
    /**  
     * 内网上传视频文件到OSS ，同时返回公网的地址
     * @param {string} localFilePath 本地视频文件路径  
     * @param {string} ossObjectName OSS中存储的文件名  
     */
    async uploadVideo(localFilePath, ossObjectName) {
        let ossUrl = ''
        try {
            const result = await this.internalClient.put(ossObjectName, path.normalize(localFilePath));
            console.log(result);
            // const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
            ossUrl = this.publicClient.signatureUrl(ossObjectName);
            return ossUrl;
        } catch (error) {
            console.error('上传视频时发生错误:', error);
            throw error;
        }
    }
}

export default new OSSUploader();