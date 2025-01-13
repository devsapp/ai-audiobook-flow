import React, { useEffect, useRef, useState } from 'react';
import { Audio, useCurrentFrame, useVideoConfig, Img, staticFile, spring, Sequence, AbsoluteFill } from 'remotion';
import { pinyin } from "pinyin-pro";
import styles from './index.module.css';

const H_SIZE = {
    scaleWidth: 1920,
    scaleHeight: 1080,
    extraHeight: 200,
    titleFontSize: 42,
    contentFontSize: 36,
    cardPadding: 40,
    cardBorderRadius: 0,
    bottomPadding: 200,
    bannerProportion: 0.85,
    linePadding: 4,
    wordGap: 12,
    scrollExtra: 22 // 调整滚动调
}

const V_SIZE = {
    scaleWidth: 1080,
    scaleHeight: 1920,
    extraHeight: 200,
    titleFontSize: 56,
    contentFontSize: 42,
    cardPadding: 20,
    cardBorderRadius: 87,
    bottomPadding: 200,
    bannerProportion: 0.7,
    linePadding: 12,
    wordGap: 12,
    scrollExtra: 32 // 调整滚动调
}

function getScreenParameters(width: number, height: number) {
    return width > height ? H_SIZE : V_SIZE;
}

export const AudioBooks = ({ subtitles, audioUrl, bannerUrl, title, lang }: any) => {
    const frame = useCurrentFrame();
    const { fps, width, height, durationInFrames } = useVideoConfig();
    const scrollContainerRef = useRef(null);
    const highlightRef = useRef(null);
    const screenParams = getScreenParameters(width, height);
    const currentTime = (frame / fps) * 1000;
    const [subtitleData, setSubtitleData] = useState<any>([]);

    // Scale factor for responsive sizing
    const SCALE = width / screenParams.scaleWidth;
    const removeLeadingAndTrailingQuotes = (input: string): string => {
        if (input.startsWith('"') && input.endsWith('"')) {
            return input.slice(1, -1);
        }
        return input;
    }
    useEffect(() => {
        const utterances = subtitles?.resp?.utterances;
        if (utterances) {
            if (lang === 'zh') {
                utterances.forEach((utterance: any) => {
                    utterance.words.forEach((word: any) => {
                        if (word.text && word.text.split) {
                            word.text = word.text.split("");
                            word.pinyin = word.text.map((word_text: string) => {
                                return pinyin(word_text, { type: "array" }).join("")
                            });
                        }

                    });
                });
            }
            setSubtitleData(utterances);
        }
    }, [subtitles]);

    // 找到当前时间对应的字幕和单词
    const findActiveWord = (time: any) => {
        for (const subtitle of subtitleData) {
            if (subtitle.words) {

                for (const word of subtitle.words) {
                    let start_time = word.start_time || word.begin_time;
                    if (time >= start_time && time <= word.end_time) {
                        return {
                            subtitle,
                            word,
                        };
                    }
                }
            }
        }
        return null;
    };

    const activeContent = findActiveWord(currentTime);

    // 滚动逻辑
    useEffect(() => {
        if (
            !activeContent ||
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
        // const elementBottom = highlightBounds.bottom - containerBounds.top;
        const containerHeight = containerBounds.height;

        // 计算滚动位置，使高亮元素位于容器中间
        const elementHeight = highlightBounds.height;
        const newScrollTop =
            container.scrollTop +
            elementTop -
            containerHeight / 2 +
            elementHeight / 2 +
            screenParams.scrollExtra;

        // 当前帧不为0时，立即滚动到新的位置
        if (frame !== 0) {
            if (container.scrollTop === 0) {
                container.scrollTop = newScrollTop;
            }
        }
        // 确保新的滚动位置不小于当前的滚动位置

        if (newScrollTop > container.scrollTop) {
            container.scrollTop = newScrollTop;
        }
    }, [activeContent]);

    // Constants for layout calculations
    const BANNER_HEIGHT = Math.round(screenParams.scaleHeight * SCALE * screenParams.bannerProportion);
    const OVERLAP = Math.round(BANNER_HEIGHT / 8);
    const CARD_TOP = BANNER_HEIGHT - OVERLAP;
    const EXTRA_HEIGHT = Math.round(screenParams.extraHeight * SCALE);
    const CARD_HEIGHT = height - CARD_TOP + EXTRA_HEIGHT;

    // 根据分辨率计算字体大小和其他尺寸
    const TITLE_FONT_SIZE = Math.round(screenParams.titleFontSize * SCALE);
    const CONTENT_FONT_SIZE = Math.round(screenParams.contentFontSize * SCALE);
    const CARD_PADDING = Math.round(screenParams.cardPadding * SCALE);
    const CARD_BORDER_RADIUS = Math.round(screenParams.cardBorderRadius * SCALE);
    const BOTTOM_PADDING = Math.round(screenParams.bottomPadding * SCALE); // 新增底部padding的计算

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
    const highlightRefGo = (activeContent: any, currentWord: string) => {
        if (!activeContent) {
            return false;
        }
        let isHighlight = false;
        if (activeContent.word === currentWord) {
            isHighlight = true;
        }
        return isHighlight;
    }
    const renderZh = (subtitleData: any) => {
        return subtitleData.map((subtitle: any, subtitleIndex: number) => (
            <p
                key={subtitleIndex}
                className={[styles["paragraph"], styles["paragraph-zh"]].join(" ")}
            >
                {subtitle.words?.map((word: any, wordIndex: number): any => (
                    <React.Fragment key={wordIndex}>
                        {
                            word.text.map((word_text: string, _i: number) => (
                                <div className={styles["paragraph-container"]} ref={
                                    highlightRefGo(activeContent, word) && _i === 0 ? highlightRef : null
                                }>
                                    <span className={styles["paragraph-span"]}  >
                                        <span
                                            className={styles["paragraph-span-pinyin"]}
                                            style={{
                                                backgroundColor:
                                                    word === activeContent?.word
                                                        ? 'rgba(255, 251, 0, 0.39)'
                                                        : 'transparent',

                                            }}
                                        >
                                            {word.pinyin[_i]}
                                        </span>
                                        <span
                                            className={[styles["paragraph-span-zh"], styles["paragraph-span-text"]].join(" ")}
                                            style={{
                                                backgroundColor:
                                                    word === activeContent?.word
                                                        ? 'rgba(255, 251, 0, 0.39)'
                                                        : 'transparent'

                                            }}
                                        >
                                            {word.text[_i]} {word.punctuation && _i === word.text.length - 1 ? <span style={{ position: 'absolute' }}>{word.punctuation}</span> : null}
                                        </span>
                                    </span>
                                </div>
                            ))
                        }
                    </React.Fragment>
                ))}
            </p>
        ))
    }
    const renderEn = (subtitleData: any) => {
        return subtitleData.map((subtitle: any, subtitleIndex: number) => (
            <p
                key={subtitleIndex}
                className={[styles["paragraph"], styles["paragraph-en"]].join(" ")}
            >
                {subtitle.words?.map((word: any, wordIndex: number): any => (
                    <React.Fragment key={wordIndex}>
                        <div
                            className={styles["paragraph-container"]}
                            ref={
                                highlightRefGo(activeContent, word) ? highlightRef : null
                            }
                        >
                            <span className={styles["paragraph-span"]}  >
                                <span
                                    className={styles["paragraph-span-text"]}
                                    style={{
                                        backgroundColor:
                                            word === activeContent?.word
                                                ? 'rgba(255, 251, 0, 0.39)'
                                                : 'transparent'

                                    }}
                                >
                                    {word.text} {word.punctuation ? <span style={{ position: 'absolute' }}>{word.punctuation}</span> : null}
                                </span>
                            </span>
                        </div>
                    </React.Fragment>
                ))}
            </p>
        ))
    }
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
                <Img src={bannerUrl} style={{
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
                                fontFamily: 'alibaba',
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
                                fontFamily: 'alibaba',
                                fontSize: `${CONTENT_FONT_SIZE}px`,
                                lineHeight: '1.5',
                                color: '#000000',
                            }}
                        >
                            {lang === 'zh' ? renderZh(subtitleData) : renderEn(subtitleData)}
                            {/* {subtitleData.map((subtitle: any, subtitleIndex: number) => (
                                <p
                                    key={subtitleIndex}
                                    className={lang === 'zh' ? [styles["paragraph"], styles["paragraph-zh"]].join(" ") : [styles["paragraph"], styles["paragraph-en"]].join(" ")}
                                    style={{
                                        width: '100%',
                                        gap: screenParams.wordGap,
                                        position: 'relative'
                                    }}
                                >
                                    {subtitle.words?.map((word: any, wordIndex: number): any => (
                                        <React.Fragment key={wordIndex}>
                                            <div
                                                className={styles["paragraph-container"]}
                                                ref={
                                                    highlightRefGo(activeContent, word) ? highlightRef : null
                                                }
                                            >
                                                <span className={styles["paragraph-span"]}  >
                                                    {lang === 'zh' ? <span
                                                        className={styles["paragraph-span-pinyin"]}
                                                        style={{
                                                            backgroundColor:
                                                                word === activeContent?.word
                                                                    ? 'rgba(255, 251, 0, 0.39)'
                                                                    : 'transparent',

                                                        }}
                                                    >
                                                        {word.pinyin}
                                                    </span> : null}
                                                    <span
                                                        className={lang === 'zh' ? [styles["paragraph-span-zh"], styles["paragraph-span-text"]].join(" ") : styles["paragraph-span-text"]}
                                                        style={{
                                                            backgroundColor:
                                                                word === activeContent?.word
                                                                    ? 'rgba(255, 251, 0, 0.39)'
                                                                    : 'transparent'

                                                        }}
                                                    >
                                                        {word.text} {word.punctuation ? <span style={{ position: 'absolute' }}>{word.punctuation}</span> : null}
                                                    </span>
                                                </span>
                                            </div>
                                        </React.Fragment>
                                    ))}
                                </p>
                            ))} */}
                        </div>
                    </div>
                </div>
            </div>

            <Audio src={audioUrl} />
            {/* <Audio src={staticFile("autumn.mp3")} volume={0.3} loop /> */}
        </div>
    );
};
