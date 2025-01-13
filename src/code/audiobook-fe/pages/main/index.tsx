import { useState, useRef, use, useEffect } from 'react';
import { Upload, Input, Button, Progress, Flex } from 'antd';
import { ManOutlined, WomanOutlined, AudioOutlined } from '@ant-design/icons';
import BaseLayout from '@/components/BaseLayout';
import Icon from '@/components/Icon';
import Result from '@/components/Result';
import Preview from '@/pages/main/Preview';
import { audioBookExamples } from 'constants/index';
import styles from './index.module.scss';
import { invokeWorkFlow, audioBookStore } from 'store/audio-book';
import { VoiceMap, LanguageMap, AspectRatioMap, ExecutionStep, TextMaxLength, ExecutionStatus, ImgServerUrl, FlowExecutionDetail, PromptTemplateValueMap, StyleValueMap } from 'types/audioBook';
import pictureBookBlack from 'assets/images/style/绘本-黑.svg';
import knowledgeBlack from 'assets/images/style/知识科普-黑.svg';
import randomBlack from 'assets/images/style/随机-黑.svg';
import pictureBookActive from 'assets/images/style/绘本-蓝.svg';
import knowledgeActive from 'assets/images/style/知识科普-蓝.svg';
import randomActive from 'assets/images/style/随机-蓝.svg';
import landscape from 'assets/images/style/landscape.svg';
import portraitscreen from 'assets/images/style/portraitscreen.svg';

const additionalStyle = { width: '20px', marginTop: '25px' };

const ASPECT_R_LIST = [
    {
        label: '竖屏9:16',
        value: AspectRatioMap.V,
        icon: <img src={portraitscreen.src} />

    },
    {
        label: '横屏16:9',
        value: AspectRatioMap.H,
        icon: <img src={landscape.src} />
    }
];

const LANGUAGE_LIST = [
    {
        label: '中文',
        value: LanguageMap.CHINESE,
        icon: <img src={`${ImgServerUrl}/zh.svg`} />
    },
    {
        label: '英文',
        value: LanguageMap.ENGLISH,
        icon: <img src={`${ImgServerUrl}/en.svg`} />
    }
];
const VOICE_LIST = [
    {
        label: '女声',
        value: VoiceMap.GIRL,
        icon: <WomanOutlined />
    },
    {
        label: '男声',
        value: VoiceMap.BOY,
        icon: <ManOutlined />
    },
    {
        label: '童声',
        value: VoiceMap.CHILD,
        icon: <img src={`${ImgServerUrl}/child.svg`} />
    }
]

const AttributeSelector = ({ list, onClick, choosedValue }: any) => {
    return (
        <div style={{ display: 'flex', gap: '16px' }}>
            {list.map((item: any) => (
                <div
                    key={item.value}
                    className={choosedValue === item.value ? [styles['custom-choose'], styles['active']].join(" ") : styles['custom-choose']}
                    onClick={() => { onClick(item.value) }}
                >
                    {item.icon ? item.icon : null} {<span>{item.label}</span>}
                </div>
            ))}
        </div>
    );
};

const AttributeSelectorWithImage = ({ list, onClick, choosedValue, title }: any) => {
    return (
        <div className={`${title === 'style' ? styles['slider'] : ''}`}>
            <div style={{ display: 'flex', gap: '16px', marginRight: '30px' }} >
                {list.map((item: any) => (
                    <div
                        key={item.value}
                        className={choosedValue === item.value ? [styles['template-container'], styles['active']].join(" ") : styles['template-container']}
                        onClick={() => { onClick(item.value) }}
                    >
                        <div className={styles.imgContainer}>
                            {item.icon ? item.icon : null}
                        </div>
                        {<span style={{ marginTop: '10px' }}>{item.label}</span>}
                    </div>
                ))}
            </div>
        </div>
    );
};


