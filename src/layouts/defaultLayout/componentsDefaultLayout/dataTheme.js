// Top of dataTheme.js (chuẩn hóa giống Ganyu)

import ganyuCard from '../../../assets/images/card_artist/card_theme_ganyu.jpg';
import ganyuBg from '../../../assets/images/img-background_ganyu.jpg';

import jackCard from '../../../assets/images/card_artist/card_theme_jack.jpg';
import jackBg from '../../../assets/images/img-background_jack.jpg';

import jennieCard from '../../../assets/images/card_artist/card_theme_jennie.jpg';
import jennieBg from '../../../assets/images/img-background_jennie.jpg';

import jisooCard from '../../../assets/images/card_artist/card_theme_jiiso.jpg';
import jisooBg from '../../../assets/images/img-background_jisoo.jpg';

import roseCard from '../../../assets/images/card_artist/card_theme_rose.jpg';
import roseBg from '../../../assets/images/img-background_rose.jpg';

import iuCard from '../../../assets/images/card_artist/card_theme_iu.jpg';
import iuBg from '../../../assets/images/img-background_ui.jpg';

import lisaCard from '../../../assets/images/card_artist/card_theme_lisa.jpg';
import lisaBg from '../../../assets/images/img-background_lisa.jpg';

import { app, analytics, database, refConfig, get } from '../../../config/firebaseConfig'
import { useEffect, useState } from 'react';
export const Datatheme = {
    artist: []
};

export const GetDataTheme = async () => {
    try {
        const snapshot = await get(refConfig("themes"));
        if (snapshot.exists()) {
            const data = snapshot.val();
            return Object.values(data);
        } else {
            console.log("Không có dữ liệu.");
            return [];
        }
    } catch (error) {
        console.log("Lỗi lấy dữ liệu:", error);
        return [];
    }
};

