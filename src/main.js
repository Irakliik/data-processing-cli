const path = require("node:path");
const readline = require("node:readline");
const REPLHandler = require("./repl");

let state = { cwd: process.cwd() };

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "> ",
});

process.stdout.write("Welcome to Data Processing CLI!\n");
process.stdout.write(`You are currently in ${state.cwd}\n`);

rl.prompt();

rl.on("SIGINT", () => {
  rl.close();
});

rl.on("close", () => {
  process.stdout.write("\nThank you for using Data Processing CLI!");
  process.exit(0);
});

rl.on("line", (input) => {
  if (input === ".exit") {
    rl.close();
  } else {
    REPLHandler(input, state);
  }

  rl.prompt();
});

module.exports = state;
