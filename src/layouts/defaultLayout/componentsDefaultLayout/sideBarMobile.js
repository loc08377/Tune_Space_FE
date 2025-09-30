import classNames from "classnames/bind";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as action from "../../../store/actions/actionsHome";
import styles from "./SideBarMobile.module.scss";
import Icons from "../../../ultis/icons";
import styled from "styled-components";
import SongListBlock from "../../../components/SongListBlock/songListBlock";
import {
  fetchHistory,
  fetchRecommendPlaylist,
} from "../../../service/api/apiService";
import { getCookie } from "../../../ultis/authUntil";
import { useNavigate } from "react-router-dom";
import { useChangeMusic } from "../../../hooks/useChangeMusic";

import * as actions from "../../../store/actions/actionsMusic";

const { MdAlarm } = Icons;

const cx = classNames.bind(styles);

function SidebarMobile() {
  const [activeTab, setActiveTab] = useState("playlist");
  const [playlist, setPlaylist] = useState();
  const [history, setHistory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [RecommendPlaylist, setRecommendPlaylist] = useState();
  const { changeSong, updateListMusicCurrent } = useChangeMusic();

  const {
    curSongId,
    shuffle,
    listMusicCurrent,
    listRecommedPlaylist,
    autoPlay,
  } = useSelector((state) => state.music);

  const token = getCookie("token");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (activeTab === "history") {
          const history = await fetchHistory();
          const ids = history.map((song) => song.id);
          const recommend = await fetchRecommendPlaylist(ids);
          setRecommendPlaylist(recommend);
          setHistory(history);
          setPlaylist(null);
        } else {
          setPlaylist(listMusicCurrent);
          if (autoPlay) {
            setRecommendPlaylist(listRecommedPlaylist);
          } else {
            setRecommendPlaylist([]);
          }
          setHistory(null);
        }
      } catch (error) {
        console.error("Lỗi khi lấy dữ liệu:", error);
        setPlaylist(null);
        setHistory(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [activeTab, listMusicCurrent, shuffle, listRecommedPlaylist, autoPlay]);

  const itemRefs = useRef({});

  useEffect(() => {
    if (itemRefs.current[curSongId]) {
      itemRefs.current[curSongId].scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [curSongId]);

  const handleClickItemMusic = (song, check) => {
    updateListMusicCurrent(check ? history : playlist);
    changeSong(song.id);
  };

  const handleClickItemMusicRecommend = (song) => {
    dispatch(actions.setCurSongId(song.id));
    dispatch(actions.deteleItemRecommedPlaylistCurrent(song.id));
    dispatch(actions.addListMusicCurrent(song));
    dispatch(actions.addListIdMusicCurrent(song.id));
  };

  const toggle = () => {
    dispatch(actions.autoPlay(!autoPlay));
  };

  const handleLogin = () => {
    navigate(`/login`);
  };

  const dispatch = useDispatch();

  const [animation, setAnimation] = useState("on");

  const { currentSong } = useSelector((state) => state.music);

  const handleCloseModalControl = async (ms) => {
    setAnimation("off");
    await new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
    dispatch(action.isSideBarMusicMobile(false));
    setAnimation("on");
  };

  const Background = styled.div`
    position: absolute;
    inset: 0;
    filter: blur(40px);
    objec-fit: cover;
    background: url(${currentSong?.avatar}) center center/cover no-repeat;
    z-index: -1;
  `;

  return (
    <div className={cx("wrapper", animation)}>
      <Background />
      <div className="tw-shadow-lg tw-bg-gray-600/[0.5] tw-backdrop-blur-xxl">
        <div className="tw-p-4 tw-h-full tw-overflow-y-auto">
          <div className="tw-flex tw-flex-col tw-text-xs tw-w-full">
            <div className=" tw-flex-none tw-gap-8 tw-flex tw-justify-between tw-items-center">
              <div className="tw-flex tw-flex-auto tw-justify-center bg_sider_bar_right-content tw-rounded-l-full tw-rounded-r-full tw-py-[6px] tw-px-[6px] tw-cursor-pointer">
                <span
                  className={`tw-py-[5px] tw-px-[5px] tw-flex-1 tw-flex tw-justify-center tw-rounded-l-full tw-rounded-r-full tw-items-center tw-select-none ${
                    activeTab === "playlist"
                      ? "bg_sider_bar_right-content-active"
                      : ""
                  }`}
                  onClick={() => setActiveTab("playlist")}
                >
                  Danh sách phát
                </span>
                <span
                  className={`tw-py-[5px] tw-flex-1 tw-flex tw-justify-center tw-rounded-l-full tw-rounded-r-full tw-items-center tw-select-none ${
                    activeTab === "history"
                      ? "bg_sider_bar_right-content-active"
                      : ""
                  }`}
                  onClick={() => setActiveTab("history")}
                >
                  Nghe gần đây
                </span>
              </div>
              <span className="tw-w-9 tw-h-9 tw-flex tw-items-center tw-justify-center tw-bg-slate-500 tw-rounded-full tw-cursor-pointer">
                <MdAlarm size={20} />
              </span>
            </div>

            <div className="rounded-lg dark:bg-gray-800">
              {loading ? (
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Đang tải dữ liệu...
                </p>
              ) : (
                <>
                  {activeTab === "playlist" && playlist?.length > 0 && (
                    <div className="tw-overflow-y-auto tw-opacity-100 tw-mt-2 tw-max-h-[430px]">
                      <SongListBlock
                        title="Danh sách phát"
                        subtitle="Cảm nhận giai điệu của bài hát"
                        items={playlist}
                        currentSongId={curSongId}
                        onItemClick={(song) => handleClickItemMusic(song, 0)}
                      />

                      <div className="tw-flex tw-flex-col tw-text-white tw-pt-[15px] tw-px-2 tw-pb-[3px]">
                        <div className="tw-flex tw-items-center tw-justify-between tw-w-full tw-max-w-xs tw-text-white">
                          <div className="tw-flex tw-flex-col">
                            <span className="tw-text-sm tw-font-bold text-color-siderBarRight">
                              Tự động phát
                            </span>
                            <span className="tw-opacity-70 tw-text-xs text-color-siderBarRight">
                              Danh sách bài hát gợi ý
                            </span>
                          </div>

                          <div
                            onClick={toggle}
                            className={`tw-w-8 tw-h-4 tw-flex tw-items-center tw-p-[2px] tw-rounded-full tw-cursor-pointer tw-transition-colors ${
                              autoPlay ? "tw-bg-blue-400" : "tw-bg-gray-300"
                            }`}
                          >
                            <div
                              className={`tw-w-2.5 tw-h-2.5 tw-rounded-full tw-bg-white tw-shadow-md tw-transform tw-transition-transform 
                                ${
                                  autoPlay
                                    ? "tw-translate-x-4"
                                    : "tw-translate-x-0"
                                }`}
                            ></div>
                          </div>
                        </div>
                      </div>
                      {RecommendPlaylist?.length > 0 && (
                        <SongListBlock
                          title=""
                          subtitle=""
                          items={RecommendPlaylist}
                          currentSongId={curSongId}
                          onItemClick={(song) =>
                            handleClickItemMusicRecommend(song)
                          }
                        />
                      )}
                    </div>
                  )}

                  {activeTab === "history" && history?.length > 0 && (
                    <div className="tw-overflow-hidden tw-opacity-100 tw-mt-2">
                      <SongListBlock
                        title="Danh sách phát"
                        subtitle="Từ #danh sách nghe gần đây"
                        items={history}
                        currentSongId={curSongId}
                        onItemClick={(song) => handleClickItemMusic(song, 0)}
                      />
                      {RecommendPlaylist?.length > 0 && (
                        <div className="tw-flex tw-flex-col tw-text-white tw-pt-[15px] tw-px-2 tw-pb-[3px]">
                          <div className="tw-flex tw-items-center tw-justify-between tw-w-full tw-max-w-xs tw-text-white">
                            <div className="tw-flex tw-flex-col">
                              <span className="tw-text-sm tw-font-bold text-color-siderBarRight">
                                Tự động phát
                              </span>
                              <span className="tw-opacity-70 tw-text-xs text-color-siderBarRight">
                                Danh sách bài hát gợi ý
                              </span>
                            </div>

                            <div
                              onClick={toggle}
                              className={`tw-w-8 tw-h-4 tw-flex tw-items-center tw-p-[2px] tw-rounded-full tw-cursor-pointer tw-transition-colors ${
                                autoPlay ? "tw-bg-blue-400" : "tw-bg-gray-300"
                              }`}
                            >
                              <div
                                className={`tw-w-2.5 tw-h-2.5 tw-rounded-full tw-bg-white tw-shadow-md tw-transform tw-transition-transform 
                                ${
                                  autoPlay
                                    ? "tw-translate-x-4"
                                    : "tw-translate-x-0"
                                }`}
                              ></div>
                            </div>
                          </div>
                          <SongListBlock
                            title=""
                            subtitle=""
                            items={RecommendPlaylist}
                            currentSongId={curSongId}
                            onItemClick={(song) =>
                              handleClickItemMusic(song, 0)
                            }
                          />
                        </div>
                      )}
                    </div>
                  )}
                  {activeTab === "history" &&
                    (!history || history.length === 0) && (
                      <div className=" tw-h-100 tw-flex tw-flex-col tw-items-center tw-justify-center tw-text-center tw-p-6  tw-mt-4 tw-space-y-3">
                        {token === null ? (
                          <>
                            <p className="tw-text-white tw-font-bold tw-uppercase tw-text-sm">
                              ĐĂNG NHẬP ĐỂ BẮT ĐẦU HÀNH TRÌNH ÂM NHẠC
                            </p>
                            <button
                              onClick={handleLogin}
                              className="tw-bg-blue-500 hover:tw-bg-blue-600 tw-text-white tw-text-sm tw-px-4 tw-py-2 tw-rounded-lg tw-font-semibold tw-uppercase tw-transition-all"
                            >
                              Đăng nhập ngay
                            </button>
                          </>
                        ) : (
                          <div className="tw-h-100">
                            <p className="tw-text-white tw-font-bold tw-uppercase tw-text-sm">
                              BẠN CHƯA NGHE BÀI NÀO GẦN ĐÂY
                            </p>
                            <p className="tw-text-gray-400 tw-text-xs">
                              Hãy khám phá âm nhạc và quay lại đây nhé!
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div
        className={cx("fixed_cancel")}
        onClick={() => handleCloseModalControl(700)}
      >
        Hủy
      </div>
    </div>
  );
}

export default React.memo(SidebarMobile);
