// src/components/shared/SongMenu.jsx
import Tippy from "@tippyjs/react/headless";
import icons from "../../ultis/icons";
import RequestApi from "../../service/requestAPI/requestAPI";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import "../Tippy/Tippy.css";
import { getCookie } from "../../ultis/authUntil";

import ModalReport from "../defaultLayout/componentsDefaultLayout/modalReport";
import ModalShare from "../defaultLayout/componentsDefaultLayout/modalShare";
import { useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { fetchFavoriteUser } from "../../service/api/apiService";
import eventBus from "../../ultis/evnetBus";
import NewPlaylistModal from "../../components/accounts/profileUser/component/playList/newPlaylistModal";

const {
  GoPlusCircle,
  MdChevronRight,
  PiPlaylistLight,
  AiOutlineEllipsis,
  CiShare2,
  MdReportGmailerrorred,
  GoHeart,
  GoHeartFill,
  CiCirclePlus,
} = icons;

function TippyCardMenu({ songId, songInfo, onReport, classIcon, addPlayList }) {
  const { playList } = useSelector((state) => state.playList);
  const { id } = useParams();
  const location = useLocation();
  const [showModal, setShowModal] = useState(false);
  const [playlistName, setPlaylistName] = useState("");

  const [subMenuItems, setSubMenuItems] = useState([]);

  const [favoriteIds, setFavoriteIds] = useState([]);

  const [showReportModal, setShowReportModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const navigate = useNavigate();

  const [visible, setVisible] = useState(false);
  const token = getCookie("token");

  useEffect(() => {
    document.body.style.overflow = showModal ? "hidden" : "auto";
  }, [showModal]);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(false);
    };
    window.addEventListener("scroll", handleScroll, true);
    return () => {
      window.removeEventListener("scroll", handleScroll, true);
    };
  }, []);

  const handlMenu = () => {
    const fetdata = async () => {
      const myFavorite = await fetchFavoriteUser();
      const ids = myFavorite.map((item) => item.id) || [];
      setFavoriteIds(ids);
    };

    if (token) {
      fetdata();
    }
    setSubMenuItems(playList);
  };

  const handleLogin = () => {
    navigate(`/login`);
  };

  const handleAddToPlaylist = async (idPlaylist) => {
    try {
      let playlistId = idPlaylist;

      if (location.pathname.startsWith("/playlist/")) {
        playlistId = id;
      }

      await RequestApi({
        pathParams: `/user/addPlaylistItem`,
        methodParams: "POST",
        dataParams: {
          playlistId,
          songId,
        },
      });

      if (location.pathname.startsWith("/playlist/")) {
        eventBus.dispatchEvent(new Event("playlist-updated"));
      }
      toast.success("Bài hát đã được thêm vào playlist!");
    } catch (error) {
      console.error("Error adding song to playlist:", error);
    }
  };

  const handleAddToFavorite = async (id) => {
    try {
      const postFavriote = await RequestApi({
        pathParams: `user/favorite/save/${id}`,
        methodParams: "POST",
      });

      if (postFavriote.status === 0) {
        toast.success("Bài hát đã được thêm vào danh sách yêu thích");
      }
    } catch (error) {
      console.error("Error adding song to playlist:", error);
    }
  };

  const handlRemoveToFavorite = async (id) => {
    try {
      const postFavriote = await RequestApi({
        pathParams: `user/favorite/delete/${id}`,
        methodParams: "delete",
      });

      if (postFavriote.status === 0) {
        toast.success("Bài hát đã được xóa khỏi danh sách yêu thích");
      }
    } catch (error) {
      console.error("Error adding song to playlist:", error);
    }
  };

  const renderMenu = (attrs) => (
    <div
      onClick={(e) => e.stopPropagation()}
      className="tw-w-80 tw-bg-slate-800 tw-text-white tw-rounded-xl tw-p-4 tw-space-y-3 tw-font-sans"
      {...attrs}
    >
      <div className="tw-flex tw-items-center tw-space-x-3">
        <img
          src={songInfo.image}
          alt="Ảnh bìa"
          className="tw-w-12 tw-h-12 tw-rounded-md tw-object-cover"
        />
        <div>
          <h3 className="tw-text-sm tw-font-semibold tw-leading-tight">
            {songInfo.title}
          </h3>
          <div className="tw-text-xs tw-text-gray-300 tw-space-x-2">
            <span>
              <i className="bi bi-suit-heart-fill"></i> {songInfo.likes}
            </span>
            <span>
              <i className="bi bi-headphones"></i> {songInfo.views}
            </span>
          </div>
        </div>
      </div>

      {token === null ? (
        <>
          <hr />
          <div className="tw-rounded-lg tw-p-4 tw-flex tw-flex-col tw-items-center tw-text-center tw-space-y-2">
            <p className="tw-text-sm tw-text-white tw-font-semibold tw-uppercase">
              ĐĂNG NHẬP ĐỂ CÓ TRẢI NGHIỆM TUYỆT VỜI
            </p>
            <button
              onClick={handleLogin}
              className="tw-bg-blue-500 hover:tw-bg-blue-600 tw-text-white tw-text-sm tw-px-4 tw-py-2 tw-rounded-lg tw-font-bold tw-uppercase tw-transition duration-200"
            >
              ĐĂNG NHẬP NGAY
            </button>
          </div>
        </>
      ) : (
        <>
          <hr />
          <div className="tw-text-sm tw-space-y-2 me-0">
            <Tippy
              delay={[100, 500]}
              interactive={true}
              render={renderSubMenu}
              placement="right-start"
              zIndex={99999}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="hover:tw-bg-slate-700 tw-rounded-lg tw-py-1 tw-cursor-pointer tw-flex tw-items-center tw-justify-between"
              >
                <span className="d-flex tw-items-center tw-text-sm tw-p-1">
                  <GoPlusCircle size={23} className="me-2" />
                  Thêm vào playlist
                </span>
                <MdChevronRight size={25} />
              </div>
            </Tippy>

            {favoriteIds.includes(songInfo.id) ? (
              <div
                className="hover:tw-bg-slate-700 tw-rounded-lg tw-py-1 tw-cursor-pointer tw-flex tw-items-center tw-justify-between"
                onClick={(e) => {
                  e.stopPropagation();
                  handlRemoveToFavorite(songInfo.id);
                  setFavoriteIds(
                    favoriteIds.filter((id) => id !== songInfo.id)
                  );
                }}
              >
                <span className="d-flex tw-items-center tw-text-sm tw-p-1">
                  <GoHeartFill size={25} className="me-2 tw-text-red-600" />
                  Xóa khỏi danh sách yêu thích
                </span>
                <MdChevronRight size={25} />
              </div>
            ) : (
              <div
                className="hover:tw-bg-slate-700 tw-rounded-lg tw-py-1 tw-cursor-pointer tw-flex tw-items-center tw-justify-between"
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddToFavorite(songInfo.id);
                  setFavoriteIds([...favoriteIds, songInfo.id]);
                }}
              >
                <span className="d-flex tw-items-center tw-text-sm tw-p-1">
                  <GoHeart size={25} className="me-2" />
                  Thêm vào danh sách yêu thích
                </span>
                <MdChevronRight size={25} />
              </div>
            )}

            <div
              className="hover:tw-bg-slate-700 tw-rounded-lg tw-py-1 tw-cursor-pointer tw-flex tw-items-center tw-justify-between"
              onClick={(e) => {
                e.stopPropagation();
                setShowShareModal(true);
                setVisible(false);
              }}
            >
              <span className="d-flex tw-items-center tw-text-sm tw-p-1">
                <CiShare2 size={23} className="me-2" />
                Share bài hát
              </span>
              <MdChevronRight size={25} />
            </div>

            <div
              onClick={(e) => {
                e.stopPropagation();
                setShowReportModal(true);
                setVisible(false);
              }}
              className="hover:tw-bg-slate-700 tw-rounded-lg tw-py-1 tw-cursor-pointer tw-flex tw-items-center tw-justify-between"
            >
              <span className="d-flex tw-items-center tw-text-sm tw-p-1">
                <MdReportGmailerrorred size={23} className="me-2" />
                Báo cáo vi phạm
              </span>
              <MdChevronRight size={25} />
            </div>
          </div>
        </>
      )}
    </div>
  );

  const renderSubMenu = (attrs) => (
    <div
      className="tw-w-48 tw-bg-slate-700 tw-text-white tw-rounded-md tw-px-3 tw-py-1 tw-space-y-1 tw-text-sm"
      {...attrs}
    >
      <div
        className="d-flex tw-items-center hover:tw-bg-slate-600 tw-p-1 tw-cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          setShowModal(true);
        }}
      >
        <CiCirclePlus size={25} />
        <div className="tw-px-2 tw-py-1 tw-rounded tw-text-sm ms-1">
          Tạo playlist mới
        </div>
      </div>

      <hr />

      {subMenuItems.length > 0 ? (
        subMenuItems.map((item) => (
          <div
            className="d-flex tw-items-center hover:tw-bg-slate-600 tw-p-1"
            key={item.playlistId}
          >
            <PiPlaylistLight onClick={(e) => e.stopPropagation()} size={25} />
            <div
              className="tw-px-2 tw-py-1 tw-rounded tw-cursor-pointer tw-text-sm ms-1"
              onClick={(e) => {
                e.stopPropagation();
                handleAddToPlaylist(item.playlistId);
              }}
            >
              {item.playlistName}
            </div>
          </div>
        ))
      ) : (
        <div className="tw-text-gray-400 tw-italic tw-text-xs tw-px-2">
          Đang tải...
        </div>
      )}
    </div>
  );

  return (
    <>
      <Tippy
        visible={visible}
        delay={[100, 500]}
        placement="bottom-end"
        onClickOutside={() => setVisible(false)}
        render={renderMenu}
        appendTo={document.body}
        interactive={true}
      >
        <div className="group">
          <div
            className={`${classIcon}`}
            onClick={(e) => {
              e.stopPropagation();
              setVisible((prev) => !prev);
            }}
          >
            {addPlayList ? (
              <CiCirclePlus
                onClick={(e) => {
                  handleAddToPlaylist();
                }}
                size={40}
                className="tw-cursor-pointer tw-transition-colors tw-duration-200 hover:tw-text-blue-400"
              />
            ) : (
              <AiOutlineEllipsis
                size={30}
                className="icon-tippy ms-3 tw-cursor-pointer"
                onClick={handlMenu}
              />
            )}
          </div>
        </div>
      </Tippy>

      {showReportModal && (
        <ModalReport
          isOpen={true}
          onClose={(e) => {
            e.stopPropagation();
            setShowReportModal(false);
          }}
          songId={songId}
        />
      )}

      {showShareModal && (
        <ModalShare
          isOpen={true}
          onClose={(e) => {
            e.stopPropagation();
            setShowShareModal(false);
          }}
          songId={songId}
          nameSong={songInfo.title}
          image={songInfo.image}
          song={songInfo}
        />
      )}

      <NewPlaylistModal
        ComponentLayout={true}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        playlistName={playlistName}
        setPlaylistName={setPlaylistName}
      />
    </>
  );
}

export default TippyCardMenu;
