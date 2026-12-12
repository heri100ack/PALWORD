

const typeColors: Record<string, string> = {
    fire: "from-orange-500 to-red-600",
    water: "from-blue-400 to-blue-700",
    grass: "from-green-400 to-green-700",
    electric: "from-yellow-300 to-yellow-600",
    psychic: "from-pink-400 to-purple-600",
    ice: "from-cyan-300 to-blue-400",
    dragon: "from-indigo-500 to-purple-700",
    dark: "from-gray-700 to-gray-950",
    fairy: "from-pink-300 to-pink-500",
    fighting: "from-red-700 to-orange-700",
    poison: "from-purple-500 to-purple-800",
    ground: "from-yellow-600 to-amber-800",
    rock: "from-stone-500 to-stone-700",
    bug: "from-lime-400 to-green-700",
    ghost: "from-violet-600 to-indigo-900",
    steel: "from-slate-400 to-slate-700",
    flying: "from-sky-300 to-indigo-500",
    normal: "from-gray-300 to-gray-500",
};

export default async function PokemonPage({
    params,
}: {
    params: Promise<{ id: string; idPoke: string }>;
}) {
    const { id, idPoke } = await params;
    

    const PokemonId = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${idPoke}`
    );


    if (!PokemonId.ok) {
        return <div>Pokémon introuvable</div>;
    }

    const data = await PokemonId.json();

    const { name, sprites, types, height, weight } = data;

    const mainType = types[0].type.name;
    const gradient = typeColors[mainType] || "from-gray-400 to-gray-600";

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">

            <div className={`relative w-full max-w-2xl overflow-hidden rounded-3xl bg-gradient-to-br ${gradient} p-8 shadow-2xl`}>

                {/* Décoration */}
                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10" />
                <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-black/10" />

                <div className="relative z-10">

                    {/* En-tête */}
                    <div className="flex justify-between items-center text-white">
                        <div>
                            <p className="text-sm uppercase tracking-widest opacity-80">
                                Generation {id}
                            </p>
                            <h1 className="text-4xl font-black capitalize mt-2">
                                {name}
                            </h1>
                            
                        </div>

                        <p className="text-xl font-bold opacity-80">
                            #{String(idPoke).padStart(3, "0")}
                        </p>
                    </div>

                    {/* Types */}
                    <div className="flex gap-2 mt-5">
                        {types.map((item: any) => (
                            <span
                                key={item.type.name}
                                className="rounded-full bg-white/25 px-5 py-2 text-sm font-bold uppercase text-white backdrop-blur-sm"
                            >
                                {item.type.name}
                            </span>
                        ))}
                    </div>

                    {/* Image */}
                    <div className="flex justify-center my-6">
                        <div className="rounded-full bg-white/20 p-6 backdrop-blur-sm">
                            <img
                                src={sprites.other["official-artwork"].front_default || sprites.front_default}
                                alt={name}
                                className="h-64 w-64 object-contain drop-shadow-2xl"
                            />
                        </div>
                    </div>

                    {/* Informations */}
                    <div className="grid grid-cols-2 gap-4">

                        <div className="rounded-2xl bg-white/20 p-5 text-white backdrop-blur-md">
                            <p className="text-sm opacity-80">Height</p>
                            <p className="text-3xl font-black">{height / 10} m</p>
                        </div>

                        <div className="rounded-2xl bg-white/20 p-5 text-white backdrop-blur-md">
                            <p className="text-sm opacity-80">Weight</p>
                            <p className="text-3xl font-black">{weight / 10} kg</p>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
}
