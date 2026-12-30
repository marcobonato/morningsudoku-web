"use strict";
(() => {
  const byId = id => document.getElementById(id);
  const dialog = byId("demo");
  const board = byId("board");
  const status = byId("status");
  const prompt = status.textContent;
  const text = dialog.dataset;
  const puzzle = "097038020520047000000201700009406201032000640806302900004803000000760082080190470";
  const solution = "497638125521947863368251794759486231132579648846312957674823519915764382283195476";
  const values = [...puzzle];
  const cells = [];
  let active = puzzle.indexOf("0");

  function draw() {
    cells.forEach((cell, i) => {
      const row = Math.floor(i / 9), col = i % 9;
      const number = values[i] === "0" ? "" : values[i];
      const invalid = !!number && number !== solution[i];
      const fixed = puzzle[i] !== "0";
      cell.textContent = number;
      cell.tabIndex = i === active ? 0 : -1;
      cell.classList.toggle("fixed", fixed);
      cell.classList.toggle("wrong", invalid);
      cell.classList.toggle("related", row === Math.floor(active / 9) || col === active % 9 ||
        (Math.floor(i / 27) === Math.floor(active / 27) && Math.floor(col / 3) === Math.floor(active % 9 / 3)));
      cell.classList.toggle("match", !!number && number === values[active]);
      cell.setAttribute("aria-pressed", i === active);
      const location = text.position.replace("{0}", row+1).replace("{1}", col+1);
      const note = fixed ? text.given : invalid ? text.wrong : "";
      cell.setAttribute("aria-label", [location, number || text.empty, note].filter(Boolean).join(", "));
    });
    const locked = puzzle[active] !== "0";
    byId("erase").disabled = locked || values[active] === "0";
    for (const key of byId("keys").children) key.disabled = locked;
    status.textContent = values.join("") === solution ? text.success :
      locked ? prompt : cells[active].classList.contains("wrong") ? text.tryagain : text.enter;
  }

  function select(index) {
    active = index;
    draw();
    cells[index].focus({preventScroll:true});
  }
  function enter(number) {
    if (puzzle[active] === "0") values[active] = number;
    select(active);
  }
  function addButton(parent, text, action) {
    const button = document.createElement("button");
    button.textContent = text;
    button.addEventListener("click", action);
    parent.append(button);
    return button;
  }
  values.forEach((_, i) => cells.push(addButton(board, "", () => select(i))));
  for (const digit of "123456789") addButton(byId("keys"), digit, () => enter(digit));
  byId("erase").onclick = () => enter("0");
  byId("reset").onclick = () => {
    values.splice(0, 81, ...puzzle);
    select(puzzle.indexOf("0"));
  };
  byId("start").onclick = event => {
    event.preventDefault();
    dialog.showModal();
    select(active);
  };
  byId("close").onclick = () => dialog.close();
  dialog.addEventListener("keydown", event => {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    if (/^[0-9]$/.test(event.key)) enter(event.key);
    else if (["Backspace", "Delete"].includes(event.key)) enter("0");
    else {
      const move = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-9, ArrowDown:9}[event.key];
      if (!move) return;
      select((active + move + 81) % 81);
    }
    event.preventDefault();
  });
  draw();
})();
