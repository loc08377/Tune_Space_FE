import { useRef, useState } from "react";
import "./album.css";
import WaveSong from "../../../../ultis/iconsAnimate";
import icons from "../../../../ultis/icons";

const { BsFillPlayFill } = icons;

function AlbumCard({
  id,
  image,
  nameAlbum,
  nameCreator,
  isCurrentSongPlaying,
  handlClickAlbum,
  handlDetailAlbum,
}) {
  const [isHover, setIsHover] = useState(false);
  const imageRef = useRef();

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
      <div className="music-cardAblum">
        <div
          onMouseEnter={handledHover}
          onMouseLeave={handledLeave}
          className="tw-relative tw-overflow-hidden tw-rounded-lg tw-cursor-pointer mb-3"
        >
          {(isCurrentSongPlaying || isHover) && (
            <div className="tw-absolute tw-inset-0 tw-bg-black tw-bg-opacity-40 tw-rounded-lg tw-z-40 tw-flex tw-items-center tw-justify-center tw-gap-2">
              <span
                onClick={handlClickAlbum}
                className={`tw-w-[60px] tw-h-[60px] tw-border tw-border-white tw-rounded-full tw-flex tw-items-center tw-justify-center`}
              >
                {isCurrentSongPlaying ? (
                  <WaveSong className="tw-w-[26px] tw-h-[26px]" color="white" />
                ) : (
                  <BsFillPlayFill size={40} />
                )}
              </span>
            </div>
          )}

          <img
            ref={imageRef}
            src={image}
            alt="Hình ảnh"
            className="tw-object-cover tw-rounded-[5%] tw-w-56 tw-h-56"
          />
        </div>

        <h5 onClick={handlDetailAlbum} className=" hover:tw-underline tw-cursor-pointer">{nameAlbum}</h5>
        <p className="mb-3">{nameCreator}</p>
      </div>
    </div>
    
  );
}

export default AlbumCard;
