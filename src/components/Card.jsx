import { useNavigate } from "react-router-dom";
import { useState } from "react";

const C = { accent:"#c4785a", muted:"#9c7b6b", border:"rgba(196,120,90,0.15)", bg:"#fff8f4", text:"#2c1a0e" };

export default function Card({ card, delay = 0 }) {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);
  return (
    <div
      data-aos="zoom-in" data-aos-duration="700" data-aos-delay={delay}
      onClick={()=>navigate(`/detail/${card.id}`)}
      onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}
      style={{ backgroundColor:C.bg, border:`1px solid ${C.border}`, cursor:"pointer",
        transition:"transform 0.4s cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 0.4s ease",
        transform:hovered?"translateY(-8px) scale(1.02)":"none",
        boxShadow:hovered?"0 24px 50px rgba(196,120,90,0.18)":"0 2px 12px rgba(196,120,90,0.06)" }}
    >
      <div className="img-zoom" style={{ aspectRatio:"16/9", overflow:"hidden" }}>
        <img src={card.image} alt={card.title} loading="lazy" style={{ width:"100%", height:"160%", objectFit:"cover", display:"block" }} />
      </div>
      <div style={{ padding:"22px 26px 26px" }}>
        <p style={{ fontSize:9, letterSpacing:"0.35em", textTransform:"uppercase", color:C.accent, fontFamily:"'DM Sans', sans-serif", marginBottom:10 }}>Moments</p>
        <h3 style={{ fontFamily:"'Playfair Display', serif", fontSize:21, color:C.text, margin:"0 0 10px", lineHeight:1.3 }}>{card.title}</h3>
        <p style={{ fontSize:14, lineHeight:1.75, color:C.muted, fontFamily:"'DM Sans', sans-serif", marginBottom:18 }}>{card.short}</p>
        <div style={{ display:"flex", alignItems:"center", gap:hovered?12:8, fontSize:10, letterSpacing:"0.25em", textTransform:"uppercase", color:C.accent, fontFamily:"'DM Sans', sans-serif", transition:"gap 0.3s ease" }}>
          <span>DETAILS</span><span>→</span>
        </div>
      </div>
    </div>
  );
}
