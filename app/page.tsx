'use client';

import Header from '../components/Header';
import VideoHeroSection from '../components/VideoHeroSection';
import AboutSection from '../components/AboutSection';
import InfrastructureSection from '../components/InfrastructureSection';
import ProductsSection from '../components/ProductsSection';
import ContactCTASection from '../components/ContactCTASection';
import Footer from '../components/Footer';


export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <VideoHeroSection />
      <AboutSection />
      <InfrastructureSection />
      <ProductsSection />
      <ContactCTASection />
      <Footer />

    </div>
  );
}