import { useState } from "react";
import { createPortal } from "react-dom";
import RequestApi from "../../../service/requestAPI/requestAPI";
import { toast } from "react-toastify";
import { getUserInfoFromCookie } from "../../../ultis/authUntil";

const ModalReport = ({ isOpen, onClose, songId }) => {
  const [reportContent, setReportContent] = useState("");
  const userToken = getUserInfoFromCookie();

  if (!isOpen) return null;

  const handleSendReport = async () => {
    if (!reportContent.trim()) {
      toast.error("Vui lòng nhập nội dung báo cáo trước khi gửi!");
      return;
    }

    const storageKey = `report_${userToken?.id}_${songId}`;
    const lastReport = localStorage.getItem(storageKey);

    if (lastReport) {
      const lastReportTime = parseInt(lastReport, 10);
      const now = Date.now();
      const oneDay = 24 * 60 * 60 * 1000;

      if (now - lastReportTime < oneDay) {
        toast.warning("Bạn chỉ có thể báo cáo bài hát này 1 lần trong ngày!");
        return;
      }
    }

    try {
      const response = await RequestApi({
        pathParams: "/client/report/add",
        methodParams: "POST",
        dataParams: {
          songId: songId,
          userId: userToken?.id,
          content: reportContent.trim(),
        },
      });

      if (response.status === 0) {
        toast.success("Báo cáo đã được gửi thành công!");
        setReportContent("");
        // Lưu thời gian báo cáo gần nhất
        localStorage.setItem(storageKey, Date.now().toString());
        onClose();
      } else {
        toast.error("Gửi báo cáo thất bại!");
      }
    } catch (error) {
      console.error("Report error:", error);
      toast.error("Có lỗi xảy ra, vui lòng thử lại!");
    }
  };

  return createPortal(
    <div
      className="tw-fixed tw-inset-0 tw-bg-black/40 tw-z-50 tw-flex tw-items-center tw-justify-center"
      onClick={onClose}
    >
      <div
        className="tw-bg-white tw-p-6 tw-rounded-xl tw-w-full tw-max-w-lg tw-shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="tw-text-2xl tw-font-bold tw-mb-4">Báo cáo bài hát</h2>
        <textarea
          value={reportContent}
          onChange={(e) => setReportContent(e.target.value)}
          placeholder="Nhập nội dung báo cáo"
          className="tw-w-full tw-h-40 tw-border tw-border-gray-300 tw-rounded-md tw-p-2 tw-mb-4"
        />
        <div className="tw-flex tw-justify-end tw-gap-2">
          <button
            onClick={onClose}
            className="tw-bg-gray-300 tw-px-4 tw-py-2 tw-rounded-md hover:tw-bg-gray-400"
          >
            Hủy
          </button>
          <button
            className="tw-bg-red-500 tw-text-white tw-px-4 tw-py-2 tw-rounded-md hover:tw-bg-red-600"
            onClick={handleSendReport}
          >
            Gửi
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ModalReport;
