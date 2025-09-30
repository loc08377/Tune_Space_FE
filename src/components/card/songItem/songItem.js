import { Link } from "react-router-dom";
import "./songItem.css";
import moment from "moment/moment";
import classNames from "classnames/bind";
import styles from "./songItem.module.scss";

import TippyCardMenu from "../../../layouts/Tippy/TippyCardMenu";
import Icons from "../../../ultis/icons";
import { useState } from "react";
const cx = classNames.bind(styles);

const { VscMusic, RiSubtractFill } = Icons;

function SongItem({
  songId,
  image,
  title,
  nameArtist,
  album,
  duration,
  onClick,
  isDeleteMode,
  isSelected,
  onCheckboxChange,
  check,
  className,
  library,
  addPlayList,
  index,
  isRankSong,
}) {
  const [isIconHover, setIsIconHover] = useState(false);

  const RankSong = () => {
    const numberRankClassName = `is-top-rank-${index + 1}`;
    return (
      <div className={cx("song_prefix")}>
        <span className={cx("number_title", numberRankClassName)}>
          {index + 1}
        </span>
        <span className={cx("song_title_rank")}>
          <RiSubtractFill />
        </span>
      </div>
    );
  };

  return (
    <div
      onClick={isDeleteMode ? null : onClick}
      className={`row song-item align-items-center select-none ${className}`}
      onMouseEnter={() => setIsIconHover(true)}
      onMouseLeave={() => setIsIconHover(false)}
    >
      <div className={`d-flex align-items-center ${check ? "col-8" : "col-6"}`}>
        {library && !addPlayList && (
          <span
            className="me-2 position-relative"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "20px",
              height: "20px",
            }}
          >
            {isSelected || isIconHover ? (
              <input
                className="form-check-input"
                type="checkbox"
                checked={isSelected}
                onChange={onCheckboxChange}
                onClick={(e) => e.stopPropagation()}
                style={{
                  width: "15px",
                  height: "15px",
                  cursor: "pointer",
                }}
              />
            ) : (
              <VscMusic size={20} />
            )}
          </span>
        )}

        {isRankSong && (
          <div className="me-3">
            <RankSong />
          </div>
        )}

        <img src={image} className="song-cover" alt="Hình ảnh" />
        <div>
          <div className="song-title text-color-song-item">{title}</div>
          <Link
            onClick={(e) => e.stopPropagation()}
            to="/aa"
            className="song-artist"
          >
            {nameArtist}
          </Link>
        </div>
      </div>
      {!check && (
        <div className="col-4 song-album">{album ? album : "Single"}</div>
      )}
      <div
        className={`song-duration text-end d-flex align-items-center justify-content-end ${
          check ? "col-4" : "col-2"
        }`}
      >
        <div className="duration-container">
          <span className="duration-text">
            {moment.utc(duration * 1000).format("mm:ss")}
          </span>

          <span>
            <TippyCardMenu
              classIcon={"duration-icon"}
              songId={songId}
              addPlayList={addPlayList}
              songInfo={{
                image,
                id: songId,
                title: title,
                likes: "701K",
                views: "25.6M",
              }}
            />
          </span>
        </div>
      </div>
    </div>
  );
}

export default SongItem;
