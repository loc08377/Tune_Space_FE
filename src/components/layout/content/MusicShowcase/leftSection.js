import "./css.css";
import { useChangeMusic } from "../../../../hooks/useChangeMusic";
import { useSelector } from "react-redux";
import Icons from "../../../../ultis/icons";
import WaveSong from "../../../../ultis/iconsAnimate";
import ImageItem from "./imageItem";
import { useMemo } from "react";

const { BsFillPlayFill } = Icons;

export function LeftSection({ data }) {
  const { changeSong, updateListMusicCurrent } = useChangeMusic();
  const { curSongId, isPlaying } = useSelector((state) => state.music);

  const handleClickItemMusic = (item) => {
    updateListMusicCurrent(data);
    changeSong(item.id);
  };

  const sortedData = useMemo(() => {
    if (!data) return [];
    const currentSongIndex = data.findIndex((item) => item.id === curSongId);
    if (currentSongIndex === -1) return data;
    const currentSong = data[currentSongIndex];
    const others = data.filter((_, idx) => idx !== currentSongIndex);
    return [currentSong, ...others];
  }, [data, curSongId]);

  const positions = [
    { type: "main", size: 230 },
    { top: "70px", left: "3px", size: 60 },
    { top: "30px", right: "1px", size: 70 },
    { bottom: "10px", right: "20px", size: 80 },
    { bottom: "30px", left: "20px", size: 50 },
    { bottom: "-5px", left: "150px", size: 60 },
  ];

  return (
    <div className="tw-w-full md:tw-col-span-8 tw-relative tw-flex tw-flex-col md:tw-flex-row tw-bg-white/[0.03] tw-backdrop-blur-sm tw-rounded-3xl tw-p-6 md:tw-p-8 tw-overflow-hidden">
      {/* Bên trái */}
      <div className="tw-z-10 tw-w-full md:tw-w-1/2 tw-space-y-4 tw-mb-6 md:tw-mb-0 tw-mr-14">
        <h1 className="tw-text-3xl md:tw-text-4xl tw-font-extrabold "
          style={{ color: "var(--color_footer)" }}
        >
          Tune Space
        </h1>
        <p
          className="tw-text-sm md:tw-text-base tw-leading-relaxed"
          style={{ color: "var(--color_footer)" }}
        >          Tune Space – Không gian âm nhạc của bạn, nơi mọi giai điệu cất lời và
          kết nối tâm hồn. Khám phá kho nhạc đa dạng, thưởng thức những ca khúc
          yêu thích và lưu giữ những bản nhạc chạm đến trái tim bạn, mọi lúc,
          mọi nơi.
        </p>
       
      </div>

      <div className="tw-relative tw-w-full tw-max-w-xs tw-h-72 tw-mx-auto">
        <div className="tw-relative tw-w-72 tw-h-72 tw-flex tw-items-center tw-justify-center">
          {sortedData.slice(0, positions.length).map((item, index) => {
            const pos = positions[index];
            const style =
              pos.type === "main"
                ? {
                  width: `${pos.size}px`,
                  height: `${pos.size}px`,
                  zIndex: 2,
                  position: "relative",
                }
                : {
                  position: "absolute",
                  top: pos.top,
                  left: pos.left,
                  right: pos.right,
                  bottom: pos.bottom,
                  width: `${pos.size}px`,
                  height: `${pos.size}px`,
                  zIndex: index === positions.length - 1 ? 1 : 3,
                };

            return (
              <ImageItem
                key={index}
                songId={item.id}
                isVip={item.vipSong}
                image={item.avatar}
                index={index}
                pos={pos}
                style={style}
                isRecent={isPlaying && curSongId === item.id}
                handleClickItemMusic={(e) => {
                  e.stopPropagation();
                  handleClickItemMusic(item);
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
