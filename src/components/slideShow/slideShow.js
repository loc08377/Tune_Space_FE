import React, { useState, useEffect, useRef } from "react";
import SliderItem from "./components/sliderItem";
import "./slideShow.scss";

function SlideShowHome() {
    const [setCurrentIndex] = useState(0); // Trạng thái lưu index của item hiện tại
    const nextBtnRef = useRef(null);
    const prevBtnRef = useRef(null);
    const carouselRef = useRef(null);
    const listRef = useRef(null);
    const timeRunningRef = useRef(null);

    const timeRunning = 3000;
    const timeAutoNext = 7000;
    let runTimeOut;
    let runNextAuto;

    useEffect(() => {
        const nextBtn = nextBtnRef.current;
        const prevBtn = prevBtnRef.current;
        const carousel = carouselRef.current;
        const list = listRef.current;
        const timeRunningEl = timeRunningRef.current;

        if (!nextBtn || !prevBtn || !carousel || !list) return;

        function resetTimeAnimation() {
            if (timeRunningEl) {
                timeRunningEl.style.animation = "none";
                void timeRunningEl.offsetHeight; // Kích hoạt reflow
            }
        }

        function showSlider(type) {
            let sliderItemsDom = list.querySelectorAll(".list .item");
            if (sliderItemsDom.length === 0) return;

            if (type === "next") {
                list.appendChild(sliderItemsDom[0]);
                carousel.classList.add("next");
            } else if (type === "prev") {
                list.prepend(sliderItemsDom[sliderItemsDom.length - 1]);
                carousel.classList.add("prev");
            }

            clearTimeout(runTimeOut);
            runTimeOut = setTimeout(() => {
                carousel.classList.remove("next");
                carousel.classList.remove("prev");
            }, timeRunning);

            clearTimeout(runNextAuto);
            runNextAuto = setTimeout(() => {
                nextBtn.click();
            }, timeAutoNext);

            resetTimeAnimation();
        }

        const handleNextClick = () => showSlider("next");
        const handlePrevClick = () => showSlider("prev");

        nextBtn.addEventListener("click", handleNextClick);
        prevBtn.addEventListener("click", handlePrevClick);

        runNextAuto = setTimeout(() => {
            nextBtn.click();
        }, timeAutoNext);

        resetTimeAnimation();

        return () => {
            nextBtn.removeEventListener("click", handleNextClick);
            prevBtn.removeEventListener("click", handlePrevClick);
            clearTimeout(runTimeOut);
            clearTimeout(runNextAuto);
        };
    }, []);

    const handleItemClick = (index) => {
        setCurrentIndex(index); // Cập nhật item hiện tại khi người dùng bấm vào item
        // Thực hiện các thao tác khác nếu cần thiết (ví dụ: chỉnh sửa UI, gọi API...)
    };

    return (
        <>
            <div className="carousel" ref={carouselRef}>
                <div className="list" ref={listRef}>
                    <SliderItem onClick={handleItemClick} />
                </div>

                <div className="arrows">
                    <button className="prev" ref={prevBtnRef}>
                        {"<"}
                    </button>
                    <button className="next" ref={nextBtnRef}>
                        {">"}
                    </button>
                </div>

                <div className="timeRunning" ref={timeRunningRef}></div>
            </div>
        </>
    );
}

export default SlideShowHome;
