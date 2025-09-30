import { useEffect, useState } from "react";
import Footer from "../componentsDefaultLayout/footer";
import Header from "../componentsDefaultLayout/header";
import SidebarLeft from "../componentsDefaultLayout/sidebarLeft";
import SidebarRight from "../componentsDefaultLayout/sidebarRight";
import "./defaultLayoutDesktop.css";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import * as actions from "../../../store/actions/actionsMusic";

import {
  fetchListMusicCurrent,
  fetchRecommendPlaylist,
} from "../../../service/api/apiService";
import Control from "../componentsDefaultLayout/control";

function DefaultLayout({ children }) {
  const { curSongId, listIdMusicCurrent } = useSelector((state) => state.music);
  const { pathname } = useLocation();

  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      const [musicCurrent, recommended] = await Promise.all([
        fetchListMusicCurrent(listIdMusicCurrent),
        fetchRecommendPlaylist(listIdMusicCurrent),
      ]);
      dispatch(actions.setListMusicCurrent(musicCurrent));
      dispatch(actions.setListRecommedPlaylistCurrent(recommended));
    };

    if (listIdMusicCurrent.length > 0) {
      fetchData();
    }
    
  }, [listIdMusicCurrent, dispatch]);

  useEffect(() => {
    if (curSongId) {
      document.body.classList.add("footer-shown");
    } else {
      document.body.classList.remove("footer-shown");
    }
  }, [curSongId]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="bg-gray-100 dark:bg-gray-900 overflow-hidden">
      <SidebarLeft />
      <Header />
      <div
        id="main-content"
        className="tw-transition-all tw-duration-300 tw-ease-in-out sm:tw-ml-[60px] tw-p-2 tw-mt-16 tw-overflow-y-auto"
      >
        {children}

      <Footer />
      </div>
      
      <SidebarRight />

      {curSongId &&  (
        <Control />
      )}
      
    </div>
  );
}

export default DefaultLayout;
