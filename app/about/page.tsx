import Header from '../../components/Header';
import Footer from '../../components/Footer';
import AboutHero from './AboutHero';
import AboutStory from './AboutStory';
import AboutMission from './AboutMission';
import MeetOurFounders from './MeetOurFounders';





export async function generateStaticParams() {
  return [
    { slug: 'about' }
  ];
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <AboutHero />
      <AboutStory />
      <MeetOurFounders />
      <AboutMission />

      
      <Footer />
 
    </div>
  );
}