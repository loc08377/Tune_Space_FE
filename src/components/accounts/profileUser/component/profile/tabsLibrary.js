import { useEffect, useState } from "react";
import {
  fetchFavoriteUser,
  fetchHistory,
} from "../../../../../service/api/apiService";
import SongListBlock from "../../../../SongListBlock/songListBlock";
import { useSelector } from "react-redux";
import { useChangeMusic } from "../../../../../hooks/useChangeMusic";
import { getCookie } from "../../../../../ultis/authUntil";
import SongList from "../../../../SongList/songList";

import { FaEllipsisH } from "react-icons/fa";
import Tippy from "@tippyjs/react";
import "tippy.js/dist/tippy.css";
import RequestApi from "../../../../../service/requestAPI/requestAPI";
import { toast } from "react-toastify";
import {getUserInfoFromCookie} from "../../../../../ultis/authUntil";

function TabLibrary() {
  const [activeTab, setActiveTab] = useState("favorite");
  const token = getCookie("token");

  const [favorite, setFavorite] = useState([]);
  const [history, setHistory] = useState(null);

  const [loading, setLoading] = useState(false);
  const { curSongId } = useSelector((state) => state.music);
  const { changeSong, updateListMusicCurrent } = useChangeMusic();

  const [isDeleteMode, setIsDeleteMode] = useState(false);

  const [selectedSongs, setSelectedSongs] = useState([]); // lưu các songId đã chọn

  const [showPlaylistModal, setShowPlaylistModal] = useState(false);

  const userId = getUserInfoFromCookie();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (activeTab === "favorite") {
          const fetDataFavorite = await fetchFavoriteUser();
          setFavorite(fetDataFavorite);
          setHistory(null);
        } else {
          const fetDataHistory = await fetchHistory();
          setHistory(fetDataHistory);
          setFavorite(null);
        }
      } catch (error) {
        console.error("Lỗi khi lấy dữ liệu:", error);
        setFavorite(null);
        setHistory(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [activeTab]);

  const handleClickItemMusic = (song, check) => {
    updateListMusicCurrent(check === 0 ? favorite : history);
    changeSong(song.id);
  };

  const tabs = [
    { id: "favorite", label: "Danh sách yêu thích" },
    { id: "history", label: "Lịch sử" },
  ];

  const handleCheckboxChange = (songId) => {
    setSelectedSongs(
      (prev) =>
        prev.includes(songId)
          ? prev.filter((id) => id !== songId) // bỏ chọn
          : [...prev, songId] // thêm chọn
    );
  };

  // xóa yêu thích 
  const handlRemoveToFavorite = async (songId) => {
    try {
      const postFavriote = await RequestApi({
        pathParams: `user/favorite/delete/${songId}`,
        methodParams: "delete",
      });

      if (postFavriote.status === 0) {
        toast.success("Bài hát đã được xóa khỏi danh sách yêu thích");
      }
    } catch (error) {
      console.error("Error adding song to playlist:", error);
    }
  };

  // xóa lịch sử
  const handlRemoveToHistory = async (songId) => {
  try {
    const postHistory = await RequestApi({
      pathParams: `user/history/delete/${userId.id}`, 
      methodParams: "post",
      dataParams: {
        songIds: [songId]   
      }
    });

   if (postHistory.data) {
        toast.success("Bài hát đã được xóa khỏi lịch sử");
      } else {
        toast.warning("API trả về false, không xóa được!");
      }
  } catch (error) {
    console.error("Error deleting song from history:", error);
  }
};

  const handleDeleteSelected = async () => {
    try {
      if (activeTab === "favorite") {
        for (const songId of selectedSongs) {
          await handlRemoveToFavorite(songId);
        }

        // cập nhật lại state sau khi xóa
        setFavorite((prev) =>
          prev.filter((song) => !selectedSongs.includes(song.id))
        );
      } else {
        // xử lý xóa history 
         for (const songId of selectedSongs) {
          await handlRemoveToHistory(songId);
        }
        setHistory((prev) =>
          prev.filter((song) => !selectedSongs.includes(song.id))
        );
      }

      // reset lại trạng thái
      setSelectedSongs([]);
      setIsDeleteMode(false);
    } catch (error) {
      console.error("Lỗi khi xóa:", error);
      toast.error("Xóa thất bại, thử lại sau!");
    }
  };


  return (
    <div>
      <div className=" tw-h-full tw-overflow-y-auto">
        <div className="tw-flex tw-flex-col tw-text-xs tw-w-full">
          <div className="tw-flex tw-flex-col tw-text-xs tw-w-full">
            <div>
              <ul
                className="tw-flex tw-flex-wrap -tw-mb-px tw-text-sm tw-font-semibold tw-text-center"
                role="tablist"
              >
                {tabs.map((tab) => (
                  <li key={tab.id} className="tw-me-2" role="presentation">
                    <button
                      onClick={() => setActiveTab(tab.id)}
                      className={`tw-inline-block tw-pb-3 tw-px-3 tw-rounded-t-lg tw-transition tw-duration-300
                          ${activeTab === tab.id
                          ? "tw-border-b-2 tw-border-purple-600 tw-text-white"
                          : "tw-border-b-2 tw-border-transparent tw-text-gray-300 hover:tw-text-white dark:tw-text-gray-400 hover:dark:tw-text-white"
                        }
                        `}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      aria-controls={`${tab.id}-tab`}
                      id={`${tab.id}-styled-tab`}
                    >
                      {tab.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {selectedSongs.length > 0 && (
            <div className="tw-flex tw-items-center tw-bg-transparent tw-p-2 tw-rounded-md tw-mb-2 tw-mt-2">
              {/* số lượng */}
              <span className="tw-flex tw-items-center tw-justify-center tw-w-6 tw-h-6 tw-rounded-full tw-border tw-border-white tw-text-white tw-text-sm mr-2 tw-me-3">
                {selectedSongs.length}
              </span>

              {/* nút xóa */}
              <button
                onClick={handleDeleteSelected}
                className="tw-bg-red-500 hover:tw-bg-red-600 tw-text-white tw-border tw-border-white tw-text-xs tw-px-3 tw-py-1 tw-rounded-2xl mr-2 tw-me-3"
              >
                {activeTab === "favorite" ? "Xóa khỏi yêu thích" : "Xóa khỏi lịch sử"}
              </button>

              {/* nút 3 chấm mở modal playlist */}
              <Tippy content="Mở playlist">
                <button
                  onClick={() => setShowPlaylistModal(true)}
                  className="tw-flex tw-items-center tw-justify-center tw-w-6 tw-h-6 tw-rounded-full tw-border tw-border-white tw-text-white hover:tw-bg-gray-700"
                >
                  <FaEllipsisH size={14} />
                </button>
              </Tippy>
            </div>
          )}

          <div className="rounded-lg dark:bg-gray-800">
            {loading ? (
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Đang tải dữ liệu...
              </p>
            ) : (
              <>
                {activeTab === "favorite" && favorite?.length > 0 && (
                  <div className="tw-overflow-hidden tw-opacity-100 tw-mt-2">
                    <SongList
                      dataSongs={favorite}
                      library={true}
                      history={true}
                      selectedSongs={selectedSongs}
                      onCheckboxChange={handleCheckboxChange}
                    // onSelectAll={handleSelectAll}
                    />
                  </div>
                )}

                {activeTab === "history" && history?.length > 0 && (
                  <div className="tw-overflow-hidden tw-opacity-100 tw-mt-2">
                    <SongListBlock
                      title=""
                      subtitle=""
                      items={history}
                      currentSongId={curSongId}
                      onItemClick={(song) => handleClickItemMusic(song, 0)}
                      library={true}
                      isDeleteMode={isDeleteMode}
                      selectedSongs={selectedSongs}
                      onCheckboxChange={handleCheckboxChange}
                    />
                  </div>
                )}

                {activeTab === "history" &&
                  (!history || history.length === 0) && (
                    <div className="tw-flex tw-flex-col tw-items-center tw-justify-center tw-text-center tw-p-6  tw-mt-4 tw-space-y-3">
                      {token === null ? (
                        <>
                          <p className="tw-text-white tw-font-bold tw-uppercase tw-text-sm">
                            ĐĂNG NHẬP ĐỂ BẮT ĐẦU HÀNH TRÌNH ÂM NHẠC
                          </p>
                          <button className="tw-bg-blue-500 hover:tw-bg-blue-600 tw-text-white tw-text-sm tw-px-4 tw-py-2 tw-rounded-lg tw-font-semibold tw-uppercase tw-transition-all">
                            Đăng nhập ngay
                          </button>
                        </>
                      ) : (
                        <>
                          <p className="tw-text-white tw-font-bold tw-uppercase tw-text-sm">
                            BẠN CHƯA NGHE BÀI NÀO GẦN ĐÂY
                          </p>
                          <p className="tw-text-gray-400 tw-text-xs">
                            Hãy khám phá âm nhạc và quay lại đây nhé!
                          </p>
                        </>
                      )}
                    </div>
                  )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TabLibrary;
