import { useEffect, useState } from 'react';
import { FaUserAlt, FaMusic, FaDollarSign } from 'react-icons/fa';
import { CardAdmin, CardContentAdmin } from '../../../components/ui/card/card';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import RequestApi from '../../../service/requestAPI/requestAPI';
import {FormatMoney} from '../../../service/formatMoney/formatMoney';


const CreatorHome = () => {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    const [firstDay, setFirstDay] = useState('');
    const [lastDay, setLastDay] = useState('');

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [revenueByDateRange, setRevenueByDateRange] = useState(0);


    const [data, setData] = useState({
        statisticsSumUsers: 0,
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
            pathParams: `/creator/dashboard?page=${page}&size=6`,
            methodParams: 'POST',
            dataParams: body
        });
        // console.log("Dữ liệu JSON: ", JSON.stringify(res.data, null, 2));

        if (res?.status === 0) {
            setData(res.data);
            setTotalPages(res.totalPages || 1);
        }
    };

    const fetchDataByTime = async () => {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();

        const startMonth = new Date(year, month, 1).toLocaleDateString("sv-SE"); 
        const endMonth = new Date(year, month + 1, 0).toLocaleDateString("sv-SE");
        const startYear = new Date(year, 0, 1).toLocaleDateString("sv-SE");
        const endYear = new Date(year, 11, 31).toLocaleDateString("sv-SE");


        const totalMonth = await RequestApi({
            pathParams: `/user-ravenue/revenue-day-to-day`,
            methodParams: 'POST',
            dataParams: {
                startDay: startMonth,
                endDay: endMonth
            }
        });


        const totaYear = await RequestApi({
            pathParams: `/user-ravenue/revenue-day-to-day`,
            methodParams: 'POST',
            dataParams: {
                startDay: startYear,
                endDay: endYear
            }
        });
        setData(prev => ({
            ...prev,
            statisticsByMonth: totalMonth.data ?? 0,
            statisticsByYear: totaYear.data ?? 0
        }));
    };





    useEffect(() => {
        fetchDashboard();
        fetchDataByTime()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page], []);

    const topSongs = data.statisticsTop5Songs.map(item => ({
        name: item[1],
        id: item[0]
    }));

    const revenueByMonth = data.statisticsLineChart.map(item => ({
        month: `Tháng ${item[0]}-${item[1]}`,
        revenue: item[2]
    }));

    return (
        <div className="tw-p-4 tw-space-y-6">
            {/* Cards */}
            <div className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 lg:tw-grid-cols-4 tw-gap-4">
                <CardAdmin className="tw-bg-blue-500 tw-text-white">
                    <CardContentAdmin className="tw-p-4 tw-flex tw-items-center tw-gap-4">
                        <FaUserAlt className="tw-text-3xl" />
                        <div>
                            <p className="tw-text-sm">Tổng người theo dõi</p>
                            <p className="tw-text-lg tw-font-bold">{data.statisticsSumUsers}</p>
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
                            <p className="tw-text-lg tw-font-bold">{FormatMoney(data.statisticsByMonth)}</p>
                        </div>
                    </CardContentAdmin>
                </CardAdmin>

                <CardAdmin className="tw-bg-red-500 tw-text-white">
                    <CardContentAdmin className="tw-p-4 tw-flex tw-items-center tw-gap-4">
                        <FaDollarSign className="tw-text-3xl" />
                        <div>
                            <p className="tw-text-sm">Doanh thu năm</p>
                            <p className="tw-text-lg tw-font-bold">{FormatMoney(data.statisticsByYear)}</p>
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
                                        setPage(0);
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
                                        dataKey="id"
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
        </div>
    );

};

export default CreatorHome;
