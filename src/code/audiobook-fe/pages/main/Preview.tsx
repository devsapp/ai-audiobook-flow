import { forwardRef, useImperativeHandle, useState } from 'react';
import { Drawer } from 'antd';
import styles from './preview.module.scss';

const Preview = forwardRef((props, ref) => {
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);

  useImperativeHandle(ref, () => ({
    showDetail: (newText:any) => {
      setText(newText);
      setOpen(true);
    },
  }));

  return (
    <Drawer
      width={640}
      title="详情"
      onClose={() => setOpen(false)}
      open={open}
      placement="right"
      classNames={{ header: styles.previewHeader }}
    >
      <div className={styles.textDiv}>{text}</div>
    </Drawer>
  );
});

export default Preview;
