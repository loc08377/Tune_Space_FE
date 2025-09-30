import { useLocation } from "react-router";
import RequestApi from "../../../../../service/requestAPI/requestAPI";
import { toast } from "react-toastify";
import "./payment.scss";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getUserInfoFromCookie } from "../../../../../ultis/authUntil";

function Payment() {
    const [subscriptionById, setSubscriptionById] = useState({});
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(""); // State để lưu phương thức thanh toán
    const location = useLocation();
    const path = location.pathname;
    const pathSegments = path.split("/");
    const id = pathSegments[pathSegments.length - 1];
    const userInfo = getUserInfoFromCookie();
    const fetchSubsciptionPackage = async () => {
        try {
            const response = await RequestApi({
                pathParams: `/subscription-package/detailt/${id}`,
                methodParams: "GET",
            });
            if (response && response.data) {
                setSubscriptionById(response.data);
                console.log("day la cái " + response.data.name);
            }
        } catch (error) {
            console.log("error nef " + error);
        }
    };

    console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa " + userInfo.avatar);

    useEffect(() => {
        fetchSubsciptionPackage();
    }, []);

    const dispatch = useDispatch();
    const handlePayment = async () => {
        if (!selectedPaymentMethod) {
            toast.error("Vui lòng chọn phương thức thanh toán!");
            return;
        }

        const url = await getUrlPayment();
        if (url) {
            window.location.href = url;
        } else {
            toast.error("Không lấy được link thanh toán!");
        }
    };

    const getUrlPayment = async () => {
        try {
            const response = await RequestApi({
                pathParams: `/payment/subscription/${id}`,
                methodParams: "GET",
            });
            if (response && response.data) {
                return response.data;
            }
            return null;
        } catch (error) {
            console.log("error nef " + error);
        }
    };

    return (
        <>
            <div className="container container-custom py-4">
                <div className="row gx-4">
                    <div className="col-lg-7 payment-med p-4">
                        <h4>Chọn phương thức thanh toán</h4>
                        <hr />
                        <div className="payment-methods mb-3 med px-3 align-items-center rounded">
                            <label
                                className="selected d-flex align-items-center mb-3 py-2"
                                htmlFor="vnPay"
                                tabIndex="0"
                            >
                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="paymentMethod"
                                    id="vnPay"
                                    value="VN Pay"
                                    onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                                />
                                <div className="flex-grow-1">
                                    <span className="ms-2">Thanh toán VN Pay</span>
                                </div>
                                <img
                                    alt="Visa and Mastercard logos on a card"
                                    height="24"
                                    src="https://storage.googleapis.com/a1aa/image/cde3531c-dbf0-47d8-d9a0-3332f25f9f04.jpg"
                                    width="48"
                                />
                            </label>
                        </div>
                        {/* <div className="payment-methods mb-3 med px-3 align-items-center rounded">
                            <label
                                className="selected d-flex align-items-center mb-3 py-2"
                                htmlFor="otherPayment"
                                tabIndex="0"
                            >
                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="paymentMethod"
                                    id="otherPayment"
                                    value="Thanh toán lẫn nhau"
                                    onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                                />
                                <div className="flex-grow-1">
                                    <span className="ms-2">Thanh toán lẫn nhau</span>
                                </div>
                                <img
                                    alt="Visa and Mastercard logos on a card"
                                    height="24"
                                    width="48"
                                    src="https://icdn.dantri.com.vn/iHtWeW371oRjSB0Cjvok8L40o4DMs2/Image/2015/03/danh-nhau-40d16.png"
                                />

                              
                            </label>
                        </div> */}
                    </div>
                    <div className="col-lg-5">
                        <div className="transaction-details">
                            <h5 className="mb-3">Chi tiết giao dịch</h5>
                            <div className="account-info mb-3">
                                <span>
                                    <strong>Tài khoản mua dịch vụ</strong>
                                </span>
                                <span className="d-flex align-items-center gap-2">
                                    <span>{userInfo.fullName}</span>
                                    <img
                                        alt="User avatar of Văn Lộc, a man in blue shirt with sea background"
                                        height="32"
                                        src={userInfo.avatar}
                                        width="32"
                                    />
                                </span>
                            </div>
                            <div className="total-info">
                                <span>
                                    <strong>Tổng tiền</strong>
                                </span>
                                <span>
                                    <strong>{subscriptionById.price}</strong>
                                </span>
                            </div>
                            <small>Đã bao gồm VAT và phí liên quan</small>
                            <hr />
                            <div className="d-flex justify-content-evenly mt-5 mb-4">
                                <button className="btn btn-danger" type="button">
                                    Hủy giao dịch
                                </button>
                                <button
                                    className="btn btn-outline-success"
                                    type="button"
                                    onClick={handlePayment}
                                >
                                    Tiếp tục thanh toán
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Payment;
