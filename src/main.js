const path = require("node:path");
const readline = require("node:readline");

let cwd = process.cwd();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "> ",
});

process.stdout.write("Welcome to Data Processing CLI!\n");
process.stdout.write(`You are currently in ${cwd}\n`);

rl.prompt();

rl.on("SIGINT", () => {
  rl.write("CTRL + C");
  rl.close();
});

rl.on("close", () => {
  process.stdout.write("\nThank you for using Data Processing CLI!");
  process.exit(0);
});

rl.on("line", (input) => {
  if (input === ".exit") {
    rl.close();
  }

  rl.prompt();
});

module.exports = cwd;
