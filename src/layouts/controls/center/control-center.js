import { useSelector, useDispatch } from "react-redux";
import icons from "../../../ultis/icons";
import "./controlCenter.scss";
import * as actions from "../../../store/actions/actionsMusic";
import { memo, useEffect, useRef, useState } from "react";

import UpgradePromptModal from "../../defaultLayout/componentsDefaultLayout/UpgradePromptModal";

import { useAudioContext } from "../../../components/audioElements/audioProvider";
import InputProgress from "./InputProgress/InputProgress";

const {
  MdSkipNext,
  MdSkipPrevious,
  IoIosShuffle,
  BsFillPlayFill,
  BsFillPauseFill,
  PiRepeatLight,
  PiRepeatOnce,
} = icons;

function ControlCenter({ isMoblie, isControlMobile }) {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const dispatch = useDispatch();

  const { isPlaying, shuffle, repeat, autoPlay, volume } = useSelector(
    (state) => state.music
  );

  const { audio, next, prev, isFirstSong, isLastSong, isPlayingAd } =
    useAudioContext();

  useEffect(() => {
    const audioEl = audio.current;
    if (!audioEl?.src) return;

    if (isPlaying && audioEl.paused) {
      audioEl.play().catch((err) => {
        if (err.name !== "AbortError") {
          console.error("Play error:", err);
        }
      });
    } else if (!isPlaying && !audioEl.paused) {
      audioEl.pause();
    }

    return () => {
      if (!audioEl.paused) {
        audioEl.pause();
      }
    };
  }, [isPlaying]);

  useEffect(() => {
    audio.current.volume = volume / 100;
  }, [volume]);

  const handlPlayMusic = () => {
    if (isPlaying) {
      audio.current.pause();
      dispatch(actions.play(false));
    } else {
      audio.current
        .play()
        .then(() => {
          dispatch(actions.play(true));
        })
        .catch((err) => {
          console.error("Error when playing audio:", err);
        });
    }
  };

  const toggleShuffle = () => {
    dispatch(actions.shuffle(!shuffle));
  };

  const toggleRepeat = () => {
    const nextMode = (repeat + 1) % 3;
    dispatch(actions.repeat(nextMode));
  };

  return (
    <>
      <div
        id="a"
        className={` ${
          isControlMobile ? "tw-w-[90%]" : "tw-w-[40%]"
        }   tw-flex-auto tw-flex tw-items-center tw-justify-center tw-gap-1 tw-flex-col tw-select-none`}
      >
        <div className="tw-flex tw-gap-8 tw-items-center tw-justify-center">
          {!isMoblie && (
            <span
              onClick={toggleShuffle}
              className={`tw-cursor-pointer ${
                shuffle ? "tw-text-purple-600" : ""
              }`}
              title="Phát ngẫu nhiên"
            >
              <IoIosShuffle size={30} />
            </span>
          )}

          {!isMoblie && (
            <span
              className={`${
                isFirstSong ? "tw-opacity-50" : "tw-cursor-pointer"
              }`}
              onClick={prev}
            >
              <MdSkipPrevious size={30} />
            </span>
          )}

          <span
            className={`tw-p-2 ${
              isMoblie ? "" : "tw-border tw-border-gray-700 tw-rounded-full"
            }  tw-cursor-pointer tw-hover:text-emerald-500 `}
          >
            {isPlaying ? (
              <BsFillPauseFill
                size={29}
                onClick={!isPlayingAd ? handlPlayMusic : undefined}
                className={
                  isPlayingAd ? "tw-opacity-50 tw-cursor-not-allowed" : ""
                }
              />
            ) : (
              <BsFillPlayFill
                size={29}
                onClick={!isPlayingAd ? handlPlayMusic : undefined}
                className={
                  isPlayingAd ? "tw-opacity-50 tw-cursor-not-allowed" : ""
                }
              />
            )}
          </span>

          {!isMoblie && (
            <span
              className={`${
                isLastSong && !autoPlay && !(repeat === 1)
                  ? "tw-opacity-50"
                  : "tw-cursor-pointer"
              }`}
              onClick={next}
            >
              <MdSkipNext size={30} />
            </span>
          )}

          {!isMoblie && (
            <span
              onClick={toggleRepeat}
              className="tw-cursor-pointer tw-text-purple-600"
              title="Lặp lại tất cả"
            >
              {repeat === 0 && (
                <PiRepeatLight size={29} className="tw-text-purple-100" />
              )}
              {repeat === 1 && (
                <PiRepeatLight size={29} className="tw-text-blue-600" />
              )}
              {repeat === 2 && <PiRepeatOnce size={29} />}
            </span>
          )}
        </div>

        {!isMoblie && <InputProgress max={100} step={1} audioType={true} />}
      </div>

      {showUpgradeModal && (
        <UpgradePromptModal
          isOpen={true}
          onClose={() => setShowUpgradeModal(false)}
        />
      )}
    </>
  );
}

export default memo(ControlCenter);
