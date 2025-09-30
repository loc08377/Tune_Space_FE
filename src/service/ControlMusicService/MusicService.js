import { getUserInfoFromCookie } from "../../ultis/authUntil";
import RequestApi from "../requestAPI/requestAPI";
import FingerprintJS from "@fingerprintjs/fingerprintjs";

const userInfo = getUserInfoFromCookie();
const getTokenFromCookie = () => {
  const match = document.cookie.match(new RegExp("(^| )token=([^;]+)"));
  if (match) return match[2];
  return null;
};

export const saveHistory = async (songId) => {
  const token = getTokenFromCookie();
  if (!token || !userInfo?.id) {
    console.warn("Chưa đăng nhập");
    return;
  }
  try {
    const res = await RequestApi({
      pathParams: `/user/history`,
      methodParams: "POST",
      dataParams: {
        userId: userInfo.id,
        songId: songId,
      },
    });
    console.log(res);
  } catch (error) {
    console.error("Lỗi khi lưu lịch sử:", error);
  }
};

export const saveCountListen = async (songId) => {
  try {
    const token = getTokenFromCookie();
    const fp = await FingerprintJS.load();
    const result = await fp.get();
    const fingerprint = result.visitorId;

    // Gửi request
    const res = await RequestApi({
      pathParams: `/addCountListen`,
      methodParams: "POST",
      headersParams: token ? { Authorization: `Bearer ${token}` } : {},
      dataParams: {
        songId: songId,
        fingerprint: fingerprint,
      },
    });

    console.log("Kết quả countListen:", res);
  } catch (error) {
    console.error("Lỗi khi gửi countListen:", error);
  }
};

export const handleCanPlayAudio = (audioEl, isPlaying) => {
  if (!audioEl && audioEl.readyState > 3) return;
  if (isPlaying) {
    audioEl.play();
  } else {
    audioEl.pause();
  }
};
