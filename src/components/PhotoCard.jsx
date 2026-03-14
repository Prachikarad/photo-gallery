import { useState } from "react";

function PhotoCard({ photo, isFavourite, onToggleFavourite }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <div className="group relative rounded-2xl overflow-hidden bg-stone-900 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        {!imgLoaded && (
          <div className="absolute inset-0 bg-stone-800 animate-pulse" />
        )}
        <img
          src={`https://picsum.photos/id/${photo.id}/600/600`}
          alt={`Photo by ${photo.author}`}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            imgLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImgLoaded(true)}
        />
      </div>

      {/* Bottom bar */}
      <div className="flex items-center justify-between px-3 py-2 bg-stone-900">
        <p className="text-amber-100 text-sm font-medium truncate pr-2">
          {photo.author}
        </p>
        <button
          onClick={() => onToggleFavourite(photo.id)}
          className="text-xl transition-transform duration-200 hover:scale-125 focus:outline-none"
          aria-label={isFavourite ? "Remove from favourites" : "Add to favourites"}
        >
          {isFavourite ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
}

export default PhotoCard;