/* ===== 1. Páros-e? ===== */
function isOdd(num) {
if (num % 2 == 0){
  return false;
}
else
  return true;
}


/* ===== 2. Nagybetűk száma ===== */
function countLowerCaseLetters(text) {
let elemek = leirasSzoveg.split("");
let ujSzoveg = elemek[0].toLowerCase();
for (let i = 1;i<elemek.length;i++){
  ujSzoveg+=elemek[i].charAt(0).toUppercase() + elemek[i].substring[1].toLowerCase();
}
return ujSzoveg
}
console.log(countLowerCaseLetters("Ez Egy Teszt"))


/* ===== 3. Aktuális hónap ===== */
function getCurrentMonth() {
}

/* ----- Eredmények megjelenítése ----- */
window.addEventListener('DOMContentLoaded', () => {
  const ul = document.getElementById('results');
  const examples = [
    [`isOdd(7) → ${isOdd(7)}`],
    [`isOdd(12) → ${isOdd(12)}`],
    [`countLowerCaseLetters("Ez Egy Teszt") → ${countLowerCaseLetters("Ez Egy Teszt")}`],
    [`getCurrentYear() → ${getCurrentYear()}`],
  ];

  examples.forEach(([txt]) => {
    const li = document.createElement('li');
    li.textContent = txt;
    ul.appendChild(li);
  });
});
