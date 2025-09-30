import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { refConfig, push, set, get, update } from "../../../config/firebaseConfig";
import { uploadToCloudinary } from "../song/cloudinary";
import CreateThemeModal from "./modelTheme/createThemeModal";

// ---- Data mặc định ----
const dataTheme_default = {
    title: "",
    cardArtist: "",
    properties: {
        backgroundImg: "",
        bgMain: "",
        sider_bar_left: "",
        bg_black_dusty: "",
        color_sider_bar_left: "",
        hover_black_dusty: "",
        bg_theme: "",

        // footer
        bg_footer: "",
        color_footer: "",
        color_active_1: "",
        color_active_2: "",
        bg_track_ref: "",
        bg_track_ref_chidl: "",

        // main content
        bg_sider_bar_right: "",
        bg_content: "",
        bg_content_active: "",
        bg_content_hover: "",

        // user profile
        bg_tab: "",
        text_color_profile_tab: "",
        text_color_profile_content: "",
        hover_text_color_profile_content: "",
    },
};

// ---- Helpers ----
const rgbaRegex = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/;
const parseRgba = (value) => {
    if (!value) return { r: 0, g: 0, b: 0, a: 1 };
    const match = value.match(rgbaRegex);
    if (!match) return { r: 0, g: 0, b: 0, a: 1 };
    return { r: parseInt(match[1]), g: parseInt(match[2]), b: parseInt(match[3]), a: match[4] !== undefined ? parseFloat(match[4]) : 1 };
};
const rgbToHex = (r, g, b) => "#" + [r, g, b].map(x => x.toString(16).padStart(2, "0")).join("");
const hexToRgb = (hex) => {
    const bigint = parseInt(hex.slice(1), 16);
    return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 };
};
const buildRgba = (hex, alpha) => {
    const { r, g, b } = hexToRgb(hex);
    return `rgba(${r},${g},${b},${alpha})`;
};

// ---- Bản đồ key → label hiển thị ----
const themeKeyMap = {
    backgroundImg: "Ảnh nền",
    bgMain: "Màu nền chính",
    sider_bar_left: "Nền thanh đều hướng trái",
    bg_black_dusty: "Nền các thẻ âm nhạc",
    color_sider_bar_left: "Màu chữ thanh điều hướng trái",
    hover_black_dusty: "Hover đen bụi",
    bg_theme: "Nền modal chủ để",

    // footer
    bg_footer: "Nền phát nhạc",
    color_footer: "Màu chữ toàn cục",
    color_active_1: "Màu active 1",
    color_active_2: "Màu active 2",
    bg_track_ref: "Nền track ref",
    bg_track_ref_chidl: "Nền track ref child",

    // main content
    bg_sider_bar_right: "Sidebar phải",
    bg_content: "Nền active thẻ nhạc điều hướng phải",
    bg_content_active: "Nền active tab điều hướng phải",
    bg_content_hover: "Nền content hover",

    // user profile
    bg_tab: "Nền tab profile",
    text_color_profile_tab: "Màu chữ tab profile",
    text_color_profile_content: "Màu chữ content profile",
    hover_text_color_profile_content: "Hover chữ content profile",
};

// ---- Convert Firebase → hiển thị ----
const convertThemeForDisplay = (properties) =>
    Object.entries(properties).map(([key, value]) => ({
        key,
        label: themeKeyMap[key] || key,
        value,
    }));

// ---- Convert hiển thị → Firebase ----
const convertDisplayToFirebase = (displayArray) => {
    const obj = {};
    displayArray.forEach(({ key, value }) => (obj[key] = value));
    return obj;
};

