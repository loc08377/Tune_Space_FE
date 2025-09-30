import { useEffect, useState, Fragment } from "react";
import RequestApi from "../../../service/requestAPI/requestAPI";
import { BtnAdmin } from "../../../components/ui/button/button";
import { useNavigate } from "react-router-dom";

const AdminReport = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState(null);

  const fetchReports = async () => {
    setLoading(true);
    const res = await RequestApi({ pathParams: "/admin/report/all" });
    setReports(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleDeleteSong = async (reportId) => {
    const confirmDelete = window.confirm(
      `Bạn có chắc chắn muốn xóa báo cáo này không?`
    );
    if (!confirmDelete) return;

    const res = await RequestApi({
      pathParams: `/admin/report/delete-songReport/${reportId}`,
      methodParams: "DELETE",
    });

    if (res?.status === 0) {
      alert("Xóa báo cáo thành công!");
      setReports((prev) => prev.filter((r) => r.id !== reportId));
    } else {
      alert("Xóa thất bại. Báo cáo không tồn tại hoặc đã được xóa.");
    }
  };

  // Nhóm reports theo songId
  const groupedReports = reports.reduce((acc, report) => {
    if (!acc[report.songId]) {
      acc[report.songId] = {
        songId: report.songId,
        songName: report.songName,
        songAvatar: report.songAvatar,
        status: report.status,
        songVip: report.songVip,
        reports: [],
      };
    }
    acc[report.songId].reports.push(report);
    return acc;
  }, {});

  const songs = Object.values(groupedReports);

  const toggleOpen = (songId) => {
    setOpenId(openId === songId ? null : songId);
  };

  return (
    <div className="tw-p-6 tw-bg-gray-50 tw-text-black">
      <h2 className="tw-text-2xl tw-font-bold tw-mb-4">📢 Báo cáo bài hát</h2>
      {loading ? (
        <p>Đang tải dữ liệu...</p>
      ) : (
        <div className="tw-overflow-x-auto">
          <table className="tw-w-full tw-border tw-border-gray-300 tw-rounded-lg">
            <thead className="tw-bg-gray-100">
              <tr>
                <th className="tw-p-3">ID</th>
                <th className="tw-p-3">Tên bài hát</th>
                <th className="tw-p-3">Ảnh</th>
                <th className="tw-p-3">Trạng thái</th>
                <th className="tw-p-3">VIP</th>
                <th className="tw-p-3">Báo cáo</th>
                <th className="tw-p-3 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {songs.length > 0 ? (
                songs.map((song) => {
                  const isOpen = openId === song.songId;
                  const reportCount = song.reports.length;

                  return (
                    <Fragment key={song.songId}>
                      <tr className="tw-border-t hover:tw-bg-gray-50 tw-cursor-pointer">
                        <td className="tw-p-3">{song.songId}</td>
                        <td className="tw-p-3">{song.songName}</td>
                        <td className="tw-p-3">
                          <img
                            src={song.songAvatar}
                            alt="avatar"
                            className="tw-w-12 tw-h-12 tw-object-cover tw-rounded"
                          />
                        </td>
                        <td className="tw-p-3">
                          {song.status === 0 ? "Công khai" : "Ẩn"}
                        </td>
                        <td className="tw-p-3">{song.songVip ? "Có" : "Không"}</td>
                        <td className="tw-p-3">{reportCount} báo cáo</td>
                        <td className="tw-p-3 tw-flex tw-gap-2 tw-justify-center">
                          <button
                            className={`tw-px-3 tw-py-1 tw-rounded tw-text-white ${isOpen
                                ? "tw-bg-gray-600 hover:tw-bg-gray-800" // đóng báo cáo màu xám
                                : "tw-bg-green-700 hover:tw-bg-green-800" // xem tất cả báo cáo màu xanh lá
                              }`}
                            onClick={() => toggleOpen(song.songId)}
                          >
                            {isOpen ? "Đóng báo cáo" : "Xem báo cáo"}
                          </button>

                        </td>
                      </tr>

                      {isOpen && (
                        <tr>
                          <td colSpan="8" className="tw-bg-gray-100 tw-p-4">
                            <p className="tw-font-semibold">Chi tiết báo cáo:</p>
                            <ul className="tw-list-disc tw-list-inside tw-text-sm">
                              {song.reports.map((reportItem) => (
                                <li
                                  key={reportItem.id}
                                  className="tw-flex tw-justify-between tw-items-center tw-py-1"
                                >
                                  <span>{reportItem.contentReport}</span>
                                  <div className="tw-flex tw-gap-2 tw-mr-12">
                                    <button
                                      className="tw-bg-blue-600 tw-text-white tw-px-3 tw-py-1 tw-rounded hover:tw-bg-blue-800"
                                      onClick={() =>
                                        navigate(
                                          `/admin/editsongs/${song.songId}/${reportItem.id}`
                                        )
                                      }
                                    >
                                      Xem
                                    </button>

                                    <button
                                      className="tw-bg-red-600 tw-text-white tw-px-3 tw-py-1 tw-rounded hover:tw-bg-red-800"
                                      onClick={() =>
                                        handleDeleteSong(reportItem.id)
                                      }
                                    >
                                      Xóa
                                    </button>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="tw-p-4 tw-text-center tw-text-gray-500"
                  >
                    Không có báo cáo nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminReport;
