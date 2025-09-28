import { State } from "./state.js";

export async function commandCatch(state: State, name: string) {
    console.log(`Throwing a Pokeball at ${name}...`);
    const pokemon = await state.api.fetchPokemon(name);
    const res = Math.floor(Math.random() * pokemon.base_experience);
    if (res > 40) {
        console.log(`${name} escaped!`);
        return;
    }

    console.log(`${name} was caught!`);
    console.log("You may now inspect it with the inspect command.");
    state.caughtPokemon[name] = pokemon;
}