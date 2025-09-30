import React from "react";
import { Link, useLocation } from "react-router-dom";

export const SideBarInfoUser = () => {
    const sidebarItems = [
        {
            id: "dashboard",
            label: "Bảng điều khiển",
            path: "/",
            icon: (
                <path
                    d="M27.9167 30H20.4167C19.2658 30 18.3333 29.1392 18.3333 28.0769V21.1538C18.3333 20.3038 17.5875
                     19.6154 16.6667 19.6154H13.3333C12.4125 19.6154 11.6667 20.3038 11.6667 21.1538V28.0769C11.6667
                      29.1392 10.7342 30 9.58333 30H2.08333C0.9325 30 0 29.1392 0 28.0769V13.3946C0 11.6262 0.878334 
                      9.95539 2.3825 8.86154L14.2258 0.246923C14.68 -0.0823077 15.32 -0.0823077 15.7733 0.246923L27.6183 
                      8.86154C29.1225 9.95539 30 11.6254 30 13.3931V28.0769C30 29.1392 29.0675 30 27.9167 30Z"
                    fill="white"
                ></path>
            )
        },
        {
            id: "profile",
            label: "Hồ sơ",
            path: "/user-profile",
            icon: (
                <path
                    fill="white"
                    d="M12 2a5 5 0 1 0 5 5 5 5 0 0 0-5-5zm0 8a3 3 0 1 1 3-3 3 3 0 0 1-3 3zm9 11v-1a7 
                    7 0 0 0-7-7h-4a7 7 0 0 0-7 7v1h2v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1z"
                />
            )
        },
        {
            id: "help",
            label: "Trợ giúp",
            path: "/user-help",
            icon: (
                <>
                    <path
                        fill="white"
                        d="M11.953 2C6.465 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.493 2 11.953 
                        2zM12 20c-4.411 0-8-3.589-8-8s3.567-8 7.953-8C16.391 4 20 7.589 20 12s-3.589 8-8 8z"
                    />
                    <path d="M11 7h2v7h-2zm0 8h2v2h-2z" />
                </>
            )
        },
        {
            id: "settings",
            label: "Cài đặt",
            path: "/user-setting",
            icon: (
                <>
                    <path
                        fill="white"
                        d="M12 16c2.206 0 4-1.794 4-4s-1.794-4-4-4-4 1.794-4 4 1.794 4 4 4zm0-6c1.084 0
                         2 .916 2 2s-.916 2-2 2-2-.916-2-2 .916-2 2-2z"
                    />
                    <path
                        fill="white"
                        d="M2.845 16.136l1 1.73c.531.917 1.809 1.261 2.73.73l.529-.306A8.1 8.1 0 0 0 9 
                        19.402V20c0 1.103.897 2 2 2h2c1.103 0 2-.897 2-2v-.598a8.132 8.132 0 0 0 
                        1.896-1.111l.529.306c.923.53 2.198.188 2.731-.731l.999-1.729a2.001 2.001 0 
                        0 0-.731-2.732l-.505-.292a7.718 7.718 0 0 0 0-2.224l.505-.292a2.002 2.002 0 0 
                        0 .731-2.732l-.999-1.729c-.531-.92-1.808-1.265-2.731-.732l-.529.306A8.1 8.1 0 
                        0 0 15 4.598V4c0-1.103-.897-2-2-2h-2c-1.103 0-2 .897-2 2v.598a8.132 8.132 0 0
                         0-1.896 1.111l-.529-.306c-.924-.531-2.2-.187-2.731.732l-.999 1.729a2.001 2.001 0
                          0 0 .731 2.732l.505.292a7.683 7.683 0 0 0 0 2.223l-.505.292a2.003 2.003 0 0 
                          0-.731 2.733z"
                    />
                </>
            )
        }
    ];

    const location = useLocation(); // Lấy đường dẫn hiện tại
    const currentPath = location.pathname; // Lấy phần đường dẫn (ví dụ: "/")

    return (
        <div className="flex flex-col  ms-5 justify-center items-center relative w-16 z-10">
            <article className="w-full left-0  bg-neutral-900  rounded-2xl shadow-lg shadow-black/15 bg-slate-800 relative overflow-visible">
                {sidebarItems.map(({ id, path, label, icon }) => (
                    <Link to={path}>
                        <label
                            key={id}
                            htmlFor={id}
                            className={`group relative w-full h-27 p-3 border-b border-black/10 flex flex-row 
                        gap-3 items-center justify-center text-black rounded-xl hover:bg-slate-700 
                            ${currentPath === path ? "avtice-account-layout" : ""}
                        `}
                        >
                            <input
                                className="hidden peer"
                                type="radio"
                                name="path"
                                id={id}
                            />
                            <svg
                                className="peer-hover:scale-125 peer-hover:text-blue-400 peer-hover:fill-blue-400
                            peer-checked:text-blue-400 peer-checked:fill-blue-400 text-2xl
                            peer-checked:scale-125 ease-in-out duration-300
                            "
                                xmlns="http://www.w3.org/2000/svg"
                                width="30"
                                height="30"
                                viewBox="0 0 24 24"
                            >
                                {icon}
                            </svg>

                            {/* Tooltip */}
                            <span className="absolute left-full top-1/2 -translate-y-1/2 ml-2 opacity-0
                                group-hover:opacity-100 bg-black text-white text-xs rounded px-2 py-1 
                                transition-all duration-300 whitespace-nowrap z-50">
                                {label}
                            </span>
                        </label>
                    </Link>
                ))}
            </article>
        </div>

    );
}