import React from 'react';
import { useQuery } from '@apollo/client';
import Slider from 'react-slick';
import { GET_STORE_CONFIG_FULL_DATA, GET_SLIDER_BANNER_DATA } from '../graphql/queries';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const SliderBannerComponent = () => {
  // First query: Get store configuration and extract homepage_slider_id
  const { loading: configLoading, error: configError, data: configData } = useQuery(GET_STORE_CONFIG_FULL_DATA);

  // Define the bannerId from the store config, but ensure useQuery is called no matter what
  const bannerId = configData?.storeConfig?.homepage_slider_id || "default-id";

  // Second query: Get banner data based on the bannerId
  const { loading: bannerLoading, error: bannerError, data: bannerData } = useQuery(GET_SLIDER_BANNER_DATA, {
    variables: { id: bannerId },
    skip: !configData, // Only run the second query if configData is available
  });

  // Handle loading and error states
  if (configLoading || bannerLoading) return <p className="text-center text-gray-500">Loading...</p>;
  if (configError) return <p className="text-center text-red-500">Error: {configError.message}</p>;
  if (bannerError) return <p className="text-center text-red-500">Error: {bannerError.message}</p>;

  // If no banners are found, display a message
  if (!bannerData || !bannerData.getSliderBannerData || bannerData.getSliderBannerData.length === 0)
    return <p className="text-center text-gray-600">No banner data found.</p>;

  const banners = bannerData.getSliderBannerData;

  // Slider settings
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  };

  return (
    <div className="relative w-full h-[400px] overflow-hidden">
      <Slider {...sliderSettings}>
        {banners.map((banner) => (
          <div key={banner.banner_id}>
            <img
              src={banner.image_desktop}
              alt={banner.title}
              className="w-full h-full object-cover"
              loading="lazy"
              fetchpriority="high"
              decoding="async"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default SliderBannerComponent;
