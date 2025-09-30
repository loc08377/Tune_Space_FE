import classNames from "classnames/bind";

import styles from "./iconsAnimate.module.scss";

const cx = classNames.bind(styles);

function WaveSong({ className }) {
  return (
    <div className={cx("block_container", className)}>
      <div className={cx("block")}></div>
      <div className={cx("block")}></div>
      <div className={cx("block")}></div>
      <div className={cx("block")}></div>
    </div>
  );
}

export default WaveSong;
