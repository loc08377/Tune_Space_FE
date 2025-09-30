
function NoBankModal({ onClose, onGoToConnect }) {
    return (
        <div className="tw-fixed tw-inset-0 tw-bg-black/50 tw-flex tw-items-center tw-justify-center tw-z-50">
            <div className="tw-bg-white tw-rounded-xl tw-p-6 tw-w-[95%] md:tw-w-[400px] tw-relative">
                <h3 className="tw-text-lg tw-font-bold tw-text-blue-700 tw-mb-4 tw-text-center">
                    Chưa có tài khoản liên kết
                </h3>
                <p className="tw-text-gray-700 tw-text-sm tw-mb-6 text-center">
                    Bạn chưa thêm thông tin ngân hàng nào. Vui lòng thêm trước khi rút tiền.
                </p>
                <div className="tw-flex tw-justify-end tw-gap-2">
                    <button
                        onClick={onClose}
                        className="tw-py-2 tw-px-4 tw-rounded-lg tw-bg-gray-300 hover:tw-bg-gray-400 tw-text-sm"
                    >
                        Đóng
                    </button>
                    <button
                        onClick={onGoToConnect}
                        className="tw-py-2 tw-px-4 tw-rounded-lg tw-bg-blue-600 hover:tw-bg-blue-700 tw-text-white tw-text-sm"
                    >
                        Thêm ngay
                    </button>
                </div>
            </div>
        </div>
    );
}
export default NoBankModal;