export const Datatheme_1 = {


    artist: [
        {
            title: 'Ganyu',
            cardArtist: ganyuCard,
            properties: {
                backgroundImg: ganyuBg,
                sider_bar_left: "rgb(0,0,0,0.2)",  // sider left với long carđ
                bg_black_dusty: "rgb(0,0,0,0.2)",  // sider left với long carđ
                color_sider_bar_left: "#ffffff",
                hover_black_dusty: "rgb(0,0,0,0.4)",
                bg_theme: "#A3D5DC",

                //footer
                bg_footer: "#A3D5DC",
                color_footer: "#000000", // cai nay la mau chu web hỏm va foooter - 2 ben
                color_active_1: "#ffffffff",
                color_active_2: "#ff0000ff",
                bg_track_ref: "rgb(235, 248, 248, 0.5)",
                bg_track_ref_chidl: "#0E8080",


                //
                bg_sider_bar_right: "#D1EDF0",
                bg_content: "#3ca3b1ff",
                bg_content_active: "#153135ff",
                bg_content_hover: "#64748B",


                // user profile
                bg_tab: "rgb(0, 0, 0, 0.2)",
                text_color_profile_tab: "#ffffff",
                text_color_profile_content: "#000000",
                hover_text_color_profile_content: "#353535"

            },
        },
        {
            title: 'Mặc định',
            cardArtist: 'https://zmp3-static.zmdcdn.me/skins/zmp3-v6.1/images/theme/purple.jpg',
            properties: {
                bgMain: "#170f23",
                backgroundImg: "",
                sider_bar_left: "#120C1C",  // sider left với long carđ
                bg_black_dusty: "",  // sider left với long carđ
                color_sider_bar_left: "#ffffff",
                hover_black_dusty: "rgb(0,0,0,0.4)",
                bg_theme: "#120C1C",

                //footer
                bg_footer: "#120C1C",
                color_footer: "#C9C8CA", // cai nay la mau chu web hỏm va foooter - 2 ben
                color_active_1: "#ffffffff",
                color_active_2: "#c01f1fff",
                bg_track_ref: "rgb(235, 248, 248, 0.5)",
                bg_track_ref_chidl: "#0E8080",


                //
                bg_sider_bar_right: "#170F23",
                bg_content: "#2C2942",
                bg_content_active: "#ffffff4d",
                bg_content_hover: "#2C2942",


                // user profile
                bg_tab: "rgb(0, 0, 0, 0.2)",
                text_color_profile_tab: "#ffffff",
                text_color_profile_content: "#000000",
                hover_text_color_profile_content: "#353535"
            },
        },
        {
            title: 'Jack',
            cardArtist: jackCard,
            properties: {
                backgroundImg: jackBg,

                // Sidebar
                sider_bar_left: "rgb(0,0,0,0.2)",
                color_sider_bar_left: "#ffffff",
                hover_black_dusty: "rgb(0,0,0,0.4)",
                bg_black_dusty: "rgb(0,0,0,0.2)",

                // Theme tổng thể
                bg_theme: "rgba(0,0,0,0.5)",

                // Footer
                bg_footer: "#4C473E",
                color_footer: "#ffffff",
                color_active_1: "#ffffff",
                color_active_2: "#D08011",

                // Track
                bg_track_ref: "rgba(255, 255, 255, 0.3)",
                bg_track_ref_chidl: "#D08011",

                // Content
                bg_sider_bar_right: "#604a45",
                bg_content: "#605C52",
                bg_content_active: "#4C473E",
                bg_content_hover: "#767269cc",

                // User Profile
                bg_tab: "rgba(255, 255, 255, 0.1)",
                text_color_profile_tab: "#ffffff",
                text_color_profile_content: "#ffffff",
                hover_text_color_profile_content: "#F59D22"
            }
        }, {
            title: 'Jennie',
            cardArtist: jennieCard,
            properties: {
                backgroundImg: jennieBg,

                sider_bar_left: "rgb(0,0,0,0.2)",
                color_sider_bar_left: "#ffffff",
                hover_black_dusty: "rgb(0,0,0,0.4)",
                bg_black_dusty: "rgb(0,0,0,0.2)",

                bg_theme: "#9f9ea8ff",

                bg_footer: "#C6C4D1",
                color_footer: "#000000",
                color_active_1: "#BBB9C4",
                color_active_2: "#6F1F89",

                bg_track_ref: "rgba(255,255,255,0.4)",
                bg_track_ref_chidl: "#8919AE",

                bg_sider_bar_right: "#f2f2f2",
                bg_content: "#CAC6DD",
                bg_content_active: "#bbb9c4cc",
                bg_content_hover: "#bbb9c4cc",

                bg_tab: "rgba(255,255,255,0.1)",
                text_color_profile_tab: "#000000",
                text_color_profile_content: "#32323d",
                hover_text_color_profile_content: "#6F1F89"
            }
        }
        , {
            title: 'Jisoo',
            cardArtist: jisooCard,
            properties: {
                backgroundImg: jisooBg,

                sider_bar_left: "rgb(0,0,0,0.2)",
                color_sider_bar_left: "#ffffff",
                hover_black_dusty: "rgb(0,0,0,0.4)",
                bg_black_dusty: "rgb(0,0,0,0.2)",

                bg_theme: "#f1ddd8cc",

                bg_footer: "#F5E6E0",
                color_footer: "#000000",
                color_active_1: "#8D22C3",
                color_active_2: "#C77DDE",

                bg_track_ref: "rgba(255,255,255,0.4)",
                bg_track_ref_chidl: "#8D22C3",

                bg_sider_bar_right: "#f2f2f2",
                bg_content: "#FFFF",
                bg_content_active: "#F5E6E0",
                bg_content_hover: "#f1ddd8cc",

                bg_tab: "rgba(255,255,255,0.1)",
                text_color_profile_tab: "#000000",
                text_color_profile_content: "#32323d",
                hover_text_color_profile_content: "#8D22C3"
            }
        }
        ,
        {
            title: 'Rose',
            cardArtist: roseCard,
            properties: {
                backgroundImg: roseBg,

                sider_bar_left: "rgb(0,0,0,0.2)",
                color_sider_bar_left: "#ffffff",
                hover_black_dusty: "rgb(0,0,0,0.4)",
                bg_black_dusty: "rgb(0,0,0,0.2)",

                bg_theme: "#061c4fcc",

                bg_footer: "#061641",
                color_footer: "#ffffff",
                color_active_1: "#4C7CFF",
                color_active_2: "#1A3570",

                bg_track_ref: "rgba(255,255,255,0.2)",
                bg_track_ref_chidl: "#3560F5",

                bg_sider_bar_right: "#1d2a49",
                bg_content: "#1A3570",
                bg_content_active: "#061641",
                bg_content_hover: "#061c4fcc",

                bg_tab: "rgba(255,255,255,0.1)",
                text_color_profile_tab: "#ffffff",
                text_color_profile_content: "#ffffff",
                hover_text_color_profile_content: "#4C7CFF"
            }
        }
        ,
        {
            title: 'IU',
            cardArtist: iuCard,
            properties: {
                backgroundImg: iuBg,

                sider_bar_left: "rgb(0,0,0,0.2)",
                color_sider_bar_left: "#000000",
                hover_black_dusty: "rgb(0,0,0,0.4)",
                bg_black_dusty: "rgb(0,0,0,0.2)",

                bg_theme: "#F5E6E0",

                bg_footer: "#EFEDEB",
                color_footer: "#000000",
                color_active_1: "#AC3E82",
                color_active_2: "#C24793",

                bg_track_ref: "rgba(0,0,0,0.1)",
                bg_track_ref_chidl: "#C24793",

                bg_sider_bar_right: "#f2f2f2",
                bg_content: "#EFEDEB",
                bg_content_active: "#F5E6E0",
                bg_content_hover: "#f1ddd8cc",

                bg_tab: "rgba(255,255,255,0.1)",
                text_color_profile_tab: "#000000",
                text_color_profile_content: "#000000",
                hover_text_color_profile_content: "#AC3E82"
            }
        }
        ,
        {
            title: 'Lisa',
            cardArtist: lisaCard,
            properties: {
                backgroundImg: lisaBg,

                sider_bar_left: "rgb(0,0,0,0.2)",
                color_sider_bar_left: "#000000",
                hover_black_dusty: "rgb(0,0,0,0.4)",
                bg_black_dusty: "rgb(0,0,0,0.2)",

                bg_theme: "#F4CBCA",

                bg_footer: "#F9E6E2",
                color_footer: "#000000",
                color_active_1: "#D14781",
                color_active_2: "#CC3373",

                bg_track_ref: "rgba(0,0,0,0.05)",
                bg_track_ref_chidl: "#D14781",

                bg_sider_bar_right: "#fbd3d2",
                bg_content: "#F9E6E2",
                bg_content_active: "#F4CBCA",
                bg_content_hover: "#f1ddd8cc",

                bg_tab: "rgba(255,255,255,0.1)",
                text_color_profile_tab: "#000000",
                text_color_profile_content: "#32323d",
                hover_text_color_profile_content: "#D14781"
            }
        }







        // {
        //     title: 'Jack',
        //     cardArtist: jackCard,
        //     properties: {
        //         backgroundImg: jackBg,

        //         bg_footer: "",
        //         bg_black_dusty: "rgb(0,0,0,0.2)",
        //         color_footer: "#ffffff",
        //         color_sider_bar_left: "#ffffff",
        //         hover_black_dusty: "rgb(0,0,0,0.4)",

        //         bg_theme: "rgba(0,0,0,0.5)",

        //         bg_tab: "rgb(255, 255, 255, 0.1)",





        //         colorPrimary: '#D08011',
        //         textHover: '#F59D22',
        //         playerBg: '#4C473E',
        //         layoutHeaderBg: '#767269cc',
        //         layoutBg: 'transparent',
        //         primaryBg: '#605C52',
        //         textPrimary: '#FFFF',
        //         textSecondary: 'hsla(0,0%,100%,0.5)',
        //         purplePrimary: '#D08011',
        //         newSongLayout: 'transparent',
        //         borderPlayer: 'rgba(0,0,0,0.05)',
        //         sidebarPoup: '#604a45',
        //     },
        // },
        // {
        //     title: 'Jennie',
        //     cardArtist: jennieCard,
        //     properties: {
        //         backgroundImg: jennieBg,

        //         bg_footer: "#C6C4D1",
        //         bg_black_dusty: "rgb(0,0,0,0.2)",
        //         color_footer: "#000000",
        //         color_sider_bar_left: "#ffffff",
        //         hover_black_dusty: "rgb(0,0,0,0.4)",
        //         bg_theme: "#9f9ea8ff",





        //         colorPrimary: '#BBB9C4',
        //         textHover: '#6F1F89',
        //         layoutBg: 'transparent',
        //         layoutHeaderBg: '#bbb9c4cc',
        //         playerBg: '#C6C4D1',
        //         primaryBg: '#CAC6DD',
        //         textPrimary: '#32323d',
        //         textSecondary: '#696969',
        //         purplePrimary: '#8919AE',
        //         newSongLayout: 'transparent',
        //         borderPlayer: 'rgba(0,0,0,0.1)',
        //         sidebarPoup: '#f2f2f2',
        //     },
        // },
        // {
        //     title: 'Jisoo',
        //     cardArtist: jisooCard,
        //     properties: {
        //         backgroundImg: jisooBg,

        //         bg_footer: "#C6C4D1",
        //         bg_black_dusty: "rgb(0,0,0,0.2)",
        //         color_footer: "#000000",
        //         color_sider_bar_left: "#ffffff",
        //         hover_black_dusty: "rgb(0,0,0,0.4)",
        //         bg_theme: "#9f9ea8ff",




        //         colorPrimary: '#8D22C3',
        //         textHover: '#8D22C3',
        //         layoutBg: 'transparent',
        //         layoutHeaderBg: 'rgb(241, 221, 216, 0.8)',
        //         playerBg: '#F5E6E0',
        //         primaryBg: '#FFFF',
        //         textPrimary: '#32323d',
        //         textSecondary: 'rgba(0,0,0,0.6)',
        //         purplePrimary: '#8D22C3',
        //         newSongLayout: 'transparent',
        //         borderPlayer: 'rgba(0,0,0,0.15)',
        //         sidebarPoup: '#f2f2f2',
        //     },
        // },
        // {
        //     title: 'Rose',
        //     cardArtist: roseCard,
        //     properties: {
        //         backgroundImg: roseBg,
        //         colorPrimary: '#1A3570',
        //         textHover: '#4C7CFF',
        //         layoutBg: 'transparent',
        //         layoutHeaderBg: '#061c4fcc',
        //         playerBg: '#061641',
        //         primaryBg: '#1A3570',
        //         textPrimary: '#fff',
        //         textSecondary: 'hsla(0,0%,100%,0.5)',
        //         purplePrimary: '#3560F5',
        //         newSongLayout: 'transparent',
        //         borderPlayer: 'hsla(0,0%,100%,0.1)',
        //         sidebarPoup: '#1d2a49',
        //     },
        // },
        // {
        //     title: 'IU',
        //     cardArtist: iuCard,
        //     properties: {
        //         backgroundImg: iuBg,
        //         colorPrimary: '#EFEDEB',
        //         textHover: '#AC3E82',
        //         layoutBg: 'transparent',
        //         layoutHeaderBg: 'rgb(241, 221, 216, 0.8)',
        //         playerBg: '#F5E6E0',
        //         primaryBg: '#EFEDEB',
        //         textPrimary: '#000',
        //         textSecondary: '#696969',
        //         purplePrimary: '#C24793',
        //         newSongLayout: 'transparent',
        //         borderPlayer: 'rgba(0,0,0,0.1)',
        //         sidebarPoup: '#f2f2f2',
        //     },
        // },
        // {
        //     title: 'Lisa',
        //     cardArtist: lisaCard,
        //     properties: {
        //         backgroundImg: lisaBg,
        //         colorPrimary: '#D14781',
        //         textHover: '#CC3373',
        //         layoutBg: 'transparent',
        //         layoutHeaderBg: 'rgb(241, 221, 216, 0.8)',
        //         playerBg: '#F4CBCA',
        //         primaryBg: '#F9E6E2',
        //         textPrimary: '#32323d',
        //         textSecondary: '#696969',
        //         purplePrimary: '#D14781',
        //         newSongLayout: 'transparent',
        //         borderPlayer: 'rgba(0,0,0,0.1)',
        //         sidebarPoup: '#fbd3d2',
        //     },
        // },
    ],
};
