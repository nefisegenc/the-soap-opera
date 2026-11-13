import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductSection from '@/components/ProductSection';
import About from '@/components/About';
import Sustainability from '@/components/Sustainability';
import Rituals from '@/components/Rituals';
import Footer from '@/components/Footer';
import BlogSection from '@/components/blog/BlogSection';
import { getPosts } from '@/lib/blog';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProductSection />
      <Sustainability />
      <Rituals />
      <About />
      <BlogSection posts={getPosts()} />
      <Footer />
    </main>
  );
}
