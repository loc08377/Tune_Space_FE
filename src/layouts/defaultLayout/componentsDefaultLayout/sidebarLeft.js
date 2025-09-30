import { Link } from "react-router-dom";
import Icons from "../../../ultis/icons";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { getCookie, getUserInfoFromCookie } from "../../../ultis/authUntil";
import logo from "../../../assets/images/tunseSpace-LogoWeb.png";
import LoginRequiredModal from "./loginRequiredModal";
import { useState } from "react";
// import { useEffect } from "react";

// import { app, analytics, realtimeDb } from '../../../config/firebaseConfig'
// import { ref, set, push } from "firebase/database";
// import { Datatheme } from "./dataTheme";
const { IoHome, IoAddCircleOutline, MdOutlineLibraryMusic, FaListOl } = Icons;

function SidebarLeft() {
  const [showModal, setShowModal] = useState(false);
  const userInfor = getUserInfoFromCookie();
  const navigate = useNavigate();
  const token = getCookie("token");

  const handleLogoClick = () => {
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const role = decoded.role;
        if (role === "ROLE_CREATOR") navigate("/creator");
        else if (role === "ROLE_ADMIN") navigate("/admin");
        else navigate("/");
      } catch {
        navigate("/");
      }
    } else {
      navigate("/");
    }
  };

  const handleLibraryClick = (e) => {
    e.preventDefault();
    if (!token) {
      setShowModal(true);
    } else {
      navigate("/user-profile/library");
    }
  };

  const handleLogin = () => {
    setShowModal(false);
    navigate("/login");
  };



  return (
    <div
      id="separator-sidebar"
      className="tw-fixed tw-top-0 tw-left-0 tw-z-40 tw-w-50 tw-h-screen tw-transition-transform tw-translate-x-full sm:tw-translate-x-0 tw-bg-transparent"
    >
      <div className="tw-h-full tw-overflow-y-auto">
        <ul className="tw-space-y-2 tw-font-medium tw-pl-0">

          {/* Logo */}
          <li className="tw-flex tw-justify-center">
            <button
              onClick={handleLogoClick}
              className="tw-bg-transparent tw-border-none tw-p-0 tw-cursor-pointer"
            >
              <img
                src={logo}
                alt="Logo"
                className="tw-w-16 tw-h-16 tw-object-contain"
              />
            </button>
          </li>

          {/* Trang chủ */}
          <li className="tw-flex tw-pt-2 tw-justify-center">
            <Link
              to="/"
              title="Trang chủ"
              className="tw-p-2 tw-rounded-lg hover:tw-bg-gray-100 dark:hover:tw-bg-gray-700"
            >
              <IoHome className="tw-w-6 tw-h-6 tw-text-gray-500 group-hover:tw-text-gray-900" />
            </Link>
          </li>

          {/* Thư viện */}
          <li className="tw-flex tw-pt-2 tw-justify-center">
            <Link
              to="/user-profile/library"
              title="Thư viện"
              onClick={handleLibraryClick}
              className="tw-p-2 tw-rounded-lg hover:tw-bg-gray-100 dark:hover:tw-bg-gray-700"
            >
              <MdOutlineLibraryMusic className="tw-w-6 tw-h-6 tw-text-gray-500 group-hover:tw-text-gray-900" />
            </Link>
          </li>

          {/* Modal */}
          <LoginRequiredModal
            open={showModal}
            onClose={() => setShowModal(false)}
            onLogin={handleLogin}
          />

          {/* BXH Nhạc */}
          <li className="tw-flex tw-pt-2 tw-justify-center">
            <Link
              to="/topSong"
              title="BXH Nhạc"
              className="tw-p-2 tw-rounded-lg hover:tw-bg-gray-100 dark:hover:tw-bg-gray-700"
            >
              <FaListOl className="tw-w-6 tw-h-6 tw-text-gray-500 group-hover:tw-text-gray-900" />
            </Link>
          </li>

          {userInfor && (
            <li className="tw-flex tw-pt-2 tw-justify-center">
              <Link
                to="/user-profile/library/playList"
                title="Playlist"
                className="tw-p-2 tw-rounded-lg hover:tw-bg-gray-100 dark:hover:tw-bg-gray-700"
              >
                <IoAddCircleOutline className="tw-w-6 tw-h-6 tw-text-gray-500 group-hover:tw-text-gray-900" />
              </Link>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default SidebarLeft;