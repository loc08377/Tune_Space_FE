import { useEffect, useState } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { BtnAdmin } from '../../../components/ui/button/button';
import { InputAdmin } from '../../../components/ui/input/input';
import RequestApi from '../../../service/requestAPI/requestAPI';
import ReactPaginate from 'react-paginate';
import EditCategoryModal from '../../admin/catemu/FormUpdateCate'; // Import modal

const CateMu = () => {
    const [search, setSearch] = useState('');
    const [categories, setCategories] = useState([]);
    const [activeTab, setActiveTab] = useState('active'); // active | trash | review
    const [totalPages, setTotalPages] = useState(0);
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    const initialPage = parseInt(searchParams.get('page')) || 0;
    const [currentPage, setCurrentPage] = useState(initialPage);
    const navigate = useNavigate();
    const [apiPath, setApiPath] = useState('/admin/categories');

    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        let path = '/admin/categories';
        if (activeTab === 'trash') path = '/admin/categories/trash';
        else if (activeTab === 'review') path = '/admin/categories/review';

        setApiPath(path);
    }, [activeTab]);

    const fetchCategories = async () => {
        try {
            const searchQuery = searchParams.get('search') || '';
            const res = await RequestApi({
                pathParams: `${apiPath}?page=${currentPage}&search=${encodeURIComponent(searchQuery)}`,
                methodParams: 'GET',
            });

            const rawData = res?.data || [];

            const mapped = rawData.map((cate) => ({
                id: cate.id,
                name: cate.name,
                status: cate.status, // status là số nguyên: 0, 1, 2
            }));

            setCategories(mapped);
            setTotalPages(res?.totalPages || 0);
            setCurrentPage(res?.totalElements)
        } catch (err) {
            console.error('Lỗi khi lấy danh sách danh mục:', err);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, [apiPath, currentPage, searchParams]);

    const filtered = categories.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
    );

    const handlePageClick = (event) => {
        const selectedPage = event.selected;
        setCurrentPage(selectedPage);
        setSearchParams({ page: selectedPage });
    };

    const handleOpenModal = (categoryId) => {
        setEditingId(categoryId);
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

    const renderStatus = (status) => {
        switch (status) {
            case 0:
                return <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">Hoạt động</span>;
            case 1:
                return <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">Ngưng hoạt động</span>;
            case 2:
                return <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">Cần xem xét</span>;
            default:
                return <span className="text-gray-500 italic">Không xác định</span>;
        }
    };

    return (
        <div className="tw-p-6 tw-bg-gray-50 tw-text-black">
            <div className="tw-flex tw-flex-col md:tw-flex-row tw-justify-between tw-items-center tw-mb-6 tw-gap-4">
                <h2 className="tw-text-2xl tw-font-semibold tw-text-gray-800">📂 Danh sách danh mục</h2>
                <BtnAdmin onClick={() => {
                    setEditingId(null);
                    setShowModal(true);
                }}>
                    + Thêm danh mục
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
                        Hoạt động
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
                        placeholder="Tìm kiếm danh mục..."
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
                                <th className="tw-p-3">Tên danh mục</th>
                                <th className="tw-p-3 tw-text-center">Trạng thái</th>
                                <th className="tw-p-3 tw-text-center">Chức năng</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length > 0 ? (
                                filtered.map((cate) => (
                                    <tr key={cate.id} className="tw-border-b">
                                        <td className="tw-p-3">{cate.id}</td>
                                        <td className="tw-p-3">{cate.name}</td>
                                        <td className="tw-p-3 tw-text-center">
                                            {renderStatus(cate.status)}
                                        </td>
                                        <td className="tw-p-3 tw-text-center">
                                            <BtnAdmin
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleOpenModal(cate.id)}
                                            >
                                                Sửa
                                            </BtnAdmin>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="tw-p-4 tw-text-center tw-text-gray-500 tw-italic">
                                        Không tìm thấy danh mục nào.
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

            {/* Modal chỉnh sửa */}
            <EditCategoryModal
                isOpen={showModal}
                onClose={handleCloseModal}
                categoryId={editingId}
                onUpdated={fetchCategories}
            />
        </div>
    );

};

export default CateMu;
