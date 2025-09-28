import { createInterface, type Interface } from "readline";
import { commandCatch } from "./command_catch.js";
import { commandExplore } from "./command_explore.js"
import { commandInspect } from "./command_inspect.js";
import { commandMap, commandMapb } from "./command_map.js";
import { commandHelp } from "./command_help.js";
import { commandExit } from "./command_exit.js";
import { PokeAPI } from "./pokeapi.js";
import { Pokemon } from "./pokeapi.js";
import { commandPokedex } from "./command_pokedex.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    rl: Interface,
    commands: Record<string, CLICommand>,
    api: PokeAPI
    nextLocationsURL: string,
    prevLocationsURL: string,
    caughtPokemon: Record<string, Pokemon>;
};

export function getCommands(): Record<string, CLICommand> {
    return {
        catch: {
            name: "catch",
            description: "Catch a Pokemon",
            callback: commandCatch,
        },
        explore: {
            name: "explore",
            description: "Explore an area",
            callback: commandExplore,
        },
        inspect: {
            name: "inspect",
            description: "Inspect a caught Pokemon",
            callback: commandInspect,
        },
        map: {
            name: "map",
            description: "Display the next 20 locations",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Display the previous 20 locations",
            callback: commandMapb,
        },
        pokedex: {
             name: "pokedex",
             description: "List all Pokemon in the Pokedex",
             callback: commandPokedex,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
    };
}

export function initState(): State {
    return {
        rl: createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: "Pokedex > "
            }),
        commands: getCommands(),
        api: new PokeAPI(),
        nextLocationsURL: "",
        prevLocationsURL: "",
        caughtPokemon: {},
    };
};