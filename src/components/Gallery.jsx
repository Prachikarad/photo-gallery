import { useReducer, useCallback, useMemo, useState } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import favouritesReducer, { loadFavourites } from "../reducers/favouritesReducer";
import PhotoCard from "./PhotoCard";

function Gallery() {
  const { photos, loading, error } = useFetchPhotos();
  const [favourites, dispatch] = useReducer(favouritesReducer, [], loadFavourites);
  const [searchQuery, setSearchQuery] = useState("");
  const [showFavouritesOnly, setShowFavouritesOnly] = useState(false);

  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value);
  }, []);

  const handleToggleFavourite = useCallback((photoId) => {
    const isFav = favourites.includes(photoId);
    dispatch({
      type: isFav ? "REMOVE_FAVOURITE" : "ADD_FAVOURITE",
      photoId,
    });
  }, [favourites]);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) => {
      const matchesSearch = photo.author
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesFav = showFavouritesOnly
        ? favourites.includes(photo.id)
        : true;
      return matchesSearch && matchesFav;
    });
  }, [photos, searchQuery, favourites, showFavouritesOnly]);

  return (
    <div className="min-h-screen bg-stone-950 text-amber-50 px-4 py-10">
      <div className="max-w-6xl mx-auto mb-10 text-center">
        <h1 className="text-5xl font-bold tracking-tight text-amber-300 mb-1">
          Lumière
        </h1>
        <p className="text-stone-400 text-sm tracking-widest uppercase">
          A curated photo gallery
        </p>
      </div>

      <div className="max-w-6xl mx-auto mb-8 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search by author..."
          className="flex-1 bg-stone-800 border border-stone-700 rounded-xl px-4 py-3 text-amber-100 placeholder-stone-500 focus:outline-none focus:border-amber-400 transition-colors"
        />
        <button
          onClick={() => setShowFavouritesOnly((prev) => !prev)}
          className={`px-5 py-3 rounded-xl font-medium transition-all duration-200 ${
            showFavouritesOnly
              ? "bg-amber-400 text-stone-900"
              : "bg-stone-800 border border-stone-700 text-amber-300 hover:border-amber-400"
          }`}
        >
          {showFavouritesOnly ? "❤️ Favourites" : "🤍 Show Favourites"}
        </button>
      </div>

      {loading && (
        <div className="flex justify-center items-center h-48">
          <div className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {error && (
        <div className="max-w-md mx-auto mt-20 text-center">
          <p className="text-red-400 text-lg">⚠️ {error}</p>
          <p className="text-stone-500 mt-2 text-sm">Please try refreshing the page.</p>
        </div>
      )}

      {!loading && !error && filteredPhotos.length === 0 && (
        <div className="text-center mt-20 text-stone-500">
          No photos found for "{searchQuery}"
        </div>
      )}

      {!loading && !error && (
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredPhotos.map((photo) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              isFavourite={favourites.includes(photo.id)}
              onToggleFavourite={handleToggleFavourite}
            />
          ))}
        </div>
      )}

      <p className="text-center text-stone-700 text-xs mt-16">
        Photos from Picsum · Built with React + Vite + Tailwind
      </p>
    </div>
  );
}

export default Gallery;