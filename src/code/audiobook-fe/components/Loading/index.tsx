
import loadingGif from '@/assets/images/loading.gif';
import styles from './index.module.scss';

export default function Loading() {
  return (
    <div className={styles.loading}>
      <video src='https://help-static-aliyun-doc.aliyuncs.com/res/ai-audiobook-flow/videos/loading.mp4' autoPlay muted loop />
      <div>
        <img src={loadingGif.src} />
        <span>AI智能生成中，请等待</span>
      </div>
    </div>
  );
}

