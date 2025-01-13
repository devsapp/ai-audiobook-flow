import styles from './index.module.scss';
import logo from '@/assets/images/logo.png';
import avatar from '@/assets/images/avatar.png';

export default function BaseLayout({ title, children }: { title: string, children: any }) {
  return (
    <div className={styles.main}>
      <div className={styles.top}>
        <div className={styles.topLeft}>
          <img src={logo.src} alt="logo" />
          <h1>{title}</h1>
        </div>

        <div className={styles.topRight}>
          <img src={avatar.src} alt="avatar" />
        </div>
      </div>

      <div className={styles.fullContent}>
        <div className={styles.content}>
          {children}
        </div>
      </div>
    </div>
  );
}
