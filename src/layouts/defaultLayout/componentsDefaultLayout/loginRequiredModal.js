import React from "react";
import ReactDOM from "react-dom";

function LoginRequiredModal({ open, onClose, onLogin }) {
    if (!open) return null;

    return ReactDOM.createPortal(
        <>
            {/* Overlay */}
            <div
                className="tw-fixed tw-inset-0 tw-bg-black/50 tw-z-[9998]"
                onClick={onClose}
            ></div>

            {/* Modal */}
            <div
                className="tw-fixed tw-top-1/2 tw-left-1/2 tw-transform tw--translate-x-1/2 tw--translate-y-1/2
                   tw-bg-[#1b0e29] tw-rounded-2xl tw-shadow-xl tw-w-[380px] sm:tw-w-[420px] tw-p-8 tw-text-center tw-z-[9998]"
            >
                {/* Icon đóng */}
                <button
                    className="tw-absolute tw-top-4 tw-right-4 tw-text-gray-400 hover:tw-text-white tw-text-3xl tw-font-bold"
                    onClick={onClose}
                >
                    &times;
                </button>

                {/* Logo hoặc chữ TuneSpace */}
                <div className="tw-inline-block tw-px-4 tw-py-1 tw-bg-purple-700 tw-text-white tw-font-bold tw-rounded-full tw-mb-4 tw-text-2xl">
                    TuneSpace
                </div>

                {/* Icon minh họa */}
                <img
                    src="https://img.icons8.com/fluency/96/lock-2.png"
                    alt="Login"
                    className="tw-mx-auto tw-mb-3 tw-w-20 tw-h-20"
                />

                {/* Tiêu đề */}
                <h2 className="tw-text-white tw-text-xl tw-font-bold">
                    Đăng Nhập Để Dùng Chức Năng Này
                </h2>

                {/* Nút đăng nhập */}
                <button
                    onClick={onLogin}
                    className="tw-bg-blue-600 tw-text-white tw-font-semibold tw-py-3 tw-px-8 tw-rounded-full tw-text-lg tw-mt-6 hover:tw-brightness-110"
                >
                    Đăng Nhập Ngay
                </button>
            </div>
        </>,
        document.body
    );
}

export default LoginRequiredModal;