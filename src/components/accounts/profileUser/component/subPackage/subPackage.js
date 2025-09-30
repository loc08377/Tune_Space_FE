import { useEffect, useMemo, useState } from "react";
import RequestApi from "../../../../../service/requestAPI/requestAPI";
import SubCard from "./subCard";
import { useDispatch, useSelector } from "react-redux";
import {
  getSubscriptionStatus,
  getSubscriptionPackageOfUser,
} from "../../../../../store/actions/actionsSubPackage"; // Điều chỉnh đường dẫn
import "./subPackage.scss";
import { Link } from "react-router-dom";

function SubPackage() {
  const [listSubscriptionPackage, setListSubscriptionPackage] = useState([]);
  const subscriptionStatus = useSelector(
    (state) => state.subpackage.subscriptionStatus
  );
  const dispatch = useDispatch();

  const fetchListSubscriptionPackage = async () => {
    try {
      const response = await RequestApi({
        pathParams: "/subscription-package",
        methodParams: "GET",
      });
      setListSubscriptionPackage(response?.data || []);
    } catch (error) {
      console.error("Lỗi fetch API:", error);
    }
  };

  useEffect(() => {
    fetchListSubscriptionPackage();
    dispatch(getSubscriptionStatus());
  }, [dispatch]);

  const cardDefault = useMemo(
    () =>
      (listSubscriptionPackage || []).map((item) => ({
        id: item.id,
        className: "vip-card",
        title: item.name,
        info: [
          "1 tài khoản dành cho sinh viên",
          "Nghe nhạc không quảng cáo",
          "Tải bài hát và nghe offline",
          "Hủy bất cứ lúc nào",
        ],
        duration: item.duration,
        price: new Intl.NumberFormat("vi-VN", {
          style: "currency",
          currency: "VND",
        }).format(item.price),
        showIcon: false,
        icon: "fal fa-user-graduate",
      })),
    [listSubscriptionPackage]
  );

  // tính ngày của người dùng khi đăng kí gói
  const renderUserSubscription = () => {
    if (!subscriptionStatus.isVip) {
      return "TuneSpace miễn phí";
    }

    return (
      <span>
        Thành viên VIP{" "}
        <span className="fs-5">( {subscriptionStatus.daysRemaining})</span>
      </span>
    );
  };

  return (
    <div className="container mt-3">
      <div className="row mb-4">
        <div className="col-12">
          <div className="row">
            <div className="col-12 header-subpackage">
              <div className="vip-glass-card">
                <div className="content">
                  <p className="mb-2 tw-text-white">Gói của bạn</p>
                  <h3>{renderUserSubscription()}</h3>

                  {subscriptionStatus.isVip && (
                    <Link to="/user-profile/sub-package/subpackage-detail">
                      <button className="tw-flex tw-items-center tw-gap-2 tw-bg-transparent tw-border-2 tw-border-purple-600 tw-text-purple-600 tw-font-semibold tw-px-5 md:tw-px-6 md:tw-py-3 tw-rounded-xl hover:tw-bg-purple-600 hover:tw-text-white tw-transition tw-duration-300 tw-ease-in-out tw-text-sm md:tw-text-base tw-no-underline">
                        Xem chi tiết
                      </button>
                    </Link>
                  )}
                </div>
              </div>
            </div>
            {cardDefault.map((item, index) => (
              <div key={index} className="col-xl-3 col-12 mt-4">
                <SubCard data={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubPackage;
