import { useState, useEffect } from "react";
import { InputAdmin } from '../../../components/ui/input/input';
import { Label } from '../../../components/ui/label/label';
import { uploadToCloudinary } from "../../../pages/admin/song/cloudinary";
import RequestApi from "../../../service/requestAPI/requestAPI";
import { toast } from 'react-toastify';
import { set } from "lodash";

export default function ModalAlbum({ isOpen, onClose, albumData, onSuccess }) {
    const [name, setName] = useState(albumData?.name || '');
    const [coverImage, setCoverImage] = useState(albumData?.coverImage || '');
    const [status, setStatus] = useState(true); // mặc định hoạt động
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (albumData) {
            setName(albumData.name || '');
            setCoverImage(albumData.cover || '');
            setStatus(albumData.status ?? true); // fallback nếu null
        } else {
            setName('');
            setCoverImage('');
            setStatus(true);
        }
    }, [albumData]);

    const handleSubmit = async () => {
        if (!name.trim()) {
            toast.warning("Tên album không được để trống!");
            return;
        }

        setIsSaving(true);
        const toastId = toast.loading('Đang lưu album');

        try {
            const img = coverImage ? await uploadToCloudinary(coverImage) : '';

            const payload = {
                name,
                coverImage: img,
                status: Boolean(status)
            };

            const apiPath = albumData
                ? `/creator/albums/update/${albumData.id}`
                : `/creator/albums/create`;

            const method = albumData ? "PUT" : "POST";

            const res = await RequestApi({
                pathParams: apiPath,
                methodParams: method,
                dataParams: payload,
            });

            if (res && res.status === 0) {
                toast.update(toastId, {
                    render: "Lưu album thành công",
                    type: "success",
                    isLoading: false,
                    autoClose: 3000,
                });
                onSuccess?.();
                onClose();
            } else {
                toast.update(toastId, {
                    render: " Đã xảy ra lỗi khi lưu album!",
                    type: "error",
                    isLoading: false,
                    autoClose: 3000,
                });
            }
        } catch (err) {
            console.error(' Lỗi khi lưu album:', err);
            toast.update(toastId, {
                render: " Có lỗi xảy ra khi gọi API!",
                type: "error",
                isLoading: false,
                autoClose: 3000,
            });
        } finally {
            setIsSaving(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="tw-fixed tw-inset-0 tw-bg-black/40 tw-flex tw-items-center tw-justify-center tw-z-50">
            <div className="tw-bg-white tw-rounded-xl tw-p-6 tw-w-full tw-max-w-md">
                <h2 className="tw-text-xl tw-font-semibold tw-mb-4">
                    {albumData ? "Cập nhật album" : "Thêm album mới"}
                </h2>

                <div className="tw-space-y-4">
                    <div>
                        <label className="tw-font-medium">Tên album</label>
                        <input
                            className="tw-w-full tw-border tw-rounded-md tw-px-3 tw-py-2"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="tw-flex-1">
                        <Label htmlFor="hinh">Ảnh bìa</Label>
                        <InputAdmin id="hinh" type="file" accept="image/*" onChange={(e) => setCoverImage(e.target.files[0])} />
                        {coverImage && (
                            <img
                                src={
                                    coverImage instanceof File
                                        ? URL.createObjectURL(coverImage)
                                        : coverImage
                                }
                                alt="preview"
                                className="tw-w-32 tw-h-32 tw-rounded-lg tw-mt-3 tw-object-cover tw-border tw-shadow"
                            />
                        )}
                    </div>

                    <div>
                        <label className="tw-font-medium">Trạng thái</label>
                        <select
                            className="tw-w-full tw-border tw-rounded-md tw-px-3 tw-py-2"
                            value={status ? "0" : "1"}
                            onChange={(e) => setStatus(e.target.value === "0")}
                        >
                            <option value="0">Hoạt động</option>
                            <option value="1">Ngưng hoạt động</option>
                        </select>
                    </div>
                </div>

                <div className="tw-flex tw-justify-end tw-mt-6 tw-space-x-2">
                    <button
                        onClick={onClose}
                        className="tw-px-4 tw-py-2 tw-border tw-rounded-md tw-bg-gray-200 hover:tw-bg-gray-300"
                    >
                        Hủy
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={isSaving}
                        className={`tw-px-4 tw-py-2 tw-rounded-md tw-text-white ${isSaving
                                ? 'tw-bg-gray-400 cursor-not-allowed'
                                : 'tw-bg-blue-600 hover:tw-bg-blue-700'
                            }`}
                    >
                        {isSaving ? "Đang lưu..." : (albumData ? "Cập nhật" : "Thêm")}
                    </button>
                </div>
            </div>
        </div>
    );
}
