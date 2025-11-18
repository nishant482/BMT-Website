'use client';

import Header from '../components/Header';
import VideoHeroSection from '../components/VideoHeroSection';
import AboutSection from '../components/AboutSection';
import InfrastructureSection from '../components/InfrastructureSection';
import ProductsSection from '../components/ProductsSection';
import ContactCTASection from '../components/ContactCTASection';
import Footer from '../components/Footer';
import CustomersSection from '@/components/CustomersSection';
import CatalogSection from '@/components/CatalogSection';
import IndustrySection from '@/components/IndustrySection';
import ImageSlider from '@/components/ImageSlider';
import InfrastructurePage from '@/components/InfrastructurePage';
import MeetOurFounders from './about/MeetOurFounders';


export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <VideoHeroSection />
      <CustomersSection />
           <ProductsSection />
     
      <InfrastructureSection />
<MeetOurFounders />
      <IndustrySection />
      
      <ImageSlider />
      {/* <CatalogSection /> */}
  
        <AboutSection />
        <InfrastructurePage />
      <ContactCTASection />
      <Footer />

    </div>
  );
}