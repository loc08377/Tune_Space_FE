import { useEffect, useState } from "react";
import RequestApi from "../../../../service/requestAPI/requestAPI";
import { toast } from "react-toastify"; // nhớ import
import { FormatMoney1 } from "../../../../service/formatMoney/formatMoney";
import LinkedBankModal from "../modelPayout/linkedBankModal";
import NoBankModal from "../modelPayout/NoBankModal";
import ConfirmWithdrawModal from "../modelPayout/confirmWithdrawModal";

// style / logo cho từng bank code
const BANK_STYLES = {
    VCB: {
        name: "Vietcombank",
        logo: "https://static.ybox.vn/2025/2/3/1740553329611-1598862795678_original.png",
        gradient: "tw-from-emerald-400 tw-via-emerald-500 tw-to-emerald-600",
    },
    TCB: {
        name: "Techcombank",
        logo: "https://static.ybox.vn/2025/2/3/1740553329611-1598862795678_original.png",
        gradient: "tw-from-rose-400 tw-via-rose-500 tw-to-rose-600",
    },
    ACB: {
        name: "ACB",
        logo: "https://static.ybox.vn/2025/2/3/1740553329611-1598862795678_original.png",
        gradient: "tw-from-sky-400 tw-via-sky-500 tw-to-sky-600",
    },
    BIDV: {
        name: "BIDV",
        logo: "https://static.ybox.vn/2025/2/3/1740553329611-1598862795678_original.png",
        gradient: "tw-from-cyan-400 tw-via-cyan-500 tw-to-blue-500",
    },
    VTB: {
        name: "VietinBank",
        logo: "https://static.ybox.vn/2025/2/3/1740553329611-1598862795678_original.png",
        gradient: "tw-from-indigo-400 tw-via-indigo-500 tw-to-indigo-600",
    },
    MB: {
        name: "MB Bank",
        logo: "https://static.ybox.vn/2025/2/3/1740553329611-1598862795678_original.png",
        gradient: "tw-from-violet-400 tw-via-violet-500 tw-to-indigo-500",
    },
    VPB: {
        name: "VPBank",
        logo: "https://static.ybox.vn/2025/2/3/1740553329611-1598862795678_original.png",
        gradient: "tw-from-green-400 tw-via-green-500 tw-to-green-600",
    },
};

const maskAccount = (no = "") =>
    no.length > 4 ? `**** **** ${no.slice(-4)}` : no;

const onlyNumber = (str = "") => str.replace(/\D/g, "");

