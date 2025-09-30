import { useEffect, useState } from "react";
import { getUserInfoFromCookie } from "../../../../../ultis/authUntil";
import RequestApi from "../../../../../service/requestAPI/requestAPI";
import './customAvatar.scss'
function SingerInProfile() {

    const [artistData, setArtistData] = useState([])
    const userInfo = getUserInfoFromCookie();

    const fetchPersonalizedArtists = async () => {
        try {
            const response = await RequestApi({
                pathParams: `/artist/personalized/${userInfo.id}`,
                methodParams: 'GET'
            })
            if (response && response.data != null) {
                setArtistData(response.data);
            } else {
                setArtistData([]);
            }
        } catch (error) {
            console.error("Lỗi khi lấy danh sách nghe sir:", error);
        }
    }

    useEffect(() => {
        fetchPersonalizedArtists();
    }, []);

    const convertArtist = artistData.map(artist => ({
        id: artist.id,
        fullName: artist.fullName,
        avatar: artist.avatar,
        country: artist.country,
        biography: artist.biography,
        status: artist.status,
        following: artist.following
    }))

    return (
        <div className="container__personal--wrapper-item active singer-in-profile">
            <div className="container__personal--control">
                <div className="personal__title--left">
                    <span>Bạn Có Thể Biết</span> <i class="fas fa-chevron-right" ></i>
                </div>
                <div className="personal__title--right">
                    <div className="playlist__popular--arrow singer-personal">
                        <i class="fas fa-arrow-left me-2"></i>
                        <i class="fas fa-arrow-right"></i>
                    </div>
                </div>
            </div>

            <div className="song-side__playlist--carousel singer">
                {convertArtist.map((item, index) => (
                    <div className="zing-choice-card" key={index}>
                        <div className="zing-frame">
                            <img className="zing-avatar" src={item.avatar} alt={item.fullName} />

                            <div className="zing-border"></div>

                            <h3 className="zing-name">{item.fullName}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default SingerInProfile;
