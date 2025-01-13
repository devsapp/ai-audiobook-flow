import { VoiceMap, LanguageMap, AspectRatioMap, PromptTemplateValueMap, StyleValueMap } from 'types/audioBook';
import bear from '@/assets/images/style/bear.png';
import boy from '@/assets/images/style/boy.png';
export const audioBookExamples = [
  {
    text: `北极熊会冬眠吗？冬眠是一些动物为了在食物稀缺的冬季，节省能量而进入的一种长时间的睡眠状态。北极熊不需要冬眠，相反，它们在冬季仍然活跃，继续捕猎和觅食。`,
    voice: VoiceMap.GIRL,
    language: LanguageMap.CHINESE,
    promptTemplate: PromptTemplateValueMap.KNOWLEDGE,
    style: StyleValueMap.PHOTOGRAPHY,
    aspectRatio: AspectRatioMap.V,
    imgUrl: bear,
    tag: ['知识科普', '摄影', '中文', '女声']
  },
  {
    text: `小明是一个可爱的小男孩，但他有一个坏习惯——不爱刷牙。每天早上和晚上，妈妈总是催促他去刷牙，但小明总是找各种借口推脱。有一天，小明突然牙疼得厉害，疼得他眼泪都流出来了。妈妈带他去看牙医，牙医告诉小明，这是因为不刷牙导致的蛀牙。从那以后，小明明白了刷牙的重要性，开始认真刷牙，牙疼也渐渐消失了`,
    voice: VoiceMap.BOY,
    language: LanguageMap.CHINESE,
    promptTemplate: PromptTemplateValueMap.PICTUREBOOK,
    style: StyleValueMap.ANIME,
    aspectRatio: AspectRatioMap.H,
    imgUrl: boy,
    tag: ['绘本故事', '动漫', '英文', '男声']
  }
]
