import { useEffect, useRef, useState } from "react";
import ima1 from "../image/images.png"
import firstHPD from "../image/firstHPD.jpeg"
import ShapketAhmed from "../image/ShapketAhmed.jpeg"
import khtop1 from "../image/khtop1.jpeg"
import salateid from "../image/salateid.jpeg"
import hero from "../image/hero.jpeg"

const GALLERY = [
  {  src:`${ShapketAhmed}`, label: "my girl", sub: "Every moment with you is a treasure" },
  { src: `${firstHPD}`, label: "MY BIRTHDAY", sub: "In your arms, I found my home" },
  { src:`${khtop1}`, label: "THE Golden BEAST Hour", sub: "Chasing sunsets, holding your hand" },
  { src: `${salateid}`, label: "Endless Love", sub: "BRIDE FOR THE BRIDE" },
];

function GallerySlide({ item, index }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(0); // 0=hidden, 1=visible, 2=gone

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVis(1);
        } else {
          // check if above or below viewport
          const rect = el.getBoundingClientRect();
          if (rect.top < 0) setVis(2); // scrolled past = gone upward
          else setVis(0);              // not yet reached = hidden below
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const isEven = index % 2 === 0;

  // Entrance from left (even) or right (odd), exit upward
  const getTransform = () => {
    if (vis === 1) return "translate(0,0)";
    if (vis === 2) return "translateY(-60px)"; // exit upward
    return isEven ? "translateX(-80px)" : "translateX(80px)"; // enter from side
  };

  return (
    <div
      ref={ref}
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        backgroundColor: index % 2 === 0 ? "#fdf8f3" : "#f7ede4",
      }}
    >
      {/* Full-bleed image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: vis === 1 ? 1 : 0,
          transition: "opacity 0.9s ease",
        }}
      >
        <img
          src={item.src}
          alt={item.label}
          loading="lazy"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        {/* Overlay */}
        <div style={{ position:"absolute", inset:0, background: isEven
          ? "linear-gradient(to right, rgba(44,26,14,0.7) 0%, rgba(44,26,14,0.1) 60%)"
          : "linear-gradient(to left, rgba(44,26,14,0.7) 0%, rgba(44,26,14,0.1) 60%)"
        }} />
      </div>

      {/* Text */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: 540,
          padding: "0 48px",
          marginLeft: isEven ? 0 : "auto",
          marginRight: isEven ? "auto" : 0,
          alignSelf: "center",
          opacity: vis === 1 ? 1 : 0,
          transform: getTransform(),
          transition: "opacity 0.85s ease, transform 0.85s cubic-bezier(0.25,0.46,0.45,0.94)",
        }}
      >
        <p style={{ fontSize:10, letterSpacing:"0.4em", textTransform:"uppercase", color:"#e8b49a", fontFamily:"'DM Sans', sans-serif", marginBottom:16 }}>
          {String(index + 1).padStart(2,"0")} / {String(GALLERY.length).padStart(2,"0")}
        </p>
        <h2 style={{ fontFamily:"'Playfair Display', serif", fontSize:"clamp(2.2rem,5vw,4rem)", color:"#fff9f5", margin:"0 0 20px", lineHeight:1.1 }}>
          {item.label}
        </h2>
        <div style={{ width:50, height:2, background:"linear-gradient(90deg,#e8b49a,transparent)", marginBottom:20 }} />
        <p style={{ fontFamily:"'DM Sans', sans-serif", fontSize:16, color:"rgba(255,249,245,0.75)", lineHeight:1.75, margin:0 }}>
          {item.sub}
        </p>
      </div>
    </div>
  );
}

export default function GallerySection() {
  return (
    <section id="gallery">
      {/* Section header */}
      <div style={{ padding:"7rem clamp(24px,6vw,80px) 4rem", background:"#faf6f1", textAlign:"center" }}>
        <p style={{ fontSize:10, letterSpacing:"0.4em", textTransform:"uppercase", color:"#c4785a", fontFamily:"'DM Sans', sans-serif", marginBottom:16 }}>
          Our Gallery
        </p>
        <h2 className="gold-line" style={{ fontFamily:"'Playfair Display', serif", fontSize:"clamp(2rem,4vw,3.2rem)", color:"#2c1a0e", margin:"0 auto", display:"inline-block" }}>
          Moments Together
        </h2>
      </div>

      {/* One slide per image */}
      {GALLERY.map((item, i) => (
        <GallerySlide key={i} item={item} index={i} />
      ))}
    </section>
  );
}
