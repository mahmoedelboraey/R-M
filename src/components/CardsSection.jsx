import Card from "./Card";
import { cardData } from "../data/cardData";

export default function CardsSection() {
  return (
    <section id="collection" style={{ paddingBlock:"8rem", paddingInline:"clamp(24px,6vw,80px)", maxWidth:1280, margin:"0 auto" }}>
      <div style={{ width:"100%", height:1, background:"linear-gradient(90deg,transparent,rgba(196,120,90,0.3),transparent)", marginBottom:"8rem" }} />
      <div data-aos="fade-up" data-aos-duration="700" style={{ marginBottom:"5rem" }}>
        <p style={{ fontSize:10, letterSpacing:"0.4em", textTransform:"uppercase", color:"#c4785a", fontFamily:"'DM Sans', sans-serif", marginBottom:16 }}>The Full Album</p>
        <h2 className="gold-line" style={{ fontFamily:"'Playfair Display', serif", fontSize:"clamp(2rem,4vw,3.2rem)", color:"#2c1a0e", margin:0, lineHeight:1.15 }}>Collection</h2>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,300px),1fr))", gap:22 }}>
        {cardData.map((card,i)=><Card key={card.id} card={card} delay={i*80} />)}
      </div>
    </section>
  );
}
