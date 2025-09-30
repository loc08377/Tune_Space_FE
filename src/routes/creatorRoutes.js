import config from "../config/creatorRouter"; // Import config đúng cách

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
    },
     {
        component: config.CreatorPayout.component,  // Sử dụng đúng key từ configaaaaaaaaaaaaaaaaaaaaaaaa
        path: config.CreatorPayout.path,  // Sử dụng đúng key từ configaaaaaaaaaaaaaa
    },
    {
        component: config.CreatorEarnMoney.component,  // Sử dụng đúng key từ configaaaaaaaaaaaaaaaaaaaaaaaa
        path: config.CreatorEarnMoney.path,  // Sử dụng đúng key từ configaaaaaaaaaaaaaa
    }
];
