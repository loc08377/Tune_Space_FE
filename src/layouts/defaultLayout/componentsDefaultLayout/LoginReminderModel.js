import React from "react";
import { createPortal } from "react-dom";

import logo from "./../../../assets/images/logion.png";

const LoginReminderModel = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return createPortal(
    <div className="tw-fixed tw-inset-0 tw-z-50 tw-bg-black tw-bg-opacity-60 tw-flex tw-items-center tw-justify-center tw-px-4">
      <div className="tw-bg-[#1E1E1E] tw-rounded-2xl tw-p-8 tw-w-full tw-max-w-2xl tw-text-center tw-relative tw-shadow-2xl">
        <img
          src={logo} // Hình bạn tự upload vào thư mục public/images/
          alt="Login Illustration"
          className="tw-w-60 tw-h-60 tw-mx-auto"
        />
        <h2 className="tw-text-xl tw-font-semibold tw-mt-4 tw-text-gray-800 dark:tw-text-white">
          Bạn chưa đăng nhập!
        </h2>
        <p className="tw-text-gray-600 dark:tw-text-gray-300 tw-mt-2">
          Vui lòng đăng nhập để tiếp tục sử dụng tính năng này.
        </p>
        <div className="tw-mt-6 tw-flex tw-gap-3 tw-justify-center">
          <button
            onClick={onClose}
            className="tw-px-5 tw-py-2 tw-rounded-full tw-bg-gray-300 dark:tw-bg-gray-600 tw-text-gray-800 dark:tw-text-white hover:tw-bg-gray-400 dark:hover:tw-bg-gray-700"
          >
            Để sau
          </button>
          <a
            href="/login"
            className="tw-px-5 tw-py-2 tw-rounded-full tw-bg-blue-600 tw-text-white hover:tw-bg-blue-700"
          >
            Đăng nhập
          </a>
        </div>
      </div>
    </div>,
    document.getElementById("a")
  );
};

export default LoginReminderModel;
