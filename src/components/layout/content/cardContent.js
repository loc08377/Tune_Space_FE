import { useEffect, useState } from "react";
import { LeftSection } from "./MusicShowcase/leftSection";
import { SongList } from "./MusicShowcase/songList";
import { fetTop5MusicNew } from "../../../service/api/apiService";
import { useSelector } from "react-redux";

function CardContent() {
  const [data, setData] = useState([]);

  // đây nữa
  useEffect(() => {
    async function fetchSongs() {
      try {
        const data = await fetTop5MusicNew();
        setData(data);
      } catch (err) {
        console.error("Lỗi gọi API:", err);
      }
    }
    fetchSongs();
  }, []);

  return (
    <div className="container">
      <div className="tw-flex tw-flex-col md:tw-grid md:tw-grid-cols-12 tw-gap-6">
        <LeftSection data={data}  />
        <SongList data={data} />
      </div>
    </div>
  );
}

export default CardContent;
