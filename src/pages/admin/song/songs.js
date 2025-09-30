import React, { Fragment, useEffect, useState } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { Switch } from '../../../components/ui/switch/switch';
import { InputAdmin } from '../../../components/ui/input/input';
import { BtnAdmin } from '../../../components/ui/button/button';
import { FaPlay, FaPause } from 'react-icons/fa';
import RequestApi from '../../../service/requestAPI/requestAPI';
import ReactPaginate from 'react-paginate';

const Songs = () => {
    const [songs, setSongs] = useState([]);
    const [search, setSearch] = useState('');
    const [playingId, setPlayingId] = useState(null);
    const [totalPages, setTotalPages] = useState(0);
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    const initialPage = parseInt(searchParams.get('page')) || 0;
    const [currentPage, setCurrentPage] = useState(initialPage);
    const [totalElements, setTotalElements] = useState(0);
    const [activeTab, setActiveTab] = useState('active');
    const navigate = useNavigate();
    const [apiPath, setApiPath] = useState('/admin/songs');
    const [openId, setOpenId] = useState(null);

    const toggleCollapse = (id) => {
        setOpenId(openId === id ? null : id);
    };

    useEffect(() => {
        let path = `/admin/songs`;
        if (activeTab === 'trash') {
            path = `/admin/songs/trash`;
        } else if (activeTab === 'review') {
            path = `/admin/songs/review`;
        } else if (activeTab === 'violate') {
            path = `/admin/songs/violate`;
        }
        setApiPath(path);
    }, [activeTab]);


    const [dataReport, setDataReport] = useState([])

    useEffect(() => {
        const fetchSongs = async () => {
            try {
                const searchQuery = searchParams.get('search') || '';
                const res = await RequestApi({
                    pathParams: `${apiPath}?page=${currentPage}&search=${encodeURIComponent(searchQuery)}`,
                    methodParams: 'GET'
                });

                const fetchDataReport = await RequestApi({
                    pathParams: `/admin/ReportConfirm`,
                    methodParams: 'GET'
                });

                setDataReport(fetchDataReport.data)

                const rawSongs = res?.data || [];

                const mappedSongs = rawSongs.map(song => ({
                    id: song.id,
                    name: song.name,
                    audio: song.mp3File,
                    image: song.avatar,
                    vip: song.vipSong,
                    active: song.status,
                    countListen: song.countListens,
                    duration: song.duration,
                    date: song.createDate?.slice(0, 10),
                    lyrics: song.lyrics,
                    user: song.user,
                    artists: song.artistSongs.map(art => art.artistSong.fullName).join(' | '), // ca sĩ
                    artistss: song.artistSongss.map(art => art.artistSong.fullName).join(' | '), // tác giả
                    categories: song.cateSongs.map(cat => cat.cateSong.name).join(' | '),
                    totolAmountSong: song.totolAmountSong?.toLocaleString('vi-VN') + ' VND'
                }));

                setSongs(mappedSongs);
                setTotalPages(res?.totalPages || 0);
                setTotalElements(res?.totalElements || 0);
                setCurrentPage(res?.totalElements)
            } catch (err) {
                console.error('Lỗi khi lấy danh sách bài hát:', err);
            }
        };

        fetchSongs();
    }, [apiPath, currentPage, searchParams]);

    const handlePlay = (id) => {
        setPlayingId(prev => (prev === id ? null : id));
    };

    const filteredSongs = songs.filter(song =>
        song.name.toLowerCase().includes(search.toLowerCase()) ||
        (song.user?.toLowerCase().includes(search.toLowerCase()))
    );

    const handlePageClick = (event) => {
        const selectedPage = event.selected;
        setCurrentPage(selectedPage);
        setSearchParams({ page: selectedPage });
    };

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearch(value);
        setSearchParams({ page: 0, search: value }); // Reset về trang 0 khi tìm kiếm
        setCurrentPage(0);
    };

    useEffect(() => {
        const searchQuery = searchParams.get('search') || '';
        setSearch(searchQuery);
    }, []);


    const getStatusLabel = (status) => {
        switch (status) {
            case 0:
                return { label: 'Hoạt động', className: 'bg-green-100 text-green-800' };
            case 1:
                return { label: 'Ngưng hoạt động', className: 'bg-red-100 text-red-800' };
            case 2:
                return { label: 'Cần xem xét', className: 'bg-yellow-100 text-yellow-800' };
            case 3:
                return { label: 'Vi phạm', className: 'bg-yellow-100 text-gray-800' };
            default:
                return { label: 'Không xác định', className: 'bg-gray-100 text-gray-600' };
        }
    };

    return (
        <div className="tw-p-6 tw-bg-gray-50 tw-text-black">
            <div className="tw-flex tw-flex-col md:tw-flex-row tw-justify-between tw-items-center tw-mb-6 tw-gap-4">
                <h1 className="tw-text-2xl tw-font-semibold tw-text-gray-800">🎵 Danh sách bài hát</h1>
                <BtnAdmin onClick={() => navigate('/admin/addsongs')}>+ Thêm bài hát</BtnAdmin>
            </div>

            <div className="tw-bg-white tw-rounded-xl tw-shadow-md tw-p-6">
                {/* Tabs */}
                <div className="tw-flex tw-gap-4 tw-border-b tw-mb-6">
                    {['active', 'trash', 'review', 'violate'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`tw-pb-2 tw-border-b-2 tw-transition ${activeTab === tab
                                ? 'tw-border-blue-500 tw-text-blue-600 tw-font-semibold'
                                : 'tw-border-transparent tw-text-gray-500 hover:tw-text-blue-500'
                                }`}
                        >
                            {{
                                active: 'Đang hoạt động',
                                trash: 'Ngưng hoạt động',
                                review: 'Cần xem xét',
                                violate: 'Vi phạm'
                            }[tab]}
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div className="tw-mb-4">
                    <InputAdmin
                        type="text"
                        placeholder="🔍 Tìm kiếm bài hát..."
                        value={search}
                        onChange={handleSearchChange}
                        className="tw-w-full sm:tw-w-64"
                    />
                </div>

                {/* Table */}
                <div className="tw-overflow-x-auto">
                    <table className="tw-w-full tw-text-sm tw-border tw-border-gray-200 tw-rounded-xl tw-overflow-hidden">
                        <thead className="tw-bg-gray-100 tw-text-gray-700">
                            <tr>
                                <th className="tw-p-3 tw-text-left">ID</th>
                                <th className="tw-p-3">Ảnh</th>
                                <th className="tw-p-3">Tên bài hát</th>
                                <th className="tw-p-3">File</th>
                                <th className="tw-p-3">Ca sĩ</th>
                                <th className="tw-p-3">Người đăng tải</th>
                                <th className="tw-p-3 tw-text-center">VIP</th>
                                <th className="tw-p-3 tw-text-center">Trạng thái</th>
                                <th className="tw-p-3 tw-text-center">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredSongs.length > 0 ? (
                                filteredSongs.map((song) => {
                                    const status = getStatusLabel(song.active);
                                    const isOpen = openId === song.id;
                                    const songReport = dataReport.find(report => report.songId === song.id);
                                    return (
                                        <Fragment key={song.id}>
                                            {/* Main row */}
                                            <tr
                                                className="tw-border-t hover:tw-bg-gray-50 tw-cursor-pointer"
                                                onClick={() => toggleCollapse(song.id)}
                                            >
                                                <td className="tw-p-3">{song.id}</td>
                                                <td className="tw-p-3">
                                                    <div className="tw-relative tw-w-14 tw-h-14">
                                                        <img
                                                            src={song.image}
                                                            alt={song.name}
                                                            className={`tw-w-14 tw-h-14 tw-object-cover tw-rounded-full tw-border ${playingId === song.id ? 'tw-ring-2 tw-ring-blue-400' : ''
                                                                }`}
                                                        />
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                handlePlay(song.id);
                                                            }}
                                                            className="tw-absolute tw-inset-0 tw-flex tw-items-center tw-justify-center tw-bg-black/40 tw-text-white tw-rounded-full"
                                                        >
                                                            {playingId === song.id ? <FaPause /> : <FaPlay />}
                                                        </button>
                                                        {playingId === song.id && (
                                                            <audio
                                                                autoPlay
                                                                src={song.audio}
                                                                onEnded={() => setPlayingId(null)}
                                                            />
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="tw-p-3">{song.name}</td>
                                                <td className="tw-p-3">
                                                    <a href={song.audio} download className="tw-text-blue-600 tw-underline">
                                                        Tải về
                                                    </a>
                                                </td>
                                                <td className="tw-p-3">{song.artists}</td>
                                                <td className="tw-p-3">{song.user}</td>
                                                <td className="tw-p-3 tw-text-center">
                                                    {song.vip ? "VIP" : ""}
                                                </td>
                                                <td className="tw-p-3 tw-text-center">
                                                    <span className={`tw-px-2 tw-py-1 tw-rounded-full tw-text-xs tw-font-medium ${status.className}`}>
                                                        {status.label}
                                                    </span>
                                                </td>
                                                <td className="tw-p-3 tw-text-center">
                                                    <BtnAdmin
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            const statusLabel = getStatusLabel(song.active).label;
                                                            if (statusLabel === 'Vi phạm') {
                                                                navigate(`/admin/editsongs/${song.id}/${songReport ? songReport.id : ''}`);
                                                            } else {
                                                                navigate(`/admin/editsongs/${song.id}/update`);
                                                            }
                                                        }}
                                                    >
                                                        Sửa
                                                    </BtnAdmin>
                                                </td>

                                            </tr>

                                            {/* Detail row */}
                                            {isOpen && (
                                                <tr>
                                                    <td colSpan="9" className="tw-p-4 tw-bg-gray-50 ">
                                                        <div className='row'>
                                                            <div className='col-4'><strong>Thông tin chi tiết:</strong>
                                                                <ul className="tw-list-disc tw-list-inside tw-mt-2 tw-text-sm tw-text-gray-700">
                                                                    <li><b>Tác giả:</b> {song.artistss}</li>
                                                                    <li><b>Thể loại:</b> {song.categories}</li>
                                                                    <li><b>Ngày thêm:</b> {song.date}</li>
                                                                    <li><b>Lời bài hát:</b> {song.lyrics}</li>
                                                                </ul>
                                                            </div>
                                                            <div className='col-4'>
                                                                <ul className="tw-list-disc tw-list-inside tw-mt-2 tw-text-sm tw-text-gray-700">
                                                                    <li><b>Số lượt nghe:</b> {song.countListen}</li>
                                                                    <li><b>Doanh thu:</b> {song.totolAmountSong}</li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </Fragment>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="9" className="tw-p-4 tw-text-center tw-text-gray-500 tw-italic">
                                        Không tìm thấy bài hát nào phù hợp.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination */}
            <div className="tw-mt-6 tw-flex tw-justify-center">
                <ReactPaginate
                    previousLabel="←"
                    nextLabel="→"
                    breakLabel="..."
                    pageCount={totalPages}
                    forcePage={currentPage}
                    onPageChange={handlePageClick}
                    marginPagesDisplayed={1}
                    pageRangeDisplayed={3}
                    containerClassName="tw-flex tw-items-center tw-space-x-2"
                    pageClassName="group"
                    pageLinkClassName="tw-w-9 tw-h-9 tw-flex tw-items-center tw-justify-center tw-rounded-md tw-border tw-border-gray-300 tw-text-sm tw-font-medium tw-text-gray-700 hover:tw-bg-gray-200 tw-transition tw-duration-200 group-[.active]:tw-bg-blue-600 group-[.active]:tw-text-white"
                    previousClassName="group"
                    previousLinkClassName="tw-w-9 tw-h-9 tw-flex tw-items-center tw-justify-center tw-rounded-md tw-border tw-border-gray-300 tw-text-sm tw-font-medium tw-text-gray-700 hover:tw-bg-gray-200 tw-transition tw-duration-200 group-[.disabled]:tw-opacity-50 group-[.disabled]:tw-cursor-not-allowed"
                    nextClassName="group"
                    nextLinkClassName="tw-w-9 tw-h-9 tw-flex tw-items-center tw-justify-center tw-rounded-md tw-border tw-border-gray-300 tw-text-sm tw-font-medium tw-text-gray-700 hover:tw-bg-gray-200 tw-transition tw-duration-200 group-[.disabled]:tw-opacity-50 group-[.disabled]:tw-cursor-not-allowed"
                    breakClassName="group"
                    breakLinkClassName="tw-w-9 tw-h-9 tw-flex tw-items-center tw-justify-center tw-rounded-md tw-border tw-border-gray-300 tw-text-sm tw-text-gray-500"
                    activeClassName="active"
                    disabledClassName="disabled"
                />
            </div>
        </div>
    );
};

export default Songs;
