import { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { Moon, Sun, Menu, User, LogOut } from "lucide-react";
import avatarDefault from "../../../assets/avatar.jpg";
import { useLocation, useNavigate } from "react-router-dom";
import { getUserInfoFromCookie } from "../../../ultis/authUntil";
import { logoutUser } from "../../../store/actions/actionsAuth";

const Navbar = ({ onMenuClick }) => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [user, setUser] = useState({
        fullName: "Quản trị",
        avatar: avatarDefault,
    });
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const dropdownRef = useRef(null);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        const dark = localStorage.getItem("theme") === "dark";
        setIsDarkMode(dark);
        document.documentElement.classList.toggle("dark", dark);

        const userInfo = getUserInfoFromCookie();
        if (userInfo) {
            setUser({
                fullName: userInfo.fullName,
                avatar: userInfo.avatar || avatarDefault,
            });
        }

        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const toggleDarkMode = () => {
        const newMode = !isDarkMode;
        setIsDarkMode(newMode);
        document.documentElement.classList.toggle("dark", newMode);
        localStorage.setItem("theme", newMode ? "dark" : "light");
    };

    const handleLogout = () => {
        dispatch(logoutUser(navigate));
    };

    const location = useLocation();
    const isThemePage = location.pathname.startsWith("/admin/theme");

    return (
        <nav
            className={`
                tw-w-full tw-px-4 tw-py-3 tw-shadow tw-flex tw-justify-between tw-items-center 
                tw-bg-white dark:tw-bg-gray-700 
                tw-transition-all tw-duration-500 tw-ease-in-out
                ${isThemePage
                    ? "tw-opacity-0 tw--translate-y-full tw-h-0 tw-overflow-hidden tw-py-0"
                    : "tw-opacity-100 tw-translate-y-0 tw-h-auto"
                }
            `}
        >
            {/* Nút mở sidebar ở mobile */}
            <button
                className="tw-text-gray-700 dark:tw-text-gray-200 md:tw-hidden"
                onClick={onMenuClick}
            >
                <Menu size={24} />
            </button>

            {/* Tiêu đề */}
            <h1 className="tw-text-lg tw-font-semibold tw-text-gray-800 dark:tw-text-white tw-hidden md:tw-block">
                Admin Dashboard
            </h1>

            {/* Dark mode toggle + user info */}
            <div className="tw-flex tw-items-center tw-gap-4">
                {/* Thông tin user + dropdown */}
                <div className="tw-relative" ref={dropdownRef}>
                    <button
                        className="tw-flex tw-items-center tw-gap-2 tw-cursor-pointer"
                        onClick={() => setDropdownOpen((prev) => !prev)}
                    >
                        <img
                            src={user.avatar}
                            alt="avatar"
                            className="tw-w-8 tw-h-8 tw-rounded-full tw-object-cover tw-ring-2 tw-ring-gray-200 dark:tw-ring-gray-600 hover:tw-ring-blue-500 transition"
                        />
                        <span className="tw-text-sm tw-text-gray-700 dark:tw-text-white tw-font-medium tw-hidden sm:tw-block">
                            {user.fullName}
                        </span>
                    </button>

                    {/* Dropdown menu */}
                    {dropdownOpen && (
                        <ul className="tw-absolute tw-right-0 tw-mt-2 tw-w-44 tw-bg-white dark:tw-bg-gray-800 tw-rounded-xl tw-shadow-lg tw-overflow-hidden tw-z-50 tw-border tw-border-gray-100 dark:tw-border-gray-700 tw-pl-2">
                            <li
                                className="tw-flex tw-items-center tw-gap-1.5 tw-pl-2 tw-pr-4 tw-py-3 tw-text-sm tw-text-gray-700 dark:tw-text-gray-200 hover:tw-bg-gray-100 dark:hover:tw-bg-gray-700 tw-cursor-pointer tw-transition tw-whitespace-nowrap"
                                onClick={() => navigate("/user-profile")}
                            >
                                <User size={16} className="tw-min-w-[16px]" />
                                <span>Thông tin cá nhân</span>
                            </li>
                            <li
                                className="tw-flex tw-items-center tw-gap-1.5 tw-pl-2 tw-pr-4 tw-py-3 tw-text-sm tw-text-red-600 hover:tw-bg-gray-100 dark:hover:tw-bg-gray-700 tw-cursor-pointer tw-transition tw-whitespace-nowrap"
                                onClick={handleLogout}
                            >
                                <LogOut size={16} className="tw-min-w-[16px]" />
                                <span>Đăng xuất</span>
                            </li>
                        </ul>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
