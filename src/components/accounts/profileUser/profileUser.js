import { useLocation, Link } from "react-router-dom";
import ProfileLayout from "./profileLayout/profileLayout";

import "./profileUser.scss";
import DefaultProfile from "./defautlProfile/defautlProfile_1.js";

function ProfileUser() {
  const profileTabs = [
    { label: "Thư viện", path: "/user-profile/library" },
    { label: "Gói đã mua", path: "/user-profile/payment-history" },
    { label: "Đăng ký gói", path: "/user-profile/sub-package" },
  ];

  const pathNow = useLocation();
  const overviewPaths = [
    "/user-profile/library",
    "/user-profile/payment-history",
    "/user-profile/sub-package",
    "/user-profile",
  ];

  const isOverview = overviewPaths.includes(pathNow.pathname);

  return (
    <>
      <div className={`container-fluid w-100 tw-overflow-y-auto`}>
        <div
          className={`tw-transition-all tw-duration-500 tw-overflow-hidden ${
            isOverview
              ? "tw-max-h-[500px] tw-opacity-100 tw-translate-y-0"
              : "tw-max-h-0 tw-opacity-0 -tw-translate-y-10"
          }`}
        >
          <DefaultProfile />
        </div>

        <div className="tw-flex tw-items-center tw-justify-center tw-py-4">
          <div className="bg-tab tw-rounded-full tw-p-1 tw-text-sm tw-w-[50%] tw-flex">
            <div className="tw-grid tw-grid-cols-3 tw-w-full tw-text-center tw-rounded-full">
              {profileTabs.map((tab) => {
                const isActive = pathNow.pathname.startsWith(tab.path);
                return (
                  <Link
                    key={tab.label}
                    to={tab.path}
                    className={`color-profile-tab tw-px-4 tw-py-1.5 tw-no-underline tw-rounded-full tw-transition-all tw-font-medium ${
                      isActive
                        ? "tw-bg-white/20 tw-text-white"
                        : " hover:tw-bg-white/10"
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
        <div className="tw-mt-4 tw-px-4 color-profile">
          {profileTabs.some((tab) => pathNow.pathname.startsWith(tab.path)) ? (
            <ProfileLayout />
          ) : (
            <div className="tw-bg-white/[0.03] tw-backdrop-blur-sm tw-rounded-3xl tw-text-center tw-py-10 tw-space-y-4 tw-max-w-5xl tw-mx-auto">
              <h2 className="tw-text-3xl tw-font-bold ">
                🎵 TuneSpace - Xin chào!
              </h2>
              <p className="tw-text-base tw-text-white/80 tw-max-w-3xl tw-mx-auto tw-leading-relaxed">
                Chào mừng bạn đến với không gian âm nhạc cá nhân của mình trên{" "}
                <span className="tw-font-semibold tw-text-white">
                  TuneSpace
                </span>{" "}
                – nơi bạn có thể quản lý mọi hoạt động liên quan đến âm nhạc của
                mình.
                <br />
                <br />
                Tại đây, bạn có thể cập nhật thông tin cá nhân, theo dõi lịch sử
                nghe nhạc, chỉnh sửa danh sách phát yêu thích, đổi mật khẩu, xem
                các gói đã mua và đăng ký thêm nhiều gói dịch vụ hấp dẫn.
                <br />
                <br />
                <span className="tw-font-semibold tw-text-white">
                  TuneSpace
                </span>{" "}
                không chỉ là một nền tảng âm nhạc, mà còn là một người bạn đồng
                hành trong hành trình cảm xúc của bạn. Dù bạn đang tìm kiếm
                những giai điệu nhẹ nhàng để thư giãn, những bản remix sôi động
                để khuấy động bầu không khí, hay những ca khúc xưa cũ gợi lại ký
                ức – tất cả đều có mặt tại đây.
                <br />
                <br />
                Với{" "}
                <span className="tw-font-semibold tw-text-white">
                  TuneSpace
                </span>
                , âm nhạc không chỉ là để nghe – mà là để sống cùng, cảm nhận và
                kết nối. Hãy bắt đầu hành trình âm nhạc của bạn cùng chúng tôi
                ngay hôm nay! 🎧✨
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default ProfileUser;
