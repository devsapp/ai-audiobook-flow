import { Flex, Splitter, Typography,Image } from "antd";
import { audioBookStore } from "store/audio-book";
import VideoPlayer from './VideoPlayer';
import { DownloadOutlined } from "@ant-design/icons";
import { ExecutionStatus } from "@/types/audioBook";
import SkeletonPage from "./SkeletonPage";


export default function StepThree() {
    const { flowExecutionDetail, currentStep } = audioBookStore();

    const download = (url: string) => {
        window.open(url, '_self');
    };

    if (flowExecutionDetail.status !== ExecutionStatus.SUCCEEDED) {
        return (<SkeletonPage stepNum={currentStep} />)
    }

    return (
        <Flex gap="middle" vertical>
            <VideoPlayer videoUrl={flowExecutionDetail.videoUrl} previewUrl={flowExecutionDetail.bannerUrl} />
            <DownloadOutlined onClick={() => download(flowExecutionDetail.videoUrl)} style={{
                border: '1px solid #F5F6F7',
                padding: 5,
                borderRadius: 5,
                width: 14,
            }} />
            <Flex style={{ backgroundColor: '#F7F8F9', borderRadius: 8, padding: 16, marginTop: 24, position: 'relative' }}>
                <Image src={flowExecutionDetail.bannerUrl} alt="" style={{ width: 80, height: 100, marginRight: 16, borderRadius: 5 }} />
                <DownloadOutlined onClick={() => download(flowExecutionDetail.bannerUrl)} style={{
                    position: 'absolute',
                    bottom: 30,
                    left: 75,
                    fontSize: 12,
                    background: 'white',
                    border: '1px solid #F5F6F7',
                    padding: 2,
                    borderRadius: 5
                }} />
                <Typography.Paragraph style={{ fontSize: '14px', color: '#181818', fontWeight: 'normal', lineHeight: '24px' }}>
                    {flowExecutionDetail.text}
                </Typography.Paragraph>
            </Flex>
        </Flex>
    );
}
