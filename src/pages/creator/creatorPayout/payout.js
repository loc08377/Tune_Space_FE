import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Summary from './summany';
import HistoryPayout from './historyPayout';
import HistoryIncome from './historyIncome';
import RequestApi from '../../../service/requestAPI/requestAPI';
import './jjjjj.css'

function Payout() {
    const [pin, setPin] = useState(new Array(6).fill(""));
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [activeTab, setActiveTab] = useState('summary');
    const navigate = useNavigate();
    const [step, setStep] = useState('checking'); // 'checking' | 'create' | 'verify' | 'done'
    const [yesterday, setYesterday] = useState("");

    useEffect(() => {
        const checkStoredPin = async () => {
            const storedPin = localStorage.getItem("user_pin_code");
            const expiry = localStorage.getItem("user_pin_expiry");

            if (storedPin && expiry && new Date().getTime() < Number(expiry)) {
                // Có mã PIN và còn hiệu lực thời gian → kiểm tra với backend
                try {
                    const response = await RequestApi({
                        pathParams: `/user-pin-code/verify`,
                        methodParams: "POST",
                        headersParams: {
                            'pinStore': storedPin,
                        }

                    });

                    if (response.data === true) {
                        // PIN hợp lệ
                        setStep('done');
                        return;
                    } else {
                        // PIN không hợp lệ → xóa và yêu cầu nhập lại
                        localStorage.removeItem("user_pin_code");
                        localStorage.removeItem("user_pin_expiry");
                        setStep('verify');
                        return;
                    }
                } catch (err) {
                    // Lỗi khi xác thực → cũng nên xóa và yêu cầu nhập lại
                    localStorage.removeItem("user_pin_code");
                    localStorage.removeItem("user_pin_expiry");
                    setStep('verify');
                    return;
                }
            }

            // Nếu không có hoặc đã hết hạn → kiểm tra trạng thái tạo mã PIN
            try {
                const response = await RequestApi({
                    pathParams: `/user-pin-code/check`,
                    methodParams: "GET",
                });
                if (response.data === true) {
                    setStep('verify'); // Đã có mã → yêu cầu nhập
                } else {
                    setStep('create'); // Chưa có mã → yêu cầu tạo
                }
            } catch (error) {
                toast.error("Không thể kiểm tra mã PIN");
                console.error("Lỗi kiểm tra mã PIN:", error);
            }
        };

        checkStoredPin();
        getYesterday()
    }, []);

    useEffect(() => {
        return () => {
            // Khi unmount component → lưu mã PIN nếu xác minh thành công
            if (step === 'done') {
                const expiry = new Date().getTime() + 60 * 1000;
                localStorage.setItem("user_pin_expiry", expiry.toString());
            }
        };
    }, [step]);




    const handlePinChange = (element, index) => {
        if (isNaN(element.value)) return;
        const newPin = [...pin];
        newPin[index] = element.value;
        setPin(newPin);
        if (element.nextSibling) element.nextSibling.focus();
    };



    const handleVerifyPin = async () => {
        const pinCode = pin.join("");
        if (pinCode.length !== 6) {
            toast.error("Vui lòng nhập đủ 6 chữ số mã PIN!");
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await RequestApi({
                pathParams: `/user-pin-code/verify`,
                methodParams: "POST",
                headersParams: {
                    'pinCode': pinCode
                }
            });

            if (response.data != null && response.data != false) {
                localStorage.setItem("user_pin_code", response.data);
                toast.success(response.message);
                setTimeout(() => {
                    setStep('done');
                }, 1000);
            } else {
                toast.error(response.message);
                setPin(new Array(6).fill("")); // 🔴 XÓA CÁC Ô NHẬP
                setIsSubmitting(false);
            }
        } catch (err) {
            toast.error("Lỗi xác thực mã PIN: " + (err.message || "Đã xảy ra lỗi"));
            setPin(new Array(6).fill("")); // 🔴 XÓA CÁC Ô NHẬP
            setIsSubmitting(false);
        }
    };


    const handleCreatePin = async () => {
        const pinCode = pin.join("");
        if (pinCode.length !== 6) {
            toast.error("Vui lòng nhập đủ 6 chữ số mã PIN!");
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await RequestApi({
                pathParams: `/user-pin-code/create`,
                methodParams: "POST",
                headersParams: {
                    'pinCode': pinCode
                }
            });
            toast.success(response.message);
            setTimeout(() => {
                setIsSubmitting(false);
                setPin(new Array(6).fill(""));
                setStep('verify'); // Sau khi tạo → chuyển sang nhập PIN
            }, 1500);
        } catch (err) {
            toast.error("Tạo mã PIN thất bại: " + (err.message || "Đã xảy ra lỗi"));
            setIsSubmitting(false);
        }
    };

    const handleCloseModal = () => {
        navigate(-1);
    };
    const getYesterday = () => {
        const today = new Date();
        today.setDate(today.getDate() - 1); // Lùi lại 1 ngày => hôm qua

        const day = today.getDate();
        const month = today.getMonth() + 1; // tháng bắt đầu từ 0
        const year = today.getFullYear();

        // Format: 12 thg 8, 2025
        const formatted = `${day} thg ${month}, ${year}`;
        setYesterday(formatted);
    }

    const renderPinModal = () => (
        <div className="tw-fixed tw-inset-0 tw-bg-black tw-bg-opacity-50 tw-flex tw-justify-center tw-items-center tw-z-50">
            <div className="tw-bg-white tw-p-6 tw-rounded-xl tw-w-[90%] tw-max-w-sm tw-text-center">
                <div className="tw-flex tw-justify-end">
                    <button
                        onClick={handleCloseModal}
                        className="tw-text-gray-500 tw-text-xl tw-font-bold tw-p-2 tw-rounded-full hover:tw-bg-gray-200 focus:tw-outline-none"
                    >
                        ×
                    </button>
                </div>

                <h2 className="tw-text-xl tw-font-bold tw-mb-4 tw-text-blue-600">
                    {step === 'create' ? "Thiết lập mã PIN" : "Nhập mã PIN"}
                </h2>
                <p className="tw-text-gray-600 tw-mb-6">
                    {step === 'create'
                        ? "Mã PIN gồm 6 chữ số để xác thực các giao dịch quan trọng."
                        : "Vui lòng nhập mã PIN bạn đã thiết lập để tiếp tục."}
                </p>

                <div className="tw-flex tw-justify-center tw-gap-2 tw-mb-4">
                    {pin.map((digit, index) => (
                        <input
                            key={index}
                            type="text"
                            maxLength="1"
                            value={pin[index]}
                            onChange={e => handlePinChange(e.target, index)}
                            className="tw-w-10 tw-h-12 tw-text-center tw-border tw-border-gray-300 tw-text-red-600 tw-rounded-md tw-text-lg tw-focus:outline-none"
                        />
                    ))}
                </div>

                <button
                    onClick={step === 'create' ? handleCreatePin : handleVerifyPin}
                    disabled={isSubmitting}
                    className="tw-bg-blue-600 tw-text-white tw-px-5 tw-py-2 tw-rounded-md tw-hover:bg-blue-700"
                >
                    {isSubmitting
                        ? "Đang xử lý..."
                        : step === 'create'
                            ? "Tạo mã PIN"
                            : "Xác nhận"}
                </button>
            </div>
        </div>
    );

    return (
        <>
            <ToastContainer />

            {/* Modal tạo hoặc xác minh PIN */}
            {(step === 'create' || step === 'verify') && renderPinModal()}

            {step === 'done' && (
                <>
                    <div className="marquee-container">
                        <span className="marquee-text">
                            💰 Số dư hiện tại được cập nhật đến hết ngày {yesterday} (hôm qua). Dữ liệu hôm nay sẽ được cập nhật vào lúc cuối ngày !!!
                        </span>
                    </div>

                    <div className="tw-px-4 tw-rounded-md ">
                        <div className="tw-flex tw-gap-4 tw-border-b tw-mb-4">
                            {[{ key: 'summary', label: 'Tổng quan' }, { key: 'historyPay', label: 'Lịch sử giao dịch' }, { key: 'income', label: 'Thu Nhập' }].map(({ key, label }) => (
                                <button
                                    key={key}
                                    onClick={() => setActiveTab(key)}
                                    className={`tw-pb-2 tw-border-b-2 ${activeTab === key
                                        ? 'tw-border-blue-500 tw-text-blue-600 tw-font-semibold'
                                        : 'tw-border-transparent tw-text-gray-500 hover:tw-text-blue-500'
                                        }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                        <div>
                            {activeTab === 'summary' && <Summary />}
                            {activeTab === 'historyPay' && <HistoryPayout />}
                            {activeTab === 'income' && <HistoryIncome />}
                        </div>
                    </div>
                </>
            )}
        </>
    );
}

export default Payout;
