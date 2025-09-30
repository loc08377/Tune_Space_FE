import { useState, useEffect } from 'react';
import { Moon, Sun, Menu } from 'lucide-react';
import avatarDefault from '../../../src/assets/avatar.jpg'; // ảnh avatar mặc định

const Navbar = ({ onMenuClick }) => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [user] = useState({
        name: 'Nguyễn Văn A',
        avatar: avatarDefault,
    });

    useEffect(() => {
        const dark = localStorage.getItem('theme') === 'dark';
        setIsDarkMode(dark);
        document.documentElement.classList.toggle('dark', dark);
    }, []);

    const toggleDarkMode = () => {
        const newMode = !isDarkMode;
        setIsDarkMode(newMode);
        document.documentElement.classList.toggle('dark', newMode);
        localStorage.setItem('theme', newMode ? 'dark' : 'light');
    };

    return (
        <nav className="tw-w-full tw-h-[8vh] tw-bg-white dark:tw-bg-gray-700 tw-px-4 tw-py-3 tw-shadow tw-flex tw-justify-between tw-items-center">
            {/* Nút mở sidebar ở mobile */}
            <button
                className="tw-text-gray-700 dark:tw-text-gray-200 md:tw-hidden"
                onClick={onMenuClick}
            >
                <Menu size={24} />
            </button>

            {/* Tiêu đề hoặc logo */}
            <h1 className="tw-text-lg tw-font-semibold tw-text-gray-800 dark:tw-text-white tw-hidden md:tw-block">
                Creator Dashboard
            </h1>

            {/* Dark mode toggle + user info */}
            <div className="tw-flex tw-items-center tw-gap-4">
                {/* 
                <button
                    onClick={toggleDarkMode}
                    className="tw-text-gray-600 dark:tw-text-gray-200 tw-hover:text-black dark:tw-hover:text-white"
                >
                    {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button> 
                */}

                <div className="tw-flex tw-items-center tw-gap-2">
                    <img
                        src={user.avatar}
                        alt="avatar"
                        className="tw-w-8 tw-h-8 tw-rounded-full tw-object-cover"
                    />
                    <span className="tw-text-sm tw-text-gray-700 dark:tw-text-white tw-font-medium tw-hidden sm:tw-block">
                        {user.name}
                    </span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
