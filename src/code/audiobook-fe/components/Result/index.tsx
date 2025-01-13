import _ from 'lodash';
import { Steps } from 'antd';
import { audioBookStore } from "store/audio-book";
import styles from './index.module.scss';

import Empty from '@/components/Empty';
import { ExecutionStatus, ExecutionStep } from 'types/audioBook';
import StepOne from './StepOne';
import StepTwo from './StepTwo';
import StepThree from './StepThree';
import { CheckCircleOutlined, CloseCircleFilled, LoadingOutlined } from '@ant-design/icons';


export default function Result({ type }: any) {

  const { currentStep, flowExecutionDetail, errorStep } = audioBookStore();
  if (currentStep === -1) {
    return (
      <Empty type={type} />
    );
  }

  const iconStrategies: any = {
    generateScript: {
      error: (currentStep: number) => errorStep === '0' ? <CloseCircleFilled /> : '',
      process: (currentStep: number) => currentStep === ExecutionStep.ONE ? <LoadingOutlined /> : <CheckCircleOutlined />,
    },
    generateIllustration: {
      error: (currentStep: number) => errorStep === '1' ? <CloseCircleFilled /> : '',
      process: (currentStep: number) => currentStep === ExecutionStep.TWO ? <LoadingOutlined /> : currentStep > ExecutionStep.TWO ? <CheckCircleOutlined /> : '',
    },
    combineVideo: {
      error: (currentStep: number) => errorStep === '2' ? <CloseCircleFilled /> : '',
      process: (currentStep: number) => currentStep === ExecutionStep.THREE ? <LoadingOutlined /> : '',
    },
  };

  const getStepIcon = (stepTitle: string) => {
    const strategy = iconStrategies[stepTitle];
    const status = errorStep ? 'error' : 'process';
    return strategy[status](currentStep);
  };

  const stepsItems = [
    {
      title: '生成插图',
      icon: getStepIcon('generateScript'),
    },
    {
      title: '合成音频',
      icon: getStepIcon('generateIllustration'),
    },
    {
      title: '生成视频',
      icon: getStepIcon('combineVideo'),
    },
  ];

  return (
    <div className={styles.list}>
      <h3>生成结果</h3>
      {
        currentStep > ExecutionStep.EMPTY && flowExecutionDetail.status !== ExecutionStatus.SUCCEEDED &&

        <Steps
          current={currentStep}
          status={errorStep ? 'error' : 'process'}
          items={stepsItems}
          size="small"
          style={{ marginBottom: 24 }}
        />

      }
      {currentStep === ExecutionStep.ONE && <StepOne />}
      {currentStep === ExecutionStep.TWO && <StepTwo />}
      {currentStep === ExecutionStep.THREE && <StepThree />}
    </div>
  );
}
