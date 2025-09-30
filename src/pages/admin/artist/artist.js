import { useEffect, useState } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { BtnAdmin } from '../../../components/ui/button/button';
import { InputAdmin } from '../../../components/ui/input/input';
import RequestApi from '../../../service/requestAPI/requestAPI';
import ReactPaginate from 'react-paginate';

const Artist = () => {
    const [search, setSearch] = useState('');
    const [artists, setArtists] = useState([]);
    const [activeTab, setActiveTab] = useState('active');
    const [totalPages, setTotalPages] = useState(0);
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    const initialPage = parseInt(searchParams.get('page')) || 0;
    const [currentPage, setCurrentPage] = useState(initialPage);
    const navigate = useNavigate();
    const [apiPath, setApiPath] = useState('/admin/artists');

    useEffect(() => {
        let path = '/admin/artists';
        if (activeTab === 'trash') {
            path = '/admin/artists/trash';
        } else if (activeTab === 'review') {
            path = '/admin/artists/review';
        }
        setApiPath(path);
    }, [activeTab]);

    useEffect(() => {
        const fetchArtists = async () => {
            try {
                const searchQuery = searchParams.get('search') || '';
                const res = await RequestApi({
                    pathParams: `${apiPath}?page=${currentPage}&search=${encodeURIComponent(searchQuery)}`,
                    methodParams: 'GET',
                });

                const rawArtists = res?.data || [];

                const mappedArtists = rawArtists.map((artist) => ({
                    id: artist.id,
                    name: artist.fullName,
                    hometown: artist.hometown,
                    bio: artist.biography,
                    active: artist.status,
                    image: artist.avatar,
                }));

                setArtists(mappedArtists);
                setTotalPages(res?.totalPages || 0);
                setCurrentPage(res?.totalElements)
            } catch (err) {
                console.error('Lỗi khi lấy danh sách nghệ sĩ:', err);
            }
        };

        fetchArtists();
    }, [apiPath, currentPage, searchParams]);

    const filtered = artists.filter((a) =>
        a.name.toLowerCase().includes(search.toLowerCase())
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
            default:
                return { label: 'Không xác định', className: 'bg-gray-100 text-gray-600' };
        }
    };

    return (
        <div className="tw-p-6 tw-bg-gray-50 tw-text-black">
            <div className="tw-flex tw-flex-col md:tw-flex-row tw-justify-between tw-items-center tw-mb-6 tw-gap-4">
                <h2 className="tw-text-2xl tw-font-semibold tw-text-gray-800">🎤 Danh sách nghệ sĩ</h2>
                <BtnAdmin onClick={() => navigate('/admin/addArtist')}>+ Thêm nghệ sĩ</BtnAdmin>
            </div>

            <div className="tw-bg-white tw-rounded-xl tw-shadow-md tw-p-6">
                {/* Tabs */}
                <div className="tw-flex tw-gap-4 tw-border-b tw-mb-6">
                    <button
                        onClick={() => setActiveTab('active')}
                        className={`tw-pb-2 tw-border-b-2 tw-transition ${activeTab === 'active'
                            ? 'tw-border-blue-500 tw-text-blue-600 tw-font-semibold'
                            : 'tw-border-transparent tw-text-gray-500 hover:tw-text-blue-500'
                            }`}
                    >
                        Đang hoạt động
                    </button>
                    <button
                        onClick={() => setActiveTab('trash')}
                        className={`tw-pb-2 tw-border-b-2 tw-transition ${activeTab === 'trash'
                            ? 'tw-border-blue-500 tw-text-blue-600 tw-font-semibold'
                            : 'tw-border-transparent tw-text-gray-500 hover:tw-text-blue-500'
                            }`}
                    >
                        Ngưng hoạt động
                    </button>
                    <button
                        onClick={() => setActiveTab('review')}
                        className={`tw-pb-2 tw-border-b-2 tw-transition ${activeTab === 'review'
                            ? 'tw-border-blue-500 tw-text-blue-600 tw-font-semibold'
                            : 'tw-border-transparent tw-text-gray-500 hover:tw-text-blue-500'
                            }`}
                    >
                        Cần xem xét
                    </button>
                </div>

                {/* Search */}
                <div className="tw-mb-4">
                    <InputAdmin
                        type="text"
                        placeholder="Tìm kiếm nghệ sĩ..."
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
                                <th className="tw-p-3">Tên nghệ sĩ</th>
                                <th className="tw-p-3">Ảnh</th>
                                <th className="tw-p-3">Quê quán</th>
                                <th className="tw-p-3">Tiểu sử</th>
                                <th className="tw-p-3 tw-text-center">Trạng thái</th>
                                <th className="tw-p-3 tw-text-center">Chức năng</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length > 0 ? (
                                filtered.map((artist) => {
                                    const status = getStatusLabel(artist.active);
                                    return (
                                        <tr key={artist.id} className="tw-border-b">
                                            <td className="tw-p-3">{artist.id}</td>
                                            <td className="tw-p-3">{artist.name}</td>
                                            <td className="tw-p-3">
                                                <img
                                                    src={artist.image || 'https://via.placeholder.com/100'}
                                                    alt={artist.name}
                                                    className="tw-w-14 tw-h-14 tw-object-cover tw-rounded-full tw-border"
                                                />
                                            </td>
                                            <td className="tw-p-3">{artist.hometown}</td>
                                            <td className="tw-p-3 tw-max-w-xs tw-truncate" title={artist.bio}>
                                                {artist.bio}
                                            </td>
                                            <td className="tw-p-3 tw-text-center">
                                                <span
                                                    className={`tw-px-2 tw-py-1 tw-rounded-full tw-text-xs tw-font-medium ${status.className}`}
                                                >
                                                    {status.label}
                                                </span>
                                            </td>
                                            <td className="tw-p-3 tw-text-center">
                                                <BtnAdmin
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => navigate(`/admin/editArtist/${artist.id}`)}
                                                >
                                                    Sửa
                                                </BtnAdmin>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="7" className="tw-p-4 tw-text-center tw-text-gray-500 tw-italic">
                                        Không tìm thấy nghệ sĩ nào.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Phân trang */}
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
        </div>
    );
};

export default Artist;
