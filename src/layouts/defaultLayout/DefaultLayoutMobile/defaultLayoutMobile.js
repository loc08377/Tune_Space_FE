import { useEffect, useState } from "react";
import Footer from "../componentsDefaultLayout/footer";
import Header from "../componentsDefaultLayout/header";
import SidebarRight from "../componentsDefaultLayout/sidebarRight";
import "./defaultLayoutMobile.css";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import * as actions from "../../../store/actions/actionsMusic";

import {
  fetchListMusicCurrent,
  fetchRecommendPlaylist,
} from "../../../service/api/apiService";
import Control from "../componentsDefaultLayout/control";
import TabBar from "./componentsLayoutMobile/tabBar";
import ControlMobile from "../componentsDefaultLayout/controlMobile";
import PlayBar from "./componentsLayoutMobile/playBar";

function DefaultLayoutMobile({ children }) {
  const { pathname } = useLocation();

  const { curSongId, listIdMusicCurrent, listMusicCurrent } = useSelector(
    (state) => state.music
  );

  const { isControlMusicMobile } = useSelector((state) => state.app);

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
  }, [listIdMusicCurrent]);

  useEffect(() => {
    document.body.classList.add("tab-bar");
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (curSongId && listMusicCurrent.length) {
      const song = listMusicCurrent.find((item) => item.id === curSongId);
      song && dispatch(actions.setMusicControl(song));
    }
  }, [curSongId, listMusicCurrent, dispatch]);

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="bg-gray-100 dark:bg-gray-900 overflow-hidden">
      {isMobile && <ControlMobile />}

      <Header isMobile={true} />
      <div
        id="main-content-mobile"
        className="tw-transition-all tw-duration-300 tw-ease-in-out sm:tw-ml-[60px] tw-mt-16 tw-overflow-y-auto"
      >
        {children}
        <Footer />
      </div>

      {curSongId && !isControlMusicMobile && <PlayBar />}

      <TabBar />
    </div>
  );
}

export default DefaultLayoutMobile;
