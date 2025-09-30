import { useRef, useState } from "react";
import WaveSong from "../../../../ultis/iconsAnimate";
import icons from "../../../../ultis/icons";
import "./playList.css";
import RequestApi from "../../../../service/requestAPI/requestAPI";
import { toast } from "react-toastify";
const { BsFillPlayFill, RiDeleteBin5Line, AiOutlineEllipsis } = icons;

function PLayListCart({
  id,
  image,
  nameAlbum,
  nameCreator,
  isCurrentSongPlaying,
  handlDetailPlaylist,
  handlClickPlaylist,
  onDeleteSuccess,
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

  // xóa playlist
  const handleDeletePlaylist = async (id) => {
    try {
      const postPlaylist = await RequestApi({
        pathParams: `/playlist/delete/${id}`,
        methodParams: "delete",
      });

      if (postPlaylist.status === 0) {
        toast.success("Đã xóa playlist thành công");
        if (typeof onDeleteSuccess === "function") {
          onDeleteSuccess(id);
        }
      }
    } catch (error) {
      console.error("Error adding song to playlist:", error);
    }
  };

  return (
    <div>
      <div className="tw-w-64">
        <div
          onMouseEnter={handledHover}
          onMouseLeave={handledLeave}
          className="tw-relative tw-overflow-hidden tw-rounded-lg tw-cursor-pointer mb-3"
        >
          {(isCurrentSongPlaying || isHover) && (
            <div className="tw-absolute tw-inset-0 tw-bg-black tw-bg-opacity-40 tw-rounded-lg tw-z-40 tw-flex tw-items-center tw-justify-around tw-gap-4 px-6">
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeletePlaylist(id);
                }}
                className="tw-w-[60px] tw-h-[60px]  tw-flex tw-items-center tw-justify-center tw-cursor-pointer"
              >
                <RiDeleteBin5Line size={26} color="white" />
              </span>

              <span
                onClick={handlClickPlaylist}
                className="tw-w-[60px] tw-h-[60px] tw-border tw-border-white tw-rounded-full tw-flex tw-items-center tw-justify-center tw-cursor-pointer"
              >
                {isCurrentSongPlaying ? (
                  <WaveSong className="tw-w-[26px] tw-h-[26px]" color="white" />
                ) : (
                  <BsFillPlayFill size={26} color="white" />
                )}
              </span>

              <span
                onClick={() => console.log("Icon 3 clicked")}
                className="tw-w-[60px] tw-h-[60px] tw-flex tw-items-center tw-justify-center tw-cursor-pointer"
              >
                <AiOutlineEllipsis size={40} color="white" />
              </span>
            </div>
          )}

          <img
            ref={imageRef}
            src={image}
            alt="Hình ảnh"
            className="tw-object-cover tw-rounded-[5%] tw-h-64"
          />
        </div>

        <h5
          onClick={handlDetailPlaylist}
          className="hover:tw-underline tw-cursor-pointer"
        >
          {nameAlbum}
        </h5>
        <p className="mb-3">{nameCreator}</p>
      </div>
    </div>
  );
}

export default PLayListCart;
