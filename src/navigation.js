const pathResolver = require("./utils/pathResolver");
const { readdirSync, statSync } = require("fs");
const path = require("path");
const up = (state) => {
  state.cwd = path.dirname(state.cwd);
  console.log(state.cwd);
};

const ls = (state) => {
  console.log(state.cwd);
  const dir = readdirSync(state.cwd);
  const dirArr = dir.map((f) => {
    const resolvedPath = pathResolver(state, f);
    return statSync(resolvedPath).isDirectory()
      ? `${f}\t[folder]`
      : `${f}\t[file]`;
  });

  dirArr.forEach((f) => console.log(f));
};

const cd = (state, input) => {
  const path = input.split(" ")[1];
  const resolvedPath = pathResolver(state, path);
  try {
    const dir = readdirSync(resolvedPath);
    state.cwd = resolvedPath;
    console.log(resolvedPath);
  } catch (err) {
    console.error("Operation faild");
  }
};

module.exports = { up, ls, cd };
