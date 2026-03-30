import { useEffect, useRef, useState } from "react";
import khtop4 from "../image/khtop4.jpeg"
import theflower from "../image/the flower.jpeg"
import random2 from "../image/random2.jpeg"
import ramdanSaleh from "../image/RamdanABOsaleh.jpeg"
import hero from "../image/hero.jpeg"

const SIDE_IMAGES = [
  `${random2}`,
 `${ramdanSaleh}`,
  `${theflower}`,
  `${hero}`,
];

const C = {
  accent: "#c4785a",
  accentLight: "#e8b49a",
  muted: "#9c7b6b",
  border: "rgba(196,120,90,0.25)",
};

export default function HeroSection() {
  const [scrollPct, setScrollPct] = useState(0);
  const heroRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const total = heroRef.current.offsetHeight;
      const pct = Math.min(Math.max(-rect.top / total, 0), 1);
      setScrollPct(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const heroScale = Math.max(0.5, 1 - scrollPct * 0.5);
  const sideOpacity = Math.min(1, scrollPct * 3);
  const sideTranslate = Math.max(0, 60 - scrollPct * 160);

  return (
    <section ref={heroRef} id="hero" style={{ height: "260vh", position: "relative" }}>
      <div
        style={{
          position: "sticky", top: 0, height: "100vh",
          display: "flex", alignItems: "center", justifyContent: "center",
          overflow: "hidden",
          background: "linear-gradient(135deg, #fdf8f3 0%, #f5e8df 50%, #faf0ea 100%)",
        }}
      >
        {/* Glow */}
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at 50% 45%, rgba(232,180,154,0.28) 0%, transparent 65%)", pointerEvents:"none" }} />

        {/* LEFT */}
        <div style={{ position:"absolute", left:"clamp(12px,3vw,40px)", display:"flex", flexDirection:"column", gap:14, opacity:sideOpacity, transform:`translateX(-${sideTranslate}px)`, zIndex:2 }}>
          {SIDE_IMAGES.slice(0,2).map((src,i) => (
            <div key={i} className="img-zoom" style={{ width:"clamp(140px,18vw,250px)", height:"clamp(100px,13vw,185px)", border:`1px solid ${C.border}`, overflow:"hidden", boxShadow:"0 8px 30px rgba(196,120,90,0.15)" }}>
              <img src={src} alt="" loading="lazy" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
            </div>
          ))}
        </div>

        {/* MAIN */}
        <div className="hero-scale" style={{ transform:`scale(${heroScale})`, width:"clamp(280px,44vw,720px)", height:"clamp(200px,56vh,560px)", position:"relative", zIndex:3 }}>
          <div style={{ width:"100%", height:"100%", overflow:"hidden", border:`1px solid ${C.border}`, boxShadow:"0 20px 60px rgba(196,120,90,0.2)" }}>
            <img src={`${khtop4}`} alt="Hero" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
          </div>
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(44,26,14,0.75) 0%, transparent 55%)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"flex-end", paddingBottom:40, paddingInline:32 }}>
            <div style={{ textAlign:"center" }}>
              <p style={{ fontSize:10, letterSpacing:"0.45em", textTransform:"uppercase", color:C.accentLight, fontFamily:"'DM Sans', sans-serif", marginBottom:10 }}>A Love Story</p>
              <h1 style={{ fontFamily:"'Playfair Display', serif", color:"#fff9f5", fontSize:"clamp(2rem,5.5vw,4.5rem)", lineHeight:1.05, margin:0 }}>
                Forever &amp;<br /><em style={{ color:C.accentLight }}>Always</em>
              </h1>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ position:"absolute", right:"clamp(12px,3vw,40px)", display:"flex", flexDirection:"column", gap:14, opacity:sideOpacity, transform:`translateX(${sideTranslate}px)`, zIndex:2 }}>
          {SIDE_IMAGES.slice(2,4).map((src,i) => (
            <div key={i} className="img-zoom" style={{ width:"clamp(140px,18vw,250px)", height:"clamp(100px,13vw,185px)", border:`1px solid ${C.border}`, overflow:"hidden", boxShadow:"0 8px 30px rgba(196,120,90,0.15)" }}>
              <img src={src} alt="" loading="lazy" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div style={{ position:"absolute", bottom:40, left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", alignItems:"center", gap:8, opacity:Math.max(0,1-scrollPct*6) }}>
          <p style={{ fontSize:9, letterSpacing:"0.4em", textTransform:"uppercase", color:C.muted, fontFamily:"'DM Sans', sans-serif", margin:0 }}>Scroll</p>
          <div style={{ width:1, height:48, backgroundColor:"rgba(196,120,90,0.25)", overflow:"hidden" }}>
            <div style={{ width:"100%", height:"40%", backgroundColor:C.accent, animation:"scrollDrop 1.8s ease-in-out infinite" }} />
          </div>
        </div>
      </div>
      <style>{`@keyframes scrollDrop{0%{transform:translateY(-100%);opacity:1}80%{transform:translateY(260%);opacity:0}100%{transform:translateY(-100%);opacity:0}}`}</style>
    </section>
  );
}
