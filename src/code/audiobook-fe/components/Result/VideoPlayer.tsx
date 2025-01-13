'use client'

import { useState, useRef, useEffect } from 'react'
import { Button, Card } from "antd"
import {
    PauseCircleOutlined,
    PlayCircleOutlined,
    FullscreenOutlined
} from '@ant-design/icons';


interface TextContent {
    chinese: string
    pinyin: string[]
    characters: string[]
}

export default function VideoPlayer({ videoUrl, previewUrl }: any) {
    const [isPlaying, setIsPlaying] = useState(false)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)
    const videoRef = useRef<HTMLVideoElement>(null)

    // Example content
    const content: TextContent = {
        chinese: "秋天",
        pinyin: ["qiū", "tiān"],
        characters: ["秋", "天"]
    }

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause()
            } else {
                videoRef.current.play()
            }
            setIsPlaying(!isPlaying)
        }
    }

    const handleTimeUpdate = () => {
        if (videoRef.current) {
            setCurrentTime(videoRef.current.currentTime)
        }
    }

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60)
        const seconds = Math.floor(time % 60)
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
    }

    useEffect(() => {
        if (videoRef.current) {
            setDuration(videoRef.current.duration)
        }
    }, [videoRef.current?.duration])

    return (
        <div style={{ width: '100%', height: 'fit-content', overflow: 'hidden', borderRadius: '12px', padding: 12 }}>
            <video ref={videoRef} src={videoUrl} controls style={{ width: '100%', height: 360 }} />
        </div>
    )
}

