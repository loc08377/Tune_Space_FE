import home from "../pages/home/home";
import top100Music from "../pages/topMusicPage/top100Music.js";
import Login from "../components/accounts/Login/login";
import Register from "../components/accounts/register/register";
import ForgotPassword from "../components/accounts/forgotPassword/forgotPassword";
import OtpVerify from "../components/accounts/forgotPassword/OtpVerify";
import ResetPassword from "../components/accounts/forgotPassword/ResetPassword";
import TopMusicWeek from "../pages/topMusicWeek/topMusicWeek";
import ProfileUser from "../components/accounts/profileUser/profileUser";
import DetailArtist from "../pages/detailArtist/detailArtist";
import SearchPage from "../pages/searchPage/searchPage.js";
import listlMusicReleased from "../pages/detailMusicReleased/listMusicReleased/listMusicReleased";
import detaillMusicReleased from "../pages/detailMusicReleased/MusicReleased/detailMusic";
import PaymentSuccess from "../components/accounts/profileUser/component/Payment/paymentSuccess";
import RegisterCreator from "../components/accounts/registerCreator/getNumberIdCard";
import featuredCate from "../pages/topCategories/featuredCate";
import ChangePassword from "../components/accounts/changePassword/changePassword.js";

const config = {
  home: {
    component: home,
    path: "/",
  },
  top100Music: {
    component: top100Music,
    path: "/topSong",
  },

  login: {
    component: Login,
    path: "/login",
  },

  changePassword: {
    component: ChangePassword,
    path: "/changePassword",
  },

  forgotPassword: {
    component: ForgotPassword,
    path: "/forgotPassword",
  },
  otpVerify: {
    component: OtpVerify,
    path: "/otpVerify",
  },

  resetPassword: {
    component: ResetPassword,
    path: "/resetPassword",
  },
  reister: {
    component: Register,
    path: "/register",
  },
  registerCreator: {
    component: RegisterCreator,
    path: "/registerCreator",
  },
  paymentSuccess: {
    component: PaymentSuccess,
    path: "/payment/payment-success",
  },
  userInfo: {
    component: ProfileUser,
    path: "/user-profile/*",
  },
  contentCreate: {
    component: "",
    path: "",
  },
  userSetting: {
    component: Register,
    path: "/user-setting",
  },
  admin: {
    component: home,
    path: "/",
  },

  topMusicWeek: {
    component: TopMusicWeek,
    path: "/topMusicWeek",
  },

  listlMusicReleased: {
    component: listlMusicReleased,
    path: "/listlMusicReleased",
  },

  detailMusicReleased: {
    component: detaillMusicReleased,
    path: "/album/:id/:type",
  },

  playlistDetail: {
    component: detaillMusicReleased,
    path: "/playlist/:id",
  },

  // detailArtist: {
  //   component: DetailArtist,
  //   path: "/detailArtist/:id",
  // },

  detailArtist: {
    component: DetailArtist,
    path: "/detailCreator/:id",
  },

  searchPage: {
    component: SearchPage,
    path: "/search",
  },
  featuredCate: {
    component: featuredCate,
    path: "/categoriesSong",
  },
};
export default config;
