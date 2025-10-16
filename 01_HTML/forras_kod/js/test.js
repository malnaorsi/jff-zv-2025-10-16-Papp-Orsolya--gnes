window.addEventListener("DOMContentLoaded", () => {
  const resultsBody = document.querySelector("#test-results tbody");
  let counter = 1;

  function logResult(message, success) {
    const row = document.createElement("tr");

    const cellIndex = document.createElement("td");
    cellIndex.textContent = counter++;

    const cellMessage = document.createElement("td");
    cellMessage.textContent = message;

    const cellResult = document.createElement("td");
    cellResult.textContent = success ? "✅ OK" : "❌ HIBA";
    cellResult.style.color = success ? "green" : "red";

    row.appendChild(cellIndex);
    row.appendChild(cellMessage);
    row.appendChild(cellResult);
    resultsBody.appendChild(row);
  }

  function assert(condition, message) {
    logResult(message, condition);
  }

  // === 1. CSS kapcsolódás ellenőrzése ===
  function testCssLink() {
    const cssLink = document.querySelector('link[href="css/style.css"]');
    assert(cssLink !== null, "CSS fájl csatlakoztatva van");
  }

  // === 2. Fejléc, logó és H1 ===
  function testHeaderRow() {
    const logo = document.querySelector(".header-row img");
    assert(logo !== null, "Logó megtalálható");
    assert(logo?.alt === "PHP logó", "Logó alt attribútuma helyes");
    assert(logo?.title === "PHP logó", "Logó title attribútuma helyes");

    const h1 = document.querySelector(".header-row h1");
    assert(h1 !== null, "H1 címsor megtalálható");
    if (h1) {
      assert(h1.textContent.trim() === "PHP", "H1 szövege megfelelő");
      assert(getComputedStyle(h1).color === "rgb(119, 123, 179)", "H1 színe #777bb3");
    } else {
      assert(false, "H1 szövege megfelelő");
      assert(false, "H1 betűszíne");
    }

    const headerRow = document.querySelector(".header-row");
    if (headerRow) {
      assert(getComputedStyle(headerRow).display === "flex", "Logó és H1 egy sorban");
    } else {
      assert(false, "Logó és H1 egy sorban");
    }
  }

  // === 3. Táblázat szerkezeti tesztek ===
  function testTableStructure() {
    const table = document.querySelector("table.table-ts-info");

    const th = table.querySelector("th");
    assert(th !== null, "Táblázat fejléc megtalálható");
    if (th) {
      assert(getComputedStyle(th).textAlign === "center", "Fejléc középre igazított");
    } else {
      assert(false, "Fejléc középre igazított");
    }
    
    const tdSample = table.querySelector("td");
    if (tdSample) {
      assert(getComputedStyle(tdSample).padding === "8px", "Cellák belső margója 8px");
      assert(getComputedStyle(tdSample).borderColor === "rgb(204, 204, 204)", "Cellák határoló színe #ccc");
    } else {
      assert(false, "Cellák belső margója 8px");
      assert(false, "Cellák határoló színe #ccc");
    }

    assert(getComputedStyle(table).borderCollapse === "collapse", "Cellák között nincs térköz (összevonás)");

    const tfoot = document.querySelector(".table-ts-info tfoot td");

    if (tfoot) {
      const paddingRight = getComputedStyle(tfoot).paddingRight;
      assert(paddingRight === "20px", "Lábléc jobb oldali margó 20px");
      const textAlign = getComputedStyle(tfoot).textAlign;
      assert(textAlign === "right", "Lábléc jobbra igazított");
  } else {
      assert(false, "Lábléc jobb oldali margó 20px");
      assert(false, "Lábléc jobbra igazított")
    }
  }

  // === 4. Link tulajdonságok ===
  function testLinkProperties() {
    const table = document.querySelector(".table-ts-info");
    const link = table.querySelector("a");
    assert(link !== null, "Link megtalálható");
    assert(link?.href.includes("php.net"), "Link URL megfelelő");
    assert(link?.target === "_blank", "Link új ablakban nyílik");
    if (link) {
      assert(getComputedStyle(link).color === "rgb(0, 102, 204)", "Link színe alapállapotban #0066cc");
    } else {
      assert(false, "Link színe alapállapotban #0066cc");
    }
  }

  // === 5. Minden teszt futtatása ===
  function runAllTests() {
    testCssLink();
    testHeaderRow();
    testTableStructure();
    testLinkProperties();
  }

  runAllTests();
});
