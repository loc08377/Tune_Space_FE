import React, { useState } from "react";
import RequestApi from '../../../service/requestAPI/requestAPI';

import { toast } from 'react-toastify';

const CateModal = ({ visible, onClose, onSaved }) => {
    const [name, setName] = useState("");

    const handleSave = async () => {
        if (!name.trim()) return alert("Vui lòng nhập tên thể loại!");

        try {
            const data = {
                name: name,
                status: 2
            }

            const response = await RequestApi({
                pathParams: `/categories`,
                methodParams: 'POST',
                dataParams: data,
            });

            const newCategory = await response.data;

            // Gửi dữ liệu vừa tạo về form cha
            onSaved(newCategory);
            toast.success("Yêu cầu thêm mới thành công!", {
                autoClose: 3000,
            });

            // Reset form và đóng modal
            setName("");
            onClose();
        } catch (error) {
            console.error("Lỗi khi lưu:", error);
            toast.error("Có lỗi xảy ra khi yêu cầu thêm mới!", {
                isLoading: false,
                autoClose: 4000,
            });
        }
    };

    if (!visible) return null;

    return (
        <div className="tw-fixed tw-inset-0 tw-bg-black tw-bg-opacity-50 tw-flex tw-items-center tw-justify-center tw-z-50">
            <div className="tw-bg-white tw-p-6 tw-rounded-lg tw-shadow-lg tw-w-[400px]">
                <h2 className="tw-text-xl tw-font-semibold tw-mb-4">Thêm thể loại</h2>
                <input
                    type="text"
                    placeholder="Tên thể loại"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="tw-w-full tw-border tw-rounded tw-px-3 tw-py-2 tw-mb-4"
                />
                <div className="tw-flex tw-justify-end tw-gap-2">
                    <button onClick={onClose} className="tw-px-4 tw-py-2 tw-bg-gray-300 tw-rounded">
                        Đóng
                    </button>
                    <button
                        onClick={handleSave}
                        className="tw-px-4 tw-py-2 tw-bg-blue-500 tw-text-white tw-rounded"
                    >
                        Lưu
                    </button>
                </div>
            </div>
        </div>

    );
};

export default CateModal;
