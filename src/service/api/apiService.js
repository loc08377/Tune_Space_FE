import RequestApi from "../requestAPI/requestAPI";
import { getCookie } from "../../ultis/authUntil";
import { jwtDecode } from "jwt-decode";
import { v4 as uuidv4 } from "uuid";

export const getOrCreateAnonymousId = () => {
  const key = "anonymousId";
  let id = localStorage.getItem(key);
  if (!id) {
    if (crypto && crypto.randomUUID) {
      id = crypto.randomUUID();
    } else {
      id = uuidv4();
    }
    localStorage.setItem(key, id);
  }
  return id;
};

export const fetchAudioUrl = async (songId) => {
  try {
    const token = getCookie("token");
    const headersParams = {};

    if (token) {
      const decode = jwtDecode(token);
      headersParams["userID"] = decode.id;
    } else {
      headersParams["anonymousID"] = getOrCreateAnonymousId();
    }

    const response = await RequestApi({
      methodParams: "GET",
      pathParams: "/streaming",
      headersParams,
      queryParams: { songId },
    });

    return response.data;
  } catch (error) {
    console.error("Lỗi khi gọi API stream:", error);
    return null;
  }
};

export const fetchPlaylist = async () => {
  const token = getCookie("token");
  try {
    if (!token) return;
    const response = await RequestApi({
      pathParams: `/playlist`,
      queryParams: { page: 0, size: 8 },
    });
    return response;
  } catch (error) {
    console.error("Lỗi khi gọi API playlist:", error);
    return null;
  }
};

export const fetchHistory = async () => {
  const token = getCookie("token");
  try {
    if (!token) return;
    const response = await RequestApi({
      pathParams: `/historyUser`,
    });

    return response.data;
  } catch (error) {
    console.error("Lỗi khi gọi API history:", error);
    return null;
  }
};

export const fetchRecommendPlaylist = async (ids) => {
  try {
    const response = await RequestApi({
      pathParams: `/recommendByPlaylist?ids=${ids}`,
    });

    return response.data;
  } catch (error) {
    console.error("Lỗi khi gọi API RecommendPlaylist:", error);
    return null;
  }
};

export const fetchRecommendUser = async () => {
  try {
    const response = await RequestApi({
      pathParams: `/recommendUser`,
    });
    return response.data;
  } catch (error) {
    console.error("Lỗi khi gọi API RecommendUser:", error);
    return null;
  }
};

export const fetchMusicNewReleased = async (params = {}) => {
  try {
    const response = await RequestApi({
      pathParams: `/musicNewReleased`,
      queryParams: params,
    });
    return response.data;
  } catch (error) {
    console.error("Lỗi khi gọi API MusicNewReleased:", error);
    return null;
  }
};

export const fetchDetailsSongs = async (songId) => {
  try {
    const response = await RequestApi({
      pathParams: `/songs/${songId}`,
    });

    return response;
  } catch (error) {
    console.error("Lỗi khi gọi API Details:", error);
    return null;
  }
};

export const fetchListMusicCurrent = async (listMusicCurrent) => {
  try {
    const response = await RequestApi({
      pathParams: `/listSongs/${listMusicCurrent}`,
    });
    return response.data;
  } catch (error) {
    console.error("Lỗi khi gọi API MusicNewReleased:", error);
    return null;
  }
};

export const fetchMusicByAlbum = async (idAlbum) => {
  try {
    const response = await RequestApi({
      pathParams: `/album/${idAlbum}`,
    });

    console.log("aa");
    return response;
  } catch (error) {
    console.error("Lỗi khi gọi API RecommendUser:", error);
    return null;
  }
};

export const fetchTop100Music = async () => {
  try {
    const response = await RequestApi({
      pathParams: `top100MusicMonth`,
    });

    return response.data;
  } catch (error) {
    console.error("Lỗi khi gọi API RecommendUser:", error);
    return null;
  }
};

export const fetchFavoriteUser = async () => {
  const token = getCookie("token");
  try {
    if (!token) return;
    const response = await RequestApi({
      pathParams: `user/favorite`,
    });
    return response.data;
  } catch (error) {
    console.error("Lỗi khi gọi API RecommendUser:", error);
    return null;
  }
};

export const fetTop5MusicNew = async () => {
  try {
    const response = await RequestApi({
      pathParams: `top5new`,
    });

    return response.data;
  } catch (error) {
    console.error("Lỗi khi gọi API RecommendUser:", error);
    return null;
  }
};

export const fetchMusicByPlaylist = async (idPlaylist) => {
  try {
    const response = await RequestApi({
      pathParams: `/playlist/${idPlaylist}`,
    });


    console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", response);
    
    return response;
  } catch (error) {
    console.error("Lỗi khi gọi API RecommendUser:", error);
    return null;
  }
};

export const fetchPlaylistItemByMusic = async (idSong) => {
  try {
    const response = await RequestApi({
      pathParams: `/user/getPlayListItem/${idSong}`,
    });

    return response.data;
  } catch (error) {
    console.error("Lỗi khi gọi API RecommendUser:", error);
    return null;
  }
};

// Xóa 1 playlistItemId
export const deletePlaylistItems = async (ids) => {
  const response = await RequestApi({
      pathParams: `/user/playlistItem/delete`,
      methodParams: "post",
      dataParams: { 
        idPlaylistItems: [ids] 
      }, 
  });

  return response;
};


export const fetchPlaylistItemByMusicAndPlaylist = async (songId, playlistId) => {
  try {
    const response = await RequestApi({
      pathParams: `/user/getPlayListItemBySongAndPlaylist/${songId}/${playlistId}`,
    });
    return response.data; // trả về mảng PlaylistItemResponse
  } catch (error) {
    console.error("Lỗi khi lấy PlaylistItem:", error);
    return [];
  }
};


