import arrowPng from '@/assets/images/arrow.png';
import getResultPng from '@/assets/images/gen-video.png';
import writePromptPng from '@/assets/images/voice.png';
import writeTextPng from '@/assets/images/prompt.png';
import styles from './index.module.scss';

const imgMaps: any = {
  text: {
    img: writeTextPng,
    title: '填写提示词/类型/风格',
    desc: '在提示词输入框填写需要生成内容的关键词',
  }
};

export default function Empty({ type }: any) {
  const data: any = imgMaps[type];

  return (
    <div className={styles.main}>
      <div className={styles.item}>
        <img src={data.img.src} alt="" />
        <span>第<b>1</b>步：{data.title}</span>
        <p>{data.desc}</p>
      </div>
      <img src={arrowPng.src} alt="" />
      <div className={styles.item}>
        <img src={writePromptPng.src} alt="" />
        <span>第<b>2</b>步：设置视频语言/声音</span>
        <p>设置生成视频/语言/旁白声音</p>
      </div>
      <img src={arrowPng.src} alt="" />
      <div className={styles.item}>
        <img src={getResultPng.src} alt="" />
        <span>第<b>3</b>步：生成视频</span>
        <p>如需要生成准确性，可以根据需要修改提示词</p>
      </div>
    </div>
  );
}
