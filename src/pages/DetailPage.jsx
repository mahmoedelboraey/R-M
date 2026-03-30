import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { cardData } from "../data/cardData";

const C = { accent:"#c4785a", accentLight:"#e8b49a", muted:"#9c7b6b", text:"#2c1a0e", bg:"#faf6f1" };

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const card = cardData.find(c=>c.id===parseInt(id));
  useEffect(()=>{window.scrollTo({top:0,behavior:"instant"})},[id]);

  if (!card) return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:24, backgroundColor:C.bg }}>
      <p style={{ fontSize:80, color:C.accent, fontFamily:"'Playfair Display', serif", margin:0 }}>404</p>
      <button onClick={()=>navigate("/")} style={{ color:C.muted, background:"none", border:"none", cursor:"pointer", fontFamily:"'DM Sans', sans-serif", letterSpacing:"0.2em", fontSize:12, textTransform:"uppercase" }}>← Return Home</button>
    </div>
  );

  return (
    <div style={{ minHeight:"100vh", backgroundColor:C.bg }}>
      <button onClick={()=>navigate(-1)} style={{ position:"fixed", top:32, left:32, zIndex:50, display:"flex", alignItems:"center", gap:10, padding:"10px 20px", fontSize:10, letterSpacing:"0.25em", textTransform:"uppercase", border:`1px solid rgba(196,120,90,0.35)`, color:C.accent, backgroundColor:"rgba(250,246,241,0.9)", backdropFilter:"blur(12px)", fontFamily:"'DM Sans', sans-serif", cursor:"pointer", transition:"background-color 0.3s" }}
        onMouseEnter={e=>e.currentTarget.style.backgroundColor="rgba(196,120,90,0.1)"}
        onMouseLeave={e=>e.currentTarget.style.backgroundColor="rgba(250,246,241,0.9)"}>
        ← Back
      </button>

      <div style={{ position:"relative", width:"100%", height:"clamp(300px,65vh,680px)" }}>
        <img src={card.image} alt={card.title} style={{ width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.75)", display:"block" }} />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom, transparent 35%, #faf6f1 100%)" }} />
        <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"clamp(32px,8vw,80px)" }}>
          <p style={{ fontSize:10, letterSpacing:"0.4em", textTransform:"uppercase", color:C.accentLight, fontFamily:"'DM Sans', sans-serif", marginBottom:16 }}>Moments · {String(card.id).padStart(2,"0")}</p>
          <h1 style={{ fontFamily:"'Playfair Display', serif", fontSize:"clamp(2.5rem,7vw,5rem)", color:"#fff9f5", margin:0, lineHeight:1 }}>{card.title}</h1>
        </div>
      </div>

      <div style={{ maxWidth:760, margin:"0 auto", padding:"5rem clamp(24px,6vw,48px)" }}>
        <p style={{ fontSize:"clamp(1.1rem,2.5vw,1.3rem)", lineHeight:1.8, color:C.text, fontFamily:"'Playfair Display', serif", fontStyle:"italic", marginBottom:48, opacity:0.85 }}>{card.short}</p>
        <div style={{ width:60, height:2, background:`linear-gradient(90deg,${C.accent},transparent)`, marginBottom:48 }} />
        <p style={{ fontSize:16, lineHeight:2, color:C.muted, fontFamily:"'DM Sans', sans-serif", fontWeight:300 }}>{card.description}</p>
        <button onClick={()=>navigate("/")} style={{ marginTop:64, display:"inline-flex", alignItems:"center", gap:12, padding:"14px 32px", fontSize:10, letterSpacing:"0.3em", textTransform:"uppercase", border:`1px solid rgba(196,120,90,0.4)`, color:C.accent, background:"none", fontFamily:"'DM Sans', sans-serif", cursor:"pointer", transition:"all 0.3s" }}
          onMouseEnter={e=>{e.currentTarget.style.backgroundColor=C.accent;e.currentTarget.style.color="#fff9f5"}}
          onMouseLeave={e=>{e.currentTarget.style.backgroundColor="transparent";e.currentTarget.style.color=C.accent}}>
          ← Back to Collection
        </button>
      </div>
    </div>
  );
}
