import React, { useEffect, useState, Fragment } from "react";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { BtnAdmin } from "../../../components/ui/button/button";
import { InputAdmin } from "../../../components/ui/input/input";
import RequestApi from "../../../service/requestAPI/requestAPI";
import ReactPaginate from "react-paginate";
import ModalAlbum from "./ModalAlbum";
import UpdateSongsInAlbumModal from "./UpdateSongsInAlbumModal";

export default function Album() {
    const [albums, setAlbums] = useState([]);
    const [search, setSearch] = useState("");
    const [totalPages, setTotalPages] = useState(0);
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    const initialPage = parseInt(searchParams.get("page")) || 0;
    const [currentPage, setCurrentPage] = useState(initialPage);
    const [totalElements, setTotalElements] = useState(0);
    const [activeTab, setActiveTab] = useState("active");
    const navigate = useNavigate();

    const [modalAlbum, setModalAlbum] = useState({ isOpen: false, mode: "add", data: null });
    const [openSongModal, setOpenSongModal] = useState(null);

    const apiPath = activeTab === "trash" ? "/creator/albums/all-trash" : "/creator/albums/all";

    const fetchAlbums = async () => {
        try {
            const searchQuery = searchParams.get("search") || "";
            const res = await RequestApi({
                pathParams: `${apiPath}?page=${currentPage}&search=${encodeURIComponent(searchQuery)}`,
                methodParams: "GET",
            });

            const rawAlbum = res?.data || [];
            const mappedAlbum = rawAlbum.map((album) => ({
                id: album.id,
                name: album.name,
                cover: album.coverImage,
                status: album.status,
            }));

            setAlbums(mappedAlbum);
            setTotalPages(res?.totalPages || 0);
            setTotalElements(res?.totalElements || 0);
        } catch (error) {
            console.error("Lỗi khi lấy danh sách album:", error);
        }
    };

    useEffect(() => {
        fetchAlbums();
    }, [apiPath, currentPage, searchParams]);

    const handlePageClick = (event) => {
        const selectedPage = event.selected;
        setCurrentPage(selectedPage);
        setSearchParams({ page: selectedPage });
    };

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearch(value);
        setSearchParams({ page: 0, search: value });
        setCurrentPage(0);
    };

    useEffect(() => {
        const searchQuery = searchParams.get("search") || "";
        setSearch(searchQuery);
    }, []);

    return (
        <div className="tw-p-4 sm:tw-p-6 tw-bg-gray-50 tw-text-black">
            {/* Header */}
            <div className="tw-flex tw-flex-col md:tw-flex-row tw-justify-between tw-items-center tw-mb-6 tw-gap-4">
                <h2 className="tw-text-xl sm:tw-text-2xl tw-font-semibold tw-text-gray-800">📀 Danh sách album</h2>
                <BtnAdmin onClick={() => setModalAlbum({ isOpen: true, mode: "add", data: null })}>
                    + Thêm album
                </BtnAdmin>
            </div>

            <div className="tw-bg-white tw-rounded-xl tw-shadow-md tw-p-4 sm:tw-p-6">
                {/* Tabs */}
                <div className="tw-flex tw-flex-wrap tw-gap-4 tw-border-b tw-mb-4 sm:tw-mb-6">
                    {["active", "trash"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => {
                                setActiveTab(tab);
                                setCurrentPage(0);
                            }}
                            className={`tw-pb-2 tw-border-b-2 tw-text-sm sm:tw-text-base tw-transition ${
                                activeTab === tab
                                    ? "tw-border-blue-500 tw-text-blue-600 tw-font-semibold"
                                    : "tw-border-transparent tw-text-gray-500 hover:tw-text-blue-500"
                            }`}
                        >
                            {tab === "active" ? "Đang hoạt động" : "Ngưng hoạt động"}
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div className="tw-mb-4">
                    <InputAdmin
                        type="text"
                        placeholder="🔍 Tìm kiếm album..."
                        value={search}
                        onChange={handleSearchChange}
                        className="tw-w-full sm:tw-w-72"
                    />
                </div>

                {/* Responsive Table (Desktop) */}
                <div className="tw-hidden md:tw-block tw-overflow-x-auto">
                    <table className="tw-w-full tw-text-sm tw-border tw-border-gray-200 tw-rounded-xl tw-overflow-hidden">
                        <thead className="tw-bg-gray-100 tw-text-gray-700">
                            <tr>
                                <th className="tw-p-3">ID</th>
                                <th className="tw-p-3">Tên album</th>
                                <th className="tw-p-3">Ảnh bìa</th>
                                <th className="tw-p-3 tw-text-center">Thao tác</th>
                                <th className="tw-p-3 tw-text-center">Cập nhật bài hát</th>
                            </tr>
                        </thead>
                        <tbody>
                            {albums.length > 0 ? (
                                albums.map((album) => (
                                    <tr key={album.id} className="tw-border-t hover:tw-bg-gray-50">
                                        <td className="tw-p-3">{album.id}</td>
                                        <td className="tw-p-3">{album.name}</td>
                                        <td className="tw-p-3">
                                            <img
                                                src={album.cover || "https://via.placeholder.com/100"}
                                                alt={album.name}
                                                className="tw-w-14 tw-h-14 tw-object-cover tw-rounded-md tw-border"
                                            />
                                        </td>
                                        <td className="tw-p-3 tw-text-center">
                                            <BtnAdmin
                                                size="sm"
                                                variant="outline"
                                                onClick={() =>
                                                    setModalAlbum({ isOpen: true, mode: "edit", data: album })
                                                }
                                            >
                                                Sửa
                                            </BtnAdmin>
                                        </td>
                                        <td className="tw-p-3 tw-text-center">
                                            <BtnAdmin
                                                size="sm"
                                                variant="outline"
                                                onClick={() => setOpenSongModal(album.id)}
                                            >
                                                Cập nhật
                                            </BtnAdmin>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="tw-p-4 tw-text-center tw-text-gray-500 tw-italic">
                                        Không tìm thấy album nào.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Mobile Card View */}
                <div className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 tw-gap-4 md:tw-hidden">
                    {albums.length > 0 ? (
                        albums.map((album) => (
                            <div key={album.id} className="tw-bg-gray-50 tw-rounded-lg tw-p-4 tw-shadow">
                                <div className="tw-flex tw-items-center tw-gap-3">
                                    <img
                                        src={album.cover || "https://via.placeholder.com/100"}
                                        alt={album.name}
                                        className="tw-w-14 tw-h-14 tw-object-cover tw-rounded-md"
                                    />
                                    <div>
                                        <h3 className="tw-font-semibold">{album.name}</h3>
                                        <p className="tw-text-sm tw-text-gray-600">ID: {album.id}</p>
                                    </div>
                                </div>
                                <div className="tw-mt-3 tw-flex tw-gap-2">
                                    <BtnAdmin
                                        size="sm"
                                        onClick={() =>
                                            setModalAlbum({ isOpen: true, mode: "edit", data: album })
                                        }
                                    >
                                        Sửa
                                    </BtnAdmin>
                                    <BtnAdmin size="sm" onClick={() => setOpenSongModal(album.id)}>
                                        Cập nhật
                                    </BtnAdmin>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="tw-text-center tw-text-gray-500 tw-italic">
                            Không tìm thấy album nào.
                        </p>
                    )}
                </div>
            </div>

            {/* Modal Album */}
            {modalAlbum.isOpen && (
                <ModalAlbum
                    isOpen={modalAlbum.isOpen}
                    mode={modalAlbum.mode}
                    albumData={modalAlbum.data}
                    onClose={() => setModalAlbum({ isOpen: false, mode: "add", data: null })}
                    onSuccess={fetchAlbums}
                />
            )}

            {/* Modal Update Songs in Album */}
            {openSongModal && (
                <UpdateSongsInAlbumModal
                    albumId={openSongModal}
                    onClose={() => setOpenSongModal(null)}
                    onSuccess={fetchAlbums}
                />
            )}

            {/* Pagination */}
            <div className="tw-mt-6 tw-flex tw-justify-center">
                <ReactPaginate
                    previousLabel="←"
                    nextLabel="→"
                    breakLabel="..."
                    pageCount={totalPages}
                    onPageChange={handlePageClick}
                    forcePage={currentPage}
                    marginPagesDisplayed={1}
                    pageRangeDisplayed={3}
                    containerClassName="tw-flex tw-items-center tw-space-x-2 tw-text-sm"
                    pageClassName="group"
                    pageLinkClassName="tw-w-8 tw-h-8 sm:tw-w-9 sm:tw-h-9 tw-flex tw-items-center tw-justify-center tw-rounded-md tw-border tw-border-gray-300 hover:tw-bg-gray-200 tw-transition group-[.active]:tw-bg-blue-600 group-[.active]:tw-text-white"
                    previousLinkClassName="tw-w-8 tw-h-8 sm:tw-w-9 sm:tw-h-9 tw-flex tw-items-center tw-justify-center tw-rounded-md tw-border tw-border-gray-300 hover:tw-bg-gray-200 tw-transition"
                    nextLinkClassName="tw-w-8 tw-h-8 sm:tw-w-9 sm:tw-h-9 tw-flex tw-items-center tw-justify-center tw-rounded-md tw-border tw-border-gray-300 hover:tw-bg-gray-200 tw-transition"
                    breakLinkClassName="tw-w-8 tw-h-8 sm:tw-w-9 sm:tw-h-9 tw-flex tw-items-center tw-justify-center tw-rounded-md tw-border tw-border-gray-300 tw-text-gray-500"
                    activeClassName="active"
                    disabledClassName="disabled tw-opacity-50 tw-cursor-not-allowed"
                />
            </div>
        </div>
    );
}
