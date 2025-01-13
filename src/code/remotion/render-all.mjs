import https from 'https';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import path from 'path';
import express from 'express';
import bodyParser from 'body-parser';
import ossUploader from './oss.mjs';

const chromiumOptions = {
    chromiumFlags: [
        '--disable-gpu', // 禁用 GPU 加速
        '--no-sandbox', // 禁用沙盒模式
        '--disable-dev-shm-usage', // 禁用 /dev/shm 作为共享内存区域
        '--disable-setuid-sandbox', // 禁用 setuid 沙盒
        '--disable-web-security', // 禁用 Web 安全功能
        '--disable-features=IsolateOrigins,site-per-process', // 禁用 IsolateOrigins 和 site-per-process 特性
        '--autoplay-policy=no-user-gesture-require', // 允许自动播放视频
        '--max-old-space-size=16384' // 设置 V8 引擎的最大堆内存大小为 16GB
    ]
}
function fetchSubtitleData(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (response) => {
            let data = '';

            response.on('data', (chunk) => {
                data += chunk;
            });

            response.on('end', () => {
                try {
                    const parsedSubtitleObj = JSON.parse(data);
                    resolve(parsedSubtitleObj);
                } catch (error) {
                    console.error('解析 subtitleObj 失败:', error);
                    resolve({}); // 返回一个默认值或空对象
                }
            });
        }).on('error', (error) => {
            console.error('请求失败:', error);
            reject(error);
        });
    });
}
function generateRandomFileName(extension) {
    // 使用 Math.random() 生成一个随机数，并转换为字符串
    const randomString = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    return `${randomString}.${extension}`;
}

const headlessChromeShell = process.env.HEADLESS_CHROME_SHELL || 'node_modules/chrome-headless-shell-linux64/chrome-headless-shell'; // 依赖release-remotion-chrome-headless-shell层
const outputLocation = process.env.OUTPUT_LOCATION_PATH || 'video.mp4';
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(bodyParser.raw());

const port = 9000

app.get('/', async (req, res) => {
    res.send('Hello Remotion On CAP! \n 请访问 /invoke 构建视频');
})

app.post('/composition', async (req, res) => {
    const compositionId = 'AudioBook';
    const bundleLocation = await bundle({
        entryPoint: path.resolve('./src/index.ts'),
        webpackOverride: (config) => config,
    });
    const bucket = process.env.OSS_BUCKET_NAME;
    const reqData = req.body;
    let parsedSubtitleObj;
    const { title, bannerUrl, audioUrl, subtitleObj, fps = 30, lang = 'zh', aspectRatio = '9:16', rId = '' } = reqData;

    try {
        parsedSubtitleObj = await fetchSubtitleData(subtitleObj);
        // parsedSubtitleObj = JSON.parse(subtitleObj);
    } catch (error) {
        console.error('解析 subtitleObj 失败:', error);
        parsedSubtitleObj = {}; // 或者设置一个默认值
    }
    // subtitleObj 可能是个字符串，需要进行json转换
    const subtitleTranscript = parsedSubtitleObj.transcripts[0] || {};
    const subtitleProperties = parsedSubtitleObj.properties || {}

    const subtitles = {
        resp: {
            text: subtitleTranscript.text,
            utterances: subtitleTranscript.sentences
        }
    }


    const durationInFrames = Math.floor(subtitleProperties.original_duration_in_milliseconds / fps);

    const inputProps = {
        subtitles,
        title,
        bannerUrl,
        audioUrl,
        fps,
        durationInFrames,
        lang,
        aspectRatio
    };
    const composition = await selectComposition({
        serveUrl: bundleLocation,
        id: compositionId,
        inputProps,
        browserExecutable: headlessChromeShell
    });

    const chunkOutputs = [];
    const chunkFrames = composition.fps * 10;
    const totalFrames = composition.durationInFrames;
    const chunks = Math.ceil(totalFrames / chunkFrames);

    for (let i = 0; i < chunks; i++) {
        const chunkStart = i * chunkFrames;
        let chunkEnd = (i + 1) * chunkFrames + 9; // 后延10帧 保障视频稳定
        chunkEnd = Math.min(chunkEnd, totalFrames - 1); // 确保 chunkEnd 不超过总帧数
        const chunkName = `${rId}_chunk_${i}.mp4`
        chunkOutputs.push({
            frameRange: [chunkStart, chunkEnd],
            chunkName
        });

    }
    res.json({ chunkOutputs, bucketName: bucket, bannerUrl, text: subtitleTranscript.text || '' })
});


app.post('/invoke', async (req, res) => {
    const headers = req.headers;
    const accessKeyId = process.env.ALIBABA_CLOUD_ACCESS_KEY_ID || headers['x-fc-access-key-id'];
    const accessKeySecret = process.env.ALIBABA_CLOUD_ACCESS_KEY_SECRET || headers['x-fc-access-key-secret'];
    const securityToken = process.env.ALIBABA_CLOUD_SECURITY_TOKEN || headers['x-fc-security-token'];
    const region = process.env.REGION || 'cn-hangzhou';
    const bucket = process.env.OSS_BUCKET_NAME;
    const extension = 'mp4';
    ossUploader.initOssClient({
        accessKeyId,
        accessKeySecret,
        securityToken,
        region,
        bucket
    });

    const compositionId = 'AudioBook';
    const bundleLocation = await bundle({
        entryPoint: path.resolve('./src/index.ts'),
        webpackOverride: (config) => config,
    });

    const reqData = req.body;
    let parsedSubtitleObj;
    const { title, bannerUrl, audioUrl, subtitleObj, fps = 30, lang = 'zh', aspectRatio = '9:16', chunkName, frameRange } = reqData;
    const bucketObj = `${process.env.OSS_BUCKET_OBJECT_PATH}/${chunkName || generateRandomFileName(extension)}`; // 如果传入了名字则使用，没有则生成

    try {
        parsedSubtitleObj = await fetchSubtitleData(subtitleObj);
        // parsedSubtitleObj = JSON.parse(subtitleObj);
    } catch (error) {
        console.error('解析 subtitleObj 失败:', error);
        parsedSubtitleObj = {}; // 或者设置一个默认值
    }
    // subtitleObj 可能是个字符串，需要进行json转换
    const subtitleTranscript = parsedSubtitleObj.transcripts[0] || {};
    const subtitleProperties = parsedSubtitleObj.properties || {}

    const subtitles = {
        resp: {
            text: subtitleTranscript.text,
            utterances: subtitleTranscript.sentences
        }
    }

    const durationInFrames = Math.floor(subtitleProperties.original_duration_in_milliseconds / fps);
    const inputProps = {
        subtitles,
        title,
        bannerUrl,
        audioUrl,
        fps,
        durationInFrames,
        lang,
        aspectRatio
    };


    const composition = await selectComposition({
        serveUrl: bundleLocation,
        id: compositionId,
        inputProps,
        browserExecutable: headlessChromeShell
    });
    const renderData = {
        composition,
        serveUrl: bundleLocation,
        codec: 'h264',
        outputLocation: outputLocation,
        inputProps,
        concurrency: 8,
        chromiumOptions,
        browserExecutable: headlessChromeShell
    }
    if (frameRange) {
        renderData.frameRange = frameRange;
    }
    await renderMedia(renderData);
    const ossUrl = await ossUploader.uploadVideo(outputLocation, bucketObj);
    res.json({ videoUrl: ossUrl, bucketName: bucket, bucketObj, bannerUrl, text: subtitleTranscript.text || '' })
})



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

