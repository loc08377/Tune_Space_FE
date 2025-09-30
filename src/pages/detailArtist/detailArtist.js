import RequestApi from "../../service/requestAPI/requestAPI";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./detail.css";
import ComponentLayout from "../../components/layout/componentLayout/conponentLayout";
import SongList from "../../components/SongList/songList.js";
import { toast } from "react-toastify";
import AlbumCard from "../../components/layout/componentLayout/Ablum/albumCart.js";
import { useSelector } from "react-redux";
import { useChangeMusic } from "../../hooks/useChangeMusic.js";
import SongListArtist from "./songListArtist.js";

function DetailArtist() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const { curSongId, isPlaying } = useSelector((state) => state.music);
  
  const { id } = useParams();
  const [dataCreator, setDataCreator] = useState([]);
  const [checkFollow, setCheckFollow] = useState(false);

  useEffect(() => {
    const getArtistsById = async () => {
      try {
        const response = await RequestApi({
          pathParams: `/getCreatorById/${id}`,
        });
        if (response.data != null) {
          setDataCreator(response.data);
        }
      } catch (error) {
        console.log(error);
      }
    };

    const checkFollow = async (id) => {
      try {
        const response = await RequestApi({
          pathParams: `/api/checkFollow/${id}`,
        });
        if (response.data != null) {
          setCheckFollow(response.data);
        }
      } catch (error) {
        console.log(error);
      }
    };

    getArtistsById();

    checkFollow(id);
  }, [id]);

  const onClickFollow = async (idCreator) => {
    try {
      const follow = await RequestApi({
        pathParams: `/api/follow/${idCreator}`,
        methodParams: "POST",
      });

      if (follow.status === 0) {
        toast.success(follow.message);
        setCheckFollow((prev) => !prev);
      }
    } catch (error) {
      console.error("Error adding song to playlist:", error);
    }
  };

  const navigate = useNavigate();

  const handlDetailsAlbum = (idAlbum) => {
    navigate(`/album/${idAlbum}/album`);
  };
  const { changeSong, updateListMusicCurrent } = useChangeMusic();
  const lastAlbumId = useRef(null);
  const currentList = useRef([]);
  const handlClickAlbum = (idAlbum) => {
    const fetchData = async () => {
      try {
        const response = await RequestApi({
          pathParams: `/album/${idAlbum}`,
        });

        updateListMusicCurrent(response.data.listSong);
        currentList.current = response.data.listSong;
        lastAlbumId.current = idAlbum;

        if (response.data.listSong.length > 0) {
          changeSong(response.data.listSong[0].id);
        }
      } catch (error) {
        console.error("Lỗi khi gọi API RecommendUser:", error);
      }
    };

    if (idAlbum === lastAlbumId.current && currentList.current.length > 0) {
      changeSong(currentList.current[0].id);
    } else {
      fetchData();
    }
  };
  return (
    <div className="container-fluid">
      <div className="artist-hero">
        <img
          className="artist-image"
          src={dataCreator?.creator?.avatar || " "}
          alt={`${dataCreator?.creator?.fullName || " "} performing on stage`}
        />
        <div className="artist-info">
          <h1 className="artist-name">
            {dataCreator?.creator?.fullName || " "}
          </h1>
          <div className="artist-stats">
            <span>Số lượng bài hát: {dataCreator?.numberOfSongs}</span>
            <span>•</span>
            <span>Số lượng Album: {dataCreator?.numberAlbums}</span>
          </div>
          <div className="artist-stats tw-mt-1">
            <span>Người theo dõi: {dataCreator?.numberFollows}</span>
          </div>
          <div className="artist-actions tw-mt-5 tw-z">
            <button
              onClick={() => onClickFollow(dataCreator?.creator?.id)}
              className="btn btn-secondary"
            >
              {checkFollow ? "UNFOLLOW" : "FOLLOW"}
            </button>
          </div>
        </div>
      </div>
      {dataCreator.songs && (
        <div className="mt-4 container-fluid">
          <div className="row">
            <div className="col-4">
              <ComponentLayout
                detailArtist={true}
                title={"Album NỔI BẬT"}
                content={
                  <>
                    <div className="row">
                      {dataCreator.albums.map((item, index) => (
                        <div className="col-6">
                          <AlbumCard
                            handlClickAlbum={(e) => {
                              e.stopPropagation();
                              handlClickAlbum(item.id);
                            }}
                            handlDetailAlbum={(e) => {
                              e.stopPropagation();
                              handlDetailsAlbum(item.id);
                            }}
                            key={item.id}
                            image={item.coverImage}
                            nameAlbum={item.name}
                            nameCreator={item.nameCreator}
                            isCurrentSongPlaying={
                              isPlaying && item.ids?.includes(curSongId)
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </>
                }
              />
            </div>
            <div className="col-8">
              <ComponentLayout
                title={"BÀI HÁT NỔI BẬT"}
                content={
                  <SongListArtist
                    dataSongs={dataCreator.songs}
                    history={true}
                  />
                }
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DetailArtist;
