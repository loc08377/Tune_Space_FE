import "./shortCard.css";

function ShortCard({ data }) {
  return (
    <div className="card_custom">
      <div className="album_container">
        <img
          src={data.image}
          alt="Whiplash EP Album Cover"
          className="album_cover"
        />
        <div className="info">
          <h1 className="album_title">{data.artist}</h1>
          <p className="artist_name">{data.title}</p>
        </div>
      </div>
    </div>
    
  );
}

export default ShortCard;
