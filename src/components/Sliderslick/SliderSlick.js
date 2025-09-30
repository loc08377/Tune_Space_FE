import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation"; 
import "swiper/css/pagination";

import "./assets/css/Slidercss.css";

import slide_image_1 from "./assets/images/banner-1.8e7f470b232f29119071.jpg";
import slide_image_2 from "./assets/images/banner-2.75077050cef08ed31609.jpg";
import slide_image_3 from "./assets/images/banner-1.8e7f470b232f29119071.jpg";
import slide_image_4 from "./assets/images/banner-3.e0feec70c7034001c797.jpg";
import slide_image_5 from "./assets/images/banner-4.3d29dff5bbe5811c33e8.jpg";
import slide_image_6 from "./assets/images/banner-2.75077050cef08ed31609.jpg";
import slide_image_7 from "./assets/images/banner-1.8e7f470b232f29119071.jpg";
import slide_image_8 from "./assets/images/banner-1.8e7f470b232f29119071.jpg";

const image = [
  slide_image_1,
  slide_image_2,
  slide_image_3,
  slide_image_4,
  slide_image_5,
  slide_image_6,
  slide_image_7,
  slide_image_8
];

function SliderSlick() {
  return (
    <>
      <h1 className="heading text-white">Nghệ Sĩ Thịnh Hành</h1>
      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        loop={true}
        slidesPerView={4}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 150,
          modifier: 4,
        }}
        pagination={{ el: ".swiper-pagination" }}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
          clickable: true,
        }}
        autoplay={{
          delay: 4000, 
          disableOnInteraction: false,
        }}
        modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
        className="swiper_container"
      >
        {image.map((img, index) => (
          <SwiperSlide key={index}>
            <img src={img} alt="slide_image" />
          </SwiperSlide>

        ))}

        <div className="swiper-button-prev"></div>
        <div className="swiper-button-next"></div>
      </Swiper>

    </>    
  );
}

export default SliderSlick;
