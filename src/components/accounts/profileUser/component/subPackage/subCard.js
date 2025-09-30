import React from "react";
import { Link } from "react-router-dom";

function SubCard({ data, detail, historyPayment }) {
  // Hàm định dạng ngày từ ISO -> dd/mm/yyyy
  const formatDate = (isoDateStr) => {
    const date = new Date(isoDateStr);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  // Hàm tính ngày hết hạn từ daysRemaining
  const calculateLastDay = (daysRemaining) => {
    const today = new Date();
    const lastDay = new Date(today);
    lastDay.setDate(today.getDate() + daysRemaining);
    return lastDay.toISOString();
  };

  // Hàm tính số ngày còn lại từ ngày hiện tại đến lastDay
  const calculateDaysRemaining = (lastDay) => {
    const today = new Date();
    const lastDate = new Date(lastDay);
    const timeDiff = lastDate - today;
    const daysRemaining = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    return daysRemaining;
  };

  // Dữ liệu cho SubCard
  let dataSubCard = {
    className: data.className,
    info: data.info,
    showIcon: data.showIcon,
    title: data.title,
    duration: data.duration,
    createDate: data.createDate,
    firstDay: data.firstDay,
    lastDay: data.lastDay,
    daysRemaining: data.daysRemaining,
  };

  // Chỉ lấy lastDay và daysRemaining khi detail = true
  let lastDay, daysRemaining;
  if (detail) {
    daysRemaining = data.daysRemaining || 0;
    lastDay = formatDate(calculateLastDay(daysRemaining));
  } else {
    dataSubCard = {
      ...dataSubCard,
      id: data.id,
      price: data.price,
      priceFirstMonth: parseInt(data.price) / 2 + ".000",
      icon: data.icon,
      firstDay: data.firstDay,
      lastDay: data.lastDay,
      daysRemaining: data.daysRemaining,
    };
  }

  const {
    className,
    info,
    price,
    showIcon,
    icon,
    title,
    duration,
    firstDay,
    lastDay: packageLastDay,
    daysRemaining: packageDaysRemaining,
  } = dataSubCard;

  // Logic tính toán historyRemaining
  let historyRemaining;
  if (historyPayment) {
    if (packageDaysRemaining !== undefined) {
      historyRemaining = packageDaysRemaining; // Sử dụng daysRemaining từ API
      console.log("Số ngày còn lại từ API:", historyRemaining);
    } else if (firstDay && packageLastDay) {
      const today = new Date();
      const firstDate = new Date(firstDay);
      const lastDate = new Date(packageLastDay);
      if (today > firstDate) {
        const timeDiff = lastDate - today;
        historyRemaining = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
      } else {
        historyRemaining = duration;
      }
    } else {
      historyRemaining = "Thông tin không đầy đủ";
    }
  }

  return (
    <div className={className}>
      {showIcon && <i className={icon} style={{ color: "#ffffff" }}></i>}

      <h4
        className="text-start"
        style={{
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {title || "Thành viên VIP"}{" "}
        {detail && (
          <span className="fs-6">
            ({daysRemaining > 0 ? `còn ${daysRemaining} ngày` : "Đã hết hạn"})
          </span>
        )}
      </h4>

      {detail && (
        <div className="fs-6 text-start mb-2">Ngày hết hạn: {lastDay}</div>
      )}

      {!detail && (
        <div className="fs-5 text-start">
          {price} / {duration} ngày{" "}
        </div>
      )}

      <hr />

      <div className="infomation-subPackage text-start">
        <h4 className="">Dịch vụ</h4>
        {info.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>

      {!historyPayment ? (
        !detail ? (
          <div className="d-flex flex-column justify-content-center align-items-start mt-5">
            <Link
              to={`/user-profile/sub-package/payment-subscription-package/${dataSubCard.id}`}
              className="text-white"
            >
              <button className="btn-subPackage px-3 py-2 fs-6">
                Thanh toán ngay
              </button>
            </Link>
          </div>
        ) : null
      ) : (
        <div className="mt-5">
          {firstDay && packageLastDay ? (
            <div className="fs-6 text-start">
              {new Date(packageLastDay) < new Date() ? (
                <p>Gói đã hết hạn</p>
              ) : (
                <p>Ngày hết hạn: {formatDate(packageLastDay)}</p>
              )}
            </div>
          ) : (
            <p>Thông tin gói không đầy đủ</p>
          )}
        </div>
      )}
    </div>
  );
}

export default SubCard;
