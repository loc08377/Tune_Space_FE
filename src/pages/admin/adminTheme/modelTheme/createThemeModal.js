import React, { useState } from "react";
import { toast } from "react-toastify";
import { refConfig, push, set, get } from "../../../../config/firebaseConfig";
import { uploadToCloudinary } from "../../song/cloudinary";

// Hàm convert
const convertThemeForFirebase = (theme) => ({
    ...theme,
    properties: theme.properties, // giữ nguyên key gốc, không đổi
});

function CreateThemeModal({ theme, onClose, onThemeSaved }) {
    const [themeName, setThemeName] = useState("");
    const [themeImage, setThemeImage] = useState(null);
    const [isSaving, setIsSaving] = useState(false);

    const handleSaveTheme = async () => {
        if (!themeName.trim()) return toast.warning("Vui lòng nhập tên theme!");
        if (!themeImage) return toast.warning("Vui lòng chọn ảnh đại diện cho theme!");

        try {
            setIsSaving(true);
            const themeRef = refConfig("themes");
            const snapshot = await get(themeRef);

            if (snapshot.exists()) {
                const themes = snapshot.val();
                const isDuplicate = Object.values(themes).some(
                    (t) => t.title.toLowerCase() === themeName.trim().toLowerCase()
                );
                if (isDuplicate) {
                    toast.warning("Tên theme đã tồn tại, vui lòng chọn tên khác!");
                    setIsSaving(false);
                    return;
                }
            }

            const uploadedUrl = await uploadToCloudinary(themeImage, "/themes/avatar");
            const newThemeRef = push(themeRef);

            await set(newThemeRef, {
                ...convertThemeForFirebase(theme),
                title: themeName,
                cardArtist: uploadedUrl,
            });

            toast.success("Đã lưu chủ đề thành công!");
            onThemeSaved();
            setThemeName("");
            setThemeImage(null);
        } catch (error) {
            console.error(error);
            toast.error("Vui lòng thử lại!");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="tw-fixed tw-inset-0 tw-bg-black/50 tw-flex tw-items-center tw-justify-center tw-z-50">
            <div className="tw-bg-white tw-p-6 tw-rounded-lg tw-shadow-lg tw-w-[300px]">
                <h3 className="tw-text-lg tw-font-semibold mb-3">Tạo chủ đề mới</h3>

                <input
                    type="text"
                    placeholder="Tên chủ đề"
                    value={themeName}
                    onChange={(e) => setThemeName(e.target.value)}
                    className="tw-w-full tw-mb-3 tw-p-2 tw-border tw-rounded"
                />

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setThemeImage(e.target.files[0])}
                    className="tw-w-full tw-mb-3"
                />

                {themeImage && (
                    <img
                        src={URL.createObjectURL(themeImage)}
                        alt="preview"
                        className="tw-w-full tw-h-32 tw-object-cover tw-rounded mb-3"
                    />
                )}

                <div className="tw-flex tw-justify-end tw-gap-2">
                    <button
                        className="tw-px-3 tw-py-1 tw-rounded tw-bg-gray-300 hover:tw-bg-gray-400"
                        onClick={onClose}
                        disabled={isSaving}
                    >
                        Huỷ
                    </button>
                    <button
                        className="tw-px-3 tw-py-1 tw-rounded tw-bg-blue-500 tw-text-white hover:tw-bg-blue-600"
                        onClick={handleSaveTheme}
                        disabled={isSaving}
                    >
                        {isSaving ? "Đang lưu..." : "Lưu"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CreateThemeModal;
