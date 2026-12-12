
import Link from "next/link";

export default function Home() {
    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

            <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">

                {/* Texte */}
                <div>
                    <p className="text-blue-400 font-bold uppercase tracking-[0.4em] text-sm">
                        Welcome Trainer
                    </p>

                    <h1 className="text-5xl md:text-7xl font-black text-white mt-5 leading-tight">
                        Welcome to my
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                            Poke APP
                        </span>
                    </h1>

                    <p className="text-slate-400 mt-6 text-lg leading-relaxed">
                        Discover the amazing world of Pokémon.
                        Explore generations, discover Pokémon and
                        learn more about your favorite creatures.
                    </p>

                    <Link
                        href="/Pokedex"
                        className="inline-flex items-center gap-3 mt-8 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 hover:scale-105"
                    >
                        Explore Pokédex
                        <span className="text-xl">→</span>
                    </Link>
                </div>

                {/* Illustration */}
                <div className="flex justify-center relative">
                    <div className="absolute w-80 h-80 bg-blue-500/20 blur-3xl rounded-full" />

                    <img
                        src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
                        alt="Pikachu"
                        className="relative z-10 w-72 md:w-96 drop-shadow-2xl animate-bounce"
                    />
                </div>

            </div>
        </div>
    );
}

