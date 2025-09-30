import icons from "../../../ultis/icons";
import { memo, useEffect, useRef, useState } from "react";
import WaveSong from "../../../ultis/iconsAnimate";
import { useSelector } from "react-redux";

const { BsFillPlayFill } = icons;

function CartCarousell({
  avatar,
  name,
  nameArtistSong,
  viewCount,
  index,
  createdAt,
  isCurrentSongPlaying,
  handlClickMusic,
  songId,
  songVip,
}) {
  const [isHover, setIsHover] = useState(false);
  const imageRef = useRef();
  const { curSongId } = useSelector((state) => state.music);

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
        className={`tw-rounded-lg tw-p-3 tw-flex tw-items-center tw-w-full tw-max-w-full  tw-gap-4 tw-shadow-lg seller-a ${
          songVip ? "seller-a-vip" : ""
        }`}
      >
        <div
          onMouseEnter={handledHover}
          onMouseLeave={handledLeave}
          className="tw-relative tw-overflow-hidden tw-rounded-lg tw-cursor-pointer"
        >
          {(isCurrentSongPlaying || isHover) && (
            <div className="tw-absolute tw-inset-0 tw-bg-black tw-bg-opacity-40 tw-rounded-lg tw-z-40 tw-flex tw-items-center tw-justify-center tw-gap-2">
              <span
                onClick={handlClickMusic}
                className={`tw-w-[50px] tw-h-[50px] tw-border tw-border-white tw-rounded-full tw-flex tw-items-center tw-justify-center`}
              >
                {isCurrentSongPlaying ? (
                  <WaveSong color="white" />
                ) : (
                  <BsFillPlayFill size={26} />
                )}
              </span>
            </div>
          )}

          <img
            ref={imageRef}
            src={avatar}
            alt={name}
            className="tw-w-20 tw-h-20 sm:tw-w-24 sm:tw-h-24 md:tw-w-28 md:tw-h-28 tw-rounded-md tw-object-cover tw-aspect-square"
          />
        </div>

        <div className="tw-flex tw-flex-col tw-justify-between tw-flex-grow">
          <div>
            <h3 className="tw-font-semibold tw-text-sm sm:tw-text-base tw-mb-0 tw-truncate text-color-carouse">
              {name}
            </h3>
            <p className="tw-text-xs sm:tw-text-sm tw-mb-0 tw-truncate"
                      style={{ color: "var(--color_footer)" }}

            >
              {nameArtistSong}
            </p>
            <p className="tw-text-xs sm:tw-text-sm tw-opacity-60 tw-mb-0">
              Lượt nghe:{" "}
              <span className="tw-text-white tw-font-medium">100</span>
            </p>
          </div>

          <div className="tw-flex tw-justify-between tw-items-end tw-mt-1">
            <span
              className="tw-text-4xl sm:tw-text-5xl tw-font-bold tw-text-transparent text-color-carouse"
              style={{ WebkitTextStroke: "1.5px #7c6f90" }}
            >
              #{index + 1}
            </span>
            <span className="tw-text-xs sm:tw-text-sm tw-text-gray-400">
              {createdAt}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(CartCarousell);
