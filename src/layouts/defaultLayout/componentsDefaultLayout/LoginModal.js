import ReactDOM from "react-dom";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logoutUser } from "../../../store/actions/actionsAuth";
import { jwtDecode } from "jwt-decode";
import { useState } from "react";
import ModalDangKyNhaSangTao from "../creatorModal/modalRegisterCreator.js";
import LoginRequiredModal from "./loginRequiredModal.js";
export default function LoginModal({ open, onClose }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modalDangKy, setModalDangKy] = useState(false);
  const [showModal, setShowModal] = useState(false);


  if (!open) return null;

  const token = Cookies.get("token");
  const role = token ? jwtDecode(token)?.role : null;
  const logged = !!token;

  // const handleLogin = () => {
  //   onClose();
  //   window.location.href = "/login";
  // };

  const handleLogout = () => {
    dispatch(logoutUser(navigate));
    onClose();
  };

  const handleProfile = () => {
    onClose();
    navigate("/user-profile");
  };

  const handleChangPassword = () => {
    onClose();
    navigate("/changePassword");
  };

  const handleUpload = () => {
    if (role === "ROLE_ADMIN") {
      onClose();
      navigate("/admin/addsongs");
      return;
    }

    if (role === "ROLE_CREATOR") {
      onClose();
      navigate("/creator/addSongs");
      return;
    }
    setModalDangKy(true);
  };

  const handleDangKy = () => {
    setModalDangKy(false);
    navigate("/registerCreator");
  };


  const handleLibraryClick = (e) => {
    e.preventDefault();
    if (!token) {
      setShowModal(true);
    } else {
      onClose();
      navigate("/user-profile/sub-package");
    }
  };

  const handleLogin = () => {
    setShowModal(false);
    onClose();
    navigate("/login");
  };

  return ReactDOM.createPortal(
    <>
      {/* Lớp phủ */}
      <div
        className="tw-fixed tw-inset-0 tw-bg-black/50 tw-z-[9997]"
        onClick={onClose}
      ></div>

      {/* Modal chính */}
      <div
        className="tw-fixed tw-top-[64px] tw-right-4 tw-bg-[#1b0e29] tw-rounded-2xl 
                   tw-w-[320px] sm:tw-w-[360px] tw-p-6 tw-text-white tw-shadow-xl 
                   tw-z-[9997] tw-max-h-[80vh] tw-overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* đóng */}
        <button
          className="tw-absolute tw-top-3 tw-right-3 tw-text-gray-400 hover:tw-text-white"
          onClick={onClose}
        >
          &times;
        </button>

        <button
          className="tw-w-full tw-py-2 tw-bg-[#bc60ff] tw-rounded-full tw-font-semibold hover:tw-brightness-110"
          onClick={token ? handleLogout : handleLogin}
        >
          {token ? "Đăng xuất" : "Đăng nhập"}
        </button>

        {logged && (
          <button
            className="tw-mt-6 tw-w-full tw-py-2 tw-bg-yellow-500 tw-rounded-full tw-font-semibold hover:tw-brightness-110"
            onClick={handleProfile}
          >
            Thông tin cá nhân
          </button>
        )}

        {logged && (
          <button
            className="tw-mt-6 tw-w-full tw-py-2 tw-bg-[#bc60ff] tw-rounded-full tw-font-semibold hover:tw-brightness-110"
            onClick={handleChangPassword}
          >
            Đổi mật khẩu
          </button>
        )}

        <h3 className="tw-mt-6 tw-mb-3 tw-font-bold tw-text-lg">Đăng ký gói</h3>
        <div className="tw-space-y-4">
          {/* Gói Plus */}
          <div className="tw-bg-[#f1ebff] tw-rounded-2xl tw-p-4">
            <p className="tw-font-bold tw-text-purple-600 tw-text-xl">
              Tune Space
              <span className="tw-ml-1 tw-uppercase tw-bg-purple-600 tw-text-gray-200 tw-rounded-md tw-p-1 tw-m-2 tw-text-sm">
                Dùng thử
              </span>
            </p>
            <p className="tw-font-semibold tw-text-gray-500 tw-mt-1">
              Chỉ từ 10.000đ
            </p>
            <p className="tw-text-sm tw-text-gray-700 tw-mt-1">
              Nghe nhạc premium, không quảng cáo
            </p>

            <button onClick={handleLibraryClick} className="tw-mt-3 tw-py-1.5 tw-px-4 tw-bg-[#bc60ff] tw-rounded-full tw-text-gray-400 tw-font-medium hover:tw-brightness-110">
              Tìm hiểu thêm
            </button>
          </div>

          {/* Gói Premium */}
          <div className="tw-bg-[#fff5d8] tw-rounded-2xl tw-p-4">
            <p className="tw-font-bold tw-text-yellow-600 tw-text-xl">
              Tune Space
              <span className="tw-ml-1 tw-uppercase tw-bg-yellow-500 tw-text-gray-400 tw-rounded-md tw-p-1 tw-text-sm">
                1 tháng
              </span>
            </p>
            <p className="tw-font-semibold tw-text-gray-500 tw-mt-1">
              Chỉ từ 41.000đ/tháng
            </p>
            <p className="tw-text-sm tw-text-gray-700 tw-mt-1">
              Nghe nhạc premium, không quảng cáo
            </p>
            <button onClick={handleLibraryClick} className="tw-mt-3 tw-py-1.5 tw-px-4 tw-bg-yellow-500 tw-rounded-full tw-text-gray-400 tw-font-medium hover:tw-brightness-110">
              Tìm hiểu thêm
            </button>
          </div>

          {/* Modal */}
          <LoginRequiredModal
            open={showModal}
            onClose={() => setShowModal(false)}
            onLogin={handleLogin}
          />

          {logged && (
            <>
              <button
                className="tw-mt-6 tw-w-full tw-py-2 tw-bg-green-500 tw-rounded-full tw-font-semibold hover:tw-brightness-110"
                onClick={handleUpload}
              >
                Tải lên bài hát
              </button>

              <ModalDangKyNhaSangTao
                open={modalDangKy}
                onClose={() => setModalDangKy(false)}
                onRegister={handleDangKy}
              />
            </>
          )}
        </div>
      </div>
    </>,
    document.body
  );
}