import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import "./button.scss";

export const BtnPlay = ({ w, h }) => {
  return (
    <label className="container-btnPlay">
      <input checked="checked" type="checkbox" />
      <svg
        viewBox="0 0 384 512"
        height="1em"
        xmlns="http://www.w3.org/2000/svg"
        classNameName="play"
      >
        <path d="M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80V432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z"></path>
      </svg>
      <svg
        viewBox="0 0 320 512"
        height="1em"
        xmlns="http://www.w3.org/2000/svg"
        classNameName="pause"
      >
        <path d="M48 64C21.5 64 0 85.5 0 112V400c0 26.5 21.5 48 48 48H80c26.5 0 48-21.5 48-48V112c0-26.5-21.5-48-48-48H48zm192 0c-26.5 0-48 21.5-48 48V400c0 26.5 21.5 48 48 48h32c26.5 0 48-21.5 48-48V112c0-26.5-21.5-48-48-48H240z">
          {" "}
        </path>
      </svg>
    </label>
  );
};

export const BtnHome = () => {
  return (
    <Link to="/" className="text-decoration-none">
      <div
        aria-label="User Login Button"
        tabindex="0"
        role="button"
        class="btn-home"
      >
        <div className="user-profile-inner">
          <i
            className="fa-solid fa-arrow-left fs-4"
            style={{ color: "#fcfcfc" }}
          ></i>
        </div>
      </div>
    </Link>
  );
};

export const BtnOpen = ({ setShowControlOrCloseControl }) => {
  // Hàm xử lý sự kiện click
  const handleClick = () => {
    setShowControlOrCloseControl((prev) => !prev); // Đảo ngược trạng thái
  };

  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    // Sau khi component render xong, thêm class 'show' để kích hoạt hiệu ứng
    setIsVisible(true);
  }, []);

  return (
    <button
      className={`BtnOpen-button ${isVisible ? "show" : ""}`}
      onClick={handleClick}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="arr-2"
        viewBox="0 0 24 24"
      >
        <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
      </svg>
      <span className="circle"></span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="arr-1"
        viewBox="0 0 24 24"
      >
        <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
      </svg>
    </button>
  );
};

export const BtnClose = ({ w, h, onClick }) => {
  return (
    <ul className="list-none p-0 absolute top-1 right-1">
      <li className="inline-block text-left relative">
        <a
          onClick={(e) => {
            e.preventDefault(); // ngăn reload
            onClick(); // gọi hàm xử lý từ props
          }}
          className="relative mb-1 inline-block cursor-pointer select-none overflow-hidden
                    whitespace-nowrap rounded p-2 text-center align-middle text-xs font-medium leading-5 
                    tracking-wide text-slate-800 transition duration-300 ease-linear hover:text-blue-400 
                    hover:shadow-1xl hover:shadow-blue-600"
          href="#"
        >
          <svg
            stroke="currentColor"
            fill="currentColor"
            aria-label="Twitter"
            aria-hidden="true"
            viewBox="0 0 24 24"
            className={`fill-current ${w} ${h}`}
          >
            <g>
              <path
                fill="white"
                d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
              />
            </g>
          </svg>
        </a>
      </li>
    </ul>
  );
};

export const BtnAdmin = ({
  children,
  onClick,
  type = "button",
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`tw-px-4 tw-py-2 tw-bg-blue-600 tw-rounded hover:tw-bg-blue-700 tw-transition ${
        className ? className : "tw-text-white"
      }`}
    >
      {children}
    </button>
  );
};

export const BtnListRecommend = ({ onClick }) => {
  return (
    <div className="btnListRecommend-icon" onClick={onClick}>
      <div className="btnListRecommend">
        <span className="line" />
      </div>
    </div>
  );
};

export const BtnPlayList = () => {
  return (
    <div className="btnPlayList">
      <input id="btnPlayList" type="checkbox" className="hidden" />
      <label className="toggle" htmlFor="btnPlayList">
        <div id="bar1" className="bars"></div>
        <div id="bar2" className="bars"></div>
        <div id="bar3" className="bars"></div>
      </label>
    </div>
  );
};

export const BtnMv = () => {
  return (
    <button
      className="bg-pink-950 text-pink-400 border border-pink-400 border-b-4 font-medium overflow-hidden relative
                    px-2 py-0.5 rounded-md hover:brightness-150 hover:border-t-4 hover:border-b active:opacity-75 outline-none duration-300 group"
    >
      <span
        className="bg-pink-400 shadow-pink-400 absolute -top-[150%] left-0 inline-flex w-80 h-[5px] rounded-md opacity-50
                    group-hover:top-[150%] duration-500 shadow-[0_0_10px_10px_rgba(0,0,0,0.3)]"
      ></span>
      MV
    </button>
  );
};

