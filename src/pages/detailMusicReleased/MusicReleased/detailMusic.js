import LayoutDetail from "../../../components/layout/layoutDetail/layoutDetail";
import { memo, useEffect, useState } from "react";
import style from "../../assert/Style.module.scss";
import { useParams, useLocation } from "react-router-dom";
import CommentSection from "./CommentSection";
import { getUserInfoFromCookie } from "../../../../src/ultis/authUntil";
import {
  fetchDetailsSongs,
  fetchMusicByAlbum,
  fetchMusicByPlaylist,
  fetchRecommendUser,
} from "../../../service/api/apiService";
import { createPortal } from "react-dom";

function DetailMusic() {
  const userInfo = getUserInfoFromCookie();
  const { id, type } = useParams();
  const [data, setData] = useState();
  const [isAlbum, setIsAlbum] = useState(false);
  const location = useLocation();
  const [isPlaylist, setPlaylist] = useState(false);
  const [recomed, setRecomed] = useState();
  const [isLyricsOpen, setIsLyricsOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const pathFirstSegment = location.pathname.split("/")[1];
        let dataDetail;

        if (pathFirstSegment === "playlist") {
          // Playlist không có type
          dataDetail = await fetchMusicByPlaylist(id);
          const dataRecoment = await fetchRecommendUser();
          setRecomed(dataRecoment);
          setPlaylist(true);
          setIsAlbum(false);
        } else if (type === "album") {
          // Album có type
          dataDetail = await fetchMusicByAlbum(id);
          setIsAlbum(true);
          setPlaylist(false);
        } else if (type === "single") {
          dataDetail = await fetchDetailsSongs(id);
          if (dataDetail.message === "Album") {
            setIsAlbum(true);
          } else {
            setIsAlbum(false);
          }
          setPlaylist(false);
        }

        setData(dataDetail?.data || []);
      } catch (error) {
        console.error("Failed to fetch music detail:", error);
      }
    };

    fetchData();
  }, [id, type, location.pathname]);

  const LyricsModal = ({ isOpen, onClose, lyrics }) => {
    if (!isOpen) return null;

    return createPortal(
      <div
        className="tw-fixed tw-inset-0 tw-bg-black/40 tw-z-50 tw-flex tw-items-center tw-justify-center"
        onClick={onClose}
      >
        <div
          className="tw-bg-white/10 tw-backdrop-blur-lg tw-p-6 tw-rounded-xl tw-w-full tw-max-w-lg
             tw-border tw-border-white/20 
             tw-shadow-[0_0_20px_rgba(100,180,255,0.2)] 
             tw-transition-shadow tw-duration-300 tw-ease-in-out"
          onClick={(e) => e.stopPropagation()}
        >
          <h2 className="tw-text-2xl tw-text-white tw-font-bold tw-mb-2">LỜI BÀI HÁT</h2>
          <hr className="tw-border-t tw-border-white/30 tw-mb-4" />
          <div className="tw-whitespace-pre-line tw-text-gray-100 tw-font-sans tw-leading-relaxed 
                tw-max-h-80 tw-overflow-y-auto tw-overflow-x-hidden 
                tw-border tw-border-white/10 tw-rounded tw-p-3 tw-mb-6 bg-white/5">
            {data.lyrics ? lyrics : "Lời bài hát chưa được cập nhật..."}
          </div>

          <div className="tw-flex tw-justify-end">
            <button
              onClick={onClose}
              className="tw-bg-white/20 tw-text-white tw-px-4 tw-py-2 tw-rounded-md hover:tw-bg-white/30 transition"
            >
              Đóng
            </button>
          </div>
        </div>




      </div>,
      document.body
    );
  };

  return (
    <div className={`mt-3 ${style.container_custom}`}>
      {data && (
        <div>
          <LayoutDetail
            data={data}
            single={true}
            isAlbum={isAlbum}
            isPlaylist={isPlaylist}
            recomed={recomed}
          />

          {/* Nút mở modal */}
          <div className="mt-4">
            <button
              onClick={() => setIsLyricsOpen(true)}
              className="px-4 py-2 rounded-xl shadow text-white transition"
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(200,200,200,0.5)"  // viền xám nhạt
              }}
            >
              Xem lời bài hát
            </button>
          </div>

          <CommentSection songId={id} userId={userInfo ? userInfo.id : null} />

          {/* Modal Lời bài hát */}
          <LyricsModal
            isOpen={isLyricsOpen}
            onClose={() => setIsLyricsOpen(false)}
            lyrics={data.lyrics}
          />
        </div>
      )}
    </div>
  );
}

export default memo(DetailMusic);
