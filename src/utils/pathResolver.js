const path = require("path");

module.exports = (state, p) => {
  return path.resolve(state.cwd, p);
};
