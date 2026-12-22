"use client";

const portrait = { src: "/mariana.webp", width: 1000, height: 1250 };

/** The photo rests in low light; the lamp starts on the face and follows the cursor. */
export default function Portrait() {
  const move = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${(((e.clientX - box.left) / box.width) * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty("--y", `${(((e.clientY - box.top) / box.height) * 100).toFixed(1)}%`);
  };
  const rest = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.removeProperty("--x");
    e.currentTarget.style.removeProperty("--y");
  };

  return (
    <div className="portrait" onPointerMove={move} onPointerLeave={rest}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...portrait} alt="Mariana Marques" loading="lazy" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...portrait} alt="" className="portrait__lit" loading="lazy" />
    </div>
  );
}
