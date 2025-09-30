import { useEffect, useState } from "react";
import MusicCarouuselLayout from "../../components/layout/musicCarouselLayout/musicCarouselLayout";
import Rows from "../../components/layout/content/rows";
import ComponentLayout from "../../components/layout/componentLayout/conponentLayout";
import { ButtonDetail } from "../../components/ui/button/button.js";
import CardContent from "../../components/layout/content/cardContent";
import RowArtist from "../../components/layout/content/rowArtist.js";
import {
  fetchMusicNewReleased,
  fetchRecommendUser,
} from "../../service/api/apiService.js";
import RowAlbum from "../../components/layout/componentLayout/Ablum/rowAlbum.js";

function Home() {
  const [musicNewreLeased, setMusicNewreLeased] = useState();
  const [recommedUser, setRecommedUser] = useState();

  useEffect(() => {
    const fetData = async () => {
      const [newReleased, recommended] = await Promise.all([
        fetchMusicNewReleased(),
        fetchRecommendUser(),
      ]);
      setMusicNewreLeased(newReleased);
      setRecommedUser(recommended);
    };
    fetData();
  }, []);

  return (
    <div className="container-fluid">
      <CardContent />

      <div className="mt-3">
        <ComponentLayout
          title={"BXH NHẠC MỚI"}
          content={<MusicCarouuselLayout />}
          button={<ButtonDetail link={"topSong"} />}
        />
      </div>

      {recommedUser && (
        <ComponentLayout
          title={"GỢI Ý CHO BẠN"}
          content={<Rows data={recommedUser} />}
        />
      )}

      {musicNewreLeased && (
        <div className="mt-5">
          <ComponentLayout
            title={"NHẠC MỚI PHÁT HÀNH"}
            content={<Rows data={musicNewreLeased} />}
            button={<ButtonDetail link={"listlMusicReleased"} />}
          />
        </div>
      )}

      <div className="mt-5">
        <ComponentLayout title="ALBUM HOT" content={<RowAlbum />} />
      </div>

      <div className="mt-5 mb-5">
        <ComponentLayout title={"Top nhà sáng tạo nội dung"} content={<RowArtist />} />
      </div>
    </div>
  );
}

export default Home;
