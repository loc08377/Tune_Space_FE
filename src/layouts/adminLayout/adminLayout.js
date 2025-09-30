import { useState, cloneElement, isValidElement } from 'react';
import Sidebar from '../../components/admin/sideBar/sideBar';
import Navbar from '../../components/admin/sideBar/navBar';
import { useLocation } from 'react-router-dom';

function AdminLayout({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [compactSidebar, setCompactSidebar] = useState(false);
    const location = useLocation();
    const isThemePage = location.pathname.startsWith('/admin/theme');

    return (
        <div className="tw-flex tw-h-screen tw-bg-gray-50 dark:tw-bg-gray-900 tw-overflow-hidden">
            <Sidebar
                isOpen={isSidebarOpen}
                setIsOpen={setIsSidebarOpen}
                compact={compactSidebar}
            />

            <div className="tw-flex tw-flex-col tw-flex-1 tw-min-h-0">
                <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

                <main
                    className={`tw-flex-1 tw-overflow-y-auto ${isThemePage ? '' : 'tw-p-4'}`}
                >
                    {isValidElement(children)
                        ? cloneElement(children, { setCompactSidebar })
                        : children}
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;
