import { useState } from "react";
import RequestApi from "../../../../service/requestAPI/requestAPI";
import { toast, ToastContainer } from 'react-toastify';


const BANKS = [

    { code: "VCB", name: "Vietcombank", logo: "https://static.ybox.vn/2025/2/3/1740553329611-1598862795678_original.png" },
    { code: "TCB", name: "Techcombank", logo: "https://static.ybox.vn/2025/2/3/1740553329611-1598862795678_original.png" },
    { code: "ACB", name: "ACB", logo: "https://static.ybox.vn/2025/2/3/1740553329611-1598862795678_original.png" },
    { code: "BIDV", name: "BIDV", logo: "https://static.ybox.vn/2025/2/3/1740553329611-1598862795678_original.png" },
    { code: "VTB", name: "VietinBank", logo: "https://static.ybox.vn/2025/2/3/1740553329611-1598862795678_original.png" },
    { code: "MB", name: "MB Bank", logo: "https://static.ybox.vn/2025/2/3/1740553329611-1598862795678_original.png" },
    { code: "VPB", name: "VPBank", logo: "https://static.ybox.vn/2025/2/3/1740553329611-1598862795678_original.png" },
];

function ConnetBank() {

    const [formData, setFormData] = useState({
        numberAccount: "",
        bankCode: "",
    });

    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [openBankList, setOpenBankList] = useState(false);

    const validate = (values) => {
        const errs = {};
        if (!values.numberAccount) {
            errs.numberAccount = "Vui lòng nhập số tài khoản";
        } else if (!/^\d{8,20}$/.test(values.numberAccount)) {
            errs.numberAccount = "Số tài khoản phải là số và từ 8–20 ký tự";
        }
        if (!values.bankCode) {
            errs.bankCode = "Vui lòng chọn ngân hàng";
        }
        return errs;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((p) => ({ ...p, [name]: value }));
    };

    const handleBlur = (e) => {
        const { name } = e.target;
        setTouched((p) => ({ ...p, [name]: true }));
        setErrors(validate({ ...formData, [name]: formData[name] }));
    };

    const handleBankSelect = (bank) => {
        const newData = { ...formData, bankCode: bank.code };
        setFormData(newData);
        setTouched((p) => ({ ...p, bankCode: true }));
        setErrors(validate(newData));
        setOpenBankList(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = validate(formData);
        setErrors(errs);
        setTouched({ numberAccount: true, bankCode: true });

        if (Object.keys(errs).length > 0) return;

        try {
            console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" + formData.numberAccount);
            console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" + formData.bankCode);
            const response = await RequestApi({
                pathParams: `/bank`,
                methodParams: "POST",
                dataParams: {
                    numberAccount: formData.numberAccount,
                    nameAccount: formData.bankCode,
                    createDate: new Date().toISOString().split("T")[0]
                }
            });

            if (response && response.data) {
                if (response.status === 0) {
                    toast.success(response.data.message || "Liên kết ngân hàng thành công!");
                } else {
                    toast.error(response.data.message || "Đã xảy ra lỗi!");
                }
            } else {
                toast.error("Không nhận được phản hồi từ server!");
            }
        } catch (error) {
            console.error("Error:", error);
            toast.error("Lỗi kết nối API");
        }

        setFormData({ numberAccount: "", bankCode: "" });
        setTouched({});
    };


    const selectedBank = BANKS.find((b) => b.code === formData.bankCode);

    const inputClass = (hasErr) =>
        `tw-w-full tw-border tw-rounded-lg tw-px-3 tw-py-2 tw-text-gray-800 focus:tw-outline-none ${hasErr
            ? "tw-border-red-500 focus:tw-border-red-500"
            : "tw-border-gray-300 focus:tw-border-blue-500"
        }`;

    return (
        // 
// {/* 
//  cai nay ne 

//  */}

        <div className="tw-bg-white tw-shadow-xl tw-rounded-2xl tw-p-6 tw-max-w-md tw-mx-auto tw-mt-5 tw-border tw-border-gray-100">
            <h2 className="tw-text-xl tw-font-bold tw-text-blue-700 tw-mb-5 tw-text-center">
                Thông tin ngân hàng
            </h2>

            <form onSubmit={handleSubmit} className="tw-space-y-5">
                {/* Số tài khoản */}
                <div>
                    <label className="tw-block tw-text-sm tw-font-semibold tw-text-gray-700 tw-mb-1">
                        Số tài khoản
                    </label>
                    <input
                        type="text"
                        name="numberAccount"
                        value={formData.numberAccount}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Nhập số tài khoản"
                        className={inputClass(touched.numberAccount && errors.numberAccount)}
                    />
                    {touched.numberAccount && errors.numberAccount && (
                        <p className="tw-text-red-500 tw-text-xs tw-mt-1">
                            {errors.numberAccount}
                        </p>
                    )}
                </div>

                {/* Ngân hàng với icon */}
                <div className="tw-relative">
                    <label className="tw-block tw-text-sm tw-font-semibold tw-text-gray-700 tw-mb-1">
                        Ngân hàng
                    </label>
                    <div
                        className={`tw-flex tw-items-center tw-border tw-rounded-lg tw-px-3 tw-py-2 tw-cursor-pointer tw-bg-gray-50 ${touched.bankCode && errors.bankCode
                            ? "tw-border-red-500"
                            : "tw-border-gray-300 hover:tw-border-blue-500"
                            }`}
                        onClick={() => setOpenBankList(!openBankList)}
                    >
                        {selectedBank ? (
                            <>
                                <img
                                    src={selectedBank.logo}
                                    alt={selectedBank.name}
                                    className="tw-w-6 tw-h-6 tw-mr-2"
                                />
                                <span className="tw-text-gray-800">{selectedBank.name}</span>
                            </>
                        ) : (
                            <span className="tw-text-gray-400">-- Chọn ngân hàng --</span>
                        )}
                    </div>

                    {openBankList && (
                        <ul className="tw-absolute tw-z-10 tw-bg-white tw-border tw-border-gray-200 tw-rounded-lg tw-w-full tw-mt-1 tw-shadow-lg tw-max-h-60 tw-overflow-y-auto">
                            {BANKS.map((bank) => (
                                <li
                                    key={bank.code}
                                    className="tw-flex tw-items-center tw-p-2 hover:tw-bg-blue-50 tw-text-gray-700 tw-cursor-pointer"
                                    onClick={() => handleBankSelect(bank)}
                                >
                                    <img
                                        src={bank.logo}
                                        alt={bank.name}
                                        className="tw-w-6 tw-h-6 tw-mr-2"
                                    />
                                    {bank.name}
                                </li>
                            ))}
                        </ul>
                    )}

                    {touched.bankCode && errors.bankCode && (
                        <p className="tw-text-red-500 tw-text-xs tw-mt-1">
                            {errors.bankCode}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    className="tw-w-full tw-bg-blue-600 tw-text-white tw-font-semibold tw-py-2 tw-rounded-lg hover:tw-bg-blue-700 tw-transition"
                >
                    Liên kết ngay
                </button>
            </form>
        </div>
    );
}

export default ConnetBank;
