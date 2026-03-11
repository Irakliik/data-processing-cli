const REPLHandler = (inp) => {
  const input = inp.trim();

  if (input === "up") {
  } else if (input === "ls") {
  } else if (input.test(/^cd\s+/)) {
  }
};

module.exports = REPLHandler;
