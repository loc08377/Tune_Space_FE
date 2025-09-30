import { useState } from 'react';
import { BtnAdmin } from '../../../components/ui/button/button';
import { InputAdmin } from '../../../components/ui/input/input';
import ReactPaginate from 'react-paginate';

const Report = () => {
    const [search, setSearch] = useState('');
    const [activeTab, setActiveTab] = useState('active');
    const [currentPage, setCurrentPage] = useState(0);

    // Dummy data thay vì gọi API
    const dummyAccounts = [
        {
            id: 1,
            fullName: 'Nguyễn Văn A',
            email: 'a@gmail.com',
            phone: '0123456789',
            active: true,
            avatar: '',
        },
        {
            id: 2,
            fullName: 'Trần Thị B',
            email: 'b@gmail.com',
            phone: '0987654321',
            active: false,
            avatar: '',
        },
    ];

    const filtered = dummyAccounts.filter((a) =>
        a.fullName.toLowerCase().includes(search.toLowerCase())
    );

    const handlePageClick = (event) => {
        setCurrentPage(event.selected);
    };

    return (
        <div className="tw-p-6 tw-bg-gray-50 tw-text-black">
            <div className="tw-flex tw-flex-col md:tw-flex-row tw-justify-between tw-items-center tw-mb-6 tw-gap-4">
                <h2 className="tw-text-2xl tw-font-semibold tw-text-gray-800">
                    💼 Danh sách tài khoản
                </h2>
            </div>

            <div className="tw-bg-white tw-rounded-xl tw-shadow-md tw-p-6">
                {/* Tabs */}
                <div className="tw-flex tw-gap-4 tw-border-b tw-mb-6">
                    <button
                        onClick={() => setActiveTab('active')}
                        className={`tw-pb-2 tw-border-b-2 tw-transition ${
                            activeTab === 'active'
                                ? 'tw-border-blue-500 tw-text-blue-600 tw-font-semibold'
                                : 'tw-border-transparent tw-text-gray-500 hover:tw-text-blue-500'
                        }`}
                    >
                        Đang hoạt động
                    </button>
                    <button
                        onClick={() => setActiveTab('inactive')}
                        className={`tw-pb-2 tw-border-b-2 tw-transition ${
                            activeTab === 'inactive'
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
                        placeholder="Tìm kiếm tài khoản..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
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
                                                className={`tw-px-2 tw-py-1 tw-rounded-full tw-text-xs tw-font-medium ${
                                                    account.active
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
                                                className={`${
                                                    account.active
                                                        ? 'tw-bg-red-500 tw-text-white hover:tw-bg-red-600'
                                                        : 'tw-bg-yellow-500 tw-text-white hover:tw-bg-yellow-600'
                                                }`}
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
                        pageCount={1}
                        onPageChange={handlePageClick}
                        marginPagesDisplayed={2}
                        pageRangeDisplayed={5}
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

export default Report;
