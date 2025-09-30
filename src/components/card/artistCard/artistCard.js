import { Link } from "react-router-dom";

import "./artistCard.css";

function ArtistCard({ avatar, fullName, id, biography, countSong, index }) {

  const nameArtistCSs = ` tw-transform ${index % 2 === 0 ? "-tw-translate-y-10" : "tw-translate-y-10"
    }`;

  return (
    <div className="tw-pt-10 tw-pb-10">
      <div className={nameArtistCSs}>
        <div className="music-card">
          <img src={avatar} alt="Hình ảnh" />
          <h5 className="title_name_artist">{fullName}</h5>
          <p>{countSong}</p>

          <Link to={`/detailCreator/${id}`} className="detail-link-loc">
            Chi tiết <span className="arrow-loc">→</span>
          </Link>

        </div>
      </div>
    </div>
  );
}

export default ArtistCard;
