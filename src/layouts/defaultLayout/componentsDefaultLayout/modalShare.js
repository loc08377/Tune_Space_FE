import { createPortal } from "react-dom";

import { toast } from "react-toastify";
import RequestApi from "../../../service/requestAPI/requestAPI";
import { getUserInfoFromCookie } from "../../../ultis/authUntil";
import Icons from "../../../ultis/icons";

const { FaFacebook, MdEmail, FaLink } = Icons;

const ModalShare = ({ isOpen, onClose, songId, image, nameSong, song }) => {
  const userToken = getUserInfoFromCookie();
  if (!isOpen) return null;

  const handleShare = async (type) => {
    try {
      await RequestApi({
        pathParams: "/api/shares",
        methodParams: "POST",
        dataParams: {
          songId: song?.id,
          userId: userToken?.id,
          sharingMethod: type,
          recipient: null,
        },
      });
    } catch (error) {
      console.error("Lỗi khi chia sẻ:", error);
    }
  };

  const songUrl = `http://192.168.1.150:3000/album/${songId}/single`;


  // Nội dung email
  const subject = `🎵 Nghe bài hát: ${nameSong}`;
const body = `
Xin chào,<br><br>

Mình muốn chia sẻ với bạn bài hát này:<br><br>

🎶 <b>Tên bài hát:</b> ${nameSong}<br>

<b>Ảnh bìa:</b><br>
<img src=${song.image}
     alt="Ảnh bìa bài hát" 
     style="max-width:300px; border-radius:8px;" /><br><br>

Nghe ngay tại đây: <a href="${songUrl}" target="_blank">${songUrl}</a><br><br>

Chúc bạn nghe nhạc vui vẻ!
`;


  return createPortal(
    <div
      className="tw-fixed tw-inset-0 tw-bg-black/50 tw-z-50 tw-flex tw-items-center tw-justify-center"
      onClick={onClose}
    >

      <div
        onClick={(e) => e.stopPropagation()}
        className="tw-bg-white tw-p-6 tw-rounded-xl tw-w-96 tw-shadow-lg"
      >
        <h2 className="tw-text-lg tw-font-semibold tw-mb-6 tw-text-center tw-text-black">
          Chia sẻ bài hát
        </h2>
        <div className="tw-flex tw-justify-center tw-gap-6">
          {/* Share Facebook */}
          <button
            onClick={() => {
              window.open(
                `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(songUrl)}`,
                "_blank",
                "width=600,height=400"
              );
              handleShare("FACEBOOK");
            }}
            className="tw-bg-blue-600 hover:tw-bg-blue-700 tw-text-white tw-rounded-full tw-w-14 tw-h-14 tw-flex tw-items-center tw-justify-center"
          >
            <FaFacebook size={20} />
          </button>

          {/* Share Email */}
          <button
            onClick={() => {
              window.open(
                `https://mail.google.com/mail/?view=cm&fs=1&to=&su=${encodeURIComponent(
                  subject
                )}&body=${encodeURIComponent(body)}`,
                "_blank"
              );
              handleShare("EMAIL");
            }}
            className="tw-bg-red-500 hover:tw-bg-red-600 tw-text-white tw-rounded-full tw-w-14 tw-h-14 tw-flex tw-items-center tw-justify-center"
          >
            <MdEmail size={22} />
          </button>

          {/* Copy Link */}
          <button
            onClick={() => {
              navigator.clipboard.writeText(songUrl);
              toast.success("Đã sao chép liên kết!");
              handleShare("COPY_LINK");
            }}
            className="tw-bg-gray-400 hover:tw-bg-gray-500 tw-text-white tw-rounded-full tw-w-14 tw-h-14 tw-flex tw-items-center tw-justify-center"
          >
            <FaLink size={18} />
          </button>
        </div>

        <div className="tw-flex tw-justify-end tw-mt-6">
          <button
            onClick={onClose}
            className="tw-bg-gray-300 hover:tw-bg-gray-400 tw-px-4 tw-py-2 tw-rounded-md"
          >
            Đóng
          </button>
        </div> 
      </div>
    </div>,
    document.body
  );
};

export default ModalShare;
