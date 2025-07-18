import Header from '../../components/Header';
import Footer from '../../components/Footer';
import AboutUsHero from './AboutUsHero';
import AboutUsStory from './AboutUsStory';
import AboutUsTimeline from './AboutUsTimeline';
import AboutUsTeam from './AboutUsTeam';
import AboutUsValues from './AboutUsValues';


export async function generateStaticParams() {
  return [
    { slug: 'about-us' }
  ];
}

export default function AboutUsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <AboutUsHero />
      <AboutUsStory />
      <AboutUsValues />
      <AboutUsTimeline />
      <AboutUsTeam />
      <Footer />
   
    </div>
  );
}