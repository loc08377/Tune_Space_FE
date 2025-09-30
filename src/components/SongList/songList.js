import SongItem from "../card/songItem/songItem";
import InfoMusic from "../inforMusic/inforMusic";
import "./songList.css";
import { useChangeMusic } from "../../hooks/useChangeMusic";
import { useLocation, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  fetchMusicByPlaylist,
  fetchRecommendPlaylist,
} from "../../service/api/apiService";
import eventBus from "../../ultis/evnetBus";
import Icons from "../../ultis/icons";

const { RiSubtractFill } = Icons;

function SongList({
  dataSongs,
  singleSong,
  history,
  isDeleteMode,
  selectedSongs,
  onCheckboxChange,
  onSelectAll,
  albumSongs,
  library,
  playlistSongs,
  isPlaylist,
  recomendSongToPlaylist,
  isRankSong,
}) {
  const { changeSong, updateListMusicCurrent } = useChangeMusic();
  const [dataRecommendMyPlaylist, setDataRecommendMyPlaylist] = useState();
  const { id } = useParams();

  const { pathname } = useLocation();
  const isLibraryPath = pathname.startsWith("/user-profile/library") || /^\/playlist\/\d+$/.test(pathname) 

console.log("iddddddddddddddddddddddd", id);


  const [songs, setSongs] = useState(
    () =>
      albumSongs?.songs ||
      albumSongs?.listSong ||
      playlistSongs?.songs ||
      (singleSong ? [singleSong] : dataSongs) ||
      []
  );

  useEffect(() => {
    const fetData = async () => {
      const ids = songs?.map((song) => song.id);
      const recommend = await fetchRecommendPlaylist(ids);
      setDataRecommendMyPlaylist(recommend);
    };

    if (isPlaylist) {
      fetData();
    }

    return () => {
      eventBus.removeEventListener("delete-item-Recommen", fetData);
    };
  }, [songs]);

  useEffect(() => {
    const refetch = () => {
      const fetData = async () => {
        const data = await fetchMusicByPlaylist(id);
        setSongs(data.data.songs);
      };

      fetData();
    };
    eventBus.addEventListener("playlist-updated", refetch);
    return () => {
      eventBus.removeEventListener("playlist-updated", refetch);
    };
  }, []);

  useEffect(() => {
  const handleRefetchPlaylist = (e) => {
    const newData = e.detail; 
    if (newData) {
      setSongs(newData.songs || []);
    } else {
      const fetchData = async () => {
        const data = await fetchMusicByPlaylist(id);
        setSongs(data.data.songs);
      };
      fetchData();
    }
  };


  eventBus.addEventListener("playlist-refetch", handleRefetchPlaylist);

  return () => {
    eventBus.removeEventListener("playlist-refetch", handleRefetchPlaylist);
  };
}, [id]);

  const countSong = songs.length;

  const allSelected =
    isDeleteMode &&
    selectedSongs &&
    songs.length > 0 &&
    songs.every((song) => selectedSongs.includes(history ? song.id : song.id));

  const handlClickItemMuisc = (item) => {
    if (!isDeleteMode) {
      updateListMusicCurrent(songs);
      changeSong(item.id);
    }
  };

  return (
    <div>
      <div className="row song-header align-items-center">
        <div className="col-6 text-start">Bài hát</div>
        <div className="col-4">Album</div>
        <div className="col-2 text-end">
          {isDeleteMode && selectedSongs && onCheckboxChange && onSelectAll && (
            <input
              type="checkbox"
              checked={allSelected}
              onChange={(e) => onSelectAll(e.target.checked)}
              onClick={(e) => e.stopPropagation()}
            />
          )}
          {!isDeleteMode && "Thời gian"}
        </div>
      </div>
      {songs.length === 0 ? (
        <div className="tw-w-full tw-text-center tw-py-6 tw-text-gray-500 tw-text-lg">
          Danh sách bài nhạc trống
        </div>
      ) : (
        songs.map((song, index) => (
          <SongItem
            isRankSong={isRankSong}
            index={index}
            key={song.id}
            image={song.avatar}
            songId={song.id}
            title={song.name}
            duration={song.duration}
            nameArtist={song.nameArtistSong || song.artist}
            album={albumSongs?.name || "Single"}
            historyCreateDate={song.historyCreateDate || ""}
            onClick={(e) => {
              e.stopPropagation();
              handlClickItemMuisc(song);
            }}
            isSelected={selectedSongs && selectedSongs.includes(song.id)}
            onCheckboxChange={() => onCheckboxChange(song.id)}
            library={isLibraryPath}
          />
        ))
      )}

      {!history && <InfoMusic countSong={countSong} />}

      {isPlaylist  && (
        <>
          <div className="tw-flex tw-flex-col color_sider_bar_right-content tw-px-2 tw-pb-[3px] tw-mt-10">
            <span className="tw-text-sm tw-font-bold text-color-siderBarRight">
              Bài hát gợi ý
            </span>
            <span className="tw-opacity-70 tw-text-xs text-color-siderBarRight">
              {songs.length === 0
                ? "Dựa trên lịch sử nghe gần đây"
                : "Dựa trên các bài hát trong playlist này của bạn"}
            </span>
          </div>
          {(songs.length === 0
            ? recomendSongToPlaylist
            : dataRecommendMyPlaylist
          )?.map((song) => (
            <SongItem
              key={song.id}
              image={song.avatar}
              songId={song.id}
              title={song.name}
              duration={song.duration}
              nameArtist={song.nameArtistSong || song.artist}
              album={albumSongs?.name || "Single"}
              historyCreateDate={song.historyCreateDate || ""}
              onClick={(e) => {
                e.stopPropagation();
                handlClickItemMuisc(song);
              }}
              isSelected={selectedSongs && selectedSongs.includes(song.id)}
              onCheckboxChange={() => onCheckboxChange(song.id)}
              library={isLibraryPath}
              addPlayList={true}
            />
          ))}
        </>
      )}
    </div>
  );
}

export default SongList;
