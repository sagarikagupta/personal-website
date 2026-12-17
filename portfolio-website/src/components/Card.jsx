import React, { useState, useRef } from "react";

const Card = ({ title, description, image, link, alt, tags, live }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setOpacity(0.2);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(0.2)}
      onMouseLeave={() => setOpacity(0)}
      className="card w-full h-full bg-base-100 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition duration-300 rounded-2xl flex flex-col"
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          opacity,
          background: `radial-gradient(circle at ${position.x}px ${position.y}px, rgba(255, 255, 255, 0.2), transparent 90%)`,
          transition: 'opacity 0.3s ease',
        }}
      />
      {image && (
        <figure>
          <img src={image} alt={alt || title} className="h-48 w-full object-cover" />
        </figure>
      )}
      <div className="card-body flex flex-col flex-grow">
        <h2 className="card-title text-[oklch(var(--s))] text-2xl">{title}</h2>
        <p className="flex-grow">{description}</p>
        {tags && (
          <div className="flex flex-wrap gap-2 pt-2">
            {tags.map((tag) => (
              <span key={tag} className="badge badge-outline">{tag}</span>
            ))}
          </div>
        )}
        <div className="card-actions justify-end pt-4">
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer">
              <button className="btn btn-secondary rounded-lg">Live Demo</button>
            </a>
          )}
          <a href={link} target="_blank" rel="noopener noreferrer">
            <button className="btn btn-neutral hover:btn-secondary rounded-lg">View Project</button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Card;
