'use client'

import Link from "next/link";
import { useState } from "react";

interface PokemonData {
    id: number;
    name: string;
    sprites: {
        other: {
            "official-artwork": {
                front_default: string;
            };
        };
    };
    types: {
        type: {
            name: string;
        };
    }[];
}

// Couleurs associées aux types de Pokémon
const typeColors: Record<string, string> = {
    fire: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    water: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    grass: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    electric: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    psychic: "bg-pink-500/20 text-pink-400 border-pink-500/30",
    ice: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
    dragon: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
    dark: "bg-slate-700/50 text-slate-300 border-slate-600",
    fairy: "bg-rose-500/20 text-rose-400 border-rose-500/30",
    normal: "bg-slate-500/20 text-slate-300 border-slate-500/30",
    fighting: "bg-red-500/20 text-red-400 border-red-500/30",
    poison: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    ground: "bg-amber-600/20 text-amber-400 border-amber-600/30",
    rock: "bg-stone-500/20 text-stone-300 border-stone-500/30",
    bug: "bg-lime-500/20 text-lime-400 border-lime-500/30",
    ghost: "bg-violet-500/20 text-violet-400 border-violet-500/30",
    steel: "bg-zinc-400/20 text-zinc-300 border-zinc-400/30",
    flying: "bg-sky-500/20 text-sky-400 border-sky-500/30",
};

export default function Pokemon() {
    const [name, setName] = useState("");
    const [result, setResult] = useState<PokemonData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const searchFetch = async () => {
        if (!name.trim()) return;

        setLoading(true);
        setError("");
        setResult(null);

        try {
            const response = await fetch(
                `https://pokeapi.co/api/v2/pokemon/${name.trim().toLowerCase()}`
            );

            if (!response.ok) {
                throw new Error("Pokémon introuvable");
            }

            const data: PokemonData = await response.json();
            setResult(data);
        } catch (err) {
            setError("Aucun Pokémon trouvé. Vérifiez l'orthographe (en anglais).");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 px-6 py-16 text-white">
            <div className="max-w-4xl mx-auto">
                
                {/* En-tête & Barre de recherche */}
                <div className="text-center mb-12">
                    <p className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">
                        Pokédex Explorer
                    </p>
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
                        Trouvez votre <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Pokémon</span>
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-base max-w-md mx-auto mb-8">
                        Recherchez par nom (ex: pikachu, charizard, gengar) ou par numéro.
                    </p>

                    {/* Input + Bouton */}
                    <div className="relative max-w-xl mx-auto flex items-center">
                        <svg
                            className="w-5 h-5 text-slate-400 absolute left-5 pointer-events-none"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            value={name}
                            name="name"
                            onChange={(e) => setName(e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Enter') searchFetch(); }}
                            placeholder="Nom d'un Pokémon..."
                            className="w-full rounded-2xl border border-slate-800 bg-slate-900/80 pl-14 pr-32 py-4 text-white placeholder-slate-500 shadow-lg backdrop-blur-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                        <button
                            onClick={searchFetch}
                            disabled={loading}
                            className="absolute right-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-blue-500 active:scale-95 disabled:opacity-50"
                        >
                            {loading ? "..." : "Chercher"}
                        </button>
                    </div>
                </div>

                {/* État de chargement */}
                {loading && (
                    <div className="flex justify-center py-12">
                        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-800 border-t-blue-500" />
                    </div>
                )}

                {/* Message d'erreur */}
                {error && !loading && (
                    <div className="max-w-md mx-auto rounded-2xl border border-red-500/20 bg-red-500/10 p-5 text-center text-red-400">
                        <p className="text-sm font-medium">{error}</p>
                    </div>
                )}

                {/* Carte du Pokémon trouvé */}
                {result && !loading && (
                    <div className="max-w-sm mx-auto">
                        <Link
                            href={`/Pokedex/Pokemon/${result.id}`}
                            className="group relative block overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-blue-500/10"
                        >
                            {/* Halo lumineux au survol */}
                            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-500/10 blur-2xl transition-all duration-500 group-hover:bg-blue-500/20" />

                            <div className="flex items-center justify-between mb-4">
                                <span className="rounded-lg bg-slate-800 px-3 py-1 text-xs font-bold tracking-wider text-slate-400">
                                    #{String(result.id).padStart(3, "0")}
                                </span>
                                <span className="text-sm font-medium text-blue-400 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                                    Voir détails →
                                </span>
                            </div>

                            {/* Image du Pokémon */}
                            <div className="relative flex justify-center my-6">
                                <div className="absolute inset-0 m-auto h-36 w-36 rounded-full bg-slate-800/50 blur-xl transition-transform duration-300 group-hover:scale-110" />
                                <img
                                    src={result.sprites.other["official-artwork"].front_default}
                                    alt={result.name}
                                    className="relative z-10 h-44 w-44 object-contain drop-shadow-[0_10px_15px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-110"
                                />
                            </div>

                            {/* Nom et Types */}
                            <div className="text-center">
                                <h2 className="text-2xl font-extrabold capitalize text-white mb-3">
                                    {result.name}
                                </h2>

                                <div className="flex justify-center gap-2">
                                    {result.types.map((t) => (
                                        <span
                                            key={t.type.name}
                                            className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${
                                                typeColors[t.type.name] || "bg-slate-800 text-slate-300 border-slate-700"
                                            }`}
                                        >
                                            {t.type.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Link>
                    </div>
                )}

            </div>
        </div>
    );
}