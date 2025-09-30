import { useState } from 'react';
import { InputAdmin } from '../../../components/ui/input/input';
import { BtnAdmin } from '../../../components/ui/button/button';
import ReactPaginate from 'react-paginate';

const Follow = () => {
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(0);

    // Dữ liệu mẫu
    const followers = [
        {
            id: 1,
            username: 'hoanganh99',
            email: 'hoanganh@gmail.com',
            followDate: '2024-07-01',
            avatar: '',
        },
        {
            id: 2,
            username: 'ngocmai2023',
            email: 'ngocmai@yahoo.com',
            followDate: '2024-06-28',
            avatar: '',
        },
    ];

    const filtered = followers.filter((f) =>
        f.username.toLowerCase().includes(search.toLowerCase())
    );

    const handlePageClick = (event) => {
        setCurrentPage(event.selected);
    };

    return (
        <div className="tw-p-6 tw-bg-gray-50 tw-text-black">
            <div className="tw-flex tw-flex-col md:tw-flex-row tw-justify-between tw-items-center tw-mb-6 tw-gap-4">
                <h2 className="tw-text-2xl tw-font-semibold tw-text-gray-800">
                    👥 Danh sách người theo dõi
                </h2>
            </div>

            <div className="tw-bg-white tw-rounded-xl tw-shadow-md tw-p-6">
                {/* Search */}
                <div className="tw-mb-4">
                    <InputAdmin
                        type="text"
                        placeholder="Tìm người theo dõi..."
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
                                <th className="tw-p-3">Tên người dùng</th>
                                <th className="tw-p-3">Email</th>
                                <th className="tw-p-3">Ngày theo dõi</th>
                                <th className="tw-p-3">Ảnh đại diện</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length > 0 ? (
                                filtered.map((follower) => (
                                    <tr key={follower.id} className="tw-border-b">
                                        <td className="tw-p-3">{follower.id}</td>
                                        <td className="tw-p-3">{follower.username}</td>
                                        <td className="tw-p-3">{follower.email}</td>
                                        <td className="tw-p-3">{follower.followDate}</td>
                                        <td className="tw-p-3">
                                            <img
                                                src={follower.avatar || 'https://via.placeholder.com/100'}
                                                alt={follower.username}
                                                className="tw-w-14 tw-h-14 tw-object-cover tw-rounded-full tw-border"
                                            />
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="tw-p-4 tw-text-center tw-text-gray-500 tw-italic">
                                        Không tìm thấy người theo dõi nào.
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

export default Follow;
