import { useEffect, useMemo, useState } from "react";
import RequestApi from "../../../service/requestAPI/requestAPI";
import { FormatMoney } from "../../../service/formatMoney/formatMoney";
import { toast } from "react-toastify";

function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightMatch(text, keyword) {
    if (!keyword) return text;

    const textStr = String(text);
    const escapedKeyword = escapeRegex(keyword);
    const regex = new RegExp(`(${escapedKeyword})`, "gi");
    const parts = textStr.split(regex);

    return parts.map((part, idx) =>
        part.toLowerCase() === keyword.toLowerCase() ? (
            <span key={idx} className="tw-bg-yellow-200 tw-font-semibold">{part}</span>
        ) : part
    );
}

const STATUS_COLOR = {
    SUCCESS: "tw-bg-green-100 tw-text-green-700",
    PENDING: "tw-bg-yellow-100 tw-text-yellow-700",
    REJECTED: "tw-bg-red-100 tw-text-red-700",
    CANCELED: "tw-bg-gray-200 tw-text-gray-600",
};

function HistoryPayout() {
    const [keyword, setKeyword] = useState("");
    const [status, setStatus] = useState("ALL");
    const [data, setData] = useState([]);
    const [selectedTransactionId, setSelectedTransactionId] = useState(null);
    const [reasonText, setReasonText] = useState(""); // Lý do nhập vào
    const [showCancelModal, setShowCancelModal] = useState(false); // Modal nhập lý do hủy
    const [selectedReason, setSelectedReason] = useState(null);
    const [showReasonModal, setShowReasonModal] = useState(false);

    const fetchHistory = async () => {
        try {
            const res = await RequestApi({
                methodParams: "GET",
                pathParams: "/revenue-user-bank/history-bank",
            });
            const converted = res.data.map((item) => {
                const revenue = item.revenueUserResponse;
                const netAmount = revenue.amount;

                let fee = 0;
                let grossAmount = netAmount;

                if (netAmount > 100000) {
                    fee = 5000;
                    grossAmount = netAmount + fee;
                }

                let statusStr = "PENDING";
                if (revenue.status === 1) statusStr = "SUCCESS";
                else if (revenue.status === 2) statusStr = "REJECTED";
                else if (revenue.status === 3) statusStr = "CANCELED";

                return {
                    id: revenue.id,
                    bankAccountNumber: String(item.bankAccountNumber),
                    revenue_amount: grossAmount,
                    fee: fee,
                    amount: netAmount,
                    bankName: item.bankName,
                    bankLabel: item.bankName + " • **** " + item.bankAccountNumber.slice(-4),
                    createdAt: new Date(revenue.createDate).toLocaleString("vi-VN"),
                    status: statusStr,
                    reason: item.reason
                };
            });


            // const converted = res.data.map((item) => {
            //     const revenue = item.revenueUserResponse;
            //     const amount = revenue.amount;
            //     const fee = amount * 0.1;
            //     const netAmount = amount - fee;

            //     let statusStr = "PENDING";
            //     if (revenue.status === 1) statusStr = "SUCCESS";
            //     else if (revenue.status === 2) statusStr = "REJECTED";
            //     else if (revenue.status === 3) statusStr = "CANCELED";

            //     return {
            //         id: item.revenueUserResponse.id,
            //         bankAccountNumber: String(item.bankAccountNumber),
            //         amount: netAmount,
            //         fee: fee,
            //         revenue_amount: amount,
            //         bankName: item.bankName,
            //         bankLabel: item.bankName + " • **** " + item.bankAccountNumber.slice(-4),
            //         createdAt: new Date(revenue.createDate).toLocaleString("vi-VN"),
            //         status: statusStr,
            //         reason: item.reason
            //     };
            // });

            setData(converted);
        } catch (err) {
            console.error("Lỗi lấy dữ liệu lịch sử:", err);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    // Khi bấm hủy => mở modal nhập lý do
    const handleCancelTransaction = (id) => {
        setSelectedTransactionId(id);
        setReasonText("");
        setShowCancelModal(true);
    };

    // Khi người dùng xác nhận hủy với lý do
    const confirmCancelTransaction = async () => {
        if (!reasonText.trim()) {
            toast.error("Vui lòng nhập lý do hủy.");
            return;
        }

        try {
            const response = await RequestApi({
                methodParams: "POST",
                pathParams: "/revenue-user/cancel",
                dataParams: {
                    id: selectedTransactionId,
                    reason: reasonText.trim(),
                }
            });

            if (response.status === 0 && response.data === false) {
                toast.warning(response.message)
            } else {
                toast.success(response.message)
            }

            setShowCancelModal(false);
            setSelectedTransactionId(null);
            setReasonText("");
            fetchHistory();
        } catch (err) {
            console.error("Lỗi khi huỷ giao dịch:", err);
            toast.error("Vui lòng thử lại")
            setShowCancelModal(false);
        }
    };

    const filtered = useMemo(() => {
        const normalizedKeyword = keyword.trim().toLowerCase();
        return data.filter((t) => {
            const matchStatus = status === "ALL" || t.status === status;
            if (!normalizedKeyword) return matchStatus;

            const isNumber = /^\d+$/.test(normalizedKeyword);
            if (isNumber) {
                return t.bankAccountNumber.startsWith(normalizedKeyword) && matchStatus;
            } else {
                return t.bankName.toLowerCase().startsWith(normalizedKeyword) && matchStatus;
            }
        });
    }, [keyword, status, data]);

    return (
        <div className="tw-w-full tw-p-6 tw-bg-white tw-rounded-2xl tw-shadow-lg tw-space-y-6">
            <h2 className="tw-text-3xl tw-font-bold tw-text-center tw-text-blue-800">Lịch sử rút tiền</h2>

            {/* Bộ lọc tìm kiếm */}
            <div className="tw-flex tw-flex-col md:tw-flex-row tw-gap-4">
                <input
                    type="text"
                    placeholder="Tìm theo STK / ngân hàng..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    className="tw-flex-1 tw-border tw-rounded-lg tw-px-4 tw-py-2 focus:tw-ring-2 focus:tw-ring-blue-400 focus:tw-outline-none tw-text-gray-800"
                />
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="tw-w-full md:tw-w-52 tw-border tw-rounded-lg tw-px-4 tw-py-2 focus:tw-ring-2 focus:tw-ring-blue-400 focus:tw-outline-none tw-text-gray-800"
                >
                    <option value="ALL">Tất cả trạng thái</option>
                    <option value="SUCCESS">Thành công</option>
                    <option value="PENDING">Đang xử lý</option>
                    <option value="REJECTED">Từ chối</option>
                    <option value="CANCELED">Đã huỷ giao dịch</option>
                </select>
            </div>

            {/* Bảng giao dịch */}
            <div className="tw-overflow-x-auto tw-w-full">
                <table className="tw-w-full tw-text-sm tw-text-left tw-text-gray-700">
                    <thead className="tw-bg-gray-100 tw-text-xs tw-uppercase tw-text-gray-600">
                        <tr>
                            <th className="tw-px-4 tw-py-3">Số tài khoản</th>
                            <th className="tw-px-4 tw-py-3">Ngân hàng</th>
                            <th className="tw-px-4 tw-py-3">Thời gian</th>
                            <th className="tw-px-4 tw-py-3 tw-text-right">Số tiền</th>
                            <th className="tw-px-4 tw-py-3 tw-text-right">Phí</th>
                            <th className="tw-px-4 tw-py-3 tw-text-right">Nhận được</th>
                            <th className="tw-px-4 tw-py-3 tw-text-center">Trạng thái</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="tw-p-4 tw-text-center tw-text-gray-500">
                                    Không có giao dịch nào.
                                </td>
                            </tr>
                        ) : (
                            filtered.map((t) => (
                                <tr key={t.bankAccountNumber + t.createdAt} className="tw-border-t hover:tw-bg-gray-50 tw-py-2">
                                    <td className="tw-px-4 tw-py-2 tw-font-mono tw-text-blue-700">
                                        {highlightMatch(t.bankAccountNumber, keyword)}
                                    </td>
                                    <td className="tw-px-4 tw-py-2">
                                        {highlightMatch(t.bankName, keyword)}
                                    </td>
                                    <td className="tw-px-4 tw-py-2">{t.createdAt}</td>
                                    <td className="tw-px-4 tw-py-2 tw-text-right">
                                        {FormatMoney(t.revenue_amount)}
                                    </td>
                                    <td className="tw-px-4 tw-py-2 tw-text-right tw-text-red-500">
                                        -{FormatMoney(t.fee)}
                                    </td>
                                    <td className="tw-px-4 tw-py-2 tw-text-right tw-font-bold tw-text-green-700">
                                        {FormatMoney(t.amount)}
                                    </td>
                                    <td className="tw-px-4 tw-py-2 tw-gap-4">
                                        <div className="tw-h-10 tw-flex tw-items-center tw-justify-center tw-gap-2">
                                            <span
                                                className={`tw-text-xs tw-ml-4 tw-font-semibold tw-px-2 tw-py-1 tw-rounded-[4px] tw-w-2/5 tw-text-center ${STATUS_COLOR[t.status]}`}
                                            >
                                                {{
                                                    SUCCESS: "Thành công",
                                                    PENDING: "Đang xử lý",
                                                    REJECTED: "Từ chối",
                                                    CANCELED: "Đã huỷ",
                                                }[t.status]}
                                            </span>

                                            {t.status === "PENDING" && (
                                                <button
                                                    onClick={() => handleCancelTransaction(t.id)}
                                                    className="tw-text-xs tw-font-medium tw-text-red-600 tw-border tw-border-red-600 tw-rounded-md tw-px-2 tw-py-1 hover:tw-bg-red-50 tw-transition tw-w-2/5"
                                                >
                                                    Huỷ giao dịch
                                                </button>
                                            )}

                                            {t.status !== "PENDING" && (
                                                <button
                                                    onClick={() => {
                                                        setSelectedReason(t.reason || "Không có lý do cụ thể.");
                                                        setShowReasonModal(true);
                                                    }}
                                                    className="tw-text-xs tw-font-medium tw-text-blue-600 tw-border tw-border-blue-600 tw-rounded-md tw-px-2 tw-py-1 hover:tw-bg-blue-50 tw-transition tw-w-2/5"
                                                >
                                                    Xem thông báo
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal nhập lý do hủy */}
            {showCancelModal && (
                <div className="tw-fixed tw-inset-0 tw-bg-black/40 tw-z-50 tw-flex tw-items-center tw-justify-center">
                    <div className="tw-bg-white tw-p-6 tw-rounded-xl tw-shadow-xl tw-w-full tw-max-w-md">
                        <h3 className="tw-text-lg tw-font-semibold tw-text-gray-800 tw-mb-4">Nhập lý do hủy giao dịch</h3>
                        <textarea
                            value={reasonText}
                            onChange={(e) => setReasonText(e.target.value)}
                            maxLength={200}
                            placeholder="Nhập lý do hủy..."
                            className="tw-w-full tw-border tw-rounded-md tw-p-3 tw-min-h-[100px] tw-text-gray-800"
                        />
                        <div className="tw-text-sm tw-text-gray-500 tw-mt-1 tw-text-right">{reasonText.length}/200</div>
                        <div className="tw-flex tw-justify-end tw-gap-3 tw-mt-6">
                            <button
                                onClick={() => setShowCancelModal(false)}
                                className="tw-bg-gray-200 tw-text-gray-800 tw-px-4 tw-py-2 tw-rounded-lg hover:tw-bg-gray-300"
                            >
                                Huỷ bỏ
                            </button>
                            <button
                                onClick={confirmCancelTransaction}
                                className="tw-bg-red-600 tw-text-white tw-px-4 tw-py-2 tw-rounded-lg hover:tw-bg-red-700"
                            >
                                Xác nhận hủy
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal xem lý do */}
            {showReasonModal && (
                <div className="tw-fixed tw-inset-0 tw-bg-black/40 tw-z-50 tw-flex tw-items-center tw-justify-center">
                    <div className="tw-bg-white tw-p-6 tw-rounded-xl tw-shadow-xl tw-w-full tw-max-w-md">
                        <h3 className="tw-text-lg tw-font-semibold tw-text-gray-800 tw-mb-4">Nội dung</h3>
                        <p className="tw-text-sm tw-text-gray-700 tw-mb-6 whitespace-pre-line">{selectedReason}</p>
                        <div className="tw-flex tw-justify-end">
                            <button
                                onClick={() => setShowReasonModal(false)}
                                className="tw-bg-blue-600 tw-text-white tw-px-4 tw-py-2 tw-rounded-lg hover:tw-bg-blue-700"
                            >
                                Đóng
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default HistoryPayout;
