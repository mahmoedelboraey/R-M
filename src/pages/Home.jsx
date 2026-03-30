import HeroSection from "../components/HeroSection";
import GallerySection from "../components/GallerySection";
import CardsSection from "../components/CardsSection";
import Counter from "../components/Counter";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <HeroSection />
      <GallerySection />
      <CardsSection />
      <Counter/>
      <Footer/>
      {/* <footer id="about" style={{ paddingBlock:"5rem", textAlign:"center", borderTop:"1px solid rgba(196,120,90,0.15)", backgroundColor:"#faf6f1" }}>
        <p style={{ fontSize:24, letterSpacing:"0.3em", textTransform:"uppercase", fontFamily:"'Playfair Display', serif", color:"#c4785a", marginBottom:12 }}>AMORE</p>
        <p style={{ fontSize:10, letterSpacing:"0.3em", textTransform:"uppercase", color:"#9c7b6b", fontFamily:"'DM Sans', sans-serif" }}>© 2025 — A Love Story</p>
      </footer> */}
    </>
  );
}
