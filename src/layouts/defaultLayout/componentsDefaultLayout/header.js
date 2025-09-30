import { useState, useEffect, useRef } from "react";
import Theme from "./btn_theme";
import LoginModal from "./LoginModal";
import { useNavigate } from "react-router-dom";
import { getUserInfoFromCookie } from "../../../ultis/authUntil";
import icons from "../../../ultis/icons";
import logo from "../../../assets/images/tunseSpace-LogoWeb.png";

const { IoIosSearch } = icons;

function Header({ isMobile }) {
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef(null);
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    const userInofr = getUserInfoFromCookie();

    const handleSearchSubmit = (e) => {
        if (e.key === "Enter" && searchTerm.trim()) {
            navigate(`/search?keyword=${encodeURIComponent(searchTerm.trim())}`);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setShowMenu(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const [isLoginOpen, setLoginOpen] = useState(false);
    return (
        <div
            id="header"
            className="tw-fixed z-50 tw-top-0 tw-left-0 tw-right-0 dark:tw-bg-transparent tw-h-16 tw-flex tw-items-center tw-transition-all tw-duration-300 tw-ease-in-out tw-py-4 tw-px-4 sm:tw-ml-[60px]"
        >
            <div className="tw-flex tw-items-center tw-justify-between tw-w-full">
                {isMobile ? (
                    <>
                        <div>
                            <button className="tw-bg-transparent tw-border-none tw-p-0 tw-cursor-pointer">
                                <img
                                    src={logo}
                                    alt="Logo"
                                    className="tw-w-16 tw-h-16 tw-object-contain"
                                />
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="tw-flex tw-items-center tw-justify-between dark:tw-bg-transparent tw-rounded-full tw-px-4 tw-py-2 tw-w-full tw-max-w-4xl tw-shadow-lg tw-ring-1 tw-ring-white/10">
                        <div className="tw-flex tw-items-center tw-flex-1">
                            <span className="tw-placeholder-white-400 tw-mr-3">
                                <IoIosSearch size={25} />
                            </span>
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={handleSearchSubmit}
                                className="tw-bg-transparent focus:tw-outline-none tw-text-sm tw-w-full tw-placeholder-white-400"
                            />
                        </div>
                    </div>
                )}

                {/* Các icon bên phải */}
                <div className="tw-flex tw-items-center tw-justify-between tw-space-x-4 tw-relative">
                    {isMobile && (
                        <div
                            className="tw-flex tw-items-center tw-justify-center tw-rounded-full tw-bg-gray-700 tw-p-2 tw-cursor-pointer tw-w-10 tw-h-10"
                            onClick={() => console.log("Click search icon on mobile")}
                        >
                            <IoIosSearch size={23} className="tw-text-white" />
                        </div>
                    )}

                    <Theme />

                    <div className="tw-flex tw-items-center tw-relative">
                        <div className="tw-w-10 tw-h-10">
                            <img
                                src={
                                    userInofr && userInofr.avatar
                                        ? userInofr.avatar
                                        : "https://inkythuatso.com/uploads/thumbnails/800/2023/03/1-hinh-anh-ngay-moi-hanh-phuc-sieu-cute-inkythuatso-09-13-35-50.jpg"
                                }
                                alt="avatar"
                                className="tw-w-10 tw-h-10 tw-rounded-full tw-object-cover tw-cursor-pointer tw-border-2 tw-border-yellow-400 tw-shadow-lg tw-shadow-yellow-400/50"
                                onClick={() => setLoginOpen(true)}
                            />
                        </div>

                        {showMenu && (
                            <div className="tw-absolute tw-right-0 tw-mt-2 tw-w-40 tw-bg-white dark:tw-bg-gray-800 tw-rounded-lg tw-shadow-lg tw-py-2 tw-z-50">
                                <button className="tw-w-full tw-text-left tw-px-4 tw-py-2 hover:tw-bg-gray-100 dark:hover:tw-bg-gray-700">
                                    Trang cá nhân
                                </button>
                                <button className="tw-w-full tw-text-left tw-px-4 tw-py-2 hover:tw-bg-gray-100 dark:hover:tw-bg-gray-700">
                                    Cài đặt
                                </button>
                                <button className="tw-w-full tw-text-left tw-px-4 tw-py-2 hover:tw-bg-gray-100 dark:hover:tw-bg-gray-700">
                                    Đăng xuất
                                </button>
                            </div>
                        )}
                    </div>

                    <LoginModal open={isLoginOpen} onClose={() => setLoginOpen(false)} />
                </div>
            </div>
        </div>
    );
}

export default Header;
