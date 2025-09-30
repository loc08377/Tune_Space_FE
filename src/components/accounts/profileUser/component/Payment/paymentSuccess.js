import { useLocation } from "react-router-dom";
import RequestApi from "../../../../../service/requestAPI/requestAPI";
import "./payment.scss";
import { useEffect } from "react";
import { getUserInfoFromCookie } from "../../../../../ultis/authUntil";
import { useDispatch } from "react-redux";

function PaymentSuccess() {
    const location = useLocation();
    const dispatch = useDispatch();

    const queryParams = new URLSearchParams(location.search);
    const responseCode = queryParams.get("vnp_ResponseCode");
    const transactionStatus = queryParams.get("vnp_TransactionStatus");
    const orderId = queryParams.get("vnp_TxnRef");
    const amount = queryParams.get("vnp_Amount");
    const bankCode = queryParams.get("vnp_BankCode");
    const vnp_OrderInfo = queryParams.get("vnp_OrderInfo");
    const transactionNo = queryParams.get("vnp_TransactionNo");
    const sub_id = orderId.charAt(0);

    useEffect(() => {
        savePaymentResult();
    }, []);

    const savePaymentResult = async () => {
        if (responseCode === "00" && transactionStatus === "00") {
            try {
                savePayment();
            } catch (error) {
                console.error("Lỗi khi lưu kết quả thanh toán:", error);
            }
        }
    };

    const userToken = getUserInfoFromCookie();

    const savePayment = async () => {
        const amountDefautl = amount / 100
        const response = await RequestApi({
            pathParams: "/subscription-packages/save-payment",
            methodParams: "PUT",
            dataParams: {
                price: amountDefautl,
                sub_id: sub_id,
                user_id: userToken.id
            }
        });

    };

    return (
        <div className="row" style={{ "--bs-gutter-x": "0", "--bs-gutter-y": "0" }}>
            {" "}
            <div className="col-4"></div>
            <div className="col-4">
                <div className="card shadow-lg p-5">
                    <p className="fw-boil fs-3 text-center">
                        {responseCode === "00" && transactionStatus === "00"
                            ? "Thanh toán thành công!"
                            : "Thanh toán thất bại!"}
                    </p>
                    <div className="d-flex justify-content-center pb-3">
                        {responseCode === "00" && transactionStatus === "00" ? (
                            <i
                                className="fas fa-check-circle fs-1"
                                style={{ color: "#0ae6a4" }}
                            ></i>
                        ) : (
                            <i className="fas fa-times fs-1" style={{ color: "#ff0505" }}></i>
                        )}
                    </div>

                    <p className="text-center">
                        {responseCode === "00" && transactionStatus === "00"
                            ? "Quý khác đã thanh toán thành công, vui lòng xem thông tin bên dưới. có thắc mắc liên hệ Zalo: Thanh Nguyen"
                            : "Đã xảy ra lỗi trong quá trình thanh toán. Vui lòng thử lại hoặc liên hệ với Zalo: Hai Dang hoach Phuoc Thanh."}
                    </p>
                    <div className="info-item">
                        <strong>Số tiền: </strong>
                        <span className="fw-bold text-danger">{(parseInt(amount) / 100).toLocaleString('vi-VN')} VNĐ</span>
                    </div>

                    <div className="info-item">
                        <strong>Hình thức thanh toán: </strong>
                        <span>Chuyển khoản ngân hàng</span>
                    </div>


                    <div className="info-item">
                        <strong>Ngân hàng: </strong>
                        <span>{bankCode}</span>
                    </div>

                    <div className="info-item">
                        <strong>Mã hóa đơn: </strong>
                        <span>{orderId}</span>
                    </div>

                    <div className="info-item">
                        <strong>Số tiền: </strong>
                        <span className="fw-bold text-danger">
                            {(parseInt(amount) / 100).toLocaleString("vi-VN")} VNĐ
                        </span>
                    </div>

                    <div className="info-item">
                        <strong>Mã giao dịch: </strong>
                        <span>{transactionNo}</span>
                    </div>

                    <a href="/user-profile/sub-package" className="btn btn-success mt-4">
                        Quay lại
                    </a>
                </div>
            </div>
        </div>
    );
}

export default PaymentSuccess;