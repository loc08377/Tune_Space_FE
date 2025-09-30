import { useEffect, useRef } from "react";
import SongItem from "../card/songItem/songItem";

const SongListBlock = ({
  title,
  subtitle,
  items,
  currentSongId,
  onItemClick,
  library,
  isDeleteMode,
  selectedSongs,
  onCheckboxChange,
  isMobile,
  isRankSong
}) => {
  const itemRefs = useRef({});

  useEffect(() => {
    if (isMobile) return;
    if (itemRefs.current[currentSongId]) {
      itemRefs.current[currentSongId].scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setTimeout(() => {
      window.scrollBy({ top: 100, behavior: "smooth" });
    }, 300);
  }, [currentSongId]);

  return (
    <>
      <div className="tw-flex tw-flex-col color_sider_bar_right-content tw-px-2 tw-pb-[3px]">
        <span className="tw-text-sm tw-font-bold text-color-siderBarRight">
          {title}
        </span>
        <span className="tw-opacity-70 tw-text-xs text-color-siderBarRight">
          {subtitle}
        </span>
      </div>

      {items.map((item, index) => (
        <div
          className="mt-2"
          key={item.id}
          ref={(el) => (itemRefs.current[item.id] = el)}
        >
          <SongItem
            isRankSong={isRankSong}
            index={index}
            key={item.id}
            image={item.avatar}
            songId={item.id}
            title={item.name}
            duration={item.duration}
            nameArtist={item.nameArtistSong || item.artist}
            album={item.album || "Single"}
            historyCreateDate={item.historyCreateDate || ""}
            check={true}
            onClick={(e) => {
              e.stopPropagation();
              onItemClick(item);
            }}
            className={
              item.id === currentSongId
                ? "bg-activate-siderBarRight rounded-lg"
                : ""
            }
            library={library}
            isDeleteMode={isDeleteMode}
            isSelected={selectedSongs && selectedSongs.includes(item.id)}
            onCheckboxChange={() => onCheckboxChange(item.id)}
          />
        </div>
      ))}
    </>
  );
};
export default SongListBlock;
