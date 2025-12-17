import { useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import './CircularGallery.css';

const CircularGallery = () => {
  const galleryImages = [
    {
      url: 'https://customer-assets.emergentagent.com/job_3a757823-5b81-4577-be73-afee788cdfb0/artifacts/qsbt8uv9_WhatsApp%20Image%202025-12-17%20at%2010.21.00%20PM.jpeg',
      title: 'Hackathon Collaboration',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_3a757823-5b81-4577-be73-afee788cdfb0/artifacts/hoqqyipp_WhatsApp%20Image%202025-12-17%20at%2010.25.17%20PM%20%282%29.jpeg',
      title: 'IoT Hardware Setup',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_3a757823-5b81-4577-be73-afee788cdfb0/artifacts/amgtpt4e_WhatsApp%20Image%202025-12-17%20at%2010.25.16%20PM.jpeg',
      title: 'Team Workspace',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_3a757823-5b81-4577-be73-afee788cdfb0/artifacts/y8r62k6a_WhatsApp%20Image%202025-12-17%20at%2010.25.17%20PM%20%281%29.jpeg',
      title: 'ESP32 Development',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_3a757823-5b81-4577-be73-afee788cdfb0/artifacts/7iahnug3_WhatsApp%20Image%202025-12-17%20at%2010.25.18%20PM.jpeg',
      title: 'Project Demo',
    },
  ];

  return (
    <section className="circular-gallery-section" id="gallery">
      <div className="gallery-header">
        <h2 className="section-title">Journey Through Innovation</h2>
        <p className="section-subtitle">
          Moments captured from hackathons, projects, and hardware development
        </p>
      </div>

      <div className="gallery-container">
        <Swiper
          modules={[EffectCoverflow, Autoplay, Pagination]}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          slidesPerView="auto"
          coverflowEffect={{
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          loop={true}
          className="circular-swiper"
        >
          {galleryImages.map((image, index) => (
            <SwiperSlide key={index}>
              <div className="gallery-slide">
                <img src={image.url} alt={image.title} />
                <div className="slide-overlay">
                  <p className="slide-title">{image.title}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default CircularGallery;