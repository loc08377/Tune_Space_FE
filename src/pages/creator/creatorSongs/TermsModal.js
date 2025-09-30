import React from "react";
import { BtnAdmin } from "../../../components/ui/button/button";

const TermsModal = ({ visible, onClose, onConfirm, isUpdate }) => {
    if (!visible) return null;

    return (
        <div className="tw-fixed tw-inset-0 tw-flex tw-items-center tw-justify-center tw-bg-black/50 tw-z-50">
            <div className="tw-bg-white tw-rounded-2xl tw-shadow-xl tw-w-full md:tw-w-1/2 tw-p-6">
                <h2 className="tw-text-xl tw-font-bold tw-mb-4 tw-text-indigo-600">
                    {isUpdate ? "Điều khoản cập nhật bài hát" : "Điều khoản thêm bài hát"}
                </h2>

                <div className="tw-max-h-80 tw-overflow-y-auto tw-mb-6 tw-text-gray-700 tw-space-y-3">
                    <p>
                        Khi đăng tải bài hát lên hệ thống, bạn <strong>phải cam kết và chịu hoàn toàn trách nhiệm</strong> 
                        về nội dung mình đăng. Cụ thể:
                    </p>

                    <ul className="tw-list-disc tw-ml-5 tw-space-y-2">
                        <li>
                            <strong>Quyền sở hữu & bản quyền:</strong> Bạn đảm bảo bài hát thuộc quyền sở hữu hợp pháp, 
                            hoặc đã có giấy phép từ chủ sở hữu. Mọi tranh chấp, khiếu nại liên quan đến bản quyền bạn 
                            tự chịu trách nhiệm. Trang web <strong>không chịu trách nhiệm</strong> về vi phạm bản quyền.
                        </li>
                        <li>
                            <strong>Nội dung không được phép:</strong> Cấm đăng bài hát có nội dung thô tục, phản cảm, 
                            kích động bạo lực, phân biệt đối xử, xúc phạm cá nhân/tổ chức, vi phạm văn hóa – đạo đức, 
                            liên quan đến chính trị nhạy cảm, chống phá Nhà nước, hoặc vi phạm pháp luật.
                        </li>
                        <li>
                            <strong>Trách nhiệm pháp lý:</strong> Người đăng chịu toàn bộ trách nhiệm nếu xảy ra khiếu nại, 
                            tranh chấp hoặc xử lý vi phạm. Trang web chỉ cung cấp nền tảng và <strong>không chịu bất kỳ trách nhiệm nào</strong>.
                        </li>
                        <li>
                            <strong>Quyền xử lý:</strong> Trang web có quyền kiểm duyệt, tạm ẩn hoặc xóa nội dung vi phạm, 
                            đồng thời có thể khóa tài khoản mà không cần thông báo trước.
                        </li>
                    </ul>

                    <p className="tw-mt-3">
                        Bằng việc nhấn <strong>"Đồng ý"</strong>, bạn xác nhận đã đọc, hiểu và chấp thuận toàn bộ điều khoản. 
                        Mọi trách nhiệm pháp lý liên quan đến bài hát đăng tải đều thuộc về bạn.
                    </p>
                </div>

                <div className="tw-flex tw-justify-end tw-gap-3">
                    <BtnAdmin variant="outline" onClick={onClose}>
                        Hủy
                    </BtnAdmin>
                    <BtnAdmin
                        className="tw-bg-indigo-600 hover:tw-bg-indigo-700 tw-text-white"
                        onClick={() => {
                            onConfirm();
                            onClose();
                        }}
                    >
                        Đồng ý
                    </BtnAdmin>
                </div>
            </div>
        </div>
    );
};

export default TermsModal;
