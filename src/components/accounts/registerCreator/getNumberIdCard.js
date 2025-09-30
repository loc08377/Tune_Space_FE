import { useState } from "react";
import axios from "axios";
import LivenessUploader from "./liveNess";
import { getUserInfoFromCookie } from "../../../ultis/authUntil";

export default function GetNumberIdCard() {
    const [idImage, setIdImage] = useState(null);   // ảnh CCCD
    const [videoFile, setVideoFile] = useState(null);   // video liveness
    const [cccd, setCccd] = useState("");     // hiển thị số CCCD OCR
    const [loading, setLoading] = useState(false);

   
    const handlePickImage = async (file) => {
        setIdImage(file);
        setCccd("");                                    // xoá kết quả cũ
        if (!file) return;

        try {
            const form = new FormData();
            form.append("idImage", file);
            const { data } = await axios.post("http://localhost:8080/api/idcard/ocr-cccd", form, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            setCccd(data.cccd);
        } catch (err) {
            console.error(err);
            alert("Không trích xuất được số CCCD!");
        }
    };

    /* 🚀 Gửi ảnh + video tới /api/idcard */
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!idImage || !videoFile)
            return alert("Vui lòng chọn ảnh CCCD và quay video liveness!");

        const form = new FormData();
        form.append("idImage", idImage);       
        form.append("video", videoFile);

        const userInfo = getUserInfoFromCookie();   
        if (userInfo) {
            const { id: userId } = userInfo;          
            form.append("userId", userId);
        }
        try {
            setLoading(true);
            const { data } = await axios.post("http://localhost:8080/api/idcard", form, {
                headers: { "Content-Type": "multipart/form-data" },
                // nếu bạn dùng cookie‑session
            });
            setCccd(data.numberId);              // BE cũng trả về số CCCD
            alert("Đã gửi xác thực – vui lòng chờ duyệt!");
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Gửi thất bại!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="tw-max-w-lg tw-mx-auto tw-p-6 tw-bg-[#1b0c24] tw-rounded-3xl tw-space-y-6 tw-z-50">
            <h1 className="tw-text-2xl tw-font-semibold tw-text-center tw-text-white">
                Xác thực CCCD
            </h1>

            <form onSubmit={handleSubmit} className="tw-space-y-4">
                {/* Ảnh CCCD */}
                <label className="tw-block">
                    <span className="tw-text-white">Ảnh mặt trước CCCD</span>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handlePickImage(e.target.files[0])}
                        className="tw-block tw-mt-1 tw-w-full tw-text-white/80"
                    />
                </label>

                {/* Video liveness */}
                <LivenessUploader onVideoReady={setVideoFile} />

                <button
                    disabled={loading || !idImage || !videoFile}
                    className="tw-w-full tw-bg-emerald-500 disabled:tw-opacity-60 tw-text-white tw-font-medium tw-py-2 tw-rounded-2xl"
                >
                    {loading ? "Đang gửi..." : "Gửi xác thực"}
                </button>
            </form>

            {cccd && (
                <div className="tw-text-center tw-text-lg tw-text-emerald-400">
                    Số&nbsp;CCCD: <strong>{cccd}</strong>
                </div>
            )}
        </div>

    );

}

