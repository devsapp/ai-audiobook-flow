
> 注：当前项目为 Serverless Devs 应用，由于应用中会存在需要初始化才可运行的变量（例如应用部署地区、函数名等等），所以**不推荐**直接 Clone 本仓库到本地进行部署或直接复制 s.yaml 使用，**强烈推荐**通过 `s init ${模版名称}` 的方法或应用中心进行初始化，详情可参考[部署 & 体验](#部署--体验) 。

# ai-audiobook-flow 帮助文档
<p align="center" class="flex justify-center">
    <a href="https://www.serverless-devs.com" class="ml-1">
    <img src="http://editor.devsapp.cn/icon?package=ai-audiobook-flow&type=packageType">
  </a>
  <a href="http://www.devsapp.cn/details.html?name=ai-audiobook-flow" class="ml-1">
    <img src="http://editor.devsapp.cn/icon?package=ai-audiobook-flow&type=packageVersion">
  </a>
  <a href="http://www.devsapp.cn/details.html?name=ai-audiobook-flow" class="ml-1">
    <img src="http://editor.devsapp.cn/icon?package=ai-audiobook-flow&type=packageDownload">
  </a>
</p>

<description>

儿童有声读物的智能化自动化合生成，使用通义千问大模型+ Cosyvoice声音合成 + Flux 图像生成 + Paraformer 声音识别合成可用于生产的儿童有声读物

</description>

<codeUrl>



</codeUrl>
<preview>



</preview>


## 前期准备

使用该项目，您需要有开通以下服务并拥有对应权限：

<service>



| 服务/业务 |  权限  | 相关文档 |
| --- |  --- | --- |
| 函数计算 |  AliyunFCFullAccess | [帮助文档](https://help.aliyun.com/product/2508973.html) [计费文档](https://help.aliyun.com/document_detail/2512928.html) |
| 云工作流 |  AliyunFnFFullAccess | [帮助文档](undefined) [计费文档](undefined) |
| 对象存储 |  AliyunFCServerlessDevsRolePolicy | [帮助文档](https://help.aliyun.com/zh/oss) [计费文档](https://help.aliyun.com/zh/oss/product-overview/billing) |
| 专有网络 |  AliyunFCServerlessDevsRolePolicy | [帮助文档](https://help.aliyun.com/zh/vpc) [计费文档](https://help.aliyun.com/zh/vpc/product-overview/billing) |

</service>

<remark>



</remark>

<disclaimers>



</disclaimers>

## 部署 & 体验

<appcenter>
   
- :fire: 通过 [Serverless 应用中心](https://fcnext.console.aliyun.com/applications/create?template=ai-audiobook-flow) ，
  [![Deploy with Severless Devs](https://img.alicdn.com/imgextra/i1/O1CN01w5RFbX1v45s8TIXPz_!!6000000006118-55-tps-95-28.svg)](https://fcnext.console.aliyun.com/applications/create?template=ai-audiobook-flow) 该应用。
   
</appcenter>
<deploy>
    
- 通过 [Serverless Devs Cli](https://www.serverless-devs.com/serverless-devs/install) 进行部署：
  - [安装 Serverless Devs Cli 开发者工具](https://www.serverless-devs.com/serverless-devs/install) ，并进行[授权信息配置](https://docs.serverless-devs.com/fc/config) ；
  - 初始化项目：`s init ai-audiobook-flow -d ai-audiobook-flow`
  - 进入项目，并进行项目部署：`cd ai-audiobook-flow && s deploy -y`
   
</deploy>

## 案例介绍

<appdetail id="flushContent">

## 项目预览
![](https://img.alicdn.com/imgextra/i1/O1CN01wt9Ob61F2WwKE9lhp_!!6000000000429-0-tps-3548-1802.jpg)

## 项目介绍
### 应用场景
有声读物广泛应用于 教育，影视，文化等行业。您可以为自己的孩子构建儿童读物，也可以将有价值的文案转换成视频，只需要输入自己
的内容，然后进行声音和语言的选项就可以完成制作，超级简单！

### 适用人群
该项目交互操作简单，架构结构清晰，适用于普通用户，专业开发者，以及企业业务相关都可以尝试利用该项目满足自身诉求。

+ 普通用户如自媒体创作者，宝妈等。只需要根据操作，完成一键部署，然后打开web前端页面就可以使用该服务合成您想要的任意视频读物

+ 开发者可以基于相关的源码或者API定制自身的软件产品

+ 企业可以参考基于阿里云AI基础实施 + Serverless 工作流构建的完整方案， 该方案借助于阿里云的全套AI能力以及Serverless的灵活架构在视频合成领域可以实现有利的竞争优势，如拟人化的声音，高清图片， 字幕添加等素材的合成，以及Serverless分片视频渲染带来的视频合成效率的提升


## 项目架构图

内容输出后，经过工作流程完成素材生成，最后进行视频的合成
![cap-ai studio](https://img.alicdn.com/imgextra/i2/O1CN01y5VdpN1yxvHIH9hax_!!6000000006646-0-tps-3568-1806.jpg)

</appdetail>

## 使用流程

<usedetail id="flushContent">

步骤一：部署好之后按照下图的指示打开web界面
![cap](https://img.alicdn.com/imgextra/i1/O1CN01XQMVWC1PmvDP8VUK8_!!6000000001884-0-tps-3570-1800.jpg)

步骤二：选择示例模版，您同时也可以自由组合属性，如提示词类型，画面风格，语言，屏幕比例，声音等
![cap](https://img.alicdn.com/imgextra/i2/O1CN01d3M1DR1eWdMnTKDml_!!6000000003879-0-tps-3578-1800.jpg)

步骤三：等待渲染结果（约2-5分钟根据内容时间有所差异）

等待渲染结果，您可以访问任务执行地址，您也可以登录[CloudFlow](https://fnf.console.aliyun.com/cn-hangzhou/flows) 工作流的名称为ai-audiobook-flow-xxx查看工作流的详细执行过程

![cap](https://img.alicdn.com/imgextra/i1/O1CN01H9AnY11hm9dUpa2eW_!!6000000004319-0-tps-3566-1814.jpg)

![cap](https://img.alicdn.com/imgextra/i2/O1CN01p4RBai20HRmQsWVnJ_!!6000000006824-0-tps-3786-1534.jpg)


渲染结果如下：
![cap](https://img.alicdn.com/imgextra/i3/O1CN017uDmQ01L5AvCIbbJF_!!6000000001247-0-tps-3564-1806.jpg)

</usedetail>

## 注意事项

<matters id="flushContent">
</matters>


<devgroup>


## 开发者社区

您如果有关于错误的反馈或者未来的期待，您可以在 [Serverless Devs repo Issues](https://github.com/serverless-devs/serverless-devs/issues) 中进行反馈和交流。如果您想要加入我们的讨论组或者了解 FC 组件的最新动态，您可以通过以下渠道进行：

<p align="center">  

| <img src="https://serverless-article-picture.oss-cn-hangzhou.aliyuncs.com/1635407298906_20211028074819117230.png" width="130px" > | <img src="https://serverless-article-picture.oss-cn-hangzhou.aliyuncs.com/1635407044136_20211028074404326599.png" width="130px" > | <img src="https://serverless-article-picture.oss-cn-hangzhou.aliyuncs.com/1635407252200_20211028074732517533.png" width="130px" > |
| --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| <center>微信公众号：`serverless`</center>                                                                                         | <center>微信小助手：`xiaojiangwh`</center>                                                                                        | <center>钉钉交流群：`33947367`</center>                                                                                           |
</p>
</devgroup>
