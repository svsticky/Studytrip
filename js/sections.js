/* ============================================================
   Which wave dividers to show once empty sections are hidden.
   Pure function; loaded before main.js and testable in Node (test/).
   ============================================================ */

// nodes: the page in order, as { type: "section", paper: "maroon" | "cream", hidden }
// or { type: "divider" }. Returns one { visible, flip } per divider, in order.
// Between two visible sections, one divider shows if their colours differ
// (flipped when maroon is above), and none when they match.
function planDividers(nodes) {
  const plan = [];
  let above = null; // last visible section
  let run = []; // dividers since that section

  const close = (below) => {
    run.forEach((index, i) => {
      const differs = above && below && above.paper !== below.paper;
      plan[index] = {
        visible: Boolean(differs) && i === 0,
        flip: above?.paper === "maroon",
      };
    });
    run = [];
  };

  nodes.forEach((node) => {
    if (node.type === "divider") {
      run.push(plan.length);
      plan.push(null);
    } else if (!node.hidden) {
      close(node);
      above = node;
    }
  });
  // Dividers after the last section lead out of the page; leave them as they are.
  run.forEach((index) => (plan[index] = { visible: true, flip: above?.paper === "maroon" }));
  return plan;
}

if (typeof module !== "undefined") {
  module.exports = { planDividers };
}
