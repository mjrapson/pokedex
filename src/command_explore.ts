import { State } from "./state.js";

export async function commandExplore(state: State, area: string) {
    const results = await state.api.fetchLocation(area);
    for(const encounter of results.pokemon_encounters) {
        console.log(encounter.pokemon.name);
    }
}