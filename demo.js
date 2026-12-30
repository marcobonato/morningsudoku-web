"use strict";
(() => {
  const byId = id => document.getElementById(id);
  const dialog = byId("demo");
  const board = byId("board");
  const status = byId("status");
  const prompt = status.textContent;
  const en = document.documentElement.lang === "en";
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
      const label = en ? `Row ${row+1}, column ${col+1}, ${number || "empty"}` :
        `Riga ${row+1}, colonna ${col+1}, ${number || "vuota"}`;
      cell.setAttribute("aria-label", label + (fixed ? (en ? ", given" : ", fissa") :
        invalid ? (en ? ", incorrect" : ", errata") : ""));
    });
    const locked = puzzle[active] !== "0";
    byId("erase").disabled = locked || values[active] === "0";
    for (const key of byId("keys").children) key.disabled = locked;
    status.textContent = values.join("") === solution ? (en ? "Well done! Puzzle solved." : "Complimenti! Griglia completata.") :
      locked ? prompt : cells[active].classList.contains("wrong") ?
        (en ? "Try a different number." : "Prova un’altra cifra.") :
        (en ? "Enter a number or select another cell." : "Inserisci una cifra o scegli un’altra casella.");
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
