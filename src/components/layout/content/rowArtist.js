import ArtistCard from "../../card/artistCard/artistCard";
import { useEffect, useState } from "react";
import "./rowArtist.css";
import RequestApi from "../../../service/requestAPI/requestAPI";

function RowArtist() {
  const [top5Artist, setTop5Artist] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await RequestApi({ pathParams: "/top5Creator" });
        setTop5Artist(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);
  return (
    <>
      <div className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 md:tw-grid-cols-3 lg:tw-grid-cols-5 tw-gap-8 tw-justify-items-center">
        {top5Artist && top5Artist.length > 0 ? (
          top5Artist.map((item, index) => (
            <ArtistCard
              key={index}
              id={item.id}
              avatar={item.avatar}
              fullName={item.fullName}
              countSong={item.country}
              biography={item.biography}
              index={index}
            />
          ))
        ) : (
          <p>Không có ca sĩ</p>
        )}
      </div>
    </>
  );
}

export default RowArtist;
