export function loadFavourites() {
  try {
    const saved = localStorage.getItem("favourites");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveFavourites(favourites) {
  localStorage.setItem("favourites", JSON.stringify(favourites));
}

function favouritesReducer(state, action) {
  let newState;

  switch (action.type) {
    case "ADD_FAVOURITE":
      newState = [...state, action.photoId];
      break;
    case "REMOVE_FAVOURITE":
      newState = state.filter((id) => id !== action.photoId);
      break;
    default:
      return state;
  }

  saveFavourites(newState);
  return newState;
}

export default favouritesReducer;