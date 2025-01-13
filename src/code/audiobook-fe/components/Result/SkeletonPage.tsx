import { Skeleton } from 'antd';
import styles from './SkeletonPage.module.scss';

const SkeletonPage = ({ stepNum }: any) => {
    return (
        <div className={styles.container}>
            <Skeleton active className={styles.videoSkeleton}></Skeleton>
            {stepNum === 1 && <div className={styles.text}>当前流程合成音频过程大约需要30秒，请耐心等待~</div>}
            {stepNum === 2 && <div className={styles.text}>当前流程生成视频大约需要2-5分钟，请耐心等待~</div>}
            <div className={styles.contentSkeleton}>
                <Skeleton.Node active />
                <Skeleton active></Skeleton>
            </div>
        </div>
    );
};

export default SkeletonPage;