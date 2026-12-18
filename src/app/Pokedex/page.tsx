
import Link from "next/link";

const generations = [
    { id: 1, name: "Rouge / Bleu", color: "from-red-500 to-blue-600", icon: "🔥" },
    { id: 2, name: "Or / Argent", color: "from-yellow-400 to-slate-400", icon: "✨" },
    { id: 3, name: "Rubis / Saphir", color: "from-red-600 to-blue-500", icon: "💎" },
    { id: 4, name: "Diamant / Perle", color: "from-cyan-400 to-pink-400", icon: "💠" },
    { id: 5, name: "Noir / Blanc", color: "from-gray-600 to-gray-950", icon: "⚫" },
    { id: 6, name: "X / Y", color: "from-blue-500 to-red-500", icon: "🌌" },
    { id: 7, name: "Soleil / Lune", color: "from-orange-400 to-purple-700", icon: "☀️" },
    { id: 8, name: "Épée / Bouclier", color: "from-blue-600 to-pink-500", icon: "⚔️" },
    { id: 9, name: "Écarlate / Violet", color: "from-red-500 to-purple-700", icon: "🌟" },
];

export default function Pokedex() {
    return (
        <div className="min-h-screen bg-slate-950 px-6 py-16">

            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="text-center mb-14">
                    <p className="text-blue-400 uppercase tracking-[0.4em] text-sm font-bold">
                        Pokémon World
                    </p>

                    <h1 className="text-5xl font-black text-white mt-4">
                        Pokédex
                    </h1>

                    <p className="text-slate-400 mt-4">
                        Explorez les différentes générations Pokémon.
                    </p>

                    <Link href = {`/Pokemon`}> 
                        section recherche
                    </Link>
                </div>

                {/* Générations */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    {generations.map((generation) => (
                        <Link
                            key={generation.id}
                            href={`/Pokedex/${generation.id}`}
                            className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${generation.color} p-6 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl`}
                        >

                            {/* Décoration */}
                            <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-white/10 transition group-hover:scale-125" />

                            <div className="relative z-10">

                                <div className="flex justify-between items-center">
                                    <span className="text-white/70 font-bold text-sm">
                                        GENERATION {generation.id}
                                    </span>

                                    <span className="text-3xl">
                                        {generation.icon}
                                    </span>
                                </div>

                                <h2 className="text-2xl font-black text-white mt-8">
                                    {generation.name}
                                </h2>

                                <div className="flex justify-between items-center mt-6">
                                    <span className="text-white/80 text-sm">
                                        Découvrir les Pokémon
                                    </span>

                                    <span className="text-white text-2xl transition group-hover:translate-x-2">
                                        →
                                    </span>
                                </div>

                            </div>
                        </Link>
                    ))}

                </div>
            </div>
        </div>
    );
}
