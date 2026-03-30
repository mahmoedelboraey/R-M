export default function GalleryItem({ src, alt, label, aos, delay = 0 }) {
  return (
    <div
      data-aos={aos}
      data-aos-duration="900"
      data-aos-delay={delay}
      data-aos-easing="ease-out-cubic"
      className="img-zoom"
      style={{
        position: "relative",
        overflow: "hidden",
        border: "1px solid rgba(201,168,76,0.15)",
        aspectRatio: "4/3",
        cursor: "pointer",
      }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
      {/* Hover label */}
      <div
        className="gallery-label"
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "flex-end",
          padding: 24,
          background: "linear-gradient(to top, rgba(10,10,15,0.85), transparent)",
          opacity: 0,
          transition: "opacity 0.5s ease",
        }}
      >
        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 20,
            color: "#f5f0e8",
            margin: 0,
            letterSpacing: "0.05em",
          }}
        >
          {label}
        </p>
      </div>
      <style>{`
        .img-zoom:hover .gallery-label { opacity: 1 !important; }
      `}</style>
    </div>
  );
}
