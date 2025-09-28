import { State, initState } from "./state.js"

export async function startREPL() {
    let state = initState();
    state.rl.prompt();

    state.rl.on("line", async (line: string) => {
        const result = cleanInput(line);
        if(result.length === 0) {
            state.rl.prompt();
        }

        let found = false;
        for(const [name, command] of Object.entries(state.commands)) {
            if(name === result[0]){
                found = true;
                await command.callback(state, result[1]);
            }
        }
        if(found === false) {
            console.log("unknown command")
        }
        state.rl.prompt();
    });
}

export function cleanInput(input: string): string[] {
    return input.split(" ").map(x => x.toLowerCase()).filter(x => x !== "");
}