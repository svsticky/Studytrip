// Run with: node --test
const test = require("node:test");
const assert = require("node:assert/strict");
const { planDividers } = require("../js/sections.js");

const M = (hidden = false) => ({ type: "section", paper: "maroon", hidden });
const C = (hidden = false) => ({ type: "section", paper: "cream", hidden });
const D = { type: "divider" };

test("with nothing hidden, every divider between different colours shows", () => {
  assert.deepEqual(planDividers([M(), D, C(), D, M()]), [
    { visible: true, flip: true },
    { visible: true, flip: false },
  ]);
});

test("hiding the cream section between two maroon ones hides both dividers", () => {
  // Travel (maroon), Stay (cream, empty), Day trips (maroon)
  assert.deepEqual(planDividers([M(), D, C(true), D, M()]), [
    { visible: false, flip: true },
    { visible: false, flip: true },
  ]);
});

test("two dividers left between different colours: only one shows", () => {
  assert.deepEqual(planDividers([M(), D, C(true), D, M(true), D, C()]), [
    { visible: true, flip: true },
    { visible: false, flip: true },
    { visible: false, flip: true },
  ]);
});

test("direction follows the colour above", () => {
  const [plan] = planDividers([C(), D, M(true), D, C(true), M()]);
  assert.deepEqual(plan, { visible: true, flip: false });
});

test("matching colours without a hidden section need no divider", () => {
  assert.deepEqual(planDividers([M(), M(), D, C()]), [{ visible: true, flip: true }]);
});
