import { useState } from 'react';
import { ImageOff } from 'lucide-react';
/** Image avec un emplacement neutre tant que le fichier n’a pas été ajouté. */
export default function SmartImage({ src, alt, className = '' }) {
  const [error, setError] = useState(false);
  if (error)
    return (
      <div className={`grid place-items-center bg-night text-mist ${className}`}>
        <span className="flex flex-col items-center gap-2 text-xs">
          <ImageOff size={22} />
          Capture à ajouter : {src}
        </span>
      </div>
    );
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setError(true)}
      className={`object-cover ${className}`}
    />
  );
}
