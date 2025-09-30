import React, { useEffect, useMemo, useState, Fragment } from "react";
import { Loader, Calendar, Search, RefreshCcw } from "lucide-react";
import RequestApi from "../../../service/requestAPI/requestAPI";
import { FormatMoney } from "../../../service/formatMoney/formatMoney";

// ✅ Escape regex
function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// ✅ Highlight text tìm kiếm
function highlightMatch(text, keyword) {
    if (!keyword) return text;
    const textStr = String(text);
    const escapedKeyword = escapeRegex(keyword);
    const regex = new RegExp(`(${escapedKeyword})`, "gi");
    const parts = textStr.split(regex);

    return parts.map((part, idx) =>
        part.toLowerCase() === keyword.toLowerCase() ? (
            <span key={idx} className="tw-bg-yellow-200 tw-font-semibold">
                {part}
            </span>
        ) : (
            part
        )
    );
}

function HistoryIncome() {
    const [keyword, setKeyword] = useState("");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [errorMsg, setErrorMsg] = useState("");
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPeriod, setSelectedPeriod] = useState("today"); // today, week, month, year

    // ✅ Lấy dữ liệu từ API
    useEffect(() => {
        const fetchIncomeHistory = async () => {
            try {
                setLoading(true);
                const res = await RequestApi({
                    methodParams: "GET",
                    pathParams: "/revenue-user-bank/history-bank-income",
                });

                const converted = res.data.map((item) => ({
                    id: String(item.id),
                    amount: item.amount,
                    dateRaw: item.createDate,
                    createdAt: new Date(item.createDate).toLocaleDateString("vi-VN"),
                }));

                setData(converted);
            } catch (err) {
                console.error("Lỗi lấy dữ liệu cộng tiền:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchIncomeHistory();
    }, []);

    // ✅ Kiểm tra lỗi ngày tháng
    const validateDateRange = () => {
        setErrorMsg("");

        const now = new Date();
        now.setHours(23, 59, 59, 999);

        const from = fromDate ? new Date(fromDate + "T00:00:00") : null;
        const to = toDate ? new Date(toDate + "T23:59:59") : null;

        if (from && to && from > to) {
            setErrorMsg("⛔ Ngày bắt đầu không được lớn hơn ngày kết thúc.");
            return false;
        }

        if ((from && from > now) || (to && to > now)) {
            setErrorMsg("⛔ Không được chọn ngày trong tương lai.");
            return false;
        }

        return true;
    };

    // ✅ Lọc dữ liệu
    const filtered = useMemo(() => {
        if (!validateDateRange()) return [];

        const normalizedKeyword = keyword.trim().toLowerCase();
        const from = fromDate ? new Date(fromDate + "T00:00:00") : null;
        const to = toDate ? new Date(toDate + "T23:59:59") : null;

        return data.filter((t) => {
            const itemDate = new Date(t.dateRaw);
            const matchKeyword =
                !normalizedKeyword ||
                (/^\d+$/.test(normalizedKeyword)
                    ? t.id.startsWith(normalizedKeyword)
                    : t.createdAt.toLowerCase().includes(normalizedKeyword));

            const matchDate =
                (!from || itemDate >= from) && (!to || itemDate <= to);

            return matchKeyword && matchDate;
        });
    }, [keyword, data, fromDate, toDate]);

    // ✅ Tổng thu nhập
    const totalAmount = useMemo(
        () => data.reduce((sum, t) => sum + t.amount, 0),
        [data]
    );

    // ✅ Thu nhập theo period
    const selectedIncome = useMemo(() => {
        const now = new Date();
        let startDate;

        if (selectedPeriod === "today") {
            startDate = new Date();
            startDate.setHours(0, 0, 0, 0);
        } else if (selectedPeriod === "week") {
            startDate = new Date();
            const day = startDate.getDay(); // 0=Sunday
            startDate.setDate(startDate.getDate() - day + 1); // Bắt đầu từ thứ 2
            startDate.setHours(0, 0, 0, 0);
        } else if (selectedPeriod === "month") {
            startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        } else if (selectedPeriod === "year") {
            startDate = new Date(now.getFullYear(), 0, 1);
        }

        return data
            .filter((t) => new Date(t.dateRaw) >= startDate)
            .reduce((sum, t) => sum + t.amount, 0);
    }, [data, selectedPeriod]);

    // ✅ Group theo tháng/năm
    const groupedByMonth = useMemo(() => {
        const groups = filtered.reduce((acc, t) => {
            const d = new Date(t.dateRaw);
            const key = `${d.getMonth() + 1}/${d.getFullYear()}`;
            if (!acc[key]) acc[key] = [];
            acc[key].push(t);
            return acc;
        }, {});
        return Object.entries(groups).sort((a, b) => {
            const [ma, ya] = a[0].split("/").map(Number);
            const [mb, yb] = b[0].split("/").map(Number);
            return yb - ya || mb - ma; // Năm mới trước, tháng mới trước
        });
    }, [filtered]);

    const handleResetDateFilter = () => {
        setFromDate("");
        setToDate("");
        setErrorMsg("");
    };

    return (
        <div className="tw-w-full tw-p-6 tw-bg-white tw-rounded-2xl tw-shadow-lg tw-space-y-6">
            {/* Tiêu đề */}
            <h2 className="tw-text-3xl tw-font-bold tw-text-center tw-text-blue-600">
                📊 Lịch sử thu nhập
            </h2>

            {/* Tổng và thu nhập */}
            <div className="tw-grid md:tw-grid-cols-2 tw-gap-4 ">
                <div className="tw-bg-blue-50 tw-p-4 tw-rounded-xl tw-text-blue-700 tw-font-semibold tw-shadow-inner tw-text-center">
                    Tổng thu nhập tích lũy:{" "}
                    <span className="tw-text-xl">{FormatMoney(totalAmount)}</span>
                </div>
                <div className="tw-bg-green-50 tw-p-4 tw-rounded-xl tw-text-green-700 tw-font-semibold tw-shadow-inner tw-flex tw-items-center tw-justify-between">
                    <div className="tw-flex-1"></div>

                    <span className="tw-flex-1 tw-text-center">
                        Thu nhập: {FormatMoney(selectedIncome)}
                    </span>

                    <div className="tw-flex-1 tw-flex tw-justify-end">
                        <select
                            className="tw-border tw-rounded-lg tw-px-2 tw-py-1"
                            value={selectedPeriod}
                            onChange={(e) => setSelectedPeriod(e.target.value)}
                        >
                            <option value="today">Hôm nay</option>
                            <option value="week">Tuần này</option>
                            <option value="month">Tháng này</option>
                            <option value="year">Năm này</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Bộ lọc */}
            <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-4 tw-items-center">
                {/* Ô tìm kiếm chiếm 1/2 */}
                <div className="tw-relative">
                    <Search className="tw-absolute tw-left-3 tw-top-3 tw-text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Tìm theo mã hoặc ngày..."
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        className="tw-w-full tw-border tw-rounded-lg tw-pl-10 tw-text-gray-500 tw-pr-3 tw-py-2 focus:tw-ring-2 focus:tw-ring-blue-500 focus:tw-outline-none"
                    />
                </div>

                {/* Bộ lọc ngày + Nút reset */}
                <div className="tw-flex tw-items-center tw-gap-2">
                    <Calendar className="tw-text-gray-400" size={18} />
                    <div className="tw-grid tw-grid-cols-3 tw-gap-2 tw-w-full">
                        <input
                            type="date"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                            className="tw-w-full tw-border tw-rounded-lg tw-px-3 tw-text-gray-500 tw-py-2 
                                         focus:tw-ring-2 focus:tw-ring-blue-500"
                        />
                        <input
                            type="date"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                            className="tw-w-full tw-border tw-rounded-lg tw-px-3 tw-text-gray-500 tw-py-2 
                                        focus:tw-ring-2 focus:tw-ring-blue-500"
                        />
                        <button
                            onClick={handleResetDateFilter}
                            className="tw-w-full tw-bg-blue-500 tw-text-white tw-font-semibold 
                                        tw-rounded-lg tw-h-[42px] 
                                        hover:tw-bg-blue-600 tw-transition 
                                        tw-flex tw-items-center tw-justify-center"
                        >
                            <RefreshCcw size={16} className="tw-mr-2" />
                            Mặc định
                        </button>
                    </div>
                </div>

            </div>


            {/* Thông báo lỗi */}
            {errorMsg && (
                <div className="tw-text-red-600 tw-text-sm tw-font-medium tw-mt-1">
                    {errorMsg}
                </div>
            )}

            {/* Danh sách giao dịch */}
            {loading ? (
                <div className="tw-text-center tw-text-gray-500 tw-py-6">
                    <Loader className="tw-animate-spin tw-inline-block" /> Đang tải dữ liệu...
                </div>
            ) : filtered.length === 0 && !errorMsg ? (
                <div className="tw-text-center tw-text-gray-500 tw-py-6">
                    <p className="tw-mt-2">Không tìm thấy giao dịch phù hợp.</p>
                </div>
            ) : (
                <div className="tw-overflow-x-auto">
                    <table className="tw-w-full tw-border-collapse">
                        <thead>
                            <tr className="tw-bg-gray-100 tw-text-left">
                                <th className="tw-p-3 tw-border tw-text-gray-500">Mã giao dịch</th>
                                <th className="tw-p-3 tw-border tw-text-gray-500">Số tiền</th>
                                <th className="tw-p-3 tw-border tw-text-gray-500">Ngày</th>
                                <th className="tw-p-3 tw-border tw-text-gray-500">Trạng thái</th>
                            </tr>
                        </thead>
                        <tbody>
                            {groupedByMonth.map(([label, items]) => (
                                <Fragment key={label}>
                                    <tr className="tw-bg-blue-100">
                                        <td
                                            colSpan={4}
                                            className="tw-font-bold tw-text-blue-700 tw-p-3 tw-border"
                                        >
                                            📅 Tháng {label}
                                        </td>
                                    </tr>
                                    {items.map((t) => (
                                        <tr
                                            key={t.id + t.createdAt}
                                            className="hover:tw-bg-gray-50 tw-transition"
                                        >
                                            <td className="tw-p-3 tw-border tw-font-mono tw-text-blue-700">
                                                {highlightMatch(t.id, keyword)}
                                            </td>
                                            <td className="tw-p-3 tw-border tw-text-green-600 tw-font-bold">
                                                +{FormatMoney(t.amount)}
                                            </td>
                                            <td className="tw-p-3 tw-border tw-text-gray-500">
                                                {t.createdAt}
                                            </td>
                                            <td className="tw-p-3 tw-border tw-text-green-600 tw-font-semibold">
                                                ✓ Thành công
                                            </td>
                                        </tr>
                                    ))}
                                </Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default HistoryIncome;
