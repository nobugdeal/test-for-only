import { Swiper, SwiperSlide } from "swiper/react";
import styles from "./style.module.scss";
import "swiper/scss";
import "swiper/scss/pagination";
import arrow from "../../assets/arrow.svg";

import { Pagination, Navigation } from "swiper/modules";
import { useContext, useMemo, useState } from "react";
import { DataContext } from "../../context";
import { INITIAL_INTERVALS } from "../../fixtures/fixtures";

export default function CarouselBlock() {
  const { current } = useContext(DataContext);

  const [controlledSwiper, setControlledSwiper] = useState<any>();
  const { data } = useMemo(
    () => INITIAL_INTERVALS[current],
    [INITIAL_INTERVALS, current]
  );

  return (
    <>
      <Swiper
        pagination={true}
        navigation={true}
        modules={[Pagination, Navigation]}
        className={styles.root}
        breakpoints={{
          320: {
            slidesPerView: "auto",
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 100,
          },
        }}
        loop={true}
        onSwiper={setControlledSwiper}
      >
        {data?.map((d, i) => (
          <SwiperSlide key={i}>
            <p>{d.year}</p>
            <p>{d.text}</p>
          </SwiperSlide>
        ))}
      </Swiper>
      {INITIAL_INTERVALS[current].data.length > 3 && (
        <>
          <div
            className="swiper-button-next"
            onClick={() => controlledSwiper.slidePrev(100)}
          >
            <img src={arrow} alt="" />
          </div>
          <div
            className="swiper-button-prev"
            onClick={() => controlledSwiper.slideNext(100)}
          >
            <img src={arrow} alt="" />
          </div>
        </>
      )}
    </>
  );
}
