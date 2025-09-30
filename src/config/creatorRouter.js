import CreatorHome from '../pages/creator/creatorHome/creatorHome';
import CreatorSongs from '../pages/creator/creatorSongs/creatorSongs';
import CreatorAddSongs from '../pages/creator/creatorSongs/formSongs';
import CreatorEditSongs from '../pages/creator/creatorSongs/FormUpdateSong';
import CreatorAlbum from '../pages/creator/creatorAlbum/album';
import CreatorFollow from '../pages/creator/creatorFollow/creatorFollow';
import CreatorReport from '../pages/creator/creatorReport/creatorReport';
import CreatorComment from '../pages/creator/creatorComment/creatorComment';
import Payout from '../pages/creator/creatorPayout/payout';
import EarnMoney from '../pages/creator/creatorPayout/EarmMoney';


const config = {
    CreatorHome: {
        component: CreatorHome,
        path: '/creator'
    },  
    CreatorSongs: {
        component: CreatorSongs,
        path: '/creator/songs'
    },
    CreatorAddSongs: {
        component: CreatorAddSongs,
        path: '/creator/addSongs'
    },
    CreatorEditSongs: {
        component: CreatorEditSongs,
        path: '/creator/editSongs/:songId',
    },
    CreatorAlbum: {
        component: CreatorAlbum,
        path: '/creator/album'
    },
    CreatorFollow: {
        component: CreatorFollow,
        path: '/creator/follow'
    },
    CreatorReport: {
        component: CreatorReport,
        path: '/creator/report',
        exact: true
    },
    CreatorComment: {
        component: CreatorComment,
        path: '/creator/comment'
    },
     CreatorPayout: {
        component: Payout,
        path: '/creator/payout'
    },
     CreatorEarnMoney: {
        component: EarnMoney,
        path: '/creator/earn-money'
    },
};

export default config;  // Xuất cấu hình để sử dụng trong AdminRouter
