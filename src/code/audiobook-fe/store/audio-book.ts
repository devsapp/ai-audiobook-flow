
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { request } from 'utils/clientRequest';
import { VoiceMap, LanguageMap, ExecutionStep, AspectRatioMap, FlowExecutionDetail, AudioBookInput, PromptTemplateValueMap, StyleValueMap } from 'types/audioBook';


interface AudioBookStore {
    flowName: string,
    loading: boolean,
    errorStep: string,
    executionName: string,
    currentStep: number,
    flowExecutionDetail: FlowExecutionDetail,
    audioBookInput: AudioBookInput,
    ossBucket: string,
    ossBucketObject: string,
    setErrorStep: (errorStep: string) => void;
    setFlowExecutionDetail: (flowExecutionDetail: FlowExecutionDetail) => void;
    setAudioBookInput: (audioBookInput: AudioBookInput) => void;
    setLoading: (loading: boolean) => void;
    setFlowName: (flowName: string) => void;
    setExecutionName: (executionName: string) => void;
    setCurrentStep: (currentStep: number) => void;
    setOssBucket: (ossBucket: string) => void;
    setBucketObject: (ossBucketObject: string) => void;

}


export const audioBookStore = create<AudioBookStore>()(devtools((set) => ({
    flowName: "audio-book-generate",
    errorStep: "",
    executionName: "audio-book-generate-1735483460356",
    ossBucket: "",
    ossBucketObject: "",
    flowExecutionDetail: {} as FlowExecutionDetail,
    audioBookInput: {
        text: "",
        language: LanguageMap.CHINESE,
        voice: VoiceMap.GIRL,
        promptTemplate: PromptTemplateValueMap.RANDOM,
        style: StyleValueMap.RANDOM,
        aspectRatio: AspectRatioMap.V
    } as AudioBookInput,
    currentStep: ExecutionStep.EMPTY,
    loading: false as boolean,
    setLoading: (loading: boolean) => set((_state: any) => {
        return ({ loading })
    }),
    setErrorStep(errorStep) {
        set((_state) => {
            return ({ errorStep })
        })
    },
    setFlowExecutionDetail: (flowExecutionDetail: FlowExecutionDetail) => set((_state) => {
        return ({ flowExecutionDetail })
    }),
    setAudioBookInput: (audioBookInput: AudioBookInput) => set((_state) => {
        return ({ audioBookInput })
    }),
    setOssBucket: (ossBucket: string) => set((_state) => {
        return ({ ossBucket })
    }),
    setFlowName: (flowName: string) => set((_state) => {
        return ({ flowName })
    }),
    setBucketObject: (ossBucketObject: string) => set((_state) => {
        return ({ ossBucketObject })
    }),
    setExecutionName: (executionName: string) => set((_state) => {
        return ({ executionName })
    }),
    setCurrentStep: (currentStep: number) => set((_state) => {
        return ({ currentStep })
    }),

})))





export async function invokeWorkFlow(data: { input: string, voice: string, lang: string, promptTemplate: string, style: string, aspectRatio: string }) {
    const res = await request("/api/workflow/invoke", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-Type": "application/json",
        },
    });

    return res;
}

export async function getWorkFlow(data: { flowName: string, executionName: string }) {
    const res = await request("/api/workflow/getWorkFlow", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-Type": "application/json",
        },
    });

    return res;
}


