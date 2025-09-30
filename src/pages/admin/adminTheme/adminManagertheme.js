import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import "./managerTheme.scss";
import { Plus, RefreshCw } from "lucide-react";
import { refConfig, get, remove } from "../../../config/firebaseConfig";
import { toast } from "react-toastify";

function ManagerTheme({ setActiveTab, setType, dataThemeEdit }) {
    const [themes, setThemes] = useState([]);
    const { dataTheme } = useSelector((state) => state.theme);
    const [defaultTheme, setDefaultTheme] = useState(null);

    // modal state
    const [showConfirm, setShowConfirm] = useState(false);
    const [themeToDelete, setThemeToDelete] = useState(null);

    // loading state cho nút làm mới
    const [loading, setLoading] = useState(false);

    // hàm fetch themes từ Firebase
    const fetchThemes = () => {
        if (loading) return; // chặn spam
        setLoading(true);
        window.location.reload(); // reload toàn trang
    };

    // load theme lần đầu từ redux
    useEffect(() => {
        if (dataTheme?.length) {
            const sortedThemes = [...dataTheme].sort((a, b) => {
                if (a.title === "Mặc định") return -1;
                if (b.title === "Mặc định") return 1;
                return 0;
            });
            setThemes(sortedThemes);

            const defaultItem = sortedThemes.find((item) => item.title === "Mặc định");
            if (defaultItem) setDefaultTheme(defaultItem);
        }
    }, [dataTheme]);

    // handleEdit: truyền item hoặc defaultTheme
    const handleEdit = (theme = null) => {
        const themeToSend = theme || defaultTheme;
        if (!themeToSend) return toast.warning("Không có theme mặc định để truyền!");
        dataThemeEdit?.(themeToSend);
        setActiveTab?.("customize");
    };

    // xóa theme
    const handleDeleteClick = (theme) => {
        setThemeToDelete(theme);
        setShowConfirm(true);
    };

    const confirmDelete = async () => {
        if (!themeToDelete) return;

        try {
            const snapshot = await get(refConfig("themes"));
            if (snapshot.exists()) {
                const themesData = snapshot.val();

                const themeKey = Object.keys(themesData).find(
                    (key) => themesData[key].title === themeToDelete.title
                );

                if (themeKey) {
                    await remove(refConfig(`themes/${themeKey}`));
                    toast.success(`Đã xóa theme "${themeToDelete.title}"`);
                    fetchThemes();
                } else {
                    toast.error("Không tìm thấy theme để xóa!");
                }
            }
        } catch (error) {
            console.error("Lỗi khi xóa theme:", error);
            toast.error("Có lỗi xảy ra khi xóa!");
        } finally {
            setShowConfirm(false);
            setThemeToDelete(null);
        }
    };

    return (
        <div className="theme-page tw-p-8">
            <div className="tw-flex tw-justify-between tw-items-center tw-mb-6">
                <h2 className="tw-text-2xl tw-font-bold tw-text-black">Giao Diện</h2>
                <button
                    className={`tw-flex tw-items-center tw-gap-2 tw-px-3 tw-py-2 tw-rounded-lg 
                               ${loading ? "tw-bg-gray-300" : "tw-bg-gray-200 hover:tw-bg-gray-300"} `}
                    onClick={fetchThemes}
                    disabled={loading}
                >
                    <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
                    {loading ? "Đang tải..." : "Làm mới"}
                </button>
            </div>

            <div className="content__item--container">
                {/* Ô thêm mới */}
                <div
                    className="content__item--theme theme__add"
                    onClick={() => handleEdit()} // gọi defaultTheme
                >
                    <div className="item__theme--display add__theme--btn">
                        <Plus size={48} strokeWidth={2.5} />
                    </div>
                </div>

                {/* Các theme */}
                {themes.map((item, index) => (
                    <div className="content__item--theme" key={index}>
                        <div className="item__theme--display">
                            <img src={item.cardArtist} alt={item.title} />
                            <div className="item__theme--actions">
                                {item.title === "Mặc định" ? (
                                    <span className="tw-text-sm tw-text-gray-400"></span>
                                ) : (
                                    <>
                                        <button
                                            className="item__theme--apply"
                                            onClick={() => handleEdit(item)}
                                        >
                                            Chỉnh sửa
                                        </button>

                                        <button
                                            className="item__theme--preview"
                                            onClick={() => handleDeleteClick(item)}
                                        >
                                            Xóa
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                        <h4 className="color-text tw-text-center tw-mt-1 tw-text-black">
                            {item.title}
                        </h4>
                    </div>
                ))}
            </div>

            {/* Modal xác nhận xóa */}
            {showConfirm && (
                <div className="tw-fixed tw-inset-0 tw-bg-black/50 tw-flex tw-items-center tw-justify-center tw-z-50">
                    <div className="tw-bg-white tw-p-6 tw-rounded-lg tw-shadow-lg tw-w-[300px]">
                        <h3 className="tw-text-lg tw-font-semibold mb-3">Xác nhận xóa</h3>
                        <p className="tw-text-sm tw-text-gray-600 mb-4">
                            Bạn có chắc chắn muốn xóa theme "
                            <span className="tw-font-semibold">{themeToDelete?.title}</span>"?
                        </p>
                        <div className="tw-flex tw-justify-end tw-gap-2">
                            <button
                                className="tw-px-3 tw-py-1 tw-rounded tw-bg-gray-300 hover:tw-bg-gray-400"
                                onClick={() => setShowConfirm(false)}
                            >
                                Hủy
                            </button>
                            <button
                                className="tw-px-3 tw-py-1 tw-rounded tw-bg-red-500 tw-text-white hover:tw-bg-red-600"
                                onClick={confirmDelete}
                            >
                                Xóa
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ManagerTheme;
