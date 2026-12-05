import { getAllProducts } from "../lib/products-data";
import Hero from "../components/Hero";
import Products from "../components/Products";
import About from "../components/About";
import Contact from "../components/Contact";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

export default async function Home() {
  const contactProducts = getAllProducts().map(({ slug, name, category }) => ({ slug, name, category }));

  return (
    <>
      <Navigation />
      <main id="main-content" className="min-h-dvh">
        {/* Hero Section */}
        <Hero />

        {/* Products Section */}
        <Products />

        {/* About Section */}
        <About />

        {/* Contact Section */}
        <Contact products={contactProducts} />
      </main>
      <Footer />
    </>
  );
}
