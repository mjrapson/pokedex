import { State } from "./state.js";

export async function commandInspect(state: State, name: string) {
    if (name in state.caughtPokemon) {
        const pokemon = state.caughtPokemon[name];
        console.log(`Name: ${name}`);
        console.log(`Height: ${pokemon.height}`);
        console.log(`Weight: ${pokemon.weight}`);
        console.log(`Stats:`);
        for(const stat of pokemon.stats) {
            console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
        }
        console.log(`Types:`);
        for(const t of pokemon.types) {
            console.log(`  - ${t.type.name}`);
        }
    }
    else {
        console.log(`you have not caught that pokemon`);
    }
}