import "./css.css";
import WaveSong from "../../../../ultis/iconsAnimate";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import Icons from "../../../../ultis/icons";
const { BsFillPlayFill } = Icons;

function ImageItem({
  songId,
  image,
  index,
  pos,
  isRecent,
  handleClickItemMusic,
  style,
  isVip,
}) {
  const imageRef = useRef();
  const { curSongId } = useSelector((state) => state.music);

  const [isHover, setIsHover] = useState(false);

  // Reset isHover khi curSongId thay đổi
  useEffect(() => {
    if (curSongId !== songId) {
      setIsHover(false);
    }
  }, [curSongId, songId]);

  const handledHover = () => {
    setIsHover(true);
    imageRef.current.classList.remove("tw-animate-scale-down-image");
    imageRef.current.classList.add("tw-animate-scale-up-image");
  };

  const handledLeave = () => {
    setIsHover(false);
    imageRef.current.classList.remove("tw-animate-scale-up-image");
    imageRef.current.classList.add("tw-animate-scale-down-image");
  };

  return (
    <div>
      <div
        key={index}
        onMouseEnter={handledHover}
        onMouseLeave={handledLeave}
        className={`tw-rounded-full tw-overflow-hidden tw-border-[1px] tw-sele ${
          isVip ? "tw-border-yellow-400" : "tw-border-pink-400"
        } tw-cursor-pointer group float-${pos.speed}`}
        style={style}
        onClick={handleClickItemMusic}
      >
        {/* Hình ảnh */}
        <img
          ref={imageRef}
          src={image}
          alt={`Bubble ${index + 1}`}
          className={`tw-w-full tw-h-full tw-object-cover `}
        />

        {(isRecent || isHover) && (
          <div className="tw-absolute tw-inset-0 tw-bg-black tw-bg-opacity-40 tw-rounded-lg tw-z-40 tw-flex tw-items-center tw-justify-center tw-gap-2">
            <span
              className={`tw-w-[70px] tw-h-[70px] tw-rounded-full tw-flex tw-items-center tw-justify-center`}
            >
              {isRecent ? (
                <WaveSong  color="white" />
              ) : (
                <BsFillPlayFill size={26} />
              )}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default ImageItem;
