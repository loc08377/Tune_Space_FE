import React from "react";

function ConfirmWithdrawModal({ onClose, onConfirm }) {
    return (
        <div className="tw-fixed tw-inset-0 tw-bg-black/50 tw-flex tw-items-center tw-justify-center tw-z-50">
            <div className="tw-bg-white tw-rounded-xl tw-p-6 tw-w-[95%] md:tw-w-[500px] tw-relative">
                <h3 className="tw-text-lg tw-font-bold tw-text-blue-700 tw-mb-4 tw-text-center">
                    Xác nhận rút tiền
                </h3>

                <p className="tw-text-gray-700 tw-text-sm tw-leading-relaxed tw-mb-4">
                    Khi thực hiện yêu cầu rút tiền từ hệ thống, bạn xác nhận rằng mình đã đọc và đồng ý với các điều khoản sau:
                </p>

                <ul className="tw-list-disc tw-ml-5 tw-space-y-2 tw-text-sm tw-text-gray-700">
                    <li>
                        Số tiền rút sẽ được xử lý trong vòng <strong>1–3 ngày làm việc</strong> kể từ thời điểm yêu cầu được xác nhận.
                    </li>
                    <li>
                        Việc rút tiền chỉ được thực hiện đối với tài khoản ngân hàng chính chủ và đã được xác minh hợp lệ.
                    </li>
                    <li>
                        <strong className="tw-text-red-600">
                            Phí rút tiền: Miễn phí nếu dưới 100.000VNĐ và 5.000đ phí dịch vụ nếu trên 100.000VNĐ.
                        </strong>
                    </li>
                    <li>
                        Khoản phí này nhằm hỗ trợ vận hành hệ thống và duy trì các dịch vụ liên quan.
                    </li>
                    <li>
                        Yêu cầu rút tiền đã xác nhận sẽ có thể hủy bỏ trong phần lịch sử giao dịch nếu chưa được giải ngân.
                    </li>
                    <li>
                        Chúng tôi có quyền từ chối các yêu cầu rút tiền không hợp lệ hoặc có dấu hiệu gian lận.
                    </li>
                </ul>

                <p className="tw-text-gray-700 tw-text-sm tw-leading-relaxed tw-mt-4">
                    Vui lòng kiểm tra kỹ thông tin tài khoản ngân hàng và số tiền trước khi xác nhận. Bằng việc nhấn nút <strong>“Đồng ý & Rút tiền”</strong>, bạn chấp nhận toàn bộ các điều khoản trên.
                </p>
                <div className="tw-flex tw-justify-end tw-gap-2">
                    <button
                        onClick={onClose}
                        className="tw-py-2 tw-px-4 tw-rounded-lg tw-bg-gray-300 hover:tw-bg-gray-400 tw-text-sm"
                    >
                        Hủy
                    </button>
                    <button
                        onClick={onConfirm}
                        className="tw-py-2 tw-px-4 tw-rounded-lg tw-bg-green-600 hover:tw-bg-green-700 tw-text-white tw-text-sm"
                    >
                        Đồng ý & Rút tiền
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ConfirmWithdrawModal;
