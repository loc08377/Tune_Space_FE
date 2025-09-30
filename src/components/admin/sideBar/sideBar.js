import { NavLink } from 'react-router-dom';
import {
    Home, Music, Users, FileMusic,
    UserCircle, X, FileWarning, BookUser
} from 'lucide-react';

const navItems = [
    { label: 'Thống kê', icon: <Home size={18} />, path: '/admin' },
    { label: 'Thể loại', icon: <Music size={18} />, path: '/admin/category' },
    { label: 'Nghệ sĩ', icon: <UserCircle size={18} />, path: '/admin/artist' },
    { label: 'Bài hát', icon: <FileMusic size={18} />, path: '/admin/songs' },
    { label: 'Gói đăng ký', icon: <FileMusic size={18} />, path: '/admin/sub_packs' },
    { label: 'Tài khoản', icon: <Users size={18} />, path: '/admin/account' },
    { label: 'Báo cáo', icon: <FileWarning size={18} />, path: '/admin/report' },
    { label: 'Nhà sáng tạo', icon: <BookUser size={18} />, path: '/admin/listCreator' },
    { label: 'Yêu cầu rút tiền', icon: <BookUser size={18} />, path: '/admin/payComfig' },
    { label: 'Giao diện chủ đề', icon: <BookUser size={18} />, path: '/admin/theme' },
];
const Sidebar = ({ isOpen, setIsOpen, compact = false }) => {
    return (
        <>
            {/* Overlay khi mở trên mobile */}
            <div
                className={`tw-fixed tw-inset-0 tw-bg-black tw-bg-opacity-30 tw-z-30 md:tw-hidden tw-transition-opacity tw-duration-300 ${isOpen ? 'tw-block' : 'tw-hidden'}`}
                onClick={() => setIsOpen(false)}
            />

            {/* Sidebar chính */}
            <aside
                className={`tw-fixed tw-z-40 tw-inset-y-0 tw-left-0
                            ${compact ? 'tw-w-[64px]' : 'tw-w-[250px]'}
                            tw-bg-white dark:tw-bg-gray-800 tw-border-r dark:tw-border-gray-700
                            tw-transform tw-transition-all tw-duration-500 tw-ease-in-out
                            ${isOpen ? 'tw-translate-x-0' : '-tw-translate-x-full'} 
                            md:tw-translate-x-0 md:tw-static md:tw-block
                        `}
            >


                {/* Header */}
                <div className="tw-p-6 tw-text-lg tw-font-bold tw-text-gray-700 dark:tw-text-white tw-flex tw-justify-between tw-items-center">
                    <a href="/" className="tw-no-underline tw-text-dark">🎵 <span className={`${compact ? 'tw-hidden' : ''}`}>Music Admin</span>
                    </a>
                    <button className="md:tw-hidden tw-text-gray-500 dark:tw-text-white" onClick={() => setIsOpen(false)}>
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="tw-px-4 tw-flex tw-flex-col tw-gap-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/admin'}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                `tw-group tw-flex tw-items-center tw-gap-3 tw-p-2 tw-rounded-md tw-font-medium tw-text-base tw-transition-all tw-duration-200 no-underline [text-decoration:none]  ${isActive
                                    ? 'tw-bg-blue-500 tw-text-white tw-shadow-md'
                                    : 'tw-text-gray-700 dark:tw-text-gray-300 hover:tw-bg-gray-100 dark:hover:tw-bg-gray-700 hover:tw-text-blue-600'
                                }`
                            }
                        >
                            <span className={`tw-flex tw-items-center tw-transition-transform group-hover:tw-scale-125 ${compact ? 'tw-justify-center tw-w-full' : 'tw-gap-2'}`}>
                                {item.icon}
                                {!compact && <span className="tw-truncate">{item.label}</span>}
                            </span>
                        </NavLink>
                    ))}
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
