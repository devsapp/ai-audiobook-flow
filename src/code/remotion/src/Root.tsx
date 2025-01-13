import './tailwind.css';
import './font.css';
import { Composition, getInputProps } from "remotion";
import { AudioContainer, audioBookSchema } from './AudioContainer';


export const RemotionRoot: React.FC = () => {

    // const data: any = {
    //     bannerUrl: '',
    //     audioUrl: 'https://remtion-video.oss-cn-hangzhou.aliyuncs.com/videos/output.mp3',
    //     "subtitles": {
    //         "resp": {
    //             "text": "秋天是大自然的，画家用金华和火红轻轻涂抹着大地，树叶们换上了新衣裳，在风中跳起了欢快的舞蹈。果园里，苹果笑红了脸庞，梨子也披上了金色的外衣。孩子们提着小篮子穿梭于果树之间，寻找着甜蜜的秘密。稻田里沉甸甸的稻穗弯下了腰，仿佛在向辛勤耕耘的人们致敬。远处传来收割机的欢歌，那是秋天最动听的乐章。天空高远而清澈，白云悠闲的游荡，一群大雁排成人字形，向着温暖的地方飞去。夜晚，月亮悄悄升起，给大地披上了一层银沙。星星眨着眼睛，与孩子们一起数着天上的故事。这就是秋天，一个充满魔法的季节，让世界变得更加美丽迷人。",
    //             "utterances": [{
    //                 "begin_time": 0,
    //                 "end_time": 11115,
    //                 "text": "秋天是大自然的，画家用金华和火红轻轻涂抹着大地，树叶们换上了新衣裳，在风中跳起了欢快的舞蹈。",
    //                 "sentence_id": 1,
    //                 "words": [
    //                     {
    //                         "begin_time": 0,
    //                         "end_time": 264,
    //                         "text": "秋",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 264,
    //                         "end_time": 529,
    //                         "text": "天",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 529,
    //                         "end_time": 793,
    //                         "text": "是",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 793,
    //                         "end_time": 1058,
    //                         "text": "大",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 1058,
    //                         "end_time": 1323,
    //                         "text": "自",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 1323,
    //                         "end_time": 1587,
    //                         "text": "然",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 1587,
    //                         "end_time": 1852,
    //                         "text": "的",
    //                         "punctuation": "，"
    //                     },
    //                     {
    //                         "begin_time": 1852,
    //                         "end_time": 2117,
    //                         "text": "画",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 2117,
    //                         "end_time": 2381,
    //                         "text": "家",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 2381,
    //                         "end_time": 2646,
    //                         "text": "用",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 2646,
    //                         "end_time": 2911,
    //                         "text": "金",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 2911,
    //                         "end_time": 3175,
    //                         "text": "华",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 3175,
    //                         "end_time": 3440,
    //                         "text": "和",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 3440,
    //                         "end_time": 3705,
    //                         "text": "火",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 3705,
    //                         "end_time": 3969,
    //                         "text": "红",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 3969,
    //                         "end_time": 4234,
    //                         "text": "轻",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 4234,
    //                         "end_time": 4498,
    //                         "text": "轻",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 4498,
    //                         "end_time": 4763,
    //                         "text": "涂",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 4763,
    //                         "end_time": 5028,
    //                         "text": "抹",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 5028,
    //                         "end_time": 5292,
    //                         "text": "着",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 5292,
    //                         "end_time": 5557,
    //                         "text": "大",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 5557,
    //                         "end_time": 5822,
    //                         "text": "地",
    //                         "punctuation": "，"
    //                     },
    //                     {
    //                         "begin_time": 5822,
    //                         "end_time": 6086,
    //                         "text": "树",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 6086,
    //                         "end_time": 6351,
    //                         "text": "叶",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 6351,
    //                         "end_time": 6616,
    //                         "text": "们",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 6616,
    //                         "end_time": 6880,
    //                         "text": "换",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 6880,
    //                         "end_time": 7145,
    //                         "text": "上",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 7145,
    //                         "end_time": 7410,
    //                         "text": "了",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 7410,
    //                         "end_time": 7674,
    //                         "text": "新",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 7674,
    //                         "end_time": 7939,
    //                         "text": "衣",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 7939,
    //                         "end_time": 8204,
    //                         "text": "裳",
    //                         "punctuation": "，"
    //                     },
    //                     {
    //                         "begin_time": 8204,
    //                         "end_time": 8468,
    //                         "text": "在",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 8468,
    //                         "end_time": 8733,
    //                         "text": "风",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 8733,
    //                         "end_time": 8997,
    //                         "text": "中",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 8997,
    //                         "end_time": 9262,
    //                         "text": "跳",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 9262,
    //                         "end_time": 9527,
    //                         "text": "起",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 9527,
    //                         "end_time": 9791,
    //                         "text": "了",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 9791,
    //                         "end_time": 10056,
    //                         "text": "欢",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 10056,
    //                         "end_time": 10321,
    //                         "text": "快",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 10321,
    //                         "end_time": 10585,
    //                         "text": "的",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 10585,
    //                         "end_time": 10850,
    //                         "text": "舞",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 10850,
    //                         "end_time": 11115,
    //                         "text": "蹈",
    //                         "punctuation": "。"
    //                     }
    //                 ]
    //             },
    //             {
    //                 "begin_time": 11115,
    //                 "end_time": 16672,
    //                 "text": "果园里，苹果笑红了脸庞，梨子也披上了金色的外衣。",
    //                 "sentence_id": 2,
    //                 "words": [
    //                     {
    //                         "begin_time": 11115,
    //                         "end_time": 11379,
    //                         "text": "果",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 11379,
    //                         "end_time": 11644,
    //                         "text": "园",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 11644,
    //                         "end_time": 11909,
    //                         "text": "里",
    //                         "punctuation": "，"
    //                     },
    //                     {
    //                         "begin_time": 11909,
    //                         "end_time": 12173,
    //                         "text": "苹",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 12173,
    //                         "end_time": 12438,
    //                         "text": "果",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 12438,
    //                         "end_time": 12703,
    //                         "text": "笑",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 12703,
    //                         "end_time": 12967,
    //                         "text": "红",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 12967,
    //                         "end_time": 13232,
    //                         "text": "了",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 13232,
    //                         "end_time": 13496,
    //                         "text": "脸",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 13496,
    //                         "end_time": 13761,
    //                         "text": "庞",
    //                         "punctuation": "，"
    //                     },
    //                     {
    //                         "begin_time": 13761,
    //                         "end_time": 14026,
    //                         "text": "梨",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 14026,
    //                         "end_time": 14290,
    //                         "text": "子",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 14290,
    //                         "end_time": 14555,
    //                         "text": "也",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 14555,
    //                         "end_time": 14820,
    //                         "text": "披",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 14820,
    //                         "end_time": 15084,
    //                         "text": "上",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 15084,
    //                         "end_time": 15349,
    //                         "text": "了",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 15349,
    //                         "end_time": 15614,
    //                         "text": "金",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 15614,
    //                         "end_time": 15878,
    //                         "text": "色",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 15878,
    //                         "end_time": 16143,
    //                         "text": "的",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 16143,
    //                         "end_time": 16408,
    //                         "text": "外",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 16408,
    //                         "end_time": 16672,
    //                         "text": "衣",
    //                         "punctuation": "。"
    //                     }
    //                 ]
    //             },
    //             {
    //                 "begin_time": 16672,
    //                 "end_time": 22759,
    //                 "text": "孩子们提着小篮子穿梭于果树之间，寻找着甜蜜的秘密。",
    //                 "sentence_id": 3,
    //                 "words": [
    //                     {
    //                         "begin_time": 16672,
    //                         "end_time": 16937,
    //                         "text": "孩",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 16937,
    //                         "end_time": 17202,
    //                         "text": "子",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 17202,
    //                         "end_time": 17466,
    //                         "text": "们",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 17466,
    //                         "end_time": 17731,
    //                         "text": "提",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 17731,
    //                         "end_time": 17995,
    //                         "text": "着",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 17995,
    //                         "end_time": 18260,
    //                         "text": "小",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 18260,
    //                         "end_time": 18525,
    //                         "text": "篮",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 18525,
    //                         "end_time": 18789,
    //                         "text": "子",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 18789,
    //                         "end_time": 19054,
    //                         "text": "穿",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 19054,
    //                         "end_time": 19319,
    //                         "text": "梭",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 19319,
    //                         "end_time": 19583,
    //                         "text": "于",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 19583,
    //                         "end_time": 19848,
    //                         "text": "果",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 19848,
    //                         "end_time": 20113,
    //                         "text": "树",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 20113,
    //                         "end_time": 20377,
    //                         "text": "之",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 20377,
    //                         "end_time": 20642,
    //                         "text": "间",
    //                         "punctuation": "，"
    //                     },
    //                     {
    //                         "begin_time": 20642,
    //                         "end_time": 20907,
    //                         "text": "寻",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 20907,
    //                         "end_time": 21171,
    //                         "text": "找",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 21171,
    //                         "end_time": 21436,
    //                         "text": "着",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 21436,
    //                         "end_time": 21701,
    //                         "text": "甜",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 21701,
    //                         "end_time": 21965,
    //                         "text": "蜜",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 21965,
    //                         "end_time": 22230,
    //                         "text": "的",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 22230,
    //                         "end_time": 22494,
    //                         "text": "秘",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 22494,
    //                         "end_time": 22759,
    //                         "text": "密",
    //                         "punctuation": "。"
    //                     }
    //                 ]
    //             },
    //             {
    //                 "begin_time": 22759,
    //                 "end_time": 29434,
    //                 "text": "稻田里沉甸甸的稻穗弯下了腰，仿佛在向辛勤耕耘的人们致敬。",
    //                 "sentence_id": 4,
    //                 "words": [
    //                     {
    //                         "begin_time": 22759,
    //                         "end_time": 23024,
    //                         "text": "稻",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 23024,
    //                         "end_time": 23288,
    //                         "text": "田",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 23288,
    //                         "end_time": 23553,
    //                         "text": "里",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 23553,
    //                         "end_time": 23818,
    //                         "text": "沉",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 23818,
    //                         "end_time": 24082,
    //                         "text": "甸",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 24082,
    //                         "end_time": 24347,
    //                         "text": "甸",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 24347,
    //                         "end_time": 24612,
    //                         "text": "的",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 24612,
    //                         "end_time": 24876,
    //                         "text": "稻",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 24876,
    //                         "end_time": 25141,
    //                         "text": "穗",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 25141,
    //                         "end_time": 25406,
    //                         "text": "弯",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 25406,
    //                         "end_time": 25670,
    //                         "text": "下",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 25670,
    //                         "end_time": 25935,
    //                         "text": "了",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 25935,
    //                         "end_time": 26200,
    //                         "text": "腰",
    //                         "punctuation": "，"
    //                     },
    //                     {
    //                         "begin_time": 26200,
    //                         "end_time": 26448,
    //                         "text": "仿",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 26448,
    //                         "end_time": 26697,
    //                         "text": "佛",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 26697,
    //                         "end_time": 26946,
    //                         "text": "在",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 26946,
    //                         "end_time": 27195,
    //                         "text": "向",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 27195,
    //                         "end_time": 27444,
    //                         "text": "辛",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 27444,
    //                         "end_time": 27692,
    //                         "text": "勤",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 27692,
    //                         "end_time": 27941,
    //                         "text": "耕",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 27941,
    //                         "end_time": 28190,
    //                         "text": "耘",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 28190,
    //                         "end_time": 28439,
    //                         "text": "的",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 28439,
    //                         "end_time": 28688,
    //                         "text": "人",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 28688,
    //                         "end_time": 28937,
    //                         "text": "们",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 28937,
    //                         "end_time": 29185,
    //                         "text": "致",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 29185,
    //                         "end_time": 29434,
    //                         "text": "敬",
    //                         "punctuation": "。"
    //                     }
    //                 ]
    //             },
    //             {
    //                 "begin_time": 29434,
    //                 "end_time": 34411,
    //                 "text": "远处传来收割机的欢歌，那是秋天最动听的乐章。",
    //                 "sentence_id": 5,
    //                 "words": [
    //                     {
    //                         "begin_time": 29434,
    //                         "end_time": 29683,
    //                         "text": "远",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 29683,
    //                         "end_time": 29932,
    //                         "text": "处",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 29932,
    //                         "end_time": 30181,
    //                         "text": "传",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 30181,
    //                         "end_time": 30429,
    //                         "text": "来",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 30429,
    //                         "end_time": 30678,
    //                         "text": "收",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 30678,
    //                         "end_time": 30927,
    //                         "text": "割",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 30927,
    //                         "end_time": 31176,
    //                         "text": "机",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 31176,
    //                         "end_time": 31425,
    //                         "text": "的",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 31425,
    //                         "end_time": 31674,
    //                         "text": "欢",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 31674,
    //                         "end_time": 31922,
    //                         "text": "歌",
    //                         "punctuation": "，"
    //                     },
    //                     {
    //                         "begin_time": 31922,
    //                         "end_time": 32171,
    //                         "text": "那",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 32171,
    //                         "end_time": 32420,
    //                         "text": "是",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 32420,
    //                         "end_time": 32669,
    //                         "text": "秋",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 32669,
    //                         "end_time": 32918,
    //                         "text": "天",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 32918,
    //                         "end_time": 33166,
    //                         "text": "最",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 33166,
    //                         "end_time": 33415,
    //                         "text": "动",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 33415,
    //                         "end_time": 33664,
    //                         "text": "听",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 33664,
    //                         "end_time": 33913,
    //                         "text": "的",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 33913,
    //                         "end_time": 34162,
    //                         "text": "乐",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 34162,
    //                         "end_time": 34411,
    //                         "text": "章",
    //                         "punctuation": "。"
    //                     }
    //                 ]
    //             },
    //             {
    //                 "begin_time": 34411,
    //                 "end_time": 42373,
    //                 "text": "天空高远而清澈，白云悠闲的游荡，一群大雁排成人字形，向着温暖的地方飞去。",
    //                 "sentence_id": 6,
    //                 "words": [
    //                     {
    //                         "begin_time": 34411,
    //                         "end_time": 34659,
    //                         "text": "天",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 34659,
    //                         "end_time": 34908,
    //                         "text": "空",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 34908,
    //                         "end_time": 35157,
    //                         "text": "高",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 35157,
    //                         "end_time": 35406,
    //                         "text": "远",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 35406,
    //                         "end_time": 35655,
    //                         "text": "而",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 35655,
    //                         "end_time": 35903,
    //                         "text": "清",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 35903,
    //                         "end_time": 36152,
    //                         "text": "澈",
    //                         "punctuation": "，"
    //                     },
    //                     {
    //                         "begin_time": 36152,
    //                         "end_time": 36401,
    //                         "text": "白",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 36401,
    //                         "end_time": 36650,
    //                         "text": "云",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 36650,
    //                         "end_time": 36899,
    //                         "text": "悠",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 36899,
    //                         "end_time": 37148,
    //                         "text": "闲",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 37148,
    //                         "end_time": 37396,
    //                         "text": "的",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 37396,
    //                         "end_time": 37645,
    //                         "text": "游",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 37645,
    //                         "end_time": 37894,
    //                         "text": "荡",
    //                         "punctuation": "，"
    //                     },
    //                     {
    //                         "begin_time": 37894,
    //                         "end_time": 38143,
    //                         "text": "一",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 38143,
    //                         "end_time": 38392,
    //                         "text": "群",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 38392,
    //                         "end_time": 38640,
    //                         "text": "大",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 38640,
    //                         "end_time": 38889,
    //                         "text": "雁",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 38889,
    //                         "end_time": 39138,
    //                         "text": "排",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 39138,
    //                         "end_time": 39387,
    //                         "text": "成",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 39387,
    //                         "end_time": 39636,
    //                         "text": "人",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 39636,
    //                         "end_time": 39885,
    //                         "text": "字",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 39885,
    //                         "end_time": 40133,
    //                         "text": "形",
    //                         "punctuation": "，"
    //                     },
    //                     {
    //                         "begin_time": 40133,
    //                         "end_time": 40382,
    //                         "text": "向",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 40382,
    //                         "end_time": 40631,
    //                         "text": "着",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 40631,
    //                         "end_time": 40880,
    //                         "text": "温",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 40880,
    //                         "end_time": 41129,
    //                         "text": "暖",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 41129,
    //                         "end_time": 41377,
    //                         "text": "的",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 41377,
    //                         "end_time": 41626,
    //                         "text": "地",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 41626,
    //                         "end_time": 41875,
    //                         "text": "方",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 41875,
    //                         "end_time": 42124,
    //                         "text": "飞",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 42124,
    //                         "end_time": 42373,
    //                         "text": "去",
    //                         "punctuation": "。"
    //                     }
    //                 ]
    //             },
    //             {
    //                 "begin_time": 42373,
    //                 "end_time": 46851,
    //                 "text": "夜晚，月亮悄悄升起，给大地披上了一层银沙。",
    //                 "sentence_id": 7,
    //                 "words": [
    //                     {
    //                         "begin_time": 42373,
    //                         "end_time": 42622,
    //                         "text": "夜",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 42622,
    //                         "end_time": 42870,
    //                         "text": "晚",
    //                         "punctuation": "，"
    //                     },
    //                     {
    //                         "begin_time": 42870,
    //                         "end_time": 43119,
    //                         "text": "月",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 43119,
    //                         "end_time": 43368,
    //                         "text": "亮",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 43368,
    //                         "end_time": 43617,
    //                         "text": "悄",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 43617,
    //                         "end_time": 43866,
    //                         "text": "悄",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 43866,
    //                         "end_time": 44114,
    //                         "text": "升",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 44114,
    //                         "end_time": 44363,
    //                         "text": "起",
    //                         "punctuation": "，"
    //                     },
    //                     {
    //                         "begin_time": 44363,
    //                         "end_time": 44612,
    //                         "text": "给",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 44612,
    //                         "end_time": 44861,
    //                         "text": "大",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 44861,
    //                         "end_time": 45110,
    //                         "text": "地",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 45110,
    //                         "end_time": 45359,
    //                         "text": "披",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 45359,
    //                         "end_time": 45607,
    //                         "text": "上",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 45607,
    //                         "end_time": 45856,
    //                         "text": "了",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 45856,
    //                         "end_time": 46105,
    //                         "text": "一",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 46105,
    //                         "end_time": 46354,
    //                         "text": "层",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 46354,
    //                         "end_time": 46603,
    //                         "text": "银",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 46603,
    //                         "end_time": 46851,
    //                         "text": "沙",
    //                         "punctuation": "。"
    //                     }
    //                 ]
    //             },
    //             {
    //                 "begin_time": 46851,
    //                 "end_time": 51579,
    //                 "text": "星星眨着眼睛，与孩子们一起数着天上的故事。",
    //                 "sentence_id": 8,
    //                 "words": [
    //                     {
    //                         "begin_time": 46851,
    //                         "end_time": 47100,
    //                         "text": "星",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 47100,
    //                         "end_time": 47349,
    //                         "text": "星",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 47349,
    //                         "end_time": 47598,
    //                         "text": "眨",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 47598,
    //                         "end_time": 47847,
    //                         "text": "着",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 47847,
    //                         "end_time": 48096,
    //                         "text": "眼",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 48096,
    //                         "end_time": 48344,
    //                         "text": "睛",
    //                         "punctuation": "，"
    //                     },
    //                     {
    //                         "begin_time": 48344,
    //                         "end_time": 48593,
    //                         "text": "与",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 48593,
    //                         "end_time": 48842,
    //                         "text": "孩",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 48842,
    //                         "end_time": 49091,
    //                         "text": "子",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 49091,
    //                         "end_time": 49340,
    //                         "text": "们",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 49340,
    //                         "end_time": 49837,
    //                         "text": "一起",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 49837,
    //                         "end_time": 50086,
    //                         "text": "数",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 50086,
    //                         "end_time": 50335,
    //                         "text": "着",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 50335,
    //                         "end_time": 50584,
    //                         "text": "天",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 50584,
    //                         "end_time": 50833,
    //                         "text": "上",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 50833,
    //                         "end_time": 51081,
    //                         "text": "的",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 51081,
    //                         "end_time": 51330,
    //                         "text": "故",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 51330,
    //                         "end_time": 51579,
    //                         "text": "事",
    //                         "punctuation": "。"
    //                     }
    //                 ]
    //             },
    //             {
    //                 "begin_time": 51579,
    //                 "end_time": 57800,
    //                 "text": "这就是秋天，一个充满魔法的季节，让世界变得更加美丽迷人。",
    //                 "sentence_id": 9,
    //                 "words": [
    //                     {
    //                         "begin_time": 51579,
    //                         "end_time": 51828,
    //                         "text": "这",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 51828,
    //                         "end_time": 52077,
    //                         "text": "就",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 52077,
    //                         "end_time": 52325,
    //                         "text": "是",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 52325,
    //                         "end_time": 52574,
    //                         "text": "秋",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 52574,
    //                         "end_time": 52823,
    //                         "text": "天",
    //                         "punctuation": "，"
    //                     },
    //                     {
    //                         "begin_time": 52823,
    //                         "end_time": 53072,
    //                         "text": "一",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 53072,
    //                         "end_time": 53321,
    //                         "text": "个",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 53321,
    //                         "end_time": 53570,
    //                         "text": "充",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 53570,
    //                         "end_time": 53818,
    //                         "text": "满",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 53818,
    //                         "end_time": 54067,
    //                         "text": "魔",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 54067,
    //                         "end_time": 54316,
    //                         "text": "法",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 54316,
    //                         "end_time": 54565,
    //                         "text": "的",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 54565,
    //                         "end_time": 54814,
    //                         "text": "季",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 54814,
    //                         "end_time": 55062,
    //                         "text": "节",
    //                         "punctuation": "，"
    //                     },
    //                     {
    //                         "begin_time": 55062,
    //                         "end_time": 55311,
    //                         "text": "让",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 55311,
    //                         "end_time": 55560,
    //                         "text": "世",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 55560,
    //                         "end_time": 55809,
    //                         "text": "界",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 55809,
    //                         "end_time": 56058,
    //                         "text": "变",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 56058,
    //                         "end_time": 56307,
    //                         "text": "得",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 56307,
    //                         "end_time": 56555,
    //                         "text": "更",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 56555,
    //                         "end_time": 56804,
    //                         "text": "加",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 56804,
    //                         "end_time": 57053,
    //                         "text": "美",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 57053,
    //                         "end_time": 57302,
    //                         "text": "丽",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 57302,
    //                         "end_time": 57551,
    //                         "text": "迷",
    //                         "punctuation": ""
    //                     },
    //                     {
    //                         "begin_time": 57551,
    //                         "end_time": 57800,
    //                         "text": "人",
    //                         "punctuation": "。"
    //                     }
    //                 ]
    //             }]
    //         }
    //     },
    //     title: '秋天',
    //     lang: 'en'
    // }
    const data: any = {
        bannerUrl: 'https://img.alicdn.com/imgextra/i4/O1CN01tcd4gp1wE0L6lXepz_!!6000000006275-0-tps-768-512.jpg',
        audioUrl: 'https://remtion-video.oss-cn-hangzhou.aliyuncs.com/ai-audiobook-flow-9g6d/cap_audiobook_audios/9yXLr64jRt.mp3',
        "subtitles": {
            "resp": {
                "text": "亲爱的祖国愿你繁荣昌盛国泰民安在这片充满希望的土地上愿每一个角落都洋溢着幸福与和谐每一个心都充满自豪与梦想愿科技创新不断突破经济发展蒸蒸日上人民生活更加美好愿祖国的明天更加辉煌灿烂成为世界瞩目的东方明珠祝福伟大的祖国永远繁荣昌盛。",
                "utterances": [
                    {
                        "begin_time": 30,
                        "end_time": 4680,
                        "text": "小明是个活泼可爱的小男孩，但有个坏习惯，不爱刷牙。",
                        "sentence_id": 1,
                        "words": [
                            {
                                "begin_time": 30,
                                "end_time": 220,
                                "text": "小",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 220,
                                "end_time": 440,
                                "text": "明",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 440,
                                "end_time": 630,
                                "text": "是",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 630,
                                "end_time": 770,
                                "text": "个",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 770,
                                "end_time": 1050,
                                "text": "活",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 1050,
                                "end_time": 1250,
                                "text": "泼",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 1250,
                                "end_time": 1500,
                                "text": "可",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 1500,
                                "end_time": 1630,
                                "text": "爱",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 1630,
                                "end_time": 1720,
                                "text": "的",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 1720,
                                "end_time": 1920,
                                "text": "小",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 1920,
                                "end_time": 2080,
                                "text": "男",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 2080,
                                "end_time": 2460,
                                "text": "孩",
                                "punctuation": "，"
                            },
                            {
                                "begin_time": 2510,
                                "end_time": 2700,
                                "text": "但",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 2700,
                                "end_time": 2890,
                                "text": "有",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 2890,
                                "end_time": 3040,
                                "text": "个",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 3040,
                                "end_time": 3290,
                                "text": "坏",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 3290,
                                "end_time": 3550,
                                "text": "习",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 3550,
                                "end_time": 3790,
                                "text": "惯",
                                "punctuation": "，"
                            },
                            {
                                "begin_time": 3790,
                                "end_time": 3920,
                                "text": "不",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 3920,
                                "end_time": 4080,
                                "text": "爱",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 4080,
                                "end_time": 4310,
                                "text": "刷",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 4310,
                                "end_time": 4680,
                                "text": "牙",
                                "punctuation": "。"
                            }
                        ]
                    },
                    {
                        "begin_time": 5010,
                        "end_time": 9710,
                        "text": "每晚妈妈催促他刷牙时，她总能找到各种借口拖延。",
                        "sentence_id": 2,
                        "words": [
                            {
                                "begin_time": 5010,
                                "end_time": 5250,
                                "text": "每",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 5250,
                                "end_time": 5510,
                                "text": "晚",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 5510,
                                "end_time": 5740,
                                "text": "妈",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 5740,
                                "end_time": 5890,
                                "text": "妈",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 5890,
                                "end_time": 6200,
                                "text": "催",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 6200,
                                "end_time": 6360,
                                "text": "促",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 6360,
                                "end_time": 6560,
                                "text": "他",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 6560,
                                "end_time": 6780,
                                "text": "刷",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 6780,
                                "end_time": 7050,
                                "text": "牙",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 7050,
                                "end_time": 7370,
                                "text": "时",
                                "punctuation": "，"
                            },
                            {
                                "begin_time": 7370,
                                "end_time": 7560,
                                "text": "她",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 7560,
                                "end_time": 7810,
                                "text": "总",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 7810,
                                "end_time": 7980,
                                "text": "能",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 7980,
                                "end_time": 8170,
                                "text": "找",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 8170,
                                "end_time": 8360,
                                "text": "到",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 8360,
                                "end_time": 8570,
                                "text": "各",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 8570,
                                "end_time": 8750,
                                "text": "种",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 8750,
                                "end_time": 8970,
                                "text": "借",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 8970,
                                "end_time": 9170,
                                "text": "口",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 9170,
                                "end_time": 9380,
                                "text": "拖",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 9380,
                                "end_time": 9710,
                                "text": "延",
                                "punctuation": "。"
                            }
                        ]
                    },
                    {
                        "begin_time": 10100,
                        "end_time": 15790,
                        "text": "直到有一天小明的牙齿突然疼的厉害，妈妈赶紧带她去看牙医。",
                        "sentence_id": 3,
                        "words": [
                            {
                                "begin_time": 10100,
                                "end_time": 10300,
                                "text": "直",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 10300,
                                "end_time": 10470,
                                "text": "到",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 10470,
                                "end_time": 10660,
                                "text": "有",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 10660,
                                "end_time": 10720,
                                "text": "一",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 10720,
                                "end_time": 11180,
                                "text": "天",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 11180,
                                "end_time": 11450,
                                "text": "小",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 11450,
                                "end_time": 11600,
                                "text": "明",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 11600,
                                "end_time": 11680,
                                "text": "的",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 11680,
                                "end_time": 11960,
                                "text": "牙",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 11960,
                                "end_time": 12170,
                                "text": "齿",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 12170,
                                "end_time": 12400,
                                "text": "突",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 12400,
                                "end_time": 12560,
                                "text": "然",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 12560,
                                "end_time": 12780,
                                "text": "疼",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 12780,
                                "end_time": 12870,
                                "text": "的",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 12870,
                                "end_time": 13090,
                                "text": "厉",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 13090,
                                "end_time": 13370,
                                "text": "害",
                                "punctuation": "，"
                            },
                            {
                                "begin_time": 13680,
                                "end_time": 13930,
                                "text": "妈",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 13930,
                                "end_time": 14100,
                                "text": "妈",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 14100,
                                "end_time": 14360,
                                "text": "赶",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 14360,
                                "end_time": 14540,
                                "text": "紧",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 14540,
                                "end_time": 14680,
                                "text": "带",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 14680,
                                "end_time": 14860,
                                "text": "她",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 14860,
                                "end_time": 15010,
                                "text": "去",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 15010,
                                "end_time": 15190,
                                "text": "看",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 15190,
                                "end_time": 15430,
                                "text": "牙",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 15430,
                                "end_time": 15790,
                                "text": "医",
                                "punctuation": "。"
                            }
                        ]
                    },
                    {
                        "begin_time": 16010,
                        "end_time": 21390,
                        "text": "牙医检查后告诉小明，她的疼痛是因为没有好好刷牙导致了蛀牙。",
                        "sentence_id": 4,
                        "words": [
                            {
                                "begin_time": 16010,
                                "end_time": 16240,
                                "text": "牙",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 16240,
                                "end_time": 16380,
                                "text": "医",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 16380,
                                "end_time": 16540,
                                "text": "检",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 16540,
                                "end_time": 16790,
                                "text": "查",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 16790,
                                "end_time": 17010,
                                "text": "后",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 17010,
                                "end_time": 17220,
                                "text": "告",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 17220,
                                "end_time": 17360,
                                "text": "诉",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 17360,
                                "end_time": 17560,
                                "text": "小",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 17560,
                                "end_time": 17770,
                                "text": "明",
                                "punctuation": "，"
                            },
                            {
                                "begin_time": 17770,
                                "end_time": 17940,
                                "text": "她",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 17940,
                                "end_time": 18050,
                                "text": "的",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 18050,
                                "end_time": 18300,
                                "text": "疼",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 18300,
                                "end_time": 18550,
                                "text": "痛",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 18550,
                                "end_time": 18730,
                                "text": "是",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 18730,
                                "end_time": 18850,
                                "text": "因",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 18850,
                                "end_time": 19000,
                                "text": "为",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 19000,
                                "end_time": 19150,
                                "text": "没",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 19150,
                                "end_time": 19280,
                                "text": "有",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 19280,
                                "end_time": 19470,
                                "text": "好",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 19470,
                                "end_time": 19650,
                                "text": "好",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 19650,
                                "end_time": 19930,
                                "text": "刷",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 19930,
                                "end_time": 20280,
                                "text": "牙",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 20280,
                                "end_time": 20500,
                                "text": "导",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 20500,
                                "end_time": 20680,
                                "text": "致",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 20680,
                                "end_time": 20820,
                                "text": "了",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 20820,
                                "end_time": 21040,
                                "text": "蛀",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 21040,
                                "end_time": 21390,
                                "text": "牙",
                                "punctuation": "。"
                            }
                        ]
                    },
                    {
                        "begin_time": 21820,
                        "end_time": 33820,
                        "text": "这次经历让小明深刻认识到了刷牙的重要性，从此以后，小明每天都会认真刷牙，不仅牙齿变得更加健康，还养成了良好的生活习惯。",
                        "sentence_id": 5,
                        "words": [
                            {
                                "begin_time": 21820,
                                "end_time": 22030,
                                "text": "这",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 22030,
                                "end_time": 22190,
                                "text": "次",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 22190,
                                "end_time": 22420,
                                "text": "经",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 22420,
                                "end_time": 22580,
                                "text": "历",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 22580,
                                "end_time": 22770,
                                "text": "让",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 22770,
                                "end_time": 23010,
                                "text": "小",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 23010,
                                "end_time": 23230,
                                "text": "明",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 23230,
                                "end_time": 23500,
                                "text": "深",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 23500,
                                "end_time": 23690,
                                "text": "刻",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 23690,
                                "end_time": 23880,
                                "text": "认",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 23880,
                                "end_time": 24040,
                                "text": "识",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 24040,
                                "end_time": 24280,
                                "text": "到",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 24280,
                                "end_time": 24400,
                                "text": "了",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 24400,
                                "end_time": 24730,
                                "text": "刷",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 24730,
                                "end_time": 25000,
                                "text": "牙",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 25000,
                                "end_time": 25090,
                                "text": "的",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 25090,
                                "end_time": 25260,
                                "text": "重",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 25260,
                                "end_time": 25500,
                                "text": "要",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 25500,
                                "end_time": 25800,
                                "text": "性",
                                "punctuation": "，"
                            },
                            {
                                "begin_time": 26230,
                                "end_time": 26520,
                                "text": "从",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 26520,
                                "end_time": 26690,
                                "text": "此",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 26690,
                                "end_time": 26850,
                                "text": "以",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 26850,
                                "end_time": 27150,
                                "text": "后",
                                "punctuation": "，"
                            },
                            {
                                "begin_time": 27150,
                                "end_time": 27400,
                                "text": "小",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 27400,
                                "end_time": 27570,
                                "text": "明",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 27570,
                                "end_time": 27750,
                                "text": "每",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 27750,
                                "end_time": 28020,
                                "text": "天",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 28020,
                                "end_time": 28130,
                                "text": "都",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 28130,
                                "end_time": 28290,
                                "text": "会",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 28290,
                                "end_time": 28460,
                                "text": "认",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 28460,
                                "end_time": 28650,
                                "text": "真",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 28650,
                                "end_time": 28900,
                                "text": "刷",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 28900,
                                "end_time": 29280,
                                "text": "牙",
                                "punctuation": "，"
                            },
                            {
                                "begin_time": 29410,
                                "end_time": 29620,
                                "text": "不",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 29620,
                                "end_time": 29770,
                                "text": "仅",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 29770,
                                "end_time": 30000,
                                "text": "牙",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 30000,
                                "end_time": 30210,
                                "text": "齿",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 30210,
                                "end_time": 30400,
                                "text": "变",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 30400,
                                "end_time": 30490,
                                "text": "得",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 30490,
                                "end_time": 30700,
                                "text": "更",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 30700,
                                "end_time": 30930,
                                "text": "加",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 30930,
                                "end_time": 31170,
                                "text": "健",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 31170,
                                "end_time": 31520,
                                "text": "康",
                                "punctuation": "，"
                            },
                            {
                                "begin_time": 31670,
                                "end_time": 31830,
                                "text": "还",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 31830,
                                "end_time": 32030,
                                "text": "养",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 32030,
                                "end_time": 32260,
                                "text": "成",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 32260,
                                "end_time": 32410,
                                "text": "了",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 32410,
                                "end_time": 32630,
                                "text": "良",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 32630,
                                "end_time": 32830,
                                "text": "好",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 32830,
                                "end_time": 32950,
                                "text": "的",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 32950,
                                "end_time": 33140,
                                "text": "生",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 33140,
                                "end_time": 33280,
                                "text": "活",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 33280,
                                "end_time": 33530,
                                "text": "习",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 33530,
                                "end_time": 33820,
                                "text": "惯",
                                "punctuation": "。"
                            }
                        ]
                    },
                    {
                        "begin_time": 34210,
                        "end_time": 39010,
                        "text": "小明终于明白，只有养成好习惯，才能拥有一个健康的身体。",
                        "sentence_id": 6,
                        "words": [
                            {
                                "begin_time": 34210,
                                "end_time": 34470,
                                "text": "小",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 34470,
                                "end_time": 34640,
                                "text": "明",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 34640,
                                "end_time": 34850,
                                "text": "终",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 34850,
                                "end_time": 34920,
                                "text": "于",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 34920,
                                "end_time": 35140,
                                "text": "明",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 35140,
                                "end_time": 35420,
                                "text": "白",
                                "punctuation": "，"
                            },
                            {
                                "begin_time": 35420,
                                "end_time": 35660,
                                "text": "只",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 35660,
                                "end_time": 35790,
                                "text": "有",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 35790,
                                "end_time": 36010,
                                "text": "养",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 36010,
                                "end_time": 36220,
                                "text": "成",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 36220,
                                "end_time": 36450,
                                "text": "好",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 36450,
                                "end_time": 36680,
                                "text": "习",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 36680,
                                "end_time": 36950,
                                "text": "惯",
                                "punctuation": "，"
                            },
                            {
                                "begin_time": 36950,
                                "end_time": 37140,
                                "text": "才",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 37140,
                                "end_time": 37270,
                                "text": "能",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 37270,
                                "end_time": 37470,
                                "text": "拥",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 37470,
                                "end_time": 37720,
                                "text": "有",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 37720,
                                "end_time": 37880,
                                "text": "一",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 37880,
                                "end_time": 38010,
                                "text": "个",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 38010,
                                "end_time": 38240,
                                "text": "健",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 38240,
                                "end_time": 38470,
                                "text": "康",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 38470,
                                "end_time": 38580,
                                "text": "的",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 38580,
                                "end_time": 38840,
                                "text": "身",
                                "punctuation": ""
                            },
                            {
                                "begin_time": 38840,
                                "end_time": 39010,
                                "text": "体",
                                "punctuation": "。"
                            }
                        ]
                    }
                ]
            }
        },
        title: '爱刷牙',
        lang: 'zh',
        aspectRatio: '16:9'
    }

    const { durationInFrames = 1173, fps = 30, aspectRatio = '9:16' } = getInputProps();
    let width = 1080;
    let height = 1920
    if (aspectRatio !== '9:16') {
        width = 1920;
        height = 1080;
    }
    return (
        <>
            <Composition
                id="AudioBook"
                component={AudioContainer}
                durationInFrames={durationInFrames as number}
                fps={fps as number}
                width={width}
                height={height}
                schema={audioBookSchema}
                defaultProps={data}
            />
        </>
    );
};
