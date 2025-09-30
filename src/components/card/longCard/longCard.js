import "../longCard/longCard.css";
import TippyCardMenu from "../../../layouts/Tippy/TippyCardMenu";

function LongCard({
  nameSong,
  nameArtist,
  image,
  onClickDetailMusic,
  transFrom,
  songId,
  vipSong,
  handleClickItemMusic,
}) {
  return (
    <div
      className={`tw-d-flex tw-align-items-center seller-card tw-justify-between tw-text-white ${vipSong ? "premium-song" : ""
        }`}
    >
      <div className="tw-flex tw-gap-3 tw-items-center">
        <img
          className={`${transFrom}`}
          src={image}
          onClick={handleClickItemMusic}
          alt="avatar"
          loading="lazy"
        />
        <div className="tw-flex tw-justify-between tw-flex-col md:tw-flex-row">
          <div>
            <div className="tw-flex tw-items-center tw-gap-2">
              <p
                onClick={onClickDetailMusic}
                className="tw-font-medium tw-mb-0 hover:tw-underline tw-transition tw-duration-200 tw-cursor-pointer"
              >
                {nameSong}
              </p>
              {vipSong && (
                <span className="premium-text tw-inline-block tw-bg-yellow-400 tw-text-purple-800 tw-text-xs tw-font-semibold tw-px-2 tw-py-0.5 tw-rounded">
                  PREMIUM
                </span>
              )}
            </div>

            <p className="eth-value tw-mb-0 tw-opacity-60">{nameArtist}</p>
          </div>
        </div>
      </div>

      <TippyCardMenu
        classIcon={"icon-container"}
        songId={songId}
        songInfo={{
          image,
          title: nameSong,
          id: songId,
          likes: "701K",
          views: "25.6M",
        }}

      />
    </div>
  );
}

export default LongCard;
