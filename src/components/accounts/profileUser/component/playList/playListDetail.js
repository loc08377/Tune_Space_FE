import { useState, useEffect } from 'react';
import RequestApi from '../../../../../service/requestAPI/requestAPI';
import ComponentLayout from '../../../../layout/componentLayout/conponentLayout';
import LayoutDetail from '../../../../layout/layoutDetail/layoutDetail';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

function PlayListDetail() {
    const playlistId = localStorage.getItem('playlistId');
    const [playlistData, setPlaylistData] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);
    const [isDeleteMode, setIsDeleteMode] = useState(false);

    const getListSongByPlaylistId = async () => {
        if (!playlistId) {
            toast.error("Không tìm thấy playlistId");
            return;
        }
        try {
            const response = await RequestApi({
                pathParams: `/user/getPlayListItem/${playlistId}`,
            });
            console.log("API response:", response);
            if (response && response.data) {
                setPlaylistData(Array.isArray(response.data) ? response.data : response.data.songs || []);
            } else {
                setPlaylistData([]);
                toast.warn("Danh sách bài hát trống");
            }
        } catch (error) {
            console.error("Error fetching playlist:", error);
            toast.error("Lỗi khi lấy danh sách bài hát");
        }
    };

    const deleteSelectedSongs = async () => {
      
        try {
            const response = await RequestApi({
                methodParams: "POST",
                pathParams: `/user/playlistSong/delete`,
                dataParams: { idPlaylistItems: selectedItems }
            });
            if (response.data) {
                toast.success("Xóa bài hát thành công!");

                setSelectedItems([]);
                setIsDeleteMode(false);
                getListSongByPlaylistId();
            } else {
                toast.error("Xóa bài hát thất bại!");
            }
        } catch (error) {
            toast.error("Lỗi khi xóa bài hát: " + (error.message || "Unknown error"));
        }
    };

    const handleDeleteClick = () => {
        setIsDeleteMode(true);
    };

    const handleConfirmDelete = () => {
        if (selectedItems.length === 0) {
            toast.warn("Vui lòng chọn ít nhất một bài hát để xóa!");
            return;
        }
        Swal.fire({
            title: "Bạn có chắc muốn xóa?",
            text: "Các bài hát đã chọn sẽ bị xóa khỏi playlist!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Có, xóa!",
            cancelButtonText: "Không"
        }).then((result) => {
            if (result.isConfirmed) {
                deleteSelectedSongs();
            }
        });
    };

    const handleCancelDelete = () => {
        setIsDeleteMode(false);
        setSelectedItems([]);
    };

    const handleCheckboxChange = (songId) => {
        setSelectedItems((prev) =>
            prev.includes(songId)
                ? prev.filter((id) => id !== songId)
                : [...prev, songId]
        );
    };

    const handleSelectAll = (checked) => {
        if (checked) {
            const allSongIds = playlistData.map((item) => item.id);
            setSelectedItems(allSongIds);
        } else {
            setSelectedItems([]);
        }
    };

    useEffect(() => {
        getListSongByPlaylistId();
    }, []);

    // Ánh xạ dữ liệu tương tự History
    const Data = playlistData.map((item) => ({
        id: item.id,
        songId: item.songId,
        avatar: item.avatar,
        name: item.name,
        nameArtistSong: item.artist || item.nameArtistSong,
        // Nếu playlist có trường thời gian, thêm vào đây
        historyCreateDate: item.historyCreateDate || ""
    }));

    return (
        <>
            <ComponentLayout
                title="Những bài hát trong danh sách"
                content={
                    <>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            {playlistData.length > 0 && (
                                <div className="me-5">
                                    {isDeleteMode ? (
                                        <>
                                            <button
                                                className="btn btn-danger me-2"
                                                onClick={handleConfirmDelete}
                                            >
                                                Xóa
                                            </button>
                                            <button
                                                className="btn btn-outline-secondary"
                                                onClick={handleCancelDelete}
                                            >
                                                Quay lại
                                            </button>
                                        </>
                                    ) : (
                                        <button
                                            className="btn btn-outline-secondary"
                                            onClick={handleDeleteClick}
                                        >
                                            Xóa
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                        {playlistData.length > 0 ? (
                            <LayoutDetail
                                data={Data}
                                status="1"
                                history={false} // Playlist không phải history
                                isDeleteMode={isDeleteMode}
                                selectedItems={selectedItems}
                                onCheckboxChange={handleCheckboxChange}
                                onSelectAll={handleSelectAll}
                            />
                        ) : (
                            <div className="fs-4 text-secondary">
                                Danh sách bài hát trong playlist trống
                            </div>
                        )}
                    </>
                }
            />
        </>
    );
}

export default PlayListDetail;