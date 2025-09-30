import PLayListCart from "./playListCart";
import { useEffect, useRef } from "react";
import { fetchPlaylist } from "../../../../service/api/apiService";
import { useState } from "react";
import playListImageDefault from "../../../../assets/images/playListDefault.jpg";
import { useNavigate } from "react-router-dom";
import RequestApi from "../../../../service/requestAPI/requestAPI";
import { useChangeMusic } from "../../../../hooks/useChangeMusic";
import { useSelector } from "react-redux";
function RowPlayList() {
  const [playList, setPlayList] = useState([]);
  const navigate = useNavigate();
  const { curSongId, isPlaying } = useSelector((state) => state.music);

  useEffect(() => {
    const fetchDataPlayList = async () => {
      const dataPlayList = await fetchPlaylist();
      setPlayList(dataPlayList.data);
    };

    fetchDataPlayList();
  }, []);

  const { changeSong, updateListMusicCurrent } = useChangeMusic();

  const lastPlaylistId = useRef(null);
  const currentList = useRef([]);

  const handlClickAlbum = (idPlaylist) => {
    const fetchData = async () => {
      try {
        const response = await RequestApi({
          pathParams: `/playlist/${idPlaylist}`,
        });

        updateListMusicCurrent(response.data.songs);
        currentList.current = response.data.songs;
        lastPlaylistId.current = idPlaylist;

        if (response.data.songs.length > 0) {
          changeSong(response.data.songs[0].id);
        }
      } catch (error) {
        console.error("Lỗi khi gọi API RecommendUser:", error);
      }
    };

    if (
      idPlaylist === lastPlaylistId.current &&
      currentList.current.length > 0
    ) {
      changeSong(currentList.current[0].id);
    } else {
      fetchData();
    }
  };

  const handlDetailsPlaylist = (idPlaylist) => {
    navigate(`/playlist/${idPlaylist}`);
  };

  return (
    <>
      <div className="tw-grid tw-grid-cols-2 sm:tw-grid-cols-2 md:tw-grid-cols-3 lg:tw-grid-cols-4 xl:tw-grid-cols-5">
        {playList.map((item, index) => (
          <PLayListCart
            key={item.playlistId}
            id={item.playlistId}
            image={item.coverImage || playListImageDefault}
            nameAlbum={item.playlistName}
            nameCreator={item.nameCreator}
            handlDetailPlaylist={(e) => {
              e.stopPropagation();
              handlDetailsPlaylist(item.playlistId);
            }}
            handlClickPlaylist={(e) => {
              e.stopPropagation();
              handlClickAlbum(item.playlistId);
            }}
            onDeleteSuccess={(deletedId) => {
              setPlayList((prev) =>
                prev.filter((p) => p.playlistId !== deletedId)
              );
            }}
            isCurrentSongPlaying={isPlaying && item.ids?.includes(curSongId)}
          />
        ))}
      </div>
    </>
  );
}

export default RowPlayList;
