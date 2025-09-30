import { Swiper, SwiperSlide } from "swiper/react";
// import required modules
import { EffectFade, Autoplay, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import { heroSlider } from "../../data/heroSlides";
import { Button } from "../ui/Button";

const Hero = () => {
  return (
    <Swiper
      pagination={{
        clickable: true,
      }}
      autoplay={{
        delay: 1500,
        disableOnInteraction: false,
      }}
      loop={true}
      effect={"fade"}
      modules={[EffectFade, Autoplay, Pagination]}
      className="relative"
    >
      {heroSlider?.map((slide) => (
        <SwiperSlide key={slide.id}>
          <picture>
            <img
              className="aspect-[21/9] object-cover"
              src={slide?.img}
              alt={slide?.title}
            />
          </picture>
          <div className="bg-white/90 shadow-lg p-10 rounded-xl absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-2/6 z-10">
            <h2 className="text-7xl font-bold mb-4">{slide?.title}</h2>
            <h3 className="text-2xl font-normal mb-12">{slide?.subtitle}</h3>
            <Button as="link" to={slide?.ctaLink}>
              {slide?.ctaText}
            </Button>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Hero;
