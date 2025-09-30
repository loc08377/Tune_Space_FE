import { useEffect, useState } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { BtnAdmin } from '../../../components/ui/button/button';
import { InputAdmin } from '../../../components/ui/input/input';
import RequestApi from '../../../service/requestAPI/requestAPI';
import ReactPaginate from 'react-paginate';
import { toast } from 'react-toastify';
import { confirmAlert } from 'react-confirm-alert';
import 'react-confirm-alert/src/react-confirm-alert.css';

const Account = () => {
    const [search, setSearch] = useState('');
    const [accounts, setAccounts] = useState([]);
    const [activeTab, setActiveTab] = useState('active');
    const [totalPages, setTotalPages] = useState(0);
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    const initialPage = parseInt(searchParams.get('page')) || 0;
    const [currentPage, setCurrentPage] = useState(initialPage);
    const navigate = useNavigate();
    const [apiPath, setApiPath] = useState('/admin/users');

    useEffect(() => {
        setApiPath(activeTab === 'active' ? '/admin/users' : '/admin/users/trash');
    }, [activeTab]);

    useEffect(() => {
        const fetchAccounts = async () => {
            try {
                const searchQuery = searchParams.get('search') || '';
                const res = await RequestApi({
                    pathParams: `${apiPath}?page=${currentPage}&search=${encodeURIComponent(searchQuery)}`,
                    methodParams: 'GET',
                });

                const rawAccounts = res?.data || [];
                const mappedAccounts = rawAccounts.map((account) => ({
                    id: account.id,
                    fullName: account.fullName,
                    email: account.email,
                    phone: account.phone,
                    active: account.status,
                    avatar: account.avatar,
                }));

                setAccounts(mappedAccounts);
                setTotalPages(res?.totalPages || 0);
                setCurrentPage(res?.totalElements)
            } catch (err) {
                console.error('Lỗi khi lấy danh sách tài khoản:', err);
            }
        };

        fetchAccounts();
    }, [apiPath, currentPage, searchParams]);

    const filtered = accounts.filter((a) =>
        a.fullName.toLowerCase().includes(search.toLowerCase())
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

    const handleAccountStatusChange = (id, status) => {
        const confirmMessage = !status
            ? 'Bạn có chắc chắn muốn khóa tài khoản này?'
            : 'Bạn có chắc chắn muốn khôi phục tài khoản này?';
        const messageSuccess = !status
            ? 'Tài khoản đã bị khóa.'
            : 'Tài khoản đã được khôi phục.';

        confirmAlert({
            title: 'Xác nhận hành động',
            message: confirmMessage,
            buttons: [
                {
                    label: 'Đồng ý',
                    onClick: async () => {
                        try {
                            const data = { id, status };

                            await RequestApi({
                                pathParams: `/admin/users`,
                                methodParams: 'PUT',
                                dataParams: data,
                            });

                            setCurrentPage(0);
                            const res = await RequestApi({
                                pathParams: `${apiPath}?page=${currentPage}&size=6`,
                                methodParams: 'GET',
                            });

                            const rawAccounts = res?.data || [];
                            const mappedAccounts = rawAccounts.map((account) => ({
                                id: account.id,
                                fullName: account.fullName,
                                email: account.email,
                                phone: account.phone,
                                active: account.status,
                                avatar: account.avatar,
                            }));

                            setAccounts(mappedAccounts);
                            setTotalPages(res?.totalPages || 0);

                            toast.success(messageSuccess);
                        } catch (err) {
                            console.error('Lỗi khi cập nhật trạng thái tài khoản:', err);
                        }
                    },
                },
                { label: 'Hủy' },
            ],
        });
    };

    return (
        <div className="tw-p-6 tw-bg-gray-50 tw-text-black">
            <div className="tw-flex tw-flex-col md:tw-flex-row tw-justify-between tw-items-center tw-mb-6 tw-gap-4">
                <h2 className="tw-text-2xl tw-font-semibold tw-text-gray-800">
                    💼 Danh sách tài khoản
                </h2>
                {/* <BtnAdmin onClick={() => navigate('/admin/addAccount')}>+ Thêm tài khoản</BtnAdmin> */}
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
                                <th className="tw-p-3">Tên tài khoản</th>
                                <th className="tw-p-3">Email</th>
                                <th className="tw-p-3">Số điện thoại</th>
                                <th className="tw-p-3">Ảnh đại diện</th>
                                <th className="tw-p-3 tw-text-center">Trạng thái</th>
                                <th className="tw-p-3 tw-text-center">Chức năng</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length > 0 ? (
                                filtered.map((account) => (
                                    <tr key={account.id} className="tw-border-b">
                                        <td className="tw-p-3">{account.id}</td>
                                        <td className="tw-p-3">{account.fullName}</td>
                                        <td className="tw-p-3">{account.email}</td>
                                        <td className="tw-p-3">{account.phone}</td>
                                        <td className="tw-p-3">
                                            <img
                                                src={account.avatar || 'https://via.placeholder.com/100'}
                                                alt={account.fullName}
                                                className="tw-w-14 tw-h-14 tw-object-cover tw-rounded-full tw-border"
                                            />
                                        </td>
                                        <td className="tw-p-3 tw-text-center">
                                            <span
                                                className={`tw-px-2 tw-py-1 tw-rounded-full tw-text-xs tw-font-medium ${account.active
                                                    ? 'tw-bg-green-100 tw-text-green-800'
                                                    : 'tw-bg-red-100 tw-text-red-800'
                                                    }`}
                                            >
                                                {account.active ? 'Hoạt động' : 'Ngưng hoạt động'}
                                            </span>
                                        </td>
                                        <td className="tw-p-3 tw-text-center">
                                            <BtnAdmin
                                                size="sm"
                                                className={`${account.active
                                                    ? 'tw-bg-red-500 tw-text-white hover:tw-bg-red-600'
                                                    : 'tw-bg-yellow-500 tw-text-white hover:tw-bg-yellow-600'
                                                    }`}
                                                onClick={() =>
                                                    handleAccountStatusChange(account.id, !account.active)
                                                }
                                            >
                                                {account.active ? 'Khóa tài khoản' : 'Khôi phục'}
                                            </BtnAdmin>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="tw-p-4 tw-text-center tw-text-gray-500 tw-italic">
                                        Không tìm thấy tài khoản nào.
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
        </div>
    );
};

export default Account;
