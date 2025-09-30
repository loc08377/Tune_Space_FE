import { useEffect, useRef, useState } from "react";
import PlayListCart from "../../../../layout/componentLayout/MyPlayList/playListCart";
import "./playList.scss";
import { fetchPlaylist } from "../../../../../service/api/apiService";
import playListImageDefault from "../../../../../assets/images/playListDefault.jpg";
import { useNavigate } from "react-router-dom";
import NewPlaylistModal from "./newPlaylistModal";
import RequestApi from "../../../../../service/requestAPI/requestAPI";
import { useChangeMusic } from "../../../../../hooks/useChangeMusic";
import { useSelector } from "react-redux";

function PlayList() {
  const [showModal, setShowModal] = useState(false);
  const [playlistName, setPlaylistName] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [showButtonViewAll, setShowButtonViewAll] = useState(false);
  const { curSongId, isPlaying } = useSelector((state) => state.music);

  const [playList, setPlayList] = useState([]);

  const navigate = useNavigate();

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

  useEffect(() => {
    const fetchDataPlayList = async () => {
      const dataPlayList = await fetchPlaylist();
      setPlayList(dataPlayList.data);
    };

    fetchDataPlayList();
  }, [refreshKey]);

  const handleShowAll = () => {
    setShowAll((prev) => !prev);
    setRefreshKey((prev) => prev + 1);
  };

  const handlDetailsPlaylist = (idPlaylist) => {
    navigate(`/playlist/${idPlaylist}`);
  };

  useEffect(() => {
    document.body.style.overflow = showModal ? "hidden" : "auto";
  }, [showModal]);

  return (
    <>
      <div className="container mt-5">
        {/* Tiêu đề */}
        <div className="mb-4">
          <h3 className="fw-bold text-white">Playlist của bạn</h3>
          <hr className="border-light opacity-50" />
        </div>

        <div className="tw-grid tw-grid-cols-4 tw-gap-6 tw-text-color-card-playlist">
          <div className="playlist-item">
            <div
              onClick={() => setShowModal(true)}
              className="tw-w-full tw-h-full tw-flex tw-flex-col tw-items-center tw-justify-center tw-rounded-xl tw-border-2 tw-border-dashed tw-border-white/30 tw-cursor-pointer"
            >
              <i className="fas fa-plus-circle tw-text-4xl"></i>
              <p className="tw-mt-2">Tạo playlist mới</p>
            </div>
          </div>

          {playList.slice(0, 3).map((item) => (
            <div key={item.playlistId} className="tw-w-full">
              <PlayListCart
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
                isCurrentSongPlaying={
                  isPlaying && item.ids?.includes(curSongId)
                }
              />
            </div>
          ))}

          {playList.slice(3).map((item) => (
            <div key={item.playlistId} className="tw-w-full">
              <PlayListCart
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
                isCurrentSongPlaying={
                  isPlaying && item.ids?.includes(curSongId)
                }
              />
            </div>
          ))}

          {showButtonViewAll && (
            <div
              onClick={handleShowAll}
              className="tw-flex tw-flex-col tw-items-center tw-justify-center tw-min-h-[220px] tw-rounded-xl tw-border tw-border-white/30 tw-cursor-pointer"
            >
              {showAll ? (
                <i className="fas fa-arrow-left" />
              ) : (
                <i className="fas fa-arrow-right" />
              )}
              <p className="tw-mt-2">{showAll ? "Thu gọn" : "Xem tất cả"}</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      <NewPlaylistModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        playlistName={playlistName}
        setPlaylistName={setPlaylistName}
        onSuccess={() => setRefreshKey((prev) => prev + 1)}
      />
    </>
  );
}

export default PlayList;
