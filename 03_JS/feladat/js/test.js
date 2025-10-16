window.addEventListener('DOMContentLoaded', () => {
  const tbody  = document.querySelector('#test-results tbody');
  let   index  = 1;

  function addRow(desc, ok) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${index++}</td>
      <td>${desc}</td>
      <td style="color:${ok?'green':'red'}">${ok?'✅ OK':'❌ HIBA'}</td>`;
    tbody.appendChild(tr);
  }

  /* ===== Teszt 1 – isEven ===== */
  addRow('isOdd(4) → true',  isOdd(4)  === false);
  addRow('isOdd(5) → false', isOdd(5)  === true);
  addRow('isOdd(0) → true',  isOdd(0)  === false);

  /* ===== Teszt 2 – countLowerCaseLetters ===== */
  addRow('countLowerCaseLetters("ABCdef") → 3',
         countLowerCaseLetters('ABCdef') === 3);
  addRow('countLowerCaseLetters("noCaps") → 1',
         countLowerCaseLetters('noCaps') === 1);
  addRow('countLowerCaseLetters("") → 0',
         countLowerCaseLetters('') === 0);

  /* ===== Teszt 3 – getCurrentYear ===== */
  const thisMonth = new Date().getMonth() + 1;
  addRow(`getMonth() → ${thisMonth}`,
         getCurrentMonth() === thisMonth);
});
