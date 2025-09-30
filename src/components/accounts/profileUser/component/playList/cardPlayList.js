import { Link } from 'react-router';
import RequestApi from '../../../../../service/requestAPI/requestAPI';
import { useState, useEffect } from 'react';
import { getUserInfoFromCookie } from '../../../../../ultis/authUntil';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

function CardPlayList({ check, refreshKey, showAll, buttonViewAll }) {
    const startPath = '/user-profile/play-list';
    const [listPlaylistByUser, setListPlaylistByUser] = useState([]);
    const [editModal, setEditModal] = useState({ show: false, playlistId: null, playlistName: '' });
    const ulaImg =
        'https://img.freepik.com/premium-vector/default-image-icon-vector-missing-picture-page-website-design-mobile-app-no-photo-available_87543-11093.jpg';
    const userToken = getUserInfoFromCookie();

    const fetchPlaylistByUserId = async () => {

        try {
            
            const response = await RequestApi({
                pathParams: `/playlist/users/${userToken.id}`,
                methodParams: 'GET',
                queryParams: showAll ? { page: 0, size: 1000 } : { page: 0, size: 8 },
            });

            if (response && response.data) {
                const playlists = response.data;
                const playlistsWithImages = await Promise.all(
                    playlists.map(async (playlist) => {
                        const newPlaylist = { ...playlist };
                        try {
                            const detailResponse = await RequestApi({
                                pathParams: `/playlist/${playlist.playlistId}`,
                                methodParams: 'GET',
                            });
                            if (detailResponse && detailResponse.data?.songs?.length > 0) {
                                newPlaylist.image = detailResponse.data.songs[0].avatar || ulaImg;
                            } else {
                                newPlaylist.image = ulaImg;
                            }
                        } catch (error) {
                            console.error(`Lỗi khi lấy chi tiết playlist ${playlist.playlistId}:`, error);
                            newPlaylist.image = ulaImg;
                        }
                        return newPlaylist;
                    })
                );
                setListPlaylistByUser([...playlistsWithImages]);
            } else {
                setListPlaylistByUser([]);
            }
        } catch (error) {
            setListPlaylistByUser([]);
        }
    };

    const deletePlaylist = async (playlistId) => {

        try {
            const response = await RequestApi({
                pathParams: `/playlist/delete/${playlistId}`,
                methodParams: 'DELETE',
            });

            if (response.status === 0) {
                toast.success('Xóa danh sách phát thành công!');
                fetchPlaylistByUserId();
            } else {
                toast.success('Xóa danh sách phát thành công!');
                fetchPlaylistByUserId();
            }

        } catch (error) {
            console.log(error);
            toast.error('Xóa danh sách phát thất bại!');
        }
    };

    const handleDeletePlaylist = (playlistId) => {
        Swal.fire({
            title: 'Bạn có chắc muốn xóa?',
            text: 'Danh sách phát này sẽ bị xóa vĩnh viễn!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Có, xóa!',
            cancelButtonText: 'Không'
        }).then((result) => {
            if (result.isConfirmed) {
                deletePlaylist(playlistId);
            }
        });
    };

    const editPlaylist = async () => {
        if (!editModal.playlistName.trim()) {
            toast.error('Vui lòng nhập tên danh sách!');
            return;
        }

        try {
            const response = await RequestApi({
                pathParams: `/playlist/update-playlist`,
                methodParams: 'PUT',
                dataParams: {
                    id: editModal.playlistId,
                    name: editModal.playlistName,
                },
            });

            if (response.data != null) {
                toast.success('Cập nhật danh sách phát thành công!');
                fetchPlaylistByUserId();
                setEditModal({ show: false, playlistId: null, playlistName: '' });
            } else {
                toast.warning('Tên danh sách phát đã tồn tại!');
            }
        } catch (error) {
            console.error('Lỗi khi cập nhật playlist:', error);
            toast.error('Cập nhật danh sách phát thất bại!');
        }
    };

    useEffect(() => {
        fetchPlaylistByUserId();
    }, [refreshKey, showAll]);


    useEffect(() => {
        if (listPlaylistByUser && buttonViewAll) {
            buttonViewAll(listPlaylistByUser.length - 1)
        }
    }, [listPlaylistByUser, buttonViewAll])

    return (
        <>
            {listPlaylistByUser && listPlaylistByUser.length > 0 ? (
                (showAll ? listPlaylistByUser : listPlaylistByUser.slice(0, -1)).map((playlist) => (
                    <div className="col-md-3 mb-4" key={playlist.playlistId}>
                        <div className="playlist-card p-3">
                            <Link
                                to={`${startPath}/detail-play-list`}
                                onClick={() => localStorage.setItem('playlistId', playlist.playlistId)}
                                className="text-decoration-none text-white"
                            >
                                <img
                                    alt=""
                                    src={playlist.image}
                                    onError={(e) => (e.target.src = ulaImg)}
                                    height="220"
                                    width="220"
                                    style={{
                                        width: '220px',
                                        height: '220px',
                                        objectFit: 'cover',
                                        display: 'block',
                                    }}
                                />
                                <div className="text-start">
                                    <p className="mt-2 mb-0 fs-4 truncate">{playlist.playlistName}</p>

                                </div>
                            </Link>
                            <div className="playlist-actions">
                                <button
                                    className="playlist-btn edit"
                                    onClick={() =>
                                        setEditModal({
                                            show: true,
                                            playlistId: playlist.playlistId,
                                            playlistName: playlist.playlistName,
                                        })
                                    }
                                    title="Sửa playlist"
                                >
                                    <i className="far fa-edit"></i>
                                </button>
                                <button
                                    className="playlist-btn delete"
                                    onClick={() => handleDeletePlaylist(playlist.playlistId)}
                                    title="Xóa playlist"
                                >
                                    <i className="fas fa-trash-alt"></i>
                                </button>
                            </div>

                        </div>
                    </div>
                ))
            ) : (
                ""
            )}



            {editModal.show && (
                <div
                    className="modal d-block"
                    style={{
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        zIndex: 1050,
                    }}
                >
                    <div className="modal-dialog modal-dialog-centered bg-tim">
                        <div className="modal-content">
                            <div className="modal-header border-0">
                                <h5 className="modal-title">Sửa playlist</h5>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Nhập tên playlist"
                                        value={editModal.playlistName}
                                        onChange={(e) =>
                                            setEditModal({ ...editModal, playlistName: e.target.value })
                                        }
                                    />
                                </div>

                                <button
                                    type="button"
                                    className="btn-add float-end"
                                    onClick={editPlaylist}
                                >
                                    LƯU
                                </button>
                                <button
                                    type="button"
                                    className="btn-add float-end me-3"
                                    onClick={() =>
                                        setEditModal({ show: false, playlistId: null, playlistName: '' })
                                    }
                                >
                                    HỦY
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default CardPlayList;