export const BtnVolume = ({ onChangeVolume, value }) => {
  return (
    <label className="btnVolume stroke-white">
      <input
        type="range"
        value={value}
        className="level"
        min="0"
        max="100"
        onChange={(e) => onChangeVolume(e.target.value)}
      />
      <svg
        className="volume "
        xmlns="http://www.w3.org/2000/svg"
        width="512"
        height="512"
        viewBox="0 0 24 24"
      >
        <g>
          <path
            d="M18.36 19.36a1 1 0 0 1-.705-1.71C19.167 16.148 20 14.142 20  
                    12s-.833-4.148-2.345-5.65a1 1 0 1 1 1.41-1.419C20.958 6.812 22 9.322 
                    22 12s-1.042 5.188-2.935 7.069a.997.997 0 0 1-.705.291z"
            fill="currentColor"
          ></path>
          <path
            d="M15.53 16.53a.999.999 0 0 1-.703-1.711C15.572 14.082 16 13.054 
                    16 12s-.428-2.082-1.173-2.819a1 1 0 1 1 1.406-1.422A6 6 0 0 1 18 12a6 6 0 0 
                    1-1.767 4.241.996.996 0 0 1-.703.289zM12 22a1 1 0 0 1-.707-.293L6.586 17H4c-1.103 
                    0-2-.897-2-2V9c0-1.103.897-2 2-2h2.586l4.707-4.707A.998.998 0 0 1 13 3v18a1 1 0 0
                     1-1 1z"
            fill="currentColor"
          ></path>
        </g>
      </svg>
    </label>
  );
};

export const ControlsMusic = () => {
  const [value, setValue] = useState(0);

  const handleChange = (e) => {
    setValue(e.target.value);
  };
  return (
    <div className="flex flex-col items-center group/he select-none">
      <div className="z-30 flex flex-col w-90 h-16 transition-all duration-300 bg-dark shadow-md group-hover/he:h-20 group-hover/he:w-80 rounded-2xl shadow-zinc-400">
        <div className="flex flex-row mx-3 mt-3 bg-indigo-100 rounded-md min-h-4 group-hover/he:mt-0">
          <span className="hidden pl-3 text-sm text-zinc-600 group-hover/he:inline-block">
            0:00
          </span>
          <input
            type="range"
            min="0"
            max="100"
            value={value}
            onChange={handleChange} // Đăng ký sự kiện thay đổi
            className="w-24 group-hover/he:w-full flex-grow h-1 mx-2 my-auto bg-gray-300 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-zinc-400 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md"
          />
          <span className="hidden pr-3 text-sm text-zinc-600 group-hover/he:inline-block">
            3:45
          </span>
        </div>
        <div className="flex flex-row text-white items-center justify-center flex-grow mx-3 space-x-5">
          {/* nút chéo thay đổi nút mũi tên dòng */}
          <label
            for="playMode"
            className="flex items-center justify-center w-0 h-full cursor-pointer group-hover/he:w-12"
          >
            <input
              type="checkbox"
              id="playMode"
              className="hidden peer/playMode"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#777"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="feather feather-repeat peer-checked/playMode:hidden"
            >
              <polyline points="17 1 21 5 17 9"></polyline>
              <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
              <polyline points="7 23 3 19 7 15"></polyline>
              <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#777"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="hidden feather feather-shuffle peer-checked/playMode:inline-block"
            >
              <polyline points="16 3 21 3 21 8"></polyline>
              <line x1="4" y1="20" x2="21" y2="3"></line>
              <polyline points="21 16 21 21 16 21"></polyline>
              <line x1="15" y1="15" x2="21" y2="21"></line>
              <line x1="4" y1="4" x2="9" y2="9"></line>
            </svg>
          </label>
          {/* nút pre */}
          <div className="flex items-center justify-center w-12 h-full cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="feather feather-skip-back"
            >
              <polygon points="19 20 9 12 19 4 19 20"></polygon>
              <line x1="5" y1="19" x2="5" y2="5"></line>
            </svg>
          </div>
          {/* nút tam giác đổi thành dấu bằng dọc */}
          <label
            for="playStatus"
            className="flex  items-center justify-center w-12 h-full cursor-pointer"
          >
            <input
              type="checkbox"
              name="playStatus"
              id="playStatus"
              className="hidden peer/playStatus"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="feather feather-play peer-checked/playStatus:hidden"
            >
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="hidden feather feather-pause peer-checked/playStatus:inline-block"
            >
              <rect x="6" y="4" width="4" height="16"></rect>
              <rect x="14" y="4" width="4" height="16"></rect>
            </svg>
          </label>
          {/* nút next */}
          <div className="flex  items-center justify-center w-12 h-full cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="feather feather-skip-forward"
            >
              <polygon points="5 4 15 12 5 20 5 4"></polygon>
              <line x1="19" y1="5" x2="19" y2="19"></line>
            </svg>
          </div>
          <div className="flex  items-center justify-center w-12 h-full cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#777"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="w-0 feather feather-list group-hover/he:w-12"
            >
              <line x1="8" y1="6" x2="21" y2="6"></line>
              <line x1="8" y1="12" x2="21" y2="12"></line>
              <line x1="8" y1="18" x2="21" y2="18"></line>
              <line x1="3" y1="6" x2="3.01" y2="6"></line>
              <line x1="3" y1="12" x2="3.01" y2="12"></line>
              <line x1="3" y1="18" x2="3.01" y2="18"></line>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ButtonDetail = ({ link }) => {
  return (
    <div className="tw-select-none">
      <Link className="btn-cus" to={link}>
        Tất cả <span className="arrow">→</span>
      </Link>
    </div>
  );
};

