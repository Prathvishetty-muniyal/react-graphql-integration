import React from 'react';
import SliderBannerComponent from '../components/SliderBannerComponent';
import NewlyLaunchedProducts from '../components/NewlyLaunchedProducts';
import TrendingProducts from '../components/TrendingProducts';
import TrendingCategories from '../components/TrendingCategories';
import FeaturedBrands from '../components/FeaturedBrands';
 
const HomePage = () => {
  return (
<div className="homepage">
<SliderBannerComponent />
<TrendingProducts />
<TrendingCategories />
<NewlyLaunchedProducts />
<FeaturedBrands />
</div>
  );
};
 
export default HomePage;