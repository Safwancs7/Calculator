const disp = document.getElementById("disp");
let cur = "", prev = "", op = "";

document.querySelectorAll("[data-num]").forEach(btn => {
  btn.onclick = () => {
    cur += btn.dataset.num;
    disp.textContent = cur;
  };
});

document.querySelectorAll("[data-op]").forEach(btn => {
  btn.onclick = () => {
    if (!cur) return;
    prev = cur;
    op = btn.dataset.op;
    cur = "";
  };
});

document.querySelector("[data-act='eq']").onclick = () => {
  if (!cur || !prev) return;
  const a = +prev, b = +cur;
  let res = 0;
  if (op === "+") res = a + b;
  if (op === "-") res = a - b;
  if (op === "*") res = a * b;
  if (op === "/") res = b === 0 ? "Err" : a / b;
  disp.textContent = res;
  cur = res.toString();
  prev = "";
  op = "";
};

document.querySelector("[data-act='clr']").onclick = () => {
  cur = prev = op = "";
  disp.textContent = "0";
};

document.querySelector("[data-act='del']").onclick = () => {
  cur = cur.slice(0, -1);
  disp.textContent = cur || "0";
};
