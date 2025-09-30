import config from "../config/AdminRouter"; // Import config đúng cách
import AdminLayout from "../layouts/adminLayout/adminLayout";  // Import layout admin

export const AdminRouter = [
    {
        component: config.AdminHome.component,  // Sử dụng đúng key từ config
        path: config.AdminHome.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.AdminCategory.component,  // Sử dụng đúng key từ config
        path: config.AdminCategory.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.AdminEditCategory.component,  // Sử dụng đúng key từ config
        path: config.AdminEditCategory.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.AdminArtist.component,  // Sử dụng đúng key từ config
        path: config.AdminArtist.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.AdminAddArtist.component,  // Sử dụng đúng key từ config
        path: config.AdminAddArtist.path,  // Sử dụng đúng key từ config
        exact: true,
    }
    ,
    {
        component: config.AdminEditArtist.component,  // Sử dụng đúng key từ config
        path: config.AdminEditArtist.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.AdminSongs.component,  // Sử dụng đúng key từ config
        path: config.AdminSongs.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.AdminAddSongs.component,  // Sử dụng đúng key từ config
        path: config.AdminAddSongs.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.AdminEditSongs.component,  // Sử dụng đúng key từ config
        path: config.AdminEditSongs.path,  // Sử dụng đúng key từ config
        exact: true,
    }
    ,
    {
        component: config.AdminSubPacks.component,  // Sử dụng đúng key từ config
        path: config.AdminSubPacks.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.AdminEditSubPack.component,  // Sử dụng đúng key từ config
        path: config.AdminEditSubPack.path,  // Sử dụng đúng key từ config
        exact: true,
    }
    ,
    {
        component: config.AdminAccount.component,  // Sử dụng đúng key từ config
        path: config.AdminAccount.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.AdminProfile.component,  // Sử dụng đúng key từ config
        path: config.AdminProfile.path,  // Sử dụng đúng key từ config
    },
    {
        component: config.AdminReport.component,  // Sử dụng đúng key từ config
        path: config.AdminReport.path,  // Sử dụng đúng key từ config
    },
    {
        component: config.AdminListCreator.component,  // Sử dụng đúng key từ config
        path: config.AdminListCreator.path,  // Sử dụng đúng key từ config
    },
    {
        component: config.AdminPayComfig.component,  // Sử dụng đúng key từ config
        path: config.AdminPayComfig.path,  // Sử dụng đúng key từ config
    },
    {
        component: config.AdminTheme.component,  // Sử dụng đúng key từ config
        path: config.AdminTheme.path,  // Sử dụng đúng key từ config
    }

];