function WithdrawMoney({ goToConnectBank }) {
    const [method, setMethod] = useState("new");
    const [showModal, setShowModal] = useState(false);

    const [banks, setBanks] = useState([]);
    const [loadingBanks, setLoadingBanks] = useState(false);
    const [errorBanks, setErrorBanks] = useState(null);

    const [form, setForm] = useState({
        bankCode: "",
        numberAccount: "",
        amount: "",
    });

    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showLoadingAfterWithdraw, setShowLoadingAfterWithdraw] = useState(false);
    const [errors, setErrors] = useState({});
    const [showNoBankModal, setShowNoBankModal] = useState(false);


    // chọn "tài khoản liên kết" -> mở modal
    // const chooseLinked = async () => {
    //     setMethod("linked");
    //     setShowModal(true);
    //     if (banks.length === 0) {
    //         await fetchBanks();
    //     }
    // };
    const chooseLinked = async () => {
        await fetchBanks();
        if (banks.length === 0) {
            setShowNoBankModal(true); // mở modal báo chưa có bank
        } else {
            setMethod("linked");
            setShowModal(true);
        }
    };

    const fetchBanks = async () => {
        try {
            setLoadingBanks(true);
            const res = await RequestApi({
                pathParams: "/bank/bank-card",
                methodParams: "GET",
            });
            if (res?.data?.data) setBanks(res.data.data);
            else if (Array.isArray(res?.data)) setBanks(res.data);
            else setErrorBanks("Không có dữ liệu ngân hàng.");
        } catch (e) {
            console.error(e);
            setErrorBanks("Lỗi tải dữ liệu ngân hàng.");
        } finally {
            setLoadingBanks(false);
        }
    };

    const handleSelectBank = (bank) => {
        setForm((p) => ({
            ...p,
            numberAccount: bank.numberAccount,
            bankCode: bank.nameAccount || p.bankCode,
        }));
        setShowModal(false);
    };


    const handleChange = (e) => {
        const { name, value } = e.target;

        // amount là text nhưng chỉ nhận số
        if (name === "amount") {
            const pure = onlyNumber(value);
            setForm((p) => ({ ...p, amount: pure }));
            return;
        }

        setForm((p) => ({ ...p, [name]: value }));
    };

    const validate = () => {
        const e = {};
        if (method === "new") {
            const amountValue = Number(form.amount.replace(/\D/g, ""));


            if (!form.bankCode) e.bankCode = "Vui lòng chọn ngân hàng";
            if (form.numberAccount == 0) e.numberAccount = "Vui lòng nhập số tài khoản";
            else if (!/^\d{8,20}$/.test(form.numberAccount))
                e.numberAccount = "Số tài khoản phải là số và từ 8–20 ký tự";
            else if (amountValue < 10000)
                e.amount = "Số tiền tối thiểu phải lơn hơn hoặc bằng 10.000 VND";
        } else {
            if (!form.numberAccount)
                e.numberAccount = "Vui lòng chọn tài khoản liên kết";
        }

        if (!form.amount) e.amount = "Vui lòng nhập số tiền";
        else if (Number(form.amount) <= 0) e.amount = "Số tiền phải lớn hơn 0";

        return e;
    };


    const submitWithdraw = async (e) => {
        e.preventDefault();

        const eObj = validate();
        setErrors(eObj);
        if (Object.keys(eObj).length > 0) return;

        // Hiện modal xác nhận thay vì gọi API
        setShowConfirmModal(true);
    };

    const confirmWithdraw = async () => {
        try {
            const amountValue = Number(form.amount.replace(/\D/g, ""));
            // if (amountValue <= 0) {
            //     toast.error("Số tiền rút không hợp lệ!");
            //     return;
            // }
            const response = await RequestApi({
                pathParams: `/user-ravenue/withdraw-money/${amountValue}`,
                methodParams: "POST",
                dataParams: {
                    numberAccount: form.numberAccount,
                    nameAccount: form.bankCode,
                }
            });

            const { status, message, data } = response;

            if (status === 0 && data === true) {

                setShowConfirmModal(false);      // Đóng modal xác nhận
                setShowLoadingAfterWithdraw(true); // Hiện vòng quay loading

                // Sau 1.5 giây, ẩn loading, reset form
                setTimeout(() => {
                    setShowLoadingAfterWithdraw(false);
                    setForm({
                        bankCode: "",
                        numberAccount: "",
                        amount: ""
                    });
                    setErrors({});
                    setMethod("new");
                    if (String(message).trim() === 'Số tiền không đủ để rút') {
                        toast.warning(message);
                    } else {
                        toast.success(message);
                    }
                }, 1500);
                return;
            } else {
                toast.error(message || "Đã xảy ra lỗi không xác định.");
            }

        } catch (error) {
            console.error("Error:", error);
            toast.error("Lỗi kết nối API");
        } finally {
            setShowConfirmModal(false); // đóng modal
        }

    };


    useEffect(() => {
        fetchBanks()
    }, [])

    const inputErr = (key) =>
        errors[key]
            ? "tw-border-red-500 focus:tw-border-red-500 focus:tw-ring-2 focus:tw-ring-red-200"
            : "tw-border-gray-300 focus:tw-border-blue-500";

    return (

        <div className="tw-max-w-xl tw-mx-auto tw-p-6 tw-bg-white tw-shadow-lg tw-rounded-xl tw-mt-6">
            {showLoadingAfterWithdraw ? (
                <div className="tw-flex tw-items-center tw-justify-center tw-h-40">
                    <div className="tw-w-12 tw-h-12 tw-border-4 tw-border-blue-500 tw-border-t-transparent tw-rounded-full tw-animate-spin" />
                </div>
            ) : (
                <>
                    <h2 className="tw-text-2xl tw-font-bold tw-text-blue-700 tw-mb-4 tw-text-center">
                        Rút tiền
                    </h2>

                    {/* Chọn phương thức rút */}
                    <div className="tw-flex tw-gap-4 tw-mb-6 tw-justify-center">
                        <button
                            onClick={() => {
                                setMethod("new");
                                setShowModal(false);
                            }}
                            className={`tw-py-2 tw-px-4 tw-rounded-lg tw-font-semibold ${method === "new"
                                ? "tw-bg-blue-600 tw-text-white"
                                : "tw-bg-gray-100 tw-text-gray-700"
                                }`}
                        >
                            Nhập tài khoản mới
                        </button>

                        <button
                            onClick={chooseLinked}
                            className={`tw-py-2 tw-px-4 tw-rounded-lg tw-font-semibold ${method === "linked"
                                ? "tw-bg-blue-600 tw-text-white"
                                : "tw-bg-gray-100 tw-text-gray-700"
                                }`}
                        >
                            Chọn tài khoản liên kết
                        </button>
                    </div>

                    {/* Form rút tiền */}
                    <form className="tw-space-y-4" onSubmit={submitWithdraw}>
                        {/* Select ngân hàng khi NHẬP TÀI KHOẢN MỚI */}
                        <div>
                            <label className="tw-block tw-text-sm tw-font-medium tw-text-gray-700">
                                Ngân hàng
                            </label>

                            {method === "new" ? (
                                // Hiện select khi nhập tài khoản mới
                                <select
                                    name="bankCode"
                                    value={form.bankCode}
                                    onChange={handleChange}
                                    className={`tw-w-full tw-border tw-rounded-lg tw-px-3 tw-py-2 tw-bg-white tw-text-gray-800 focus:tw-outline-none ${inputErr("bankCode")}`}
                                >
                                    <option value="">-- Chọn ngân hàng --</option>
                                    {Object.entries(BANK_STYLES).map(([code, info]) => (
                                        <option key={code} value={code}>
                                            {info.name}
                                        </option>
                                    ))}
                                </select>
                            ) : (
                                // Hiện ô input hiển thị tên ngân hàng khi chọn tài khoản liên kết
                                <input
                                    type="text"
                                    name="bankCode"
                                    value={form.bankCode}
                                    disabled
                                    className={`tw-w-full tw-border tw-rounded-lg tw-px-3 tw-py-2 tw-text-gray-800 
                                         focus:tw-outline-none tw-bg-gray-100 tw-text-gray-500 tw-cursor-not-allowed`}
                                />
                            )}

                            {errors.bankCode && (
                                <p className="tw-text-red-500 tw-text-xs tw-mt-1">{errors.bankCode}</p>
                            )}
                        </div>
                        <div>
                            <label className="tw-block tw-text-sm tw-font-medium tw-text-gray-700">
                                Số tài khoản
                            </label>
                            <input
                                type="text"
                                name="numberAccount"
                                value={form.numberAccount}
                                onChange={handleChange}
                                className={`tw-w-full tw-border tw-rounded-lg tw-px-3 tw-py-2 tw-text-gray-800 focus:tw-outline-none ${inputErr(
                                    "numberAccount"
                                )} ${method === "linked"
                                    ? "tw-bg-gray-100 tw-text-gray-500 tw-cursor-not-allowed"
                                    : ""
                                    }`}
                                placeholder={
                                    method === "linked"
                                        ? "Chọn Thông tin đã lưu"
                                        : "Nhập số tài khoản"
                                }
                                disabled={method === "linked"}
                            />
                            {errors.numberAccount && (
                                <p className="tw-text-red-500 tw-text-xs tw-mt-1">
                                    {errors.numberAccount}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="tw-block tw-text-sm tw-font-medium tw-text-gray-700">
                                Số tiền rút
                            </label>
                            <input
                                type="text"
                                name="amount"
                                value={form.amount}
                                onChange={handleChange}
                                onBlur={() => {
                                    setForm((p) => ({
                                        ...p,
                                        amount: FormatMoney1(p.amount),
                                    }));
                                }}
                                className={`tw-w-full tw-border tw-rounded-lg tw-px-3 tw-py-2 tw-text-gray-800 focus:tw-outline-none ${inputErr(
                                    "amount"
                                )}`}
                                placeholder="Nhập số tiền (chỉ số)"
                            />

                            {errors.amount && (
                                <p className="tw-text-red-500 tw-text-xs tw-mt-1">
                                    {errors.amount}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="tw-w-full tw-bg-green-600 tw-text-white tw-py-2 tw-rounded-lg hover:tw-bg-green-700 tw-transition"
                        >
                            Tạo yêu cầu rút tiền
                        </button>
                    </form>

                    {/* Modal chọn tài khoản liên kết */}
                    {showModal && (
                        <LinkedBankModal
                            banks={banks}
                            loading={loadingBanks}
                            error={errorBanks}
                            onClose={() => setShowModal(false)}
                            onSelectBank={handleSelectBank}
                            maskAccount={maskAccount}
                            BANK_STYLES={BANK_STYLES}
                        />
                    )}

                    {showNoBankModal && (
                        <NoBankModal
                            onClose={() => setShowNoBankModal(false)}
                            onGoToConnect={() => {
                                setShowNoBankModal(false);
                                goToConnectBank();
                            }}
                        />
                    )}

                    {showConfirmModal && (
                        <ConfirmWithdrawModal
                            onClose={() => setShowConfirmModal(false)}
                            onConfirm={confirmWithdraw}
                        />
                    )}
                </>
            )}
        </div>
    );
}

export default WithdrawMoney;
