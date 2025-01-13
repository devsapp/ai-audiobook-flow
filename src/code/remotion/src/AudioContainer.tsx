
import {
    AbsoluteFill,
} from "remotion";
import { AudioBooks } from './AudioBooksLatest';
import { z } from "zod";

export const audioBookSchema = z.object({
    audioUrl: z.string(),
    bannerUrl: z.string(),
    title: z.string(),
    subtitles: z.object({
        resp: z.object({
          text: z.string(),
          utterances: z.array(z.any()), // 如果utterances有更具体的类型，可以替换z.any()
        }),
    }),
});




export const AudioContainer: React.FC<any> = (data) => {
    return (
        <AbsoluteFill style={{ backgroundColor: "white" }}>
            <AudioBooks {...data} />
        </AbsoluteFill>
    );
};
