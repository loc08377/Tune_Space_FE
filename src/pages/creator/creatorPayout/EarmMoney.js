import { useState, useEffect } from "react";
import ProgressRow from "./component/proressRow";
import Accordion from "./component/accordion";
import RequestApi from "../../../service/requestAPI/requestAPI";


function EarnMoney() {
    const [yesterday, setYesterday] = useState("");
    const [earnMoney, setEarnMoney] = useState({});

    const fetchCheckEarnMoney = async () => {
        try {
            const response = await RequestApi({
                pathParams: `/user-ravenue/checkEarnMoney`,
                methodParams: "GET",
            });
            if (response.status === 0) {
                setEarnMoney(response.data);
            }
        } catch (error) {
            console.log("error nef " + error);
        }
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

    useEffect(() => {
        getYesterday()
        fetchCheckEarnMoney()
        console.log(earnMoney);
    }, []);


    return (
        <div className="tw-min-h-screen tw-bg-gray-50 tw-text-gray-900 tw-antialiased tw-p-4 sm:tw-p-6">
            <div className="tw-max-w-5xl tw-mx-auto tw-space-y-6">
                {/* Header */}
                <header className="tw-flex tw-items-center tw-justify-between">
                    <h1 className="tw-text-2xl sm:tw-text-3xl tw-font-semibold">Kiếm tiền cùng Tune Space</h1>
                    <span className="tw-text-xs sm:tw-text-sm tw-text-gray-500 tw-font-medium tw-rounded-full tw-border tw-border-gray-200 tw-px-3 tw-py-1">
                        Thành viên mới
                    </span>
                </header>

                {/* Card: Bắt đầu hành trình kiếm tiền */}
                <section className="tw-bg-white tw-rounded-2xl tw-shadow-sm tw-border tw-border-gray-100 tw-overflow-hidden">
                    <div className="tw-px-5 tw-pt-5 tw-pb-4 tw-border-b tw-border-gray-100">
                        <h2 className="tw-text-lg sm:tw-text-xl tw-font-semibold">Bắt đầu hành trình kiếm tiền</h2>
                        <p className="tw-mt-1 tw-text-sm tw-text-gray-600">
                            Kiếm thu nhập bằng cách kết nối với người hâm mộ của bạn và tận hưởng quyền sử dụng diễn đàn hỗ trợ cũng như bộ công cụ dành cho nhà sáng tạo.
                        </p>
                    </div>

                    <div className="tw-grid md:tw-grid-cols-3 tw-gap-4 tw-p-5">
                        {/* Accordion left (spans 2 cols on desktop) */}
                        <div className="md:tw-col-span-2 tw-space-y-3">
                            <Accordion title="Hội viên" defaultOpen>
                                <div className="tw-space-y-2">
                                    <h4 className="tw-font-medium">Xây dựng cộng đồng gắn kết và thu nhập ổn định</h4>
                                    <p className="tw-text-sm tw-text-gray-600">
                                        Khi bạn sáng tạo và đăng clip đều đặn, khán giả sẽ có lý do để quay lại thường xuyên.
                                        Hãy mở tính năng <b>Hội viên</b> để tặng cho người hâm mộ những đặc quyền đặc biệt.
                                        Càng nhiều video chất lượng, càng nhiều hội viên tham gia và bạn sẽ nhận được <b>70% doanh thu ròng hằng tháng</b>.
                                    </p>
                                </div>
                            </Accordion>

                            <Accordion title="Doanh thu">
                                <div className="tw-space-y-2">
                                    <h4 className="tw-font-medium">Biến nỗ lực thành những giá trị thiết thực</h4>
                                    <p className="tw-text-sm tw-text-gray-600">
                                        Khi hành trình sáng tạo của bạn đạt đến một mốc nhất định, Tune Space sẽ mở ra cơ hội để kết nối dễ dàng hơn với các hình thức hỗ trợ tài chính.
                                        Hãy kiên trì chia sẻ nhiều tác phẩm, để từng bước cảm nhận thành quả từ chính niềm đam mê âm nhạc của mình.
                                    </p>
                                </div>
                            </Accordion>

                            <Accordion title="Ưu đãi">
                                <div className="tw-space-y-2">
                                    <h4 className="tw-font-medium">Không gian đặc biệt cho những ai thật sự bền bỉ</h4>
                                    <p className="tw-text-sm tw-text-gray-600">
                                        Những thành viên gắn bó và hoạt động đều đặn sẽ dần có cơ hội chạm đến <b>Tài khoản VIP</b> – nơi mở ra trải nghiệm âm nhạc trọn vẹn hơn,
                                        cùng với một số đặc quyền mà chỉ những người kiên trì sáng tạo mới có thể khám phá.
                                    </p>
                                </div>
                            </Accordion>

                        </div>
                        <div className="tw-rounded-xl tw-border tw-border-gray-100 tw-bg-gradient-to-br tw-from-emerald-50 tw-to-white tw-flex tw-items-center tw-justify-center tw-p-6">
                            <svg className="tw-w-40 tw-h-40" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
                                <defs>
                                    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
                                        <stop offset="0%" stopColor="#34d399" />
                                        <stop offset="100%" stopColor="#10b981" />
                                    </linearGradient>
                                </defs>
                                <path d="M128 20l29 59 65 9-47 45 11 64-58-30-58 30 11-64-47-45 65-9z" fill="url(#g)" />
                                <circle cx="104" cy="110" r="6" fill="#065f46" />
                                <circle cx="152" cy="110" r="6" fill="#065f46" />
                                <path d="M96 138c8 10 24 16 32 16s24-6 32-16" stroke="#065f46" strokeWidth="6" fill="none" strokeLinecap="round" />
                                <g fill="#10b981">
                                    <circle cx="36" cy="72" r="6" />
                                    <circle cx="216" cy="64" r="5" />
                                    <circle cx="220" cy="184" r="6" />
                                    <circle cx="44" cy="196" r="5" />
                                </g>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* Điều kiện tham gia */}
                <section className="tw-bg-white tw-rounded-2xl tw-shadow-sm tw-border tw-border-gray-100 tw-p-5 tw-space-y-5">
                    <div>
                        <h3 className="tw-text-lg tw-font-semibold">Mở khóa kiếm tiền</h3>
                        <p className="tw-text-sm tw-text-gray-600">Bạn đang xem dữ liệu tính đến ngày:  <b>{yesterday}</b></p>
                    </div>

                    <div className="tw-space-y-5">
                        <ProgressRow
                            label={`${earnMoney.followQuantity} người đăng ký`}
                            helper="Yêu cầu: 500"
                            value={earnMoney.followQuantity}
                            max={500}
                        />


                        <ProgressRow
                            label={`${earnMoney.recentSongCount} video tải lên`}
                            helper="30 ngày gần nhất — yêu cầu 3 video"
                            value={earnMoney.recentSongCount}
                            max={3}
                        />
                        <ProgressRow
                            label={`${earnMoney.topListenCount} lượt xem cao nhất`}
                            helper="90 ngày gần nhất — 1 video trên 1000 lượt xem"
                            value={earnMoney.topListenCount}
                            max={1000}
                        />
                    </div>
                </section>
            </div>
        </div>
    );
}

export default EarnMoney;


