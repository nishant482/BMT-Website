import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ProductsHero from './ProductsHero';
import ProductsGrid from './ProductsGrid';
import ProductsFeatures from './ProductsFeatures';



export async function generateStaticParams() {
  return [
    { slug: 'products' }
  ];
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <ProductsHero />
      <ProductsGrid />
      <ProductsFeatures />
      <Footer />

    </div>
  );
}