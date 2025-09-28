import { State } from "./state.js";

export async function commandMap(state: State) {
    const result = await state.api.fetchLocations(state.nextLocationsURL);
    for(let l of result.results) {
        console.log(l.name);
    }

    state.nextLocationsURL = result.next;
    state.prevLocationsURL = result.previous;
}

export async function commandMapb(state: State) {
    const result = await state.api.fetchLocations(state.prevLocationsURL);
    for(let l of result.results) {
        console.log(l.name);
    }

    state.nextLocationsURL = result.next;
    state.prevLocationsURL = result.previous;
}