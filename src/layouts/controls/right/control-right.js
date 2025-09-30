import { BtnVolume } from "../../../components/ui/button/button";
import { useDispatch, useSelector } from "react-redux";
import * as actions from "../../../store/actions/actionsMusic";
import { useEffect, useState } from "react";

import "./controlRight.scss";

function ControlRight() {
  const dispatch = useDispatch();

  const { volume } = useSelector((state) => state.music);

  useEffect(() => {
    if (volume !== null) {
      const parsedVolume = Number(volume);
      dispatch(actions.setValueVolume(parsedVolume));
    }
  }, [volume, dispatch]);

  const onChangeVolume = (value) => {
    const vol = Number(value);
    dispatch(actions.setValueVolume(vol));
  };

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const storedSidebarState = localStorage.getItem("sidebar-open") === "true";
    setIsSidebarOpen(storedSidebarState);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("sidebar-open", isSidebarOpen);
    localStorage.setItem("sidebar-open", isSidebarOpen);
  }, [isSidebarOpen]);

  return (
    <div className="player_control_right">
      <div className="player_controls_right_container">
        <div className="me-4 d-flex">
          <BtnVolume onChangeVolume={onChangeVolume} value={volume} />
          <span className="value-volume ms-2">{volume}</span>
        </div>

        <div className="btn-list-recommend">
          <button
            onClick={() => setIsSidebarOpen((prev) => !prev)}
            id="toggle-sidebar"
            className="tw-p-2  tw-shadow tw-rounded hover:tw-bg-gray-100 tw-cursor-pointer"
          >
            <svg
              className="tw-w-6 tw-h-6 toggle-sidebar-icon"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M3 5h14a1 1 0 010 2H3a1 1 0 010-2zm0 4h14a1 1 0 010 2H3a1 1 0 010-2zm0 4h14a1 1 0 010 2H3a1 1 0 010-2z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ControlRight;
