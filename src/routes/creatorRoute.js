import config from "../config/creatorRouter"; // Import config đúng cách
import AdminLayout from "../layouts/adminLayout/adminLayout";  // Import layout admin

export const CreatorRouter = [
    {
        component: config.CreatorHome.component,  // Sử dụng đúng key từ config
        path: config.CreatorHome.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.CreatorSongs.component,  // Sử dụng đúng key từ config
        path: config.CreatorSongs.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.CreatorAddSongs.component,  // Sử dụng đúng key từ config
        path: config.CreatorAddSongs.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.CreatorEditSongs.component,  // Sử dụng đúng key từ config
        path: config.CreatorEditSongs.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.CreatorAlbum.component,  // Sử dụng đúng key từ config
        path: config.CreatorAlbum.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.CreatorAddAlbum.component,  // Sử dụng đúng key từ config
        path: config.CreatorAddAlbum.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.CreatorEditAlbum.component,  // Sử dụng đúng key từ config
        path: config.CreatorEditAlbum.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.CreatorFollow.component,  // Sử dụng đúng key từ config
        path: config.CreatorFollow.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.CreatorReport.component,  // Sử dụng đúng key từ config
        path: config.CreatorReport.path,  // Sử dụng đúng key từ config
    }
    ,
    {
        component: config.CreatorComment.component,  // Sử dụng đúng key từ config
        path: config.CreatorComment.path,  // Sử dụng đúng key từ config
    }
];
