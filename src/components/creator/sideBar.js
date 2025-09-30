import { NavLink } from 'react-router-dom';
import { useEffect, useState } from "react";
import {
    Home,
    Music,
    Users,
    FileMusic,
    UserCircle,
    X,
    FileWarning,
    MessageCircle,
} from 'lucide-react';
import RequestApi from '../../service/requestAPI/requestAPI';

const Sidebar = ({ isOpen, setIsOpen }) => {

    const [checkEarnMoney, setCheckEarnMoney] = useState(false)

    const navItems = [
        { label: 'Thống kê', icon: <Home size={18} />, path: '/creator' },
        { label: 'Bài hát', icon: <FileMusic size={18} />, path: '/creator/songs' },
        { label: 'Album', icon: <Music size={18} />, path: '/creator/album' },
        checkEarnMoney
            ? { label: 'Số dư & Rút tiền', icon: <FileWarning size={18} />, path: '/creator/payout' }
            : { label: 'Kiếm tiền', icon: <FileWarning size={18} />, path: '/creator/earn-money' },
        // { label: 'Số dư & Rút tiền', icon: <FileWarning size={18} />, path: '/creator/payout' },
        //     { label: 'Kiếm tiền', icon: <FileWarning size={18} />, path: '/creator/earn-money' },
    ];


    const fetchCheckEarnMoney = async () => {
        try {
            const response = await RequestApi({
                pathParams: `/user-ravenue/checkEarnMoney`,
                methodParams: "GET",
            });
            if (response.status === 0 && response.data.eligibleToEarn === true) {
                setCheckEarnMoney(true);
            }
        } catch (error) {
            console.log("error nef " + error);
        }
    };
    useEffect(() => {
        fetchCheckEarnMoney();
    }, []);
    return (
        <>
            {/* Overlay khi mở trên mobile */}
            <div
                className={`tw-fixed tw-inset-0 tw-bg-black tw-bg-opacity-30 tw-z-30 md:tw-hidden tw-transition-opacity tw-duration-300 ${isOpen ? 'tw-block' : 'tw-hidden'
                    }`}
                onClick={() => setIsOpen(false)}
            />

            {/* Sidebar chính */}
            <aside
                className={`tw-fixed tw-z-40 tw-inset-y-0 tw-left-0 tw-w-64 tw-bg-white dark:tw-bg-gray-800 tw-border-r dark:tw-border-gray-700 
        tw-transform tw-transition-transform tw-duration-300
        ${isOpen ? 'tw-translate-x-0' : '-tw-translate-x-full'} 
        md:tw-translate-x-0 md:tw-static md:tw-block`}
            >
                {/* Phần đầu Sidebar */}
                <div className="tw-p-6 tw-text-lg tw-font-bold tw-text-gray-700 dark:tw-text-white tw-flex tw-justify-between tw-items-center">
                    <a href='/' className='tw-no-underline tw-text-dark'>🎵 Music Creator</a>
                    {/* Nút đóng sidebar ở mobile */}
                    <button
                        className="md:tw-hidden tw-text-gray-500 dark:tw-text-white"
                        onClick={() => setIsOpen(false)}
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="tw-px-4 tw-flex tw-flex-col tw-gap-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/creator'}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                `tw-group tw-flex tw-items-center tw-gap-3 tw-p-3 tw-rounded-xl tw-font-medium tw-text-base tw-transition-all tw-duration-300
                                    no-underline [text-decoration:none] 
                                    ${isActive
                                    ? 'tw-bg-gradient-to-r tw-from-indigo-500 tw-to-purple-500 tw-text-white tw-shadow-lg tw-scale-105'
                                    : 'tw-text-gray-700 dark:tw-text-gray-300 hover:tw-bg-gray-100 dark:hover:tw-bg-gray-800 hover:tw-text-indigo-500'
                                }`
                            }
                        >
                            <span className="tw-flex tw-items-center tw-gap-2 tw-transition-transform group-hover:tw-scale-110">
                                {item.icon}
                                <span className="tw-truncate">{item.label}</span>
                            </span>
                        </NavLink>

                    ))}
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
