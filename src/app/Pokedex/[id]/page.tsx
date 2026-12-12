
import Link from "next/link";

export default async function Generation({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const response = await fetch(
        `https://pokeapi.co/api/v2/generation/${id}`
    );
    

    const data = await response.json();
    const result = data.pokemon_species;

    return (
        <div className="min-h-screen bg-slate-950 px-6 py-12">

            {/* Titre */}
            <div className="max-w-6xl mx-auto mb-10">
                <p className="text-sm uppercase tracking-widest text-blue-400">
                    Pokedex
                </p>

                <h1 className="text-4xl font-black text-white mt-2">
                    Generation {id}
                </h1>

                <p className="text-slate-400 mt-2">
                    Découvrez les {result.length} Pokémon de cette génération.
                </p>
            </div>

            {/* Liste des Pokémon */}
            <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">

                {result.map((pokemon: { name: string; url: string }) => {
                    const pokemonId = pokemon.url.split("/")[6];

                    return (
                        <Link
                            key={pokemon.name}
                            href={`/Pokedex/${id}/Pokemon/${pokemonId}`}
                            className="group rounded-2xl border border-slate-800 bg-slate-900 p-5 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:bg-slate-800"
                        >
                            <div className="flex justify-between items-center">

                                <span className="text-xs font-bold text-slate-500">
                                    #{pokemonId.padStart(3, "0")}
                                </span>

                                <span className="text-blue-400 opacity-0 transition group-hover:opacity-100">
                                    →
                                </span>
                            </div>

                            <h2 className="mt-5 text-lg font-bold capitalize text-white">
                                {pokemon.name}
                            </h2>

                            <p className="mt-2 text-xs text-slate-500">
                                Voir le Pokémon
                            </p>
                        </Link>
                    );
                })}

            </div>
        </div>
    );
}
