import ReactDOM from "react-dom";

import logo from "./../../../assets/images/ChatGPT Image Jul 24, 2025, 05_48_12 PM.png";
import { getCookie } from "../../../ultis/authUntil";
import LoginReminderModel from "../../defaultLayout/componentsDefaultLayout/LoginReminderModel";

const UpgradePromptModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const upqrande = () => {
    const token = getCookie("token");
    if (token) {
      console.log("hahah");
    } else {
      LoginReminderModel(true);
    }
  };

  return ReactDOM.createPortal(
    <div className="tw-fixed tw-inset-0 tw-z-50 tw-bg-black tw-bg-opacity-60 tw-flex tw-items-center tw-justify-center tw-px-4">
      <div className="tw-bg-[#1E1E1E] tw-rounded-2xl tw-p-8 tw-w-full tw-max-w-2xl tw-text-center tw-relative tw-shadow-2xl">
        <button
          onClick={onClose}
          className="tw-absolute tw-top-4 tw-right-5 tw-text-white tw-text-2xl tw-font-bold hover:tw-text-red-400"
        >
          &times;
        </button>

        <p className="tw-text-base tw-font-semibold tw-text-white tw-mb-4">
          TUNE SPACE{" "}
          <span className="tw-bg-white tw-text-black tw-text-sm tw-font-bold tw-px-2 tw-py-1 tw-rounded tw-ml-2">
            PREMIUM
          </span>
        </p>

        <img
          src={logo}
          alt="Premium Illustration"
          className="tw-mx-auto tw-w-64 tw-h-64 tw-object-contain"
        />

        <h2 className="tw-text-white tw-font-bold tw-text-2xl tw-mt-6 tw-mb-4">
          NÂNG CẤP PREMIUM ĐỂ NGHE TRỌN BÀI
        </h2>

        <p className="tw-text-gray-300 tw-text-base tw-mb-8 tw-px-4">
          Theo yêu cầu của đơn vị sở hữu bản quyền, bạn cần tài khoản PREMIUM để
          nghe trọn vẹn bài hát này
        </p>

        <button
          onClick={upqrande}
          className="tw-bg-yellow-400 tw-text-black tw-font-semibold tw-text-base tw-px-8 tw-py-3 tw-rounded-full hover:tw-bg-yellow-500 tw-transition"
        >
          NÂNG CẤP
        </button>
      </div>
    </div>,
    document.body
  );
};

export default UpgradePromptModal;
