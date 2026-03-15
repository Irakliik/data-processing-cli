const { up, ls, cd } = require("./navigation");
const fs = require("fs");
const REPLHandler = (inp, state) => {
  const input = inp.trim();

  if (input === "up") {
    up(state);
  } else if (input === "ls") {
    ls(state);
  } else if (/^cd\s+/.test(input)) {
    cd(state, input);
  } else if (input === "cwd") {
  }
};

module.exports = REPLHandler;
