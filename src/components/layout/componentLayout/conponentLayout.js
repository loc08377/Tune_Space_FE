import { useEffect, useState } from "react";
import Icons from "../../../ultis/icons";
import NewPlaylistModal from "../../accounts/profileUser/component/playList/newPlaylistModal";
import style from "./conponentLayout.module.scss";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
const { CiCirclePlus } = Icons;

function ComponentLayout({
  title,
  content,
  button,
  checkLibrary,
  detailArtist,
}) {
  const [showModal, setShowModal] = useState(false);
  const [playlistName, setPlaylistName] = useState("");

  useEffect(() => {
    document.body.style.overflow = showModal ? "hidden" : "auto";
  }, [showModal]);

  return (
    <div>
      <div className={style.container_layoutTop_custom}>
        <div
          className={`${detailArtist ? "" : "d-flex justify-content-between"} `}
        >
          <div className={`${detailArtist ? "" : "d-flex"} `}>
            <h5 className={style.title}>{title}</h5>
            {checkLibrary && (
              <CiCirclePlus
                onClick={() => setShowModal(true)}
                size={40}
                className="tw-ml-1 tw-cursor-pointer tw-transition-colors tw-duration-200 hover:tw-text-blue-600"
              />
            )}
          </div>
          <div>{button}</div>
        </div>
      </div>
      <div>{content}</div>

      <NewPlaylistModal
        ComponentLayout={true}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        playlistName={playlistName}
        setPlaylistName={setPlaylistName}
      />
    </div>
  );
}

export default ComponentLayout;
