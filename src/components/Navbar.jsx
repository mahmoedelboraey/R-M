import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const C = { accent:"#c4785a", muted:"#9c7b6b", bg:"rgba(250,246,241,0.95)", border:"rgba(196,120,90,0.15)" };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Gallery", href: "#gallery" },
    { label: "Collection", href: "#collection" },
    { label: "About", href: "#about" },
  ];

  return (
    <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, transition:"all 0.5s", backgroundColor: scrolled ? C.bg : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? `1px solid ${C.border}` : "none" }}>
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 clamp(24px,4vw,48px)", height:72, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <Link to="/" style={{ fontSize:22, letterSpacing:"0.2em", textTransform:"uppercase", fontFamily:"'Playfair Display', serif", color:C.accent, textDecoration:"none" }}>
          R & M
        </Link>
        <div className="hidden md:flex" style={{ display:"flex", alignItems:"center", gap:40 }}>
          {navLinks.map(({ label, href }) => (
            <a key={label} href={href} style={{ fontSize:11, letterSpacing:"0.25em", textTransform:"uppercase", color:C.muted, textDecoration:"none", fontFamily:"'DM Sans', sans-serif", transition:"color 0.3s" }}
              onMouseEnter={e=>e.target.style.color=C.accent} onMouseLeave={e=>e.target.style.color=C.muted}>
              {label}
            </a>
          ))}
          <a href="#collection" style={{ padding:"8px 24px", fontSize:10, letterSpacing:"0.25em", textTransform:"uppercase", border:`1px solid ${C.accent}`, color:C.accent, textDecoration:"none", fontFamily:"'DM Sans', sans-serif", transition:"all 0.3s" }}
            onMouseEnter={e=>{e.target.style.backgroundColor=C.accent;e.target.style.color="#fff9f5"}}
            onMouseLeave={e=>{e.target.style.backgroundColor="transparent";e.target.style.color=C.accent}}>
            Explore
          </a>
        </div>
        <button onClick={()=>setMenuOpen(!menuOpen)} style={{ display:"none", flexDirection:"column", gap:6, padding:8, background:"none", border:"none", cursor:"pointer" }} className="menu-btn" aria-label="Menu">
          {[0,1,2].map(i=>(
            <span key={i} style={{ display:"block", width:24, height:1, backgroundColor:C.accent, transition:"all 0.3s",
              transform: menuOpen?(i===0?"rotate(45deg) translateY(7px)":i===2?"rotate(-45deg) translateY(-7px)":"scaleX(0)"):"none" }} />
          ))}
        </button>
      </div>
      <div style={{ maxHeight:menuOpen?"300px":"0", overflow:"hidden", transition:"max-height 0.5s ease", backgroundColor:C.bg }}>
        {navLinks.map(({ label, href }) => (
          <a key={label} href={href} style={{ display:"block", padding:"16px 32px", fontSize:11, letterSpacing:"0.25em", textTransform:"uppercase", color:C.muted, textDecoration:"none", borderBottom:`1px solid ${C.border}`, fontFamily:"'DM Sans', sans-serif" }} onClick={()=>setMenuOpen(false)}>
            {label}
          </a>
        ))}
      </div>
      <style>{`@media(max-width:768px){.menu-btn{display:flex!important}}`}</style>
    </nav>
  );
}
