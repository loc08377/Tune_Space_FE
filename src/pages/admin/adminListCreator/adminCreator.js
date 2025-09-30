import { useState, useEffect } from "react";
import axios from "axios";
import { BtnAdmin } from "../../../components/ui/button/button";
import { InputAdmin } from "../../../components/ui/input/input";
import ReactPaginate from "react-paginate";
import { confirmAlert } from 'react-confirm-alert';
import 'react-confirm-alert/src/react-confirm-alert.css';
import { toast } from 'react-toastify';

export default function AdminIdCardList() {
  const [search, setSearch] = useState("");
  const [idcards, setIdcards] = useState([]);
  const [activeTab, setActiveTab] = useState("PENDING"); // PENDING | APPROVED | REJECTED
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const pageSize = 8;

  useEffect(() => {
    fetchIdcards();
  }, [activeTab, currentPage, search]);

  const fetchIdcards = async () => {
    try {
      const { data } = await axios.get(`http://localhost:8080/api/idcard`, {
        params: {
          status: activeTab,
          page: currentPage,
          size: pageSize,
          search: search.trim()
        }
      });
      // sửa ở đây
      setIdcards(data?.data || []);
      setTotalPages(data?.totalPages || 0);
    } catch (err) {
      console.error("Lỗi khi lấy danh sách CCCD:", err);
    }
  };


  const handlePageClick = (event) => {
    setCurrentPage(event.selected);
  };

  const approve = async (id, chapNhan) => {
    const confirmMessage = chapNhan ? "Xác nhận chấp nhận CCCD này?" : "Xác nhận từ chối CCCD này?";
    const successMessage = chapNhan ? "Đã duyệt CCCD thành công." : "Đã từ chối CCCD.";

    confirmAlert({
      title: "Xác nhận hành động",
      message: confirmMessage,
      buttons: [
        {
          label: "Đồng ý",
          onClick: async () => {
            try {
              await axios.patch(`http://localhost:8080/api/idcard/${id}/approve`, null, {
                params: { chapNhan }
              });
              toast.success(successMessage);
              fetchIdcards();
            } catch (err) {
              console.error("Duyệt lỗi:", err);
              toast.error("Duyệt thất bại.");
            }
          }
        },
        { label: "Hủy" }
      ]
    });
  };

  return (
    <div className="tw-p-6 tw-bg-gray-50 tw-text-black">
      <div className="tw-flex tw-flex-col md:tw-flex-row tw-justify-between tw-items-center tw-mb-6 tw-gap-4">
        <h2 className="tw-text-2xl tw-font-semibold tw-text-gray-800">
          🪪 Yêu cầu xác thực CCCD
        </h2>
      </div>

      <div className="tw-bg-white tw-rounded-xl tw-shadow-md tw-p-6">
        {/* Tabs */}
        <div className="tw-flex tw-gap-4 tw-border-b tw-mb-6">
          <button
            onClick={() => { setActiveTab("PENDING"); setCurrentPage(0); }}
            className={`tw-pb-2 tw-border-b-2 tw-transition ${activeTab === "PENDING"
              ? "tw-border-blue-500 tw-text-blue-600 tw-font-semibold"
              : "tw-border-transparent tw-text-gray-500 hover:tw-text-blue-500"
              }`}
          >
            Đang chờ
          </button>
          <button
            onClick={() => { setActiveTab("APPROVED"); setCurrentPage(0); }}
            className={`tw-pb-2 tw-border-b-2 tw-transition ${activeTab === "APPROVED"
              ? "tw-border-blue-500 tw-text-blue-600 tw-font-semibold"
              : "tw-border-transparent tw-text-gray-500 hover:tw-text-blue-500"
              }`}
          >
            Đã duyệt
          </button>
          <button
            onClick={() => { setActiveTab("REJECTED"); setCurrentPage(0); }}
            className={`tw-pb-2 tw-border-b-2 tw-transition ${activeTab === "REJECTED"
              ? "tw-border-blue-500 tw-text-blue-600 tw-font-semibold"
              : "tw-border-transparent tw-text-gray-500 hover:tw-text-blue-500"
              }`}
          >
            Đã từ chối
          </button>
        </div>

        {/* Search */}
        <div className="tw-mb-4">
          <InputAdmin
            type="text"
            placeholder="🔍 Tìm theo số CCCD..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(0); }}
            className="tw-w-full sm:tw-w-64"
          />
        </div>

        {/* Table */}
        <div className="tw-overflow-x-auto">
          <table className="tw-w-full tw-text-sm tw-border tw-border-gray-200 tw-rounded-xl tw-overflow-hidden">
            <thead className="tw-bg-gray-100 tw-text-gray-700">
              <tr>
                <th className="tw-p-3 tw-text-left">ID</th>
                <th className="tw-p-3">Số CCCD</th>
                <th className="tw-p-3">Điểm so khớp khuôn mặt %</th>
                <th className="tw-p-3">Ngày tạo</th>
                <th className="tw-p-3 tw-text-center">Trạng thái</th>
                <th className="tw-p-3 tw-text-center">Chức năng</th>
              </tr>
            </thead>
            <tbody>
              {idcards.length > 0 ? (
                idcards.map((c) => (
                  <tr key={c.id} className="tw-border-b">
                    <td className="tw-p-3">{c.id}</td>
                    <td className="tw-p-3">{c.numberId}</td>
                    <td className="tw-p-3">{c.similarity?.toFixed(1)}</td>
                    <td className="tw-p-3">{new Date(c.createDate).toLocaleString("vi-VN")}</td>
                    <td className="tw-p-3 tw-text-center">
                      <span
                        className={`tw-px-2 tw-py-1 tw-rounded-full tw-text-xs tw-font-medium ${c.status === "APPROVED"
                            ? "tw-bg-green-100 tw-text-green-800"
                            : c.status === "REJECTED"
                              ? "tw-bg-red-100 tw-text-red-800"
                              : "tw-bg-yellow-100 tw-text-yellow-800"
                          }`}
                      >
                        {c.status === "APPROVED"
                          ? "Đã duyệt"
                          : c.status === "REJECTED"
                            ? "Đã từ chối"
                            : "Đang chờ"}
                      </span>
                    </td>
                    <td className="tw-p-3 tw-text-center">
                      {c.status === "PENDING" && (
                        <>
                          <BtnAdmin
                            size="sm"
                            onClick={() => approve(c.id, true)}
                            className="tw-bg-emerald-500 tw-text-white hover:tw-bg-emerald-600 tw-mr-2"
                          >
                            Chấp nhận
                          </BtnAdmin>
                          <BtnAdmin
                            size="sm"
                            onClick={() => approve(c.id, false)}
                            className="tw-bg-red-500 tw-text-white hover:tw-bg-red-600"
                          >
                            Từ chối
                          </BtnAdmin>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="tw-p-4 tw-text-center tw-text-gray-500 tw-italic">
                    Không có bản ghi nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="tw-mt-6 tw-flex tw-justify-center">
            <ReactPaginate
              previousLabel="←"
              nextLabel="→"
              breakLabel="..."
              pageCount={totalPages}
              forcePage={currentPage}
              onPageChange={handlePageClick}
              marginPagesDisplayed={1}
              pageRangeDisplayed={3}
              containerClassName="tw-flex tw-items-center tw-space-x-2"
              pageClassName="group"
              pageLinkClassName="tw-w-9 tw-h-9 tw-flex tw-items-center tw-justify-center tw-rounded-md tw-border tw-border-gray-300 tw-text-sm tw-font-medium tw-text-gray-700 hover:tw-bg-gray-200 tw-transition tw-duration-200 group-[.active]:tw-bg-blue-600 group-[.active]:tw-text-white"
              previousClassName="group"
              previousLinkClassName="tw-w-9 tw-h-9 tw-flex tw-items-center tw-justify-center tw-rounded-md tw-border tw-border-gray-300 tw-text-sm tw-font-medium tw-text-gray-700 hover:tw-bg-gray-200 tw-transition tw-duration-200 group-[.disabled]:tw-opacity-50 group-[.disabled]:tw-cursor-not-allowed"
              nextClassName="group"
              nextLinkClassName="tw-w-9 tw-h-9 tw-flex tw-items-center tw-justify-center tw-rounded-md tw-border tw-border-gray-300 tw-text-sm tw-font-medium tw-text-gray-700 hover:tw-bg-gray-200 tw-transition tw-duration-200 group-[.disabled]:tw-opacity-50 group-[.disabled]:tw-cursor-not-allowed"
              breakClassName="group"
              breakLinkClassName="tw-w-9 tw-h-9 tw-flex tw-items-center tw-justify-center tw-rounded-md tw-border tw-border-gray-300 tw-text-sm tw-text-gray-500"
              activeClassName="active"
              disabledClassName="disabled"
            />
          </div>
        )}
      </div>
    </div>
  );
}
