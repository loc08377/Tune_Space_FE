import React, { useState } from "react";
import { toast } from "react-toastify";
import validator from "validator";

import { uploadToCloudinary } from '../../../pages/admin/song/cloudinary';
import RequestApi from '../../../service/requestAPI/requestAPI';

const ArtistModal = ({ visible, onClose, onSaved }) => {
    const [fullName, setFullName] = useState("");
    const [avatar, setAvatar] = useState(null);
    const [hometown, setHometown] = useState("");
    const [biography, setBiography] = useState("");
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!visible) return null;

    const validateForm = () => {
        const newErrors = {};

        if (validator.isEmpty(fullName.trim())) {
            newErrors.fullName = "Tên nghệ sĩ không được để trống.";
        }

        if (validator.isEmpty(hometown.trim())) {
            newErrors.hometown = "Quê quán không được để trống.";
        }

        if (validator.isEmpty(biography.trim())) {
            newErrors.biography = "Tiểu sử không được để trống.";
        }

        if (!avatar) {
            newErrors.avatar = "Vui lòng chọn ảnh đại diện.";
        } else if (!avatar.type.startsWith("image/")) {
            newErrors.avatar = "Ảnh đại diện phải là định dạng hình ảnh.";
        } else if (avatar.size > 5 * 1024 * 1024) {
            newErrors.avatar = "Ảnh đại diện không được vượt quá 5MB.";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = async () => {
        if (isSubmitting) return;
        if (!validateForm()) {
            toast.error("Vui lòng kiểm tra lại thông tin.");
            return;
        }

        setIsSubmitting(true);
        const loadingToast = toast.loading("Đang lưu dữ liệu...");

        try {
            const avatarUrl = await uploadToCloudinary(avatar, 'artists/avatars');
            const data = {
                fullName,
                hometown,
                biography,
                avatar: avatarUrl,
                status: 2
            };

            const response = await RequestApi({
                pathParams: `/artists`,
                methodParams: 'POST',
                dataParams: data,
            });
            const newArtist = await response.data;

            onSaved(newArtist);
            toast.update(loadingToast, {
                render: "Đã thêm nghệ sĩ thành công!",
                type: "success",
                isLoading: false,
                autoClose: 3000,
            });

            // Reset form
            setFullName("");
            setHometown("");
            setBiography("");
            setAvatar(null);
            setErrors({});
            onClose();
        } catch (error) {
            console.error("Lỗi khi lưu nghệ sĩ:", error);
            toast.update(loadingToast, {
                render: "Có lỗi xảy ra khi thêm nghệ sĩ!",
                type: "error",
                isLoading: false,
                autoClose: 4000,
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="tw-fixed tw-inset-0 tw-bg-black tw-bg-opacity-50 tw-flex tw-items-center tw-justify-center tw-z-50">
            <div className="tw-bg-white tw-p-6 tw-rounded-lg tw-shadow-lg tw-w-[500px] tw-max-h-[90vh] tw-overflow-y-auto">
                <h2 className="tw-text-xl tw-font-semibold tw-mb-4 tw-text-indigo-600">Thêm nghệ sĩ mới</h2>

                <div className="tw-mb-3">
                    <label className="tw-font-medium tw-block">Tên nghệ sĩ</label>
                    <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="tw-w-full tw-border tw-rounded tw-px-3 tw-py-2"
                    />
                    {errors.fullName && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.fullName}</p>}
                </div>

                <div className="tw-mb-3">
                    <label className="tw-font-medium tw-block">Quê quán</label>
                    <input
                        type="text"
                        value={hometown}
                        onChange={(e) => setHometown(e.target.value)}
                        className="tw-w-full tw-border tw-rounded tw-px-3 tw-py-2"
                    />
                    {errors.hometown && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.hometown}</p>}
                </div>

                <div className="tw-mb-3">
                    <label className="tw-font-medium tw-block">Tiểu sử</label>
                    <textarea
                        value={biography}
                        onChange={(e) => setBiography(e.target.value)}
                        rows={4}
                        className="tw-w-full tw-border tw-rounded tw-px-3 tw-py-2"
                    />
                    {errors.biography && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.biography}</p>}
                </div>

                <div className="tw-mb-3">
                    <label className="tw-font-medium tw-block">Ảnh đại diện</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setAvatar(e.target.files[0])}
                        className="tw-w-full"
                    />
                    {errors.avatar && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.avatar}</p>}
                    {avatar && (
                        <div className="tw-mt-2">
                            <img
                                src={URL.createObjectURL(avatar)}
                                alt="Preview"
                                className="tw-w-24 tw-h-24 tw-rounded tw-object-cover tw-border"
                            />
                        </div>
                    )}
                </div>

                <div className="tw-flex tw-justify-end tw-gap-2 tw-mt-4">
                    <button onClick={onClose} className="tw-px-4 tw-py-2 tw-bg-gray-300 tw-rounded">
                        Hủy
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={isSubmitting}
                        className={`tw-px-4 tw-py-2 tw-text-white tw-rounded ${isSubmitting ? "tw-bg-indigo-300" : "tw-bg-indigo-600 hover:tw-bg-indigo-700"}`}
                    >
                        {isSubmitting ? "Đang lưu..." : "Lưu"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ArtistModal;
