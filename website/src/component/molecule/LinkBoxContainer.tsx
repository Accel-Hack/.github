import React from 'react';
import styles from './LinkBoxContainer.module.css';
import { LinkBoxSize } from './LinkBox';

type Props = {
  size: LinkBoxSize;
  children: React.ReactNode;
};

const LinkBoxContainer: React.FC<Props> = ({ size, children }) => {
  return (
    <div className={`${styles.container} ${styles[`container_${size}`]}`}>
      {children}
    </div>
  );
};

export default LinkBoxContainer;
