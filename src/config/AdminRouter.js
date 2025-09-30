import CategoryMusic from "../pages/admin/catemu/cateMu"; // Import component đúng cách
import EditCategory from "../pages/admin/catemu/FormUpdateCate";
import AdminHome from "../pages/admin/adminHome/adminHome";
import Artist from "../pages/admin/artist/artist";
import AddArtist from "../pages/admin/artist/FormArtist";
import EditArtist from "../pages/admin/artist/FormUpdateArtist";
import Songs from "../pages/admin/song/songs";
import AddSongs from "../pages/admin/song/formSongs";
import EditSongs from "../pages/admin/song/FormUpdateSong";
import SubPacks from "../pages/admin/sub_packs/sub_pack";
import EditSubPack from "../pages/admin/sub_packs/FormUpdateSubPack";
import Account from "../pages/admin/adminAccount/account";
import Profile from "../pages/admin/profileAdmin/profile";
import Report from "../pages/admin/adminReport/adminReport"; // Import component đúng cách
import ListCreator from "../pages/admin/adminListCreator/adminCreator";
import AdminTheme from "../pages/admin/adminTheme/adminTheme";
import PayComfig from "../pages/admin/paymentComfir/paymentComfir";

const config = {
    AdminHome: {
        component: AdminHome,
        path: '/admin'
    },
    AdminCategory: {
        component: CategoryMusic,
        path: '/admin/category'
    },
    AdminEditCategory: {
        component: EditCategory,
        path: '/admin/editCategory/:categoryId'
    },
    AdminArtist: {
        component: Artist,
        path: '/admin/artist'
    },
    AdminAddArtist: {
        component: AddArtist,
        path: '/admin/addArtist',
        exact: true
    },
    AdminEditArtist: {
        component: EditArtist,
        path: '/admin/editArtist/:artistId'
    },
    AdminSongs: {
        component: Songs,
        path: '/admin/songs'
    },
    AdminAddSongs: {
        component: AddSongs,
        path: '/admin/addsongs'
    },
    AdminEditSongs: {
        component: EditSongs,
        path: '/admin/editsongs/:songId/:type',
        exact: true
    },
    AdminSubPacks: {
        component: SubPacks,
        path: '/admin/sub_packs'
    },
    AdminEditSubPack: {
        component: EditSubPack,
        path: '/admin/editSubPack/:SubPackId',
        exact: true
    },
    AdminAccount: {
        component: Account,
        path: '/admin/account'
    },
    AdminReport: {
        component: Report,
        path: '/admin/report'
    },
    AdminProfile: {
        component: Profile,
        path: '/admin/profile'
    },
    AdminListCreator: {
        component: ListCreator,
        path: '/admin/listCreator'
    }, 
    AdminPayComfig: {
        component: PayComfig,
        path: '/admin/payComfig'
    }, 
    AdminTheme: {
        component: AdminTheme,
        path: '/admin/theme'
    }
};

export default config;  // Xuất cấu hình để sử dụng trong AdminRouter