// ---- Component ----
function CustomTheme({ dataThemeEdit }) {
    const [isLoading, setIsLoading] = useState(true);
    const [theme, setTheme] = useState(dataTheme_default);

    const [showModal, setShowModal] = useState(false);

    // Cập nhật property
    const handleChange = (key, value) => {
        setTheme(prev => ({
            ...prev,
            properties: {
                ...prev.properties,
                [key]: value,
            },
        }));
    };

    const normalizeColor = (value) => {
        if (!value) return "rgba(0,0,0,1)";
        if (value.startsWith("rgba") || value.startsWith("rgb")) return value;
        if (value.startsWith("#")) {
            const { r, g, b } = hexToRgb(value);
            return `rgba(${r},${g},${b},1)`;
        }
        return value;
    };

    // load dataThemeEdit
    useEffect(() => {
        if (dataThemeEdit) {
            const normalizedProperties = Object.fromEntries(
                Object.entries({ ...dataTheme_default.properties, ...dataThemeEdit.properties }).map(([key, val]) => [
                    key,
                    normalizeColor(val),
                ])
            );
            const mergedTheme = { ...dataTheme_default, ...dataThemeEdit, properties: normalizedProperties };
            setTheme(mergedTheme);
            handleApplyTheme(mergedTheme.properties);
        }
    }, [dataThemeEdit]);

    const handleApplyTheme = (themeDetails) => {
        localStorage.setItem("user_setting_theme", JSON.stringify(themeDetails));
        Object.entries(themeDetails).forEach(([key, value]) => {
            if (key === "backgroundImg" || key === "bgMain") return;
            document.documentElement.style.setProperty(`--${key}`, value);
        });
        if (themeDetails.backgroundImg) {
            document.documentElement.style.setProperty("--backgroundImg", `url(${themeDetails.backgroundImg})`);
            document.documentElement.style.setProperty("--bgMain", "");
        } else if (themeDetails.bgMain) {
            document.documentElement.style.setProperty("--bgMain", themeDetails.bgMain);
            document.documentElement.style.setProperty("--backgroundImg", "");
        }
    };

    const handleUpdateTheme = async () => {
        try {
            if (!theme.title) return toast.warning("Theme chưa có title để cập nhật!");
            const themeRef = refConfig("themes");
            const snapshot = await get(themeRef);
            if (!snapshot.exists()) return toast.error("Chưa có theme nào trong hệ thống!");

            const themes = snapshot.val();
            const themeKey = Object.keys(themes).find(
                (key) => themes[key].title.toLowerCase() === theme.title.toLowerCase()
            );
            if (!themeKey) return toast.error("Không tìm thấy theme để cập nhật!");

            await update(refConfig(`themes/${themeKey}`), {
                ...theme,
                title: theme.title,
                properties: convertDisplayToFirebase(convertThemeForDisplay(theme.properties)),
            });

            toast.success("Cập nhật theme thành công!");
        } catch (error) {
            console.error(error);
            toast.error("Vui lòng thử lại!");
        }
    };

    // gửi theme sang iframe
    useEffect(() => {
        const iframe = document.querySelector("iframe");
        if (iframe?.contentWindow) iframe.contentWindow.postMessage({ type: "APPLY_THEME", theme }, "*");
    }, [theme]);

    return (
        <div className="tw-flex tw-h-[92vh] tw-gap-4">
            {/* Preview trang chính */}
            <div className="tw-flex-1 tw-relative tw-border tw-rounded tw-shadow tw-overflow-hidden">
                {isLoading && (
                    <div className="tw-absolute tw-inset-0 tw-bg-white/70 tw-z-10 tw-flex tw-flex-col tw-items-center tw-justify-center">
                        <div className="tw-border-4 tw-border-blue-300 tw-border-t-transparent tw-rounded-full tw-w-10 tw-h-10 tw-animate-spin"></div>
                        <p className="tw-mt-2 tw-text-gray-600">Loading...</p>
                    </div>
                )}
                <iframe
                    src="http://localhost:3000"
                    title="Giao diện trang chính"
                    className="tw-w-full tw-h-full tw-border-0"
                    sandbox="allow-scripts allow-same-origin"
                    onLoad={() => setIsLoading(false)}
                />
            </div>

            {/* Tuỳ chỉnh bên phải */}
            <div className="tw-w-[250px] tw-bg-white tw-p-4 tw-rounded tw-shadow tw-flex tw-flex-col">
                <h2 className="tw-text-lg tw-font-semibold tw-mb-4">Tuỳ chỉnh giao diện</h2>

                <div className="tw-flex-1 tw-flex tw-flex-col tw-gap-4 tw-overflow-y-auto">
                    {/* Nền */}
                    <div className="tw-flex tw-flex-col tw-gap-2 tw-p-2 tw-border tw-rounded">
                        <span className="tw-text-sm tw-font-medium">Màu nền toàn cục</span>
                        {(() => {
                            const { r, g, b, a } = parseRgba(theme.properties.bgMain || "rgba(0,0,0,1)");
                            const hex = rgbToHex(r, g, b);
                            return (
                                <div className="tw-flex tw-flex-col tw-gap-1">
                                    <input
                                        type="color"
                                        value={hex}
                                        onChange={(e) => {
                                            const newColor = buildRgba(e.target.value, a);
                                            handleChange("bgMain", newColor);
                                            handleChange("backgroundImg", "");
                                        }}
                                    />
                                    <input
                                        type="range"
                                        min="0"
                                        max="1"
                                        step="0.01"
                                        value={a}
                                        onChange={(e) => {
                                            const newColor = buildRgba(hex, e.target.value);
                                            handleChange("bgMain", newColor);
                                        }}
                                    />
                                    <span className="tw-text-xs tw-text-gray-500">Alpha: {a}</span>
                                </div>
                            );
                        })()}
                        <span className="tw-text-sm tw-font-medium  tw-mt-2">Ảnh nền toàn cục</span>

                        <div className="tw-flex tw-flex-col tw-gap-2">
                            <label className="tw-relative tw-cursor-pointer tw-border tw-border-dashed tw-border-gray-300 tw-rounded-lg tw-p-4 tw-text-center tw-bg-gray-50 hover:tw-bg-gray-100 hover:tw-border-blue-400 tw-transition">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="tw-h-8 tw-w-8 tw-mx-auto tw-text-gray-400"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M12 12v6m0 0l-3-3m3 3l3-3M12 4v8" />
                                </svg>
                                <span className="tw-block tw-mt-2 tw-text-gray-600 tw-text-sm">Click hoặc kéo ảnh vào đây để tải lên</span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="tw-absolute tw-inset-0 tw-w-full tw-h-full tw-opacity-0 tw-cursor-pointer"
                                    onChange={async (e) => {
                                        const file = e.target.files[0];
                                        if (!file) return;
                                        try {
                                            const uploadedUrl = await uploadToCloudinary(file, "/themes/backgrounds");
                                            handleChange("backgroundImg", uploadedUrl);
                                            handleChange("bgMain", "");
                                            // toast.success("Tải hình nền lên Cloudinary thành công!");
                                        } catch (err) {
                                            toast.error("Upload hình nền thất bại!");
                                            console.error(err);
                                        }
                                    }}
                                />
                            </label>

                            {/* Preview ảnh */}
                            {theme.properties.backgroundImg && (
                                <div className="tw-relative tw-rounded-lg tw-overflow-hidden tw-border tw-border-gray-200 tw-shadow-sm tw-mt-2">
                                    <img src={theme.properties.backgroundImg} alt="preview" className="tw-w-full tw-h-40 tw-object-cover" />
                                    <button
                                        type="button"
                                        className="tw-absolute tw-top-2 tw-right-2 tw-bg-red-500 tw-text-white tw-rounded-full tw-p-1 hover:tw-bg-red-600 tw-transition"
                                        onClick={() => handleChange("backgroundImg", "")}
                                    >
                                        &times;
                                    </button>
                                </div>
                            )}
                        </div>

                    </div>

                    {/* Các property khác */}
                    {convertThemeForDisplay(theme.properties).map(({ key, label, value }) => {
                        if (key === "backgroundImg" || key === "bgMain") return null;

                        const { r, g, b, a } = parseRgba(value || "rgba(0,0,0,1)");
                        const hex = rgbToHex(r, g, b);

                        return (
                            <label key={key} className="tw-flex tw-flex-col tw-gap-1">
                                <span className="tw-text-sm tw-font-medium">{label}</span>
                                <input
                                    type="color"
                                    className="tw-w-full"
                                    value={hex}
                                    onChange={(e) => handleChange(key, buildRgba(e.target.value, a))}
                                />
                                <input
                                    type="range"
                                    min="0"
                                    max="1"
                                    step="0.01"
                                    value={a}
                                    onChange={(e) => handleChange(key, buildRgba(hex, e.target.value))}
                                />
                                <span className="tw-text-xs tw-text-gray-500">Alpha: {a}</span>
                            </label>
                        );
                    })}
                </div>

                {/* Nút */}
                <div className="tw-flex">
                    <button
                        className="tw-mt-4 tw-py-2 tw-px-3 tw-bg-blue-500 tw-text-white tw-font-medium tw-rounded hover:tw-bg-blue-600 tw-transition"
                        onClick={() => setShowModal(true)}
                    >
                        Tạo giao diện mới
                    </button>
                    <button
                        className="tw-mt-4 tw-ml-2 tw-py-2 tw-px-3 tw-bg-green-500 tw-text-white tw-font-medium tw-rounded hover:tw-bg-green-600 tw-transition"
                        onClick={handleUpdateTheme}
                    >
                        Lưu chỉnh sửa
                    </button>
                </div>
            </div>

            {/* Modal */}
            {showModal && <CreateThemeModal theme={theme} onClose={() => setShowModal(false)} onThemeSaved={() => setShowModal(false)} />}
        </div>
    );
}

export default CustomTheme;
