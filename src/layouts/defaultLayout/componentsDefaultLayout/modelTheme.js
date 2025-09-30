import { createPortal } from "react-dom";
import { Datatheme, GetDataTheme } from "./dataTheme";
import { useEffect, useState } from 'react';
import { useSelector } from "react-redux";
import { app, analytics, database, refConfig, get } from '../../../config/firebaseConfig'



function ModelTheme({ onClose }) {
    const [themes, setThemes] = useState([]); 
    const dataTheme = useSelector((state) => state.theme)

    const handleApplyTheme = (themeDetails) => {
        localStorage.setItem("user_setting_theme", JSON.stringify(themeDetails));

        Object.entries(themeDetails).forEach(([key, value]) => {
            if (key === "backgroundImg") {
                document.documentElement.style.setProperty(`--${key}`, `url(${value})`);
            } else {
                document.documentElement.style.setProperty(`--${key}`, value);
            }
        });
    };
    const handlePreviewTheme = (themeDetails) => {
        Object.entries(themeDetails).forEach(([key, value]) => {
            if (key === "backgroundImg") {
                document.documentElement.style.setProperty(`--${key}`, `url(${value})`);
            } else {
                document.documentElement.style.setProperty(`--${key}`, value);
            }
        });
    };

    const handleClose = () => {
        const savedTheme = localStorage.getItem("user_setting_theme");
        if (savedTheme) {
            const themeObj = JSON.parse(savedTheme);
            Object.entries(themeObj).forEach(([key, value]) => {
                document.documentElement.style.setProperty(
                    `--${key}`,
                    key === "backgroundImg" ? `url(${value})` : value
                );
            });
        }

        onClose(); // gọi đóng modal
    };



    useEffect(() => {
        setThemes(dataTheme.dataTheme); // 👈 gán vào state => re-render
    }, []);

    return createPortal(
        <>
            <div className={`theme-modal ${onClose ? "show" : ""}`}>
                <div className="theme-modal__heading">
                    <h3 className="color-text">Giao Diện</h3>
                    <button className="color-text" onClick={handleClose}>Đóng</button>
                </div>

                <div className="theme-modal__content">
                    <div className="theme-modal__content--item">
                        <h3 className="color-text">Nghệ sĩ</h3>

                        <div className="content__item--container">
                            {themes.map((item, itemIndex) => (
                                <div className="content__item--theme" key={itemIndex}>
                                    <div className="item__theme--display color-text">
                                        <img src={item.cardArtist} alt={item.title} />
                                        <div className="item__theme--actions">
                                            <button
                                                className="item__theme--apply"
                                                onClick={() => handleApplyTheme(item.properties)}
                                            >
                                                Áp Dụng
                                            </button>
                                            <button
                                                className="item__theme--preview"
                                                onClick={() => handlePreviewTheme(item.properties)}
                                            >
                                                Xem Trước
                                            </button>
                                        </div>
                                    </div>
                                    <h4 className="color-text">{item.title}</h4>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>,
        document.getElementById("modal-root")
    );
}

export default ModelTheme;
