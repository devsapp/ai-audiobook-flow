import { useEffect, useState } from 'react';
import _ from 'lodash';
import { Col, Divider, Row, Spin } from 'antd';
import { audioBookStore, getWorkFlow } from "store/audio-book";
import { ExecutionStatus, ExecutionStatusMap, ExecutionStep, FlowExecutionDetail } from 'types/audioBook';
import SkeletonPage from './SkeletonPage';
const style: React.CSSProperties = { padding: '8px 0', textAlign: 'center' };
function formatDateTime(isoString: string): string {
    try {
        const date = new Date(isoString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');

        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    } catch (e) { }
    return '';

}
export default function StepTwo() {
    const { flowName, executionName, flowExecutionDetail, setCurrentStep, setFlowExecutionDetail, currentStep, setErrorStep } = audioBookStore();
    let timer: any = null;
    async function workFlowDetailLoop(_flowName: string, _executionName: string) {
        const data: FlowExecutionDetail = await getWorkFlow({ flowName: _flowName, executionName: _executionName });
        setFlowExecutionDetail(data);
        if (data.status === ExecutionStatus.SUCCEEDED) {
            setCurrentStep(ExecutionStep.THREE);
            clearTimeout(timer);
            setErrorStep('')
        } else if (data.status === ExecutionStatus.FAILED) {
            currentStep === 1 ? setErrorStep('1') : setErrorStep('2')
            clearTimeout(timer);
        } else {
            timer = setTimeout(() => {
                setCurrentStep(ExecutionStep.THREE);
            }, 30000);
            setTimeout(() => {
                workFlowDetailLoop(_flowName, _executionName);
            }, 5000);
            setErrorStep('')
        }
    }
    useEffect(() => {
        workFlowDetailLoop(flowName, executionName)
    }, [flowName, executionName]);
    return (
        <div >
            <SkeletonPage stepNum={currentStep} />
            {/* <Row gutter={24}>
                <Col className="gutter-row" span={6}>
                    <div style={style}>任务名称</div>
                </Col>
                <Col className="gutter-row" span={6}>
                    <div style={style}>任务状态</div>
                </Col>
                <Col className="gutter-row" span={6}>
                    <div style={style}>开始时间</div>
                </Col>
                <Col className="gutter-row" span={6}>
                    <div style={style}>结束时间</div>
                </Col>
            </Row>

            <Row gutter={24}>
                <Col className="gutter-row" span={6}>
                    <div style={style}>
                        <a href={`https://fnf.console.aliyun.com/cn-hangzhou/flows/${flowName}/executions/${executionName}/detail`} target="_blank">
                            {executionName || '--'}
                        </a>
                    </div>
                </Col>
                <Col className="gutter-row" span={6}>
                    <div style={style}>
                        {flowExecutionDetail.status !== ExecutionStatus.SUCCEEDED ? <Spin style={{ marginRight: 8 }} /> : ''}
                        {ExecutionStatusMap[flowExecutionDetail.status as ExecutionStatus] || '--'}</div>
                </Col>
                <Col className="gutter-row" span={6}>
                    <div style={style}>{flowExecutionDetail.startedTime ? formatDateTime(flowExecutionDetail.startedTime) : '--'}</div>
                </Col>
                <Col className="gutter-row" span={6}>
                    <div style={style}>{flowExecutionDetail.stoppedTime ? formatDateTime(flowExecutionDetail.stoppedTime) : '--'}</div>
                </Col>
            </Row> */}

        </div>
    );
}
