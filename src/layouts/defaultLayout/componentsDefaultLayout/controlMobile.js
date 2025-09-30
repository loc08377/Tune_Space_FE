import classNames from "classnames/bind";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import * as actions from "../../../store/actions/actionsHome";
import * as actionMusic from "../../../store/actions/actionsMusic";

import styles from "./ControlMobile.module.scss";
import Icons from "../../../ultis/icons";
import SideBarMobile from "./sideBarMobile";
import ControlCenter from "../../controls/center/control-center";
const {
  MdKeyboardDoubleArrowDown,
  GoHeart,
  FaRegShareFromSquare,
  PiPlaylist,
  GoComment,
} = Icons;

const cx = classNames.bind(styles);

function ControlMobile() {
  const dispatch = useDispatch();

  const {
    currentSong,
    isPlaying,
    listMusicCurrent,
    listRecommedPlaylist,
    curSongId,
  } = useSelector((state) => state.music);

  const { isControlMusicMobile, isSideBarMusicMobile } = useSelector(
    (state) => state.app
  );

  const [animation, setAnimation] = useState("on");

  const handleCloseModalControl = async (ms) => {
    setAnimation("off");
    await new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
    dispatch(actions.isControlMusicMobile(false));
    setAnimation("on");
  };

  const Background = styled.div`
    position: absolute;
    inset: 0;
    filter: blur(20px);
    objec-fit: cover;
    background: url(${currentSong?.avatar}) center center/cover no-repeat;
    z-index: -1;
  `;

  useEffect(() => {
    if (curSongId && listMusicCurrent.length) {
      const song = listMusicCurrent.find((item) => item.id === curSongId);
      song && dispatch(actionMusic.setMusicControl(song));
    }
  }, [curSongId, listMusicCurrent, dispatch]);

  const handleOpenControl = (e) => {
    dispatch(actions.isSideBarMusicMobile(true));
  };
  return (
    isControlMusicMobile && (
      <div className={cx("wrapper", animation)}>
        <Background />

        {isSideBarMusicMobile && <SideBarMobile />}

        <div className={cx("inner")}>
          <span
            className={cx("btn_close_control")}
            onClick={() => handleCloseModalControl(700)}
          >
            <MdKeyboardDoubleArrowDown />
          </span>

          <div className={cx("title_song_section")}>
            <figure
              className={cx("song_img", isPlaying ? "spinThumb" : "stopThumb")}
            >
              <img src={currentSong.avatar} alt="a" />
            </figure>

            <div className={cx("title_main")}>
              <span className={cx("name_song")}>{currentSong?.name}</span>
              <span className={cx("name_singer")}>
                {currentSong?.nameArtistSong}
              </span>
            </div>
          </div>

          <div className={cx("controls_main")}>
            <div
              id="a"
              className="tw-w-[40%] tw-flex-auto tw-flex tw-items-center tw-justify-center tw-gap-1 tw-flex-col tw-select-none"
              style={{ height: "30px" }}
            >
            
              <ControlCenter isControlMobile={true} />

              <div
                className="tw-flex tw-w-3/4 tw-justify-between tw-text-white "
                style={{ marginTop: "30px" }}
              >
                <span className="tw-cursor-pointer" title="Icon 1">
                  <FaRegShareFromSquare size={30} />
                </span>

                <span className="tw-cursor-pointer" title="Icon 3">
                  <GoComment size={30} />
                </span>

                <span className="tw-cursor-pointer" title="Icon 2">
                  <GoHeart size={30} />
                </span>

                <span
                  className="tw-cursor-pointer"
                  title="Icon 3"
                  onClick={(e) => handleOpenControl(e)}
                >
                  <PiPlaylist size={30} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  );
}

export default React.memo(ControlMobile);
