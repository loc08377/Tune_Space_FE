import classNames from "classnames/bind";
import { useSelector } from "react-redux";
import React, { useEffect, useRef, useState } from "react";
import moment from "moment/moment";

import useAudio from "../../../../hooks/useAudio";

import styles from "./InputProgress.module.scss";
import UpgradePromptModal from "../../../defaultLayout/componentsDefaultLayout/UpgradePromptModal";

const cx = classNames.bind(styles);

function InputProgress({
  max,
  step,
  min,
  style,
  classes,
  audioType,
  isMobile,
}) {
  const { currentSong } = useSelector((state) => state.music);
  const [secon, setSecon] = useState(0);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const progressRef = useRef();
  const { audio, isPremium, isPlayingAd } = useAudio();
  const intervalId = useRef(null);

  const [valueTime, setValue] = useState(0);

  useEffect(() => {
    if (!audio?.current) return;

    if (isMobile) return;

    intervalId.current = setInterval(() => {
      if (audio.current && !audio.current.paused && !isPlayingAd) {
        const currentTime = audio.current.currentTime;
        const percent = (currentTime / (currentSong?.duration || 1)) * 100;
        setSecon(Math.round(currentTime));
        setValue(percent);
      }
    }, 100);

    return () => clearInterval(intervalId.current);
  }, [audio, currentSong, isMobile, isPlayingAd]);

  const handleTypeInput = (e) => {
    if (!audio?.current || !audioType) return;

    if (isPlayingAd) {
      setShowUpgradeModal(true);
      return;
    }

    const duration = currentSong?.duration || 1;
    let newPercent = Number(e.target.value);
    let newTime = (newPercent / 100) * duration;

    if (!isPremium && currentSong?.vipSong && newTime > 15) {
      newTime = 15;
      newPercent = (15 / duration) * 100;
      setValue(newPercent);
      setShowUpgradeModal(true);
      return;
    }

    setValue(newPercent);
    audio.current.currentTime = newTime;
  };

  const setBackgroundSizes = () => {
    return {
      ...style,
      backgroundSize: `${((valueTime || 0) * 100) / max}% 100%`,
    };
  };

  const showVipMarker = !isPremium && currentSong?.vipSong;

  return (
    <div className="tw-w-full tw-flex tw-items-center tw-justify-center tw-gap-3 tw-text-xs">
      <span>{moment.utc(secon * 1000).format("mm:ss")}</span>

      <input
        type="range"
        value={valueTime || 0}
        max={max}
        min={min}
        step={step}
        onInput={handleTypeInput}
        style={{
          ...setBackgroundSizes(),
          "--marker-position": showVipMarker
            ? `${(15 / (currentSong?.duration || 1)) * 100}%`
            : "0%",
        }}
        className={cx("progress_input", classes, {
          "vip-marker": showVipMarker,
        })}
        ref={progressRef}
      />

      <span>{moment.utc(currentSong?.duration * 1000).format("mm:ss")}</span>
      {showUpgradeModal && (
        <UpgradePromptModal
          isOpen={true}
          onClose={() => setShowUpgradeModal(false)}
        />
      )}
    </div>
  );
}

export default React.memo(InputProgress);
