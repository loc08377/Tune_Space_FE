import { createPortal } from "react-dom";
import { useEffect } from "react";
import { toast } from "react-toastify";
import RequestApi from "../../../../../service/requestAPI/requestAPI";
import { useDispatch } from "react-redux";
import * as actions from "../../../../../store/actions/actionsPlaylist.js";
import { useNavigate } from "react-router-dom";

function NewPlaylistModal({
  isOpen,
  onClose,
  playlistName,
  setPlaylistName,
  onSuccess,
  ComponentLayout,
}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen]);

  if (!isOpen) return null;

  const addPlaylist = async () => {
    if (!playlistName.trim()) {
      toast.error("Vui lòng nhập tên danh sách!");
      return;
    }

    try {
      const response = await RequestApi({
        pathParams: `/playlist/add-playlist`,
        methodParams: "POST",
        dataParams: {
          id: 0,
          name: playlistName,
        },
      });

      if (response.data != null) {
        dispatch(actions.getPlaylistUser());

        if (ComponentLayout) {
          navigate(`/playlist/${response.data}`);
        }

        toast.success("Thêm danh sách phát thành công!");
        setPlaylistName("");
        onSuccess?.();
        onClose();
      } else {
        toast.warning("Tên danh sách đã tồn tại!");
      }
    } catch (error) {
      console.error("Lỗi khi tạo playlist:", error);
      toast.error("Thêm danh sách phát thất bại");
    }
  };

  return createPortal(
    <div
      className="tw-fixed tw-inset-0 tw-bg-black/50 tw-z-50 tw-flex tw-items-center tw-justify-center"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="tw-bg-white tw-rounded-xl tw-shadow-lg tw-p-6 tw-w-96 tw-max-w-full"
      >
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="modal-title mb-0 tw-text-black">Tạo playlist mới</h5>
          <button
            className="btn-close"
            onClick={() => {
              setPlaylistName("");
              onClose();
            }}
          ></button>
        </div>

        <input
          id="playlistInput"
          type="text"
          className="form-control custom-input"
          placeholder="Nhập tên playlist"
          value={playlistName}
          onChange={(e) => setPlaylistName(e.target.value)}
        />

        <button
          className="btn-create w-100 mt-4"
          onClick={addPlaylist}
          disabled={!playlistName.trim()}
        >
          TẠO MỚI
        </button>
      </div>
    </div>,
    document.body
  );
}

export default NewPlaylistModal;
