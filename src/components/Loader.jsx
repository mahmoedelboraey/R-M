import { useEffect, useState } from "react";
export default function Loader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => { const t = setTimeout(()=>setVisible(false),1800); return()=>clearTimeout(t); }, []);
  if (!visible) return null;
  return (
    <div style={{ position:"fixed", inset:0, zIndex:9999, display:"flex", alignItems:"center", justifyContent:"center", backgroundColor:"#faf6f1" }}>
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:16 }}>
        <div style={{ width:44, height:44, borderRadius:"50%", border:"2px solid transparent", borderTopColor:"#c4785a", borderRightColor:"rgba(196,120,90,0.25)", animation:"spin 0.8s linear infinite" }} />
        <p style={{ fontSize:11, letterSpacing:"0.35em", textTransform:"uppercase", color:"#c4785a", fontFamily:"'DM Sans', sans-serif", animation:"pulse 1.5s ease-in-out infinite" }}>Loading</p>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}@keyframes pulse{0%,100%{opacity:0.4}50%{opacity:1}}`}</style>
    </div>
  );
}
