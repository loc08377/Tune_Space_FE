import { useNavigate, useLocation, useSearchParams } from 'react-router-dom'; import { useEffect, useState } from 'react';
import { FaUserAlt, FaMusic, FaDollarSign } from 'react-icons/fa';
import { InputAdmin } from '../../../components/ui/input/input';
import { CardAdmin, CardContentAdmin } from '../../../components/ui/card/card';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import RequestApi from '../../../service/requestAPI/requestAPI';
import ReactPaginate from 'react-paginate';

const AdminHome = () => {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    const [firstDay, setFirstDay] = useState('');
    const [lastDay, setLastDay] = useState('');

    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    const initialPage = parseInt(searchParams.get('page')) || 0;
    const [currentPage, setCurrentPage] = useState(initialPage);
    const [totalPages, setTotalPages] = useState(1);

    const [data, setData] = useState({
        statisticsSumUsers: 0,
        statisticsSumCreator: 0,
        statisticsSumSongs: 0,
        statisticsByMonth: 0,
        statisticsByYear: 0,
        statisticsTop5Songs: [],
        statisticsLineChart: [],
        listSubPackUser: []
    });

    const fetchDashboard = async () => {
        if (firstDay && lastDay && new Date(firstDay) > new Date(lastDay)) {
            alert("Ngày bắt đầu không được lớn hơn ngày kết thúc!");
            return;
        }

        const body = {
            first: firstDay || null,
            last: lastDay || null
        };

        const res = await RequestApi({
            pathParams: `/admin/dashboard?page=${currentPage}`,
            methodParams: 'POST',
            dataParams: body
        });
        // console.log("Dữ liệu JSON: ", JSON.stringify(res.data, null, 2));

        if (res?.status === 0) {
            setData(res.data);
            setTotalPages(res.totalPages || 1);
            setCurrentPage(res?.totalElements)
        }
    };

    const handlePageClick = (event) => {
        const selectedPage = event.selected;
        setCurrentPage(selectedPage);
        setSearchParams({ page: selectedPage });
    };

    useEffect(() => {
        fetchDashboard();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentPage]);

    const topSongs = data.statisticsTop5Songs.map(item => ({
        name: item[1],
        count_listens: item[2]
    }));

    const revenueByMonth = data.statisticsLineChart.map(item => ({
        month: `Tháng ${item[0]}-${item[1]}`,
        revenue: item[2]
    }));

    const filteredData = data.listSubPackUser.filter((item) =>
        item[5]?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="tw-p-4 tw-space-y-6">
            {/* Cards */}
            <div className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 md:tw-grid-cols-3 lg:tw-grid-cols-5 tw-gap-4">
                <CardAdmin className="tw-bg-blue-500 tw-text-white">
                    <CardContentAdmin className="tw-p-4 tw-flex tw-items-center tw-gap-4">
                        <FaUserAlt className="tw-text-3xl" />
                        <div>
                            <p className="tw-text-sm">Tổng khách hàng</p>
                            <p className="tw-text-lg tw-font-bold">{data.statisticsSumUsers}</p>
                        </div>
                    </CardContentAdmin>
                </CardAdmin>

                <CardAdmin className="tw-bg-orange-500 tw-text-white">
                    <CardContentAdmin className="tw-p-4 tw-flex tw-items-center tw-gap-4">
                        <FaUserAlt className="tw-text-3xl" />
                        <div>
                            <p className="tw-text-sm">Tổng nhà sáng tạo nội dung</p>
                            <p className="tw-text-lg tw-font-bold">{data.statisticsSumCreator}</p>
                        </div>
                    </CardContentAdmin>
                </CardAdmin>

                <CardAdmin className="tw-bg-green-500 tw-text-white">
                    <CardContentAdmin className="tw-p-4 tw-flex tw-items-center tw-gap-4">
                        <FaMusic className="tw-text-3xl" />
                        <div>
                            <p className="tw-text-sm">Tổng bài hát</p>
                            <p className="tw-text-lg tw-font-bold">{data.statisticsSumSongs}</p>
                        </div>
                    </CardContentAdmin>
                </CardAdmin>

                <CardAdmin className="tw-bg-yellow-500 tw-text-white">
                    <CardContentAdmin className="tw-p-4 tw-flex tw-items-center tw-gap-4">
                        <FaDollarSign className="tw-text-3xl" />
                        <div>
                            <p className="tw-text-sm">Doanh thu tháng</p>
                            <p className="tw-text-lg tw-font-bold">{data.statisticsByMonth.toLocaleString()}₫</p>
                        </div>
                    </CardContentAdmin>
                </CardAdmin>

                <CardAdmin className="tw-bg-red-500 tw-text-white">
                    <CardContentAdmin className="tw-p-4 tw-flex tw-items-center tw-gap-4">
                        <FaDollarSign className="tw-text-3xl" />
                        <div>
                            <p className="tw-text-sm">Doanh thu năm</p>
                            <p className="tw-text-lg tw-font-bold">{data.statisticsByYear.toLocaleString()}₫</p>
                        </div>
                    </CardContentAdmin>
                </CardAdmin>
            </div>

            {/* Charts */}
            <div className="tw-grid tw-grid-cols-1 lg:tw-grid-cols-2 tw-gap-6">
                <CardAdmin>
                    <CardContentAdmin className="tw-p-4">
                        <div className="tw-flex tw-flex-col sm:tw-flex-row tw-items-center tw-justify-between tw-mb-4 tw-gap-2">
                            <h3 className="tw-font-semibold tw-text-black">Doanh thu theo tháng</h3>
                            <div className="tw-flex tw-gap-2 tw-items-center">
                                <input
                                    type="date"
                                    value={firstDay}
                                    onChange={(e) => setFirstDay(e.target.value)}
                                    className="tw-border tw-px-2 tw-py-1 tw-rounded tw-text-black"
                                />
                                <span className="tw-font-medium">→</span>
                                <input
                                    type="date"
                                    value={lastDay}
                                    onChange={(e) => setLastDay(e.target.value)}
                                    className="tw-border tw-px-2 tw-py-1 tw-rounded tw-text-black"
                                />
                                <button
                                    onClick={() => {
                                        setCurrentPage(0);
                                        fetchDashboard();
                                    }}
                                    className="tw-bg-blue-500 tw-text-white tw-px-4 tw-py-1 tw-rounded hover:tw-bg-blue-600 tw-transition"
                                >
                                    Tìm
                                </button>
                            </div>
                        </div>

                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={revenueByMonth}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="revenue" fill="#8884d8" name="Doanh thu" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContentAdmin>
                </CardAdmin>

                <CardAdmin>
                    <CardContentAdmin className="tw-p-4">
                        <div className="tw-bg-white tw-shadow tw-rounded-lg tw-p-4 tw-mt-6">
                            <h3 className="tw-text-lg tw-font-semibold tw-mb-4 tw-text-center tw-text-pink-600">
                                Top 5 bài hát nghe nhiều nhất
                            </h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Pie
                                        data={topSongs}
                                        dataKey="count_listens"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={100}
                                        label
                                    >
                                        {topSongs.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={["#8884d8", "#82ca9d", "#ffc658", "#ff7f50", "#a28bee"][index % 5]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContentAdmin>
                </CardAdmin>
            </div>

            {/* Table */}
            <div className="tw-bg-white tw-shadow tw-rounded-lg tw-p-4 tw-text-dark">
                <div className="tw-flex tw-flex-col sm:tw-flex-row sm:tw-items-center sm:tw-justify-between tw-mb-4 tw-gap-2">
                    <InputAdmin
                        type="text"
                        placeholder="Tìm kiếm theo tên người dùng..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="tw-w-full sm:tw-w-64 tw-text-black"
                    />
                </div>

                <div className="tw-overflow-auto">
                    <table className="tw-min-w-[600px] tw-w-full tw-text-sm tw-text-left tw-text-gray-700">
                        <thead className="tw-bg-gray-200 tw-text-gray-600">
                            <tr>
                                <th className="tw-px-4 tw-py-2">Người dùng</th>
                                <th className="tw-px-4 tw-py-2">Gói</th>
                                <th className="tw-px-4 tw-py-2">Giá</th>
                                <th className="tw-px-4 tw-py-2">Ngày bắt đầu</th>
                                <th className="tw-px-4 tw-py-2">Ngày kết thúc</th>
                                <th className="tw-px-4 tw-py-2">Trạng thái</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.map((item, index) => (
                                <tr key={index} className="tw-border-b">
                                    <td className="tw-px-4 tw-py-2">{item[5]}</td>
                                    <td className="tw-px-4 tw-py-2">{item[6]}</td>
                                    <td className="tw-px-4 tw-py-2">{item[3].toLocaleString()}₫</td>
                                    <td className="tw-px-4 tw-py-2">{new Date(item[1]).toLocaleDateString()}</td>
                                    <td className="tw-px-4 tw-py-2">{new Date(item[2]).toLocaleDateString()}</td>
                                    <td className="tw-px-4 tw-py-2">{item[4] ? "Hoạt động" : "Hết hạn"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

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

export default AdminHome;
