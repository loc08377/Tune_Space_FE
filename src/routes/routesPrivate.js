import config from "../config/router";
import AccounLayout from "../layouts/accountLayout/accountLayout";
import Control from '../layouts/controls/control';
import { RouterProfile } from "../components/accounts/profileUser/routerProfile/routerProfile";
import PaymentLayout from "../layouts/paymentLayout/paymentLayout";
export const privateRoutes = [
    {
        component: config.home.component,
        path: config.home.path,
        control: Control
    },
    {
        component: config.reister.component,
        path: config.reister.path,
        layout: AccounLayout
    },
    {
        component: config.registerCreator.component,
        path: config.registerCreator.path,
        control: Control
    },
    {
        component: config.userInfo.component,
        path: config.userInfo.path,
        children: RouterProfile,
    }
    ,
    {
        component: config.userSetting.component,
        path: config.userSetting.path,
        layout: AccounLayout
    },
    {
        component: config.paymentSuccess.component,
        path: config.paymentSuccess.path,
        layout: PaymentLayout
    },
    {
        component: config.forgotPassword.component,
        path: config.forgotPassword.path,
        layout: AccounLayout
    },
    {
        component: config.otpVerify.component,
        path: config.otpVerify.path,
        layout: AccounLayout
    },
    {
        component: config.resetPassword.component,
        path: config.resetPassword.path,
        layout: AccounLayout
    },
    {
        component: config.login.component,
        path: config.login.path,
        layout: AccounLayout
    },

    {
        component: config.changePassword.component,
        path: config.changePassword.path,
        layout: AccounLayout
    },

    {
        component: config.topMusicWeek.component,
        path: config.topMusicWeek.path,
    },

    {
        component: config.listlMusicReleased.component,
        path: config.listlMusicReleased.path,
    },

    {
        component: config.detailMusicReleased.component,
        path: config.detailMusicReleased.path,
    },

    {
        component: config.playlistDetail.component,
        path: config.playlistDetail.path,
    },

    {
        component: config.detailArtist.component,
        path: config.detailArtist.path,
    },

    {
        component: config.searchPage.component,
        path: config.searchPage.path,
    },

    {
        component: config.featuredCate.component,
        path: config.featuredCate.path,
        control: Control
    },

    {
        component: config.top100Music.component,
        path: config.top100Music.path,
        control: Control
    },


]