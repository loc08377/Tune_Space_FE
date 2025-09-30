import { useEffect, useMemo, useState } from "react";
import SubCard from "../subPackage/subCard";
import RequestApi from "../../../../../service/requestAPI/requestAPI";

function HistoryPayment() {
  const [listSubscriptionPackageActive, setListSubscriptionPackageActive] =
    useState([]);

  const fetchListSubscriptionPackage = async () => {
    try {
      const response = await RequestApi({
        pathParams: `/subscription-packages`,
      });
      setListSubscriptionPackageActive(response?.data || []);
    } catch (error) {
      console.error("Lỗi fetch API:", error);
    }
  };

  useEffect(() => {
    fetchListSubscriptionPackage();
  }, []);

  const cardDefault = useMemo(
    () =>
      (listSubscriptionPackageActive || []).map((item) => {
        const isActive = new Date(item.lastDay) >= new Date();
        return {
          id: item.id,
          className: isActive
            ? "vip-card tw-bg-white/[0.03] tw-backdrop-blur-sm"
            : "Normal-card tw-bg-white/[0.03] tw-backdrop-blur-sm",
          title: item.title_subs,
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
          createDate: item.createDate,
          firstDay: item.firstDay,
          lastDay: item.lastDay,
        };
      }),
    [listSubscriptionPackageActive]
  );

  return (
    <div className="container mt-4">
      <div className="row mb-4">
        {cardDefault.length > 0 ? (
          cardDefault.map((item, index) => (
            <div key={index} className="col-xl-3 col-12 mt-2">
              <SubCard data={item} historyPayment={true} />
            </div>
          ))
        ) : (
          <div className="col-12 mb-5">
            <div className="vip-glass-card">
              <div className="content">
                <p className="mb-2">Gói của bạn</p>
                <h3>mien phi as</h3>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default HistoryPayment;
