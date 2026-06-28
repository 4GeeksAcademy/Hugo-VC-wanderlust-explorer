"use client";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="relative block w-full">
      <span className="sr-only">Buscar experiencias por titulo</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Busca por titulo o palabra clave"
        className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-slate-800 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
      />
    </label>
  );
}
