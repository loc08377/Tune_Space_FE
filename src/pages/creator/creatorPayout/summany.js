import { useState, useEffect } from 'react';
import WithdrawMoney from './component/withdrawMoney';
import CardBank from './component/cardBank';
import ConnectBank from './component/connectBank';
import RequestApi from '../../../service/requestAPI/requestAPI';
import { FormatMoney } from '../../../service/formatMoney/formatMoney';

function BalanceCard() {
    const [showBalance, setShowBalance] = useState(false);
    const [showBalancePending, setShowBalancePending] = useState(false);

    const [amount, setAmount] = useState(0);              // tổng số dư
    const [amountPending, setAmountPending] = useState(0); // số dư chờ xử lí

    const [loadingBalance, setLoadingBalance] = useState(false);
    const [loadingPending, setLoadingPending] = useState(false);

    const [active, setActive] = useState(null);

    const toggle = (key) => {
        setActive((prev) => (prev === key ? null : key));
    };

    const fetchAmount = async () => {
        try {
            setLoadingBalance(true);
            const response = await RequestApi({
                methodParams: "GET",
                pathParams: "/revenue-amount",
            });
            if (response.status === 0) {
                setAmount(response.data);
            }
        } finally {
            setTimeout(() => setLoadingBalance(false), 500);
        }
    };

    const fetchAmountPending = async () => {
        try {
            setLoadingPending(true);
            const response = await RequestApi({
                methodParams: "GET",
                pathParams: "/revenue-amount/pendding",
            });
            if (response.status === 0) {
                setAmountPending(response.data);
            }
        } finally {
            setTimeout(() => setLoadingPending(false), 500);
        }
    };

    useEffect(() => {
        fetchAmount();
        fetchAmountPending();
    }, []);

    return (
        <>
            <div className="row">
                {/* Tổng số dư */}
                <div className="col-2 tw-flex tw-items-center tw-bg-gradient-to-r tw-from-blue-500 tw-to-blue-700 tw-rounded-xl tw-p-4 tw-text-white tw-shadow-lg tw-w-full tw-max-w-sm tw-relative">
                    <div className="tw-flex-grow">
                        <div className="tw-flex tw-justify-between tw-items-center">
                            <span className="tw-text-sm tw-font-medium">Tổng số dư</span>
                            <i
                                className={`fas fa-${showBalance ? 'eye-slash' : 'eye'} tw-cursor-pointer`}
                                onClick={() => setShowBalance(!showBalance)}
                            />
                        </div>
                        <div className={`tw-mt-1 tw-text-lg tw-font-semibold ${loadingBalance ? 'tw-animate-pulse' : ''}`}>
                            {showBalance ? FormatMoney(amount) : '*** *** ***'}
                        </div>
                    </div>

                    <button
                        onClick={fetchAmount}
                        title="Làm mới số dư"
                        disabled={loadingBalance}
                        className="tw-absolute tw-bottom-2 tw-right-2 tw-flex tw-items-center tw-bg-white tw-rounded-full tw-px-2 tw-py-1 tw-text-blue-600 hover:tw-bg-gray-100 tw-transition tw-text-xs tw-gap-1"
                    >
                        <i className={`fas ${loadingBalance ? 'fa-spinner fa-spin' : 'fa-rotate'} tw-text-sm`} />
                        <span className="tw-hidden md:tw-inline">Làm mới</span>
                    </button>
                </div>

                {/* Số dư chờ xử lí */}
                <div className="col-2 ms-3 tw-flex tw-items-center tw-bg-gradient-to-r tw-from-blue-500 tw-to-blue-700 tw-rounded-xl tw-p-4 tw-text-white tw-shadow-lg tw-w-full tw-max-w-sm tw-relative">
                    <div className="tw-flex-grow">
                        <div className="tw-flex tw-justify-between tw-items-center">
                            <span className="tw-text-sm tw-font-medium">Số dư chờ xử lí</span>
                            <i
                                className={`fas fa-${showBalancePending ? 'eye-slash' : 'eye'} tw-cursor-pointer`}
                                onClick={() => setShowBalancePending(!showBalancePending)}
                            />
                        </div>
                        <div className={`tw-mt-1 tw-text-lg tw-font-semibold ${loadingPending ? 'tw-animate-pulse' : ''}`}>
                            {showBalancePending ? FormatMoney(amountPending) : '*** *** ***'}
                        </div>
                    </div>

                    <button
                        onClick={fetchAmountPending}
                        title="Làm mới số dư chờ xử lí"
                        disabled={loadingPending}
                        className="tw-absolute tw-bottom-2 tw-right-2 tw-flex tw-items-center tw-bg-white tw-rounded-full tw-px-2 tw-py-1 tw-text-blue-600 hover:tw-bg-gray-100 tw-transition tw-text-xs tw-gap-1"
                    >
                        <i className={`fas ${loadingPending ? 'fa-spinner fa-spin' : 'fa-rotate'} tw-text-sm`} />
                        <span className="tw-hidden md:tw-inline">Làm mới</span>
                    </button>
                </div>

                {/* Rút tiền */}
                <div
                    className="col-2 ms-3 tw-flex tw-items-center tw-bg-gradient-to-r tw-from-blue-500 tw-to-blue-700 tw-rounded-xl tw-p-4 tw-text-white tw-shadow-lg tw-w-full tw-max-w-sm tw-cursor-pointer tw-transition tw-duration-300"
                    onClick={() => toggle('withdraw')}
                >
                    <div className="tw-flex tw-items-center tw-space-x-2 tw-w-full tw-justify-center group">
                        <i className="fas fa-hand-holding-dollar tw-text-xl" />
                        <span className="tw-text-base tw-font-medium tw-transition tw-duration-200 group-hover:tw-underline group-hover:tw-text-gray-300">
                            Rút tiền
                        </span>
                    </div>
                </div>

                {/* Thêm thông tin ngân hàng */}
                <div
                    className="col-2 ms-3 tw-flex tw-items-center tw-bg-gradient-to-r tw-from-blue-500 tw-to-blue-700 tw-rounded-xl tw-p-4 tw-text-white tw-shadow-lg tw-w-full tw-max-w-sm tw-cursor-pointer tw-transition tw-duration-300"
                    onClick={() => toggle('connect')}
                >
                    <div className="tw-flex tw-items-center tw-space-x-2 tw-w-full tw-justify-center group">
                        <i className="fas fa-plus tw-text-xl" />
                        <span className="tw-text-base tw-font-medium tw-transition tw-duration-200 group-hover:tw-underline group-hover:tw-text-gray-300">
                            Thêm thông tin ngân hàng
                        </span>
                    </div>
                </div>

                {/* Thông tin đã lưu */}
                <div
                    className="col-2 ms-3 tw-flex tw-items-center tw-bg-gradient-to-r tw-from-blue-500 tw-to-blue-700 tw-rounded-xl tw-p-4 tw-text-white tw-shadow-lg tw-w-full tw-max-w-sm tw-cursor-pointer tw-transition tw-duration-300"
                    onClick={() => toggle('card')}
                >
                    <div className="tw-flex tw-items-center tw-space-x-2 tw-w-full tw-justify-center group">
                        <i className="fas fa-address-card" />
                        <span className="tw-text-base tw-font-medium tw-transition tw-duration-200 group-hover:tw-underline group-hover:tw-text-gray-300">
                            Thông tin đã lưu
                        </span>
                    </div>
                </div>
            </div>

            {/* Hiển thị component theo active */}
            <div className="mt-5">
                {active === 'withdraw' && (
                    <WithdrawMoney goToConnectBank={() => setActive('connect')} />
                )}
                {active === 'connect' && <ConnectBank />}
                {active === 'card' && <CardBank />}
            </div>
            {/* <div className="mt-5">
                {active === 'withdraw' && <WithdrawMoney />}
                {active === 'connect' && <ConnectBank />}
                {active === 'card' && <CardBank />}
            </div> */}
        </>
    );
}

export default BalanceCard;
