import Header from '../../components/Header';
import Footer from '../../components/Footer';
import CataloguesHero from './CataloguesHero';
import CataloguesGrid from './CataloguesGrid';


export async function generateStaticParams() {
  return [
    { slug: 'catalogues' }
  ];
}

export default function CataloguesPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <CataloguesHero />
      <CataloguesGrid />
      <Footer />

    </div>
  );
}