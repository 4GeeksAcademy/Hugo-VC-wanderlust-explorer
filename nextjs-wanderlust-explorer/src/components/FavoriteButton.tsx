"use client";

import { useFavorites } from "@/context/FavoritesContext";

interface FavoriteButtonProps {
  id: string;
  className?: string;
}

export function FavoriteButton({ id, className = "" }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(id);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(id)}
      className={`inline-flex items-center justify-center rounded-full border px-3 py-1.5 text-sm font-semibold transition ${
        active
          ? "border-rose-200 bg-rose-50 text-rose-700"
          : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
      } ${className}`}
      aria-label={active ? "Quitar de favoritos" : "Anadir a favoritos"}
    >
      {active ? "❤ En favoritos" : "♡ Favorito"}
    </button>
  );
}
