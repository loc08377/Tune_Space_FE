import SubPackage from "../component/subPackage/subPackage";
import Library from "../component/profile/library";
import PlayList from "../component/playList/playList";
import PlayListDetail from "../component/playList/playListDetail";
import History from "../component/history/history";
import SubPackageDetail from "../component/subPackage/SubpackageDetail";
import Payment from "../component/Payment/payment";
import HistoryPayment from "../component/historyPayment/historyPayment";

export const RouterProfile = [
  {
    element: <SubPackage />,
    path: "/user-profile/sub-package",
  },
  {
    element: <Library />,
    path: "/user-profile/library",
  },
  {
    element: <PlayList />,
    path: "/user-profile/library/playList",
  },
  {
    element: <History />,
    path: "/user-profile/history",
  },

  {
    element: <PlayListDetail />,
    path: "/user-profile/play-list/detail-play-list",
  },

  {
    element: <Payment />,
    path: "/user-profile/sub-package/payment-subscription-package/:id",
  },
  {
    element: <SubPackageDetail />,
    path: "/user-profile/sub-package/subpackage-detail",
  },
  {
    element: <HistoryPayment />,
    path: "/user-profile/payment-history",
  },
];
