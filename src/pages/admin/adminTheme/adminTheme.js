import React, { useState, useEffect } from 'react';
import CustomTheme from './adminCustomTheme';
import ManagerTheme from './adminManagertheme';



function AdminTheme({ setCompactSidebar }) {
    const [activeTab, setActiveTab] = useState('theme');
    const [showCustomize, setShowCustomize] = useState(false);
    const [type, setType] = useState(null);
    const [dataThemeEdit, setDataThemeEdit] = useState(null);


    // Cập nhật trạng thái compactSidebar
    useEffect(() => {
        setCompactSidebar?.(activeTab === 'customize');
    }, [activeTab, setCompactSidebar]);

    useEffect(() => {
        if (dataThemeEdit != null) {
            setActiveTab('customize'); // Reset nếu chuyển về tab khác
        }
    }, [dataThemeEdit]);

    // Trì hoãn render CustomTheme 1.4s
    useEffect(() => {
        if (activeTab === 'customize') {
            const timer = setTimeout(() => {
                setShowCustomize(true);
            }, 600);
            return () => clearTimeout(timer); // Xóa timeout nếu đổi tab nhanh
        } else {
            setShowCustomize(false); // Reset nếu chuyển về tab khác
        }
    }, [activeTab]);

    return (
        <div className="tw-p-2 tw-bg-gray-50 tw-text-black">
            {/* Tabs */}
            <div className="tw-flex tw-gap-4 tw-border-b tw-mb-2 tw-text-zinc-900">
                {[
                    { key: 'theme', label: 'Giao diện' },
                    { key: 'customize', label: 'Tùy chỉnh' }
                ].map(({ key, label }) => (
                    <button
                        key={key}
                        onClick={() => setActiveTab(key)}
                        className={`tw-pb-2 tw-border-b-2 tw-transition ${activeTab === key
                            ? 'tw-border-blue-500 tw-text-blue-600 tw-font-semibold'
                            : 'tw-border-transparent tw-text-gray-500 hover:tw-text-blue-500'
                            }`}
                    >
                        {label}
                    </button>
                ))}
            </div>

            {/* Nội dung tab */}
            <div>
                {activeTab === 'theme' && <ManagerTheme setActiveTab={setActiveTab} setType={type} dataThemeEdit={setDataThemeEdit} />}
                {activeTab === 'customize' && showCustomize && <CustomTheme type={type} dataThemeEdit={dataThemeEdit} />}
            </div>
        </div>
    );
}

export default AdminTheme;