export default function Text() {
    const { setLoading, setCurrentStep, setFlowName, setExecutionName, audioBookInput, setAudioBookInput, currentStep, flowExecutionDetail, setFlowExecutionDetail } = audioBookStore();
    const { text, language, voice, promptTemplate, style, aspectRatio } = audioBookInput;
    const previewRef: any = useRef();
    const audioRef: any = useRef(null);
    const [isListen, setIsListen] = useState(false);
    const maxLength = TextMaxLength;
    const [promptTemplateList, setPromptTemplateList] = useState([
        {
            label: '随机',
            value: PromptTemplateValueMap.RANDOM,
            icon: <img src={randomBlack.src} style={additionalStyle} />,
            activeIcon: <img src={randomActive.src} style={additionalStyle} />,
            isChange: false
        },
        {
            label: '知识科普',
            value: PromptTemplateValueMap.KNOWLEDGE,
            icon: <img src={knowledgeBlack.src} style={additionalStyle} />,
            activeIcon: <img src={knowledgeActive.src} style={additionalStyle} />,
            isChange: false
        },
        {
            label: '绘本故事',
            value: PromptTemplateValueMap.PICTUREBOOK,
            icon: <img src={pictureBookBlack.src} style={additionalStyle} />,
            activeIcon: <img src={pictureBookActive.src} style={additionalStyle} />,
            isChange: false
        },
    ]);
    const [styleList, setStyleList] = useState([
        {
            label: '随机',
            value: StyleValueMap.RANDOM,
            icon: <img src={randomBlack.src} style={additionalStyle} />,
            activeIcon: <img src={randomActive.src} style={additionalStyle} />,
            isChange: false
        },
        {
            label: '儿童绘本',
            value: StyleValueMap.CHILD,
            icon: <img src={`${ImgServerUrl}/style/儿童绘本.jpg`} />
        },
        {
            label: '3D',
            value: StyleValueMap['3D'],
            icon: <img src={`${ImgServerUrl}/style/3D风格.jpg`} />
        },
        {
            label: '动漫',
            value: StyleValueMap.ANIME,
            icon: <img src={`${ImgServerUrl}/style/动漫.jpg`} />
        },
        {
            label: '油画',
            value: StyleValueMap.OILPAINT,
            icon: <img src={`${ImgServerUrl}/style/油画.jpg`} />
        },
        {
            label: '摄影',
            value: StyleValueMap.PHOTOGRAPHY,
            icon: <img src={`${ImgServerUrl}/style/摄影风格.jpg`} />
        },
        {
            label: '卡通',
            value: StyleValueMap.CARTOON,
            icon: <img src={`${ImgServerUrl}/style/卡通.jpg`} />
        },
    ]);
    const changeToExample = (item: any) => {
        audioBookInput.text = item.text;
        audioBookInput.language = item.language;
        audioBookInput.voice = item.voice;
        audioBookInput.promptTemplate = item.promptTemplate;
        audioBookInput.style = item.style;
        audioBookInput.aspectRatio = item.aspectRatio;
        setAudioBookInput(audioBookInput);
    };
    const reset = () => {
        audioBookInput.text = '';
        audioBookInput.language = LanguageMap.CHINESE;
        audioBookInput.voice = VoiceMap.GIRL;
        audioBookInput.promptTemplate = PromptTemplateValueMap.RANDOM;
        audioBookInput.style = StyleValueMap.RANDOM;
        audioBookInput.aspectRatio = '9:16';
        setAudioBookInput(audioBookInput);
    };
    const startExecution = async () => {
        setLoading(true);
        setCurrentStep(ExecutionStep.ONE);
    };
    const endExecution = async (flowName: string, executionName: string) => {
        setExecutionName(executionName);
        setFlowName(flowName);
        await new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve(true);
            }, 2000)
        })
        setLoading(false);
        setCurrentStep(ExecutionStep.TWO);
    }
    const handlePlay = () => {
        if (audioRef?.current) {
            if (audioRef?.current.paused || audioRef?.current?.ended) {
                audioRef.current.src = `/audios/${voice}.mp3`;
                audioRef.current.play();
                audioRef.current.addEventListener('play', () => {
                    setIsListen(true);
                });
                audioRef.current.addEventListener('ended', () => {
                    setIsListen(false);
                });
            } else {
                audioRef.current.pause();
            }
        }
    };

    const updatePromptTemplate = (item: any) => {
        audioBookInput.promptTemplate = item;
        setAudioBookInput(audioBookInput);
    };

    useEffect(() => {
        setPromptTemplateList((prevState) => {
            return prevState.map((opt, idx) => {
                if (opt.value === promptTemplate) {
                    return {
                        ...opt,
                        icon: opt.isChange ? opt.icon : opt.activeIcon,
                        activeIcon: opt.isChange ? opt.activeIcon : opt.icon,
                        isChange: true
                    };
                } else {
                    return {
                        ...opt,
                        icon: opt.isChange ? opt.activeIcon : opt.icon,
                        activeIcon: opt.isChange ? opt.icon : opt.activeIcon,
                        isChange: false
                    };
                }
            });
        });
    }, [promptTemplate]);

    useEffect(() => {
        setStyleList((prevState: any) => {
            return prevState.map((opt: any) => {
                if (opt.value === style && style === StyleValueMap.RANDOM) {
                    return {
                        ...opt,
                        icon: opt.isChange ? opt.icon : opt.activeIcon,
                        activeIcon: opt.isChange ? opt.activeIcon : opt.icon,
                        isChange: true
                    };
                } else {
                    return opt.value === StyleValueMap.RANDOM ? {
                        ...opt,
                        icon: opt.isChange ? opt.activeIcon : opt.icon,
                        activeIcon: opt.isChange ? opt.icon : opt.activeIcon,
                        isChange: false
                    } : {
                        ...opt,
                    };
                }
            });
        });
    }, [style]);

    return (
        <BaseLayout title="一键创作 AI 有声绘本">
            <div className={styles.main}>
                <div className={styles.mainContent}>
                    <div className={styles.contentLeft}>
                        <div className={styles.entryContainer}>
                            <div className={styles.entryDiv}>
                                <h3>
                                    文本提示词
                                </h3>
                                <div className={styles.textareaDiv}>
                                    <Input.TextArea
                                        value={text}
                                        placeholder="请输入文本内容相关的提示词"
                                        onChange={e => {
                                            audioBookInput.text = e.target.value;
                                            setAudioBookInput(audioBookInput);
                                        }}
                                        rootClassName={styles.textarea}
                                        maxLength={maxLength}
                                    />
                                    <div className={styles.count}>
                                        {text.length} / {maxLength}
                                    </div>
                                </div>

                                <h3>
                                    提示词类型/风格
                                </h3>
                                <div className={styles.mb20}>
                                    <div>
                                        提示词类型
                                    </div>
                                    <div className={styles.mr300}>
                                        风格
                                    </div>
                                </div>

                                <div className={styles.flex}>
                                    <AttributeSelectorWithImage
                                        title="promptTemplate"
                                        list={promptTemplateList}
                                        choosedValue={promptTemplate}
                                        onClick={(value: any) => updatePromptTemplate(value)
                                        }
                                    />

                                    <AttributeSelectorWithImage
                                        title="style"
                                        list={styleList}
                                        choosedValue={style}
                                        onClick={(value: any) => {
                                            audioBookInput.style = value;
                                            setAudioBookInput(audioBookInput);
                                        }}
                                    />
                                </div>
                                <Flex >
                                    <div style={{ marginRight: 64 }}>
                                        <h3>
                                            语言选择
                                        </h3>
                                        <AttributeSelector
                                            list={LANGUAGE_LIST}
                                            choosedValue={language}
                                            onClick={(value: any) => {
                                                audioBookInput.language = value;
                                                setAudioBookInput(audioBookInput);
                                            }}
                                        />
                                    </div>
                                    <div>
                                        <h3>
                                            屏幕比例
                                        </h3>
                                        <AttributeSelector
                                            list={ASPECT_R_LIST}
                                            choosedValue={aspectRatio}
                                            onClick={(value: any) => {
                                                audioBookInput.aspectRatio = value;
                                                setAudioBookInput(audioBookInput);
                                            }}
                                        />
                                    </div>
                                </Flex>
                                <h3>
                                    声音
                                </h3>
                                <Flex justify="space-between" align="center">
                                    <AttributeSelector
                                        list={VOICE_LIST}
                                        choosedValue={voice}
                                        onClick={(value: any) => {
                                            audioBookInput.voice = value;
                                            setAudioBookInput(audioBookInput);
                                        }}
                                    />
                                    <Button icon={<AudioOutlined />} onClick={handlePlay} style={{ width: 68 }}>
                                        {audioRef?.current ? (audioRef?.current.paused || audioRef?.current.ended ? '试听' : '暂停') : '试听'}
                                    </Button>
                                    <audio ref={audioRef} />
                                </Flex>
                                <div className={styles.exampleDiv}>
                                    {audioBookExamples.map((item, index) => {
                                        return (
                                            <div key={index} className={styles.exampleItem}>
                                                <div className={styles.flex}>

                                                    <img src={item.imgUrl.src} />
                                                    <div>
                                                        <div>
                                                            {item.tag.map((item, index) => {
                                                                return (
                                                                    <span key={index} className={styles.tag}>{item}</span>
                                                                )
                                                            })}
                                                        </div>
                                                        <p>{item.text}</p>
                                                    </div>
                                                    <span>示例{index + 1}</span>
                                                </div>

                                                <div className={styles.exampleItemBg}>
                                                    <div
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            previewRef?.current?.showDetail(item.text);
                                                        }}
                                                    >
                                                        <Icon type="preview" />
                                                    </div>
                                                    <Button
                                                        type="primary"
                                                        onClick={() => changeToExample(item)}
                                                    >
                                                        使用该示例
                                                    </Button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                            <div className={styles.submitDiv}>
                                <div className={styles.resetDiv} onClick={reset}>
                                    <Icon type="reset" />
                                </div>
                                <Button
                                    type="primary"
                                    disabled={!text
                                        || (currentStep > ExecutionStep.EMPTY && ![ExecutionStatus.SUCCEEDED, ExecutionStatus.FAILED].includes(flowExecutionDetail.status as ExecutionStatus))}
                                    onClick={async () => {
                                        setFlowExecutionDetail({} as FlowExecutionDetail);
                                        await startExecution();
                                        const { flowName, executionName } = await invokeWorkFlow({
                                            input: text,
                                            lang: language,
                                            voice,
                                            promptTemplate,
                                            style,
                                            aspectRatio
                                        });
                                        await endExecution(flowName, executionName);
                                    }}
                                >
                                    生成视频
                                </Button>
                            </div>
                        </div>
                    </div>
                    <div className={styles.contentRight}>
                        <Result
                            type="text"
                        />
                        <Preview ref={previewRef} />
                    </div>
                </div>
            </div>
        </BaseLayout>
    );
}
