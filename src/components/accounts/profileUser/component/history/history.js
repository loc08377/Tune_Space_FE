import LayoutDetail from "../../../../layout/layoutDetail/layoutDetail";
import RequestApi from "../../../../../service/requestAPI/requestAPI";
import { getUserInfoFromCookie } from "../../../../../ultis/authUntil";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import SongList from "../../../../SongList/songList";

function History() {
  const [listHistory, setListHistory] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [isDeleteMode, setIsDeleteMode] = useState(false);
  const userToken = getUserInfoFromCookie();

  const getHistory = async () => {
    try {
      const response = await RequestApi({
        pathParams: `/user/history/${userToken.id}`,
      });
      if (response && response.data) {
        setListHistory(response.data);
      } else {
        setListHistory(null);
      }
    } catch (error) {
      toast.error("Lỗi khi lấy lịch sử");
    }
  };

  const deleteSelectedHistory = async () => {
    try {
      const response = await RequestApi({
        methodParams: "POST",
        pathParams: `/user/history/delete/${userToken.id}`,
        dataParams: { historyIds: selectedItems },
      });
      if (response.data) {
        toast.success("Xóa các bài hát đã chọn thành công!");
        setSelectedItems([]);
        setIsDeleteMode(false);
        getHistory();
      }
    } catch (error) {
      toast.error("Lỗi khi xóa lịch sử");
    }
  };

  const handleDeleteClick = () => {
    setIsDeleteMode(true);
  };

  const handleConfirmDelete = () => {
    if (selectedItems.length === 0) {
      toast.warn("Vui lòng chọn ít nhất một bài hát để xóa!");
      return;
    }
    Swal.fire({
      title: "Bạn có chắc muốn xóa?",
      text: "Các bài hát đã chọn sẽ bị xóa vĩnh viễn!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Có, xóa!",
      cancelButtonText: "Không",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteSelectedHistory();
      }
    });
  };

  const handleCancelDelete = () => {
    setIsDeleteMode(false);
    setSelectedItems([]);
  };

  const handleCheckboxChange = (historyId) => {
    setSelectedItems((prev) =>
      prev.includes(historyId)
        ? prev.filter((id) => id !== historyId)
        : [...prev, historyId]
    );
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      const allHistoryIds = (listHistory ?? []).map((item) => item.historyId);
      setSelectedItems(allHistoryIds);
    } else {
      setSelectedItems([]);
    }
  };

  useEffect(() => {
    getHistory();
  }, []);

  const formatDate = (isoDate) => {
    if (!isoDate) return "";
    const date = new Date(isoDate);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const Data = (listHistory ?? []).map((item) => ({
    id: item.historyId, // ID của bản ghi lịch sử
    songId: item.songId, // ID của bài hát
    avatar: item.avatar,
    name: item.songName,
    nameArtistSong: item.nameArtistSong,
    historyCreateDate: formatDate(item.historyCreateDate),
  }));

  return (
    <>
      <div className="">
        <div>
          <h1 className="mt-3 text-center">Lịch sử nghe nhạc</h1>
          {listHistory ? (
            <div className="float-end me-5">
              {isDeleteMode ? (
                <>
                  <button
                    className="btn btn-danger me-2"
                    onClick={handleConfirmDelete}
                  >
                    Xóa
                  </button>
                  <button
                    className="btn btn-outline-secondary"
                    onClick={handleCancelDelete}
                  >
                    Quay lại
                  </button>
                </>
              ) : (
                <button
                  className="btn btn-outline-secondary"
                  onClick={handleDeleteClick}
                >
                  Xóa
                </button>
              )}
            </div>
          ) : (
            ""
          )}
        </div>
        {listHistory ? (
          <>
            <SongList
              dataSongs={Data}
              history={true}
              isDeleteMode={isDeleteMode}
              selectedItems={selectedItems}
              onCheckboxChange={handleCheckboxChange}
              onSelectAll={handleSelectAll}
            />
          </>
        ) : (
          <div className="fs-4 text-secondary text-center pt-5">
            Danh sách lịch sử của bạn trống
          </div>
        )}
      </div>
    </>
  );
}

export default History;
