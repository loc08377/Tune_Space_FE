import { useEffect, useState } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { BtnAdmin } from '../../../components/ui/button/button';
import { InputAdmin } from '../../../components/ui/input/input';
import RequestApi from '../../../service/requestAPI/requestAPI';
import ReactPaginate from 'react-paginate';
import FormUpdateSubPack from '../../admin/sub_packs/FormUpdateSubPack'; // Modal form cập nhật/ thêm mới

const SubPack = () => {
    const [search, setSearch] = useState('');
    const [subPacks, setSubPacks] = useState([]);
    const [activeTab, setActiveTab] = useState('active');
    const [totalPages, setTotalPages] = useState(0);
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    const initialPage = parseInt(searchParams.get('page')) || 0;
    const [currentPage, setCurrentPage] = useState(initialPage);
    const [apiPath, setApiPath] = useState('/admin/subscription-packages');
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        setApiPath(activeTab === 'active' ? '/admin/subscription-packages' : '/admin/subscription-packages/trash');
    }, [activeTab]);

    const fetchSubPacks = async () => {
        try {
            const searchQuery = searchParams.get('search') || '';
            const res = await RequestApi({
                pathParams: `${apiPath}?page=${currentPage}&size=6&search=${encodeURIComponent(searchQuery)}`,
                methodParams: 'GET',
            });

            const rawData = res?.data || [];

            const mapped = rawData.map((pack) => ({
                id: pack.id,
                name: pack.name,
                status: pack.status,
                price: pack.price,
                duration: pack.duration,
            }));

            setSubPacks(mapped);
            setTotalPages(res?.totalPages || 0);
            setCurrentPage(res?.totalElements)
        } catch (err) {
            console.error('Lỗi khi lấy danh sách gói đăng ký:', err);
        }
    };

    useEffect(() => {
        fetchSubPacks();
    }, [apiPath, currentPage, searchParams]);

    const filtered = subPacks.filter((pack) =>
        pack.name.toLowerCase().includes(search.toLowerCase())
    );

    const handlePageClick = (event) => {
        const selectedPage = event.selected;
        setCurrentPage(selectedPage);
        setSearchParams({ page: selectedPage });
    };

    const handleOpenModal = (subPackId) => {
        setEditingId(subPackId);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingId(null);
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

    return (
        <div className="tw-p-6 tw-bg-gray-50 tw-text-black">
            <div className="tw-flex tw-flex-col md:tw-flex-row tw-justify-between tw-items-center tw-mb-6 tw-gap-4">
                <h2 className="tw-text-2xl tw-font-semibold tw-text-gray-800">📦 Danh sách gói đăng ký</h2>
                <BtnAdmin onClick={() => {
                    setEditingId(null);
                    setShowModal(true);
                }}>
                    + Thêm gói
                </BtnAdmin>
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
                        onClick={() => setActiveTab('inactive')}
                        className={`tw-pb-2 tw-border-b-2 tw-transition ${activeTab === 'inactive'
                            ? 'tw-border-blue-500 tw-text-blue-600 tw-font-semibold'
                            : 'tw-border-transparent tw-text-gray-500 hover:tw-text-blue-500'
                            }`}
                    >
                        Ngưng hoạt động
                    </button>
                </div>

                {/* Search */}
                <div className="tw-mb-4">
                    <InputAdmin
                        type="text"
                        placeholder="Tìm kiếm gói đăng ký..."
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
                                <th className="tw-p-3">Tên gói</th>
                                <th className="tw-p-3">Giá (VNĐ)</th>
                                <th className="tw-p-3">Thời gian (ngày)</th>
                                <th className="tw-p-3 tw-text-center">Trạng thái</th>
                                <th className="tw-p-3 tw-text-center">Chức năng</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length > 0 ? (
                                filtered.map((pack) => (
                                    <tr key={pack.id} className="tw-border-b">
                                        <td className="tw-p-3">{pack.id}</td>
                                        <td className="tw-p-3">{pack.name}</td>
                                        <td className="tw-p-3">{pack.price.toLocaleString()}</td>
                                        <td className="tw-p-3">{pack.duration}</td>
                                        <td className="tw-p-3 tw-text-center">
                                            {pack.status ? 'Hoạt động' : 'Ngưng hoạt động'}
                                        </td>
                                        <td className="tw-p-3 tw-text-center">
                                            <BtnAdmin
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleOpenModal(pack.id)}
                                            >
                                                Sửa
                                            </BtnAdmin>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="tw-p-4 tw-text-center tw-text-gray-500 tw-italic">
                                        Không tìm thấy gói đăng ký nào.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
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

            {/* Modal cập nhật/ thêm gói */}
            <FormUpdateSubPack
                isOpen={showModal}
                onClose={handleCloseModal}
                subPackId={editingId}
                onUpdated={fetchSubPacks}
            />
        </div>
    );

};

export default SubPack;
