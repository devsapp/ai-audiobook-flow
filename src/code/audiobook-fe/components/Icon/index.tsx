import { HTMLAttributes } from 'react';

import styles from './index.module.scss';

interface IconProps extends HTMLAttributes<HTMLOrSVGElement> {
  type: string;
}

export default ({
  type,
  className,
  ...props
}: IconProps) => {
  return (
    <i
      className={`
        iconfont
        icon-${type} 
        ${styles.icon}
        ${className ? className : ''} 
      `}
      {...props}
    />
  );
};
