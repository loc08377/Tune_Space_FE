import ReactDOM from "react-dom";

export default function ModalDangKyNhaSangTao({ open, onClose, onRegister }) {
  if (!open) return null;

  return ReactDOM.createPortal(
    <>
      {/* Lớp phủ đen */}
      <div
        className="tw-fixed tw-inset-0 tw-bg-black/50 tw-z-[9998]"
        onClick={onClose}
      />

      {/* Modal chính */}
      <div
        className="tw-fixed tw-top-1/2 tw-left-1/2 tw-transform tw--translate-x-1/2 tw--translate-y-1/2 
                   tw-bg-white tw-rounded-xl tw-shadow-lg tw-w-[90%] sm:tw-w-[400px] tw-p-6 tw-z-[9999]"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="tw-text-xl tw-font-bold tw-text-center tw-text-black">
          Bạn cần đăng ký làm <span className="tw-text-purple-600">nhà sáng tạo</span> để sử dụng chức năng này!
        </h2>

        <div className="tw-flex tw-justify-end tw-gap-4 tw-mt-6">
          <button
            className="tw-px-4 tw-py-2 tw-rounded-lg tw-border tw-border-gray-400 tw-text-gray-600 hover:tw-bg-gray-100"
            onClick={onClose}
          >
            Quay lại
          </button>
          <button
            className="tw-px-4 tw-py-2 tw-rounded-lg tw-bg-green-500 tw-text-white hover:tw-brightness-110"
            onClick={onRegister}
          >
            Đăng ký
          </button>
        </div>
      </div>
    </>,
    document.body
  );
}
