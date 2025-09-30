import { useEffect, useState } from "react";
import MediaInforCard from "../../MediaInfoCard/mediaInforCard";
import SongList from "../../SongList/songList";
import "./layoutDetail.css";
import { useSelector } from "react-redux";
import playListImageDefault from "../../../assets/images/playListDefault.jpg";
import { Helmet } from "react-helmet";
import { deletePlaylistItems, fetchPlaylistItemByMusicAndPlaylist, fetchMusicByPlaylist } from "../../../service/api/apiService";
import eventBus from "../../../ultis/evnetBus";
import { toast } from "react-toastify";


function LayoutDetail({
  data,
  status,
  single,
  history,
  isDeleteMode,
  selectedItems,
  onCheckboxChange,
  onSelectAll,
  isAlbum,
  isPlaylist,
  recomed,
}) {
  const { curSongId } = useSelector((state) => state.music);
  const [mediaInfo, setMediaInfo] = useState({});
  const [dataAlbum, setDataAlbum] = useState({});
  const [dataPlaylist, setDataPlaylist] = useState({});
  const [selectedSongs, setSelectedSongs] = useState([]);

  useEffect(() => {
    if (single && isAlbum) {
      // Album
      const convertedData = {
        id: data.id,
        avatar: data.coverImage,
        name: data.name,
        createDate: null,
        nameArtistSong: data.nameCreator,
        view: null,
      };
      setMediaInfo(convertedData);
      setDataAlbum(data);
    } else if (single && isPlaylist) {
      // Playlist
      const convertedData = {
        id: data.id,
        avatar: data.coverImage || playListImageDefault,
        name: data.playlistName,
        createDate: null,
        nameArtistSong: data.nameCreator,
        view: null,
      };

      setMediaInfo(convertedData);
      setDataPlaylist(data);
    } else if (!single) {
      // List bài hát
      const currentSong = data.find((item) => item.id === curSongId) || data[0];
      setMediaInfo(currentSong);
    } else {
      // Single bài hát
      setMediaInfo(data);
    }
  }, [curSongId, data, isAlbum, isPlaylist, single]);

  const handleCheckboxChange = (songId) => {
    setSelectedSongs(
      (prev) =>
        prev.includes(songId)
          ? prev.filter((id) => id !== songId) // bỏ chọn
          : [...prev, songId] // thêm chọn
    );

  };

  useEffect(() => {
  }, [selectedSongs]);



  // 1. Lấy playlistItemId từ selectedSongs
  const getPlaylistItemIds = async () => {
    let playlistItemIds = [];
    for (const songId of selectedSongs) {
      const items = await fetchPlaylistItemByMusicAndPlaylist(songId, dataPlaylist.playlistId);
      if (items.length > 0) {
        const ids = items.map(item => item.id);
        playlistItemIds.push(...ids);
      }
    }
    return playlistItemIds;
  };

  // 2. Xóa playlistItem theo id
  const deletePlaylistItemsByIds = async (ids) => {
    for (const id of ids) {
      const res = await deletePlaylistItems(id);
      if (!(res?.status === 0 && res.data === true)) {
        throw new Error("Xóa không thành công với một hoặc nhiều bài hát.");
      }
    }
  };

  const handleDeleteSelected = async () => {
    const songsToDelete = [...selectedSongs];

    if (songsToDelete.length === 0 || !dataPlaylist?.playlistId) {
      return;
    }

    try {
      const playlistItemIds = await getPlaylistItemIds();

      if (playlistItemIds.length === 0) {
        // alert("Không tìm thấy bài hát để xóa.");
        return;
      }

      await deletePlaylistItemsByIds(playlistItemIds);
      toast.success("Xóa thành công!");
      setSelectedSongs([]);
      // Lấy danh sách mới từ server
      const updatedPlaylist = await fetchMusicByPlaylist(dataPlaylist.playlistId);

      console.log("playlisssssssssssssssssssssssss mới", updatedPlaylist.data);

      setDataPlaylist(updatedPlaylist.data);
      eventBus.dispatchEvent(new CustomEvent("playlist-refetch", {
        detail: updatedPlaylist.data 
      }));
    } catch (error) {
      console.error("Lỗi khi xóa:", error);
      // alert(error.message || "Có lỗi xảy ra khi xóa bài hát.");
    }
  };



  return (
    <div className={`mt-${status ? "" : ""} container-fluid `}>
      
      <div className="mt-2">
        <div className="row mb-5">
         

          {mediaInfo && (
            <div className="col-lg-3 col-md-4 col-12 d-flex flex-column align-items-center text-center mb-4 mb-md-0 select-none ">
              {!status && (
                <MediaInforCard
                  dataSongs={data}
                  isPlaylist={isPlaylist}
                  key={mediaInfo.id}
                  image={mediaInfo.avatar}
                  title={mediaInfo.name}
                  createDate={mediaInfo.createDate}
                  nameArtist={mediaInfo.nameArtistSong}
                  view={mediaInfo.view}
                />
              )}
            </div>
          )}



          <div className="col-lg-9 col-md-8 col-12 song-list-scrollable text-color-song-list">
             {selectedSongs.length > 0 && (
            <div className="tw-flex tw-items-center tw-bg-transparent tw-p-2 tw-rounded-md tw-mb-2 tw-mt-2 ">
              {/* số lượng */}
              <span className="tw-flex tw-items-center tw-justify-center tw-w-6 tw-h-6 tw-rounded-full tw-border tw-border-white tw-text-white tw-text-sm mr-2 tw-me-3">
                {selectedSongs.length}
              </span>

              {/* nút xóa */}
              <button
                onClick={handleDeleteSelected}
                className="tw-bg-red-500 hover:tw-bg-red-600 tw-text-white tw-border tw-border-white tw-text-xs tw-px-3 tw-py-1 tw-rounded-2xl mr-2 tw-me-3"
              >
                Xóa bài hát khỏi playList
              </button>
            </div>
          )}

            {single ? (
              isAlbum ? (
                dataAlbum && Object.keys(dataAlbum).length > 0 ? (
                  <SongList albumSongs={dataAlbum} />
                ) : (
                  <div>Đang tải danh sách bài hát...</div>
                )
              ) : isPlaylist ? (
                dataPlaylist && Object.keys(dataPlaylist).length > 0 ? (
                  <SongList
                    playlistSongs={dataPlaylist}
                    isPlaylist={isPlaylist}
                    recomendSongToPlaylist={recomed}
                    // isDeleteMode={isDeleteMode}
                    selectedSongs={selectedSongs}
                    onCheckboxChange={handleCheckboxChange}
                  />
                ) : (
                  <div>Đang tải danh sách bài hát...</div>
                )
              ) : (
                <SongList singleSong={data} />
              )
            ) : (
              <SongList
                dataSongs={data}
                history={history}
                isDeleteMode={isDeleteMode}
                selectedItems={selectedItems}
                onCheckboxChange={onCheckboxChange}
                onSelectAll={onSelectAll}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LayoutDetail;
