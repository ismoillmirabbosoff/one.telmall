export default function MeshBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <div
        className="mesh-blob animate-float"
        style={{
          width: 420,
          height: 420,
          background: "#16c172",
          top: "-80px",
          left: "-60px",
        }}
      />
      <div
        className="mesh-blob animate-float"
        style={{
          width: 380,
          height: 380,
          background: "#f97316",
          top: "10%",
          right: "-80px",
          animationDelay: "1.5s",
        }}
      />
      <div
        className="mesh-blob animate-float"
        style={{
          width: 340,
          height: 340,
          background: "#41d689",
          bottom: "-100px",
          left: "30%",
          animationDelay: "3s",
        }}
      />
    </div>
  );
}
