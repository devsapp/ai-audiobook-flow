import React, { useEffect, useRef, useState } from 'react';
import { Audio, useCurrentFrame, useVideoConfig, Img, staticFile, spring } from 'remotion';
import { pinyin } from "pinyin-pro";
import styles from './index.module.css';

export const AudioBooks = ({ subtitles, audioUrl, bannerUrl, title, lang }: any) => {
    const frame = useCurrentFrame();
    const { fps, width, height, durationInFrames, } = useVideoConfig();
    const scrollContainerRef = useRef(null);
    const highlightRef = useRef(null);

    const currentTime = (frame / fps) * 1000;
    const [subtitleData, setSubtitleData] = useState<any>([]);

    // Scale factor for responsive sizing
    const SCALE = width / 1080;
    const removeLeadingAndTrailingQuotes = (input: string): string => {
        if (input.startsWith('"') && input.endsWith('"')) {
            return input.slice(1, -1);
        }
        return input;
    }
    const formatWords: any = (words: any) => {
        let result: any = [];
        words.forEach((word: any) => {
            if (word.text.length < 2) {
                result.push(word);
            } else {
                for (let i = 0; i < word.text.length; i++) {
                    let newWord = { ...word };
                    newWord.text = word.text[i];
                    newWord.punctuation = "";
                    if (i === word.text.length - 1) { // 最后一个单词增加标点
                        newWord.punctuation = word.punctuation;
                    }
                    result.push(newWord);
                }
            }
        });
        return result;
    }

    useEffect(() => {
        if (subtitles?.resp?.utterances) {
            const subtitleData = subtitles.resp.utterances;
            subtitleData.forEach((subtitle: any) => {
                subtitle.words = formatWords(subtitle.words);
            });
            setSubtitleData(subtitleData);
        }
    }, [subtitles]);
    const isHighlightWord = (activeContent: any, currentWord: string) => {
        let isHighlight = false;
        activeContent.forEach((item: any) => {
            if (item.word === currentWord) {
                isHighlight = true;
            }
        });
        return isHighlight;
    }
    const highlightRefGo = (activeContent: any, currentWord: string) => {
        if (activeContent.length === 0) {
            return false;
        }
        let isHighlight = false;
        if (activeContent[activeContent.length - 1].word === currentWord) {
            isHighlight = true;
        }
        return isHighlight;
    }

    // 找到当前时间对应的字幕和单词
    const findActiveWord = (time: any) => {
        const activeWords = [];
        for (const subtitle of subtitleData) {
            if (subtitle.words) {
                for (const word of subtitle.words) {
                    let start_time = word.start_time || word.begin_time;
                    if (time >= start_time && time <= word.end_time) {
                        activeWords.push({
                            subtitle,
                            word,
                        });
                    }
                }
            }
        }
        return activeWords;
    };

    const activeContent = findActiveWord(currentTime);
    // 滚动逻辑
    useEffect(() => {
        if (
            activeContent.length === 0 ||
            !scrollContainerRef.current ||
            !highlightRef.current
        ) {
            return;
        }

        const container: any = scrollContainerRef.current;
        const highlightElement: any = highlightRef.current;

        // 获取容器和高亮元素的位置信息
        const containerBounds = container.getBoundingClientRect();
        const highlightBounds = highlightElement.getBoundingClientRect();

        // 计算元素相对于容器的位置
        const elementTop = highlightBounds.top - containerBounds.top;
        const elementBottom = highlightBounds.bottom - containerBounds.top;
        const containerHeight = containerBounds.height;
        // 计算滚动位置，使高亮元素位于容器中间
        const elementHeight = highlightBounds.height;
      
        let newScrollTop =
            container.scrollTop +
            elementTop -
            containerHeight / 2 +
            elementHeight / 2;
        // 立即滚动到新位置
        container.scrollTop = newScrollTop;
    }, [activeContent]);

    // Constants for layout calculations
    const BANNER_HEIGHT = Math.round(763 * SCALE);
    const OVERLAP = Math.round(BANNER_HEIGHT / 8);
    const CARD_TOP = BANNER_HEIGHT - OVERLAP;
    const EXTRA_HEIGHT = Math.round(200 * SCALE);
    const CARD_HEIGHT = height - CARD_TOP + EXTRA_HEIGHT;

    // 根据分辨率计算字体大小和其他尺寸
    const TITLE_FONT_SIZE = Math.round(56 * SCALE);
    const CONTENT_FONT_SIZE = Math.round(42 * SCALE);
    const CARD_PADDING = Math.round(56 * SCALE);
    const CARD_BORDER_RADIUS = Math.round(87 * SCALE);
    const BOTTOM_PADDING = Math.round(200 * SCALE); // 新增底部padding的计算

    // 使用 useSpring 创建缩放动画
    const scale = spring({
        from: 1, // 初始缩放比例
        to: 1.2,     // 目标缩放比例
        fps: fps,
        frame: frame,
        durationInFrames,
        config: {
            damping: 200,
            stiffness: 300,
        },
    });


    return (
        <div
            style={{
                width,
                height,
                backgroundColor: '#FFFFFF',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Banner Section */}
            <div
                style={{
                    width,
                    height: BANNER_HEIGHT,
                    position: 'relative',
                    transform: `scale(${scale})`, // 应用缩放动画
                    transformOrigin: 'center', // 设置缩放中心
                    transition: 'transform 0.5s ease', // 添加过渡效果
                }}
            >
                <Img src={bannerUrl ? bannerUrl : staticFile("autumn.png")} style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                }} />
            </div>
            <div
                style={{
                    width,
                    height: CARD_HEIGHT,
                    position: 'absolute',
                    top: CARD_TOP,
                }}
            >
                <div
                    style={{
                        width: '100%',
                        height: '100%',
                        backgroundColor: '#FFF',
                        borderRadius: `${CARD_BORDER_RADIUS}px ${CARD_BORDER_RADIUS}px 0 0`,
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                        boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
                    }}
                >
                    <div
                        ref={scrollContainerRef}
                        className="scrollContainer"
                        style={{
                            flex: 1,
                            padding: `${CARD_PADDING}px ${CARD_PADDING}px ${CARD_PADDING + BOTTOM_PADDING}px ${CARD_PADDING}px`, // 修改padding，底部增加额外空间
                            overflowY: 'auto',
                            position: 'relative',
                            scrollBehavior: 'auto',
                        }}
                    >
                        <h1
                            style={{
                                fontSize: `${TITLE_FONT_SIZE}px`,
                                fontFamily: 'Times New Roman',
                                fontWeight: 'bold',
                                textAlign: 'center',
                                marginBottom: `${CARD_PADDING}px`,
                                color: '#000000',
                            }}
                        >
                            {removeLeadingAndTrailingQuotes(title)}
                        </h1>

                        <div
                            style={{
                                fontFamily: 'Times New Roman',
                                fontSize: `${CONTENT_FONT_SIZE}px`,
                                lineHeight: '1.5',
                                color: '#000000',
                            }}
                        >
                            {subtitleData.map((subtitle: any, subtitleIndex: number) => (
                                <p
                                    key={subtitleIndex}
                                    className={lang === 'zh' ? [styles["paragraph"], styles["paragraph-zh"]].join(" ") : [styles["paragraph"], styles["paragraph-en"]].join(" ")}
                                    style={{
                                        width: '100%',
                                        padding: `${Math.round(12 * SCALE)}px 0`,
                                        position: 'relative'
                                    }}
                                >
                                    {subtitle.words?.map((word: any, wordIndex: number): any => (
                                        <React.Fragment key={wordIndex}>
                                            <div
                                                ref={
                                                    highlightRefGo(activeContent, word) ? highlightRef : null
                                                }
                                            >
                                                <span
                                                    className={styles["paragraph-span"]}
                                                    style={{ width: lang === 'zh' ? '120px' : 'auto' }}>
                                                    {lang === 'zh' ? <span
                                                        className={styles["paragraph-span-pinyin"]}
                                                        style={{
                                                            backgroundColor:
                                                                isHighlightWord(activeContent, word)
                                                                    ? 'rgba(255, 251, 0, 0.39)'
                                                                    : 'transparent',

                                                        }}
                                                    >

                                                        {pinyin(word.text, { type: "array" }).join("")}
                                                    </span> : null}

                                                    <span
                                                        className={lang === 'zh' ? [styles["paragraph-span-zh"], styles["paragraph-span-text"]].join(" ") : styles["paragraph-span-text"]}
                                                        style={{
                                                            backgroundColor:
                                                                isHighlightWord(activeContent, word)
                                                                    ? 'rgba(255, 251, 0, 0.39)'
                                                                    : 'transparent'

                                                        }}
                                                    >
                                                        {word.text} {word.punctuation ? <span style={{ position: 'absolute' }}>{word.punctuation}</span> : null}
                                                    </span>
                                                </span>
                                            </div>
                                            {/* {wordIndex < subtitle.words.length - 1 ? ' ' : ''} */}
                                        </React.Fragment>
                                    ))}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <Audio src={audioUrl} />
            {/* <Audio src={staticFile("autumn.mp3")} volume={0.3} loop /> */}
        </div>
    );
};
