import { useState } from 'react';
import Sidebar from '../../components/creator/sideBar';
import Navbar from '../../components/creator/navBar';





function AdminLayout({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="tw-flex tw-h-screen tw-bg-gray-50 dark:tw-bg-gray-900 tw-overflow-hidden">
            <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

            <div className="tw-flex tw-flex-col tw-flex-1 tw-min-h-0">
                <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

                {/* main cuộn khi dài hơn, không cuộn khi ngắn */}
                <main className="tw-flex-1 tw-overflow-y-auto tw-p-4">
                    {children}
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;
