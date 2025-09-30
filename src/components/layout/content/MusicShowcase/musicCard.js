
export function MusicCard({ song, active, onSelect }) {
  return (
    <div
      className={`tw-cursor-pointer tw-transition tw-rounded-2xl tw-bg-card-dark tw-px-2 tw-py-1 tw-flex tw-items-center tw-gap-4 tw-border-2 tw-border-purple-500 ${active ? "active" : ""} glow-card pulse`}

      onClick={() => onSelect(song.id)}
    >
      <img
        src={song.avatar}
        alt={song.title}
        className="tw-w-12 tw-h-12 md:tw-w-14 md:tw-h-14 tw-rounded-lg tw-object-cover"
      />
      <div className="tw-flex-1 tw-flex tw-flex-col tw-justify-center tw-gap-[2px]">
        <p className="tw-font-semibold tw-text-white tw-text-sm md:tw-text-base tw-leading-none tw-m-0">
          {song.name}
        </p>
        <p className="tw-text-xs md:tw-text-sm tw-text-gray-300 tw-leading-none tw-m-0">
          {song.nameArtistSong}
        </p>
      </div>
      <span className="tw-text-xs md:tw-text-sm tw-text-gray-200">
        {song.duration}
      </span>
    </div>
  );
}
// đây nữa

export default MusicCard;