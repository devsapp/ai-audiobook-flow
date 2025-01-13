import https from 'https';
import http from 'http';
import { URL } from 'url';
import express from 'express';
import bodyParser from 'body-parser';
import { time, timeEnd } from 'console';
const REQUEST_ID_HEADER = 'x-fc-request-id'
function request(url, options = {}) {
    return new Promise((resolve, reject) => {
        const parsedUrl = new URL(url);
        const protocol = parsedUrl.protocol === 'https:' ? https : http;
        const requestOptions = {
            hostname: parsedUrl.hostname,
            port: parsedUrl.port || (protocol === https ? 443 : 80),
            path: parsedUrl.pathname + parsedUrl.search,
            method: options.method || 'GET',
            headers: options.headers || {}
        };

        if (options.body) {
            requestOptions.headers['Content-Type'] = 'application/json';
            requestOptions.body = JSON.stringify(options.body);
        }

        const req = protocol.request(requestOptions, (res) => {
            let data = '';

            res.on('data', (chunk) => {
                data += chunk;
            });

            res.on('end', () => {
                try {
                    const parsedData = JSON.parse(data);
                    resolve(parsedData);
                } catch (error) {
                    resolve(data); // 如果无法解析为 JSON，则返回原始数据
                }
            });
        });

        req.on('error', (error) => {
            reject(error);
        });

        if (options.body) {
            req.write(requestOptions.body);
        }

        req.end();
    });
}

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(bodyParser.raw());

const port = 9000;

// 写一个使用https 或者 http 封装的函数，可以像axios 或者node-fetch 那样获取远程数据

app.get('/', async (req, res) => {
    res.send('Hello Remotion On CAP! \n ');
})





app.post('/invoke', async (req, res) => {
    const reqData = req.body;
    const rId = req.headers['REQUEST_ID_HEADER'];
    reqData['rId'] = rId;
    const baseRenderServer = process.env.BASE_RENDER_SERVER || '';
    const baseMergeServer = process.env.BASE_MERGE_SERVER || '';
    // 获取组合时间
    time('composition')
    const { chunkOutputs, bannerUrl, text } = await request(`${baseRenderServer}/composition`, { method: 'POST', body: reqData });
    timeEnd('composition')
    time('render')
    const allChunkOutputs = await Promise.all(chunkOutputs.map(async (chunkOutput) => {
        const { frameRange, chunkName } = chunkOutput;
        const renderUrl = `${baseRenderServer}/invoke`;
        const renderResponse = await request(renderUrl, {
            method: 'POST',
            body: {
                ...reqData,
                frameRange,
                chunkName
            }
        });

        return renderResponse;
    }));
    timeEnd('render')
    time('merge')
    const videoUrl = await request(`${baseMergeServer}/invoke`, { method: 'POST', body: { videos: allChunkOutputs.map((item) => item.videoUrl) } })  
    timeEnd('merge')
    res.json({ videoUrl, bannerUrl, text })
})



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

