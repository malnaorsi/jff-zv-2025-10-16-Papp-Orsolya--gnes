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

  // === 1. Bootstrap CDN ellenőrzés ===
  function testBootstrapCDN() {
    const bootstrapLink = document.querySelector('link[href*="bootstrap"]');
    assert(bootstrapLink !== null, "Bootstrap CDN csatlakoztatva");
  }

  // === 2. Form szerkezeti és stílus osztályok ===
  function testFormStructure() {
    const form = document.getElementById("loginForm");
    assert(form !== null, "Űrlap megtalálható");

    if (form) {
      const classes = form?.classList || [];
      ["p-4", "bg-white", "shadow", "rounded"].forEach(cls => {
        assert(classes.contains(cls), `Űrlap rendelkezik '${cls}' osztállyal`);
      });
    } else {
      ["p-4", "bg-white", "shadow", "rounded"].forEach(cls => {
        assert(false, `Űrlap rendelkezik '${cls}' osztállyal`);
      });
    }
  }

  // === 3. Input mezők és attribútumaik ===
  function testInputFields() {
    const password = document.getElementById("password");

    assert(document.getElementById("email") !== null, "Email mező megtalálható");
    assert(password !== null, "Jelszó mező megtalálható");

    if (document.getElementById("email")) {
      assert((document.getElementById("email")).classList.contains("form-control"), "Email mező megfelelő osztályt kapott");
      assert((document.getElementById("email")).getAttribute("type") === "email", "Email mező típusa megfelelő");
      assert((document.getElementById("email")).hasAttribute("required"), "Email mező kötelező");
    } else {
      assert(false, "Email mező nem található");
      assert(false, "Email mező típusa nem megfelelő");
      assert(false, "Email mező kötelező");
    }

    if (password) {
      assert(password.classList.contains("form-control"), "Jelszó mező megfelelő osztályt kapott");
      assert(password.getAttribute("type") === "password", "Jelszó mező típusa megfelelő");
      assert(password.hasAttribute("required"), "Jelszó mező kötelező");
    } else {
      assert(false, "Jelszó mező nem található");
      assert(false, "Jelszó mező típusa nem megfelelő");
      assert(false, "Jelszó mező kötelező");
    }
  }

  // === 4. Label-Input kapcsolatok ===
  function testLabelAssociations() {
    const passwordLabel = document.querySelector('label[for="password"]');

    assert(document.querySelector('label[for="email"]') !== null, "Email label megtalálható és kapcsolódik inputhoz");
    assert(passwordLabel !== null, "Jelszó label megtalálható és kapcsolódik inputhoz");

    if (document.querySelector('label[for="email"]')) {
      assert((document.querySelector('label[for="email"]')).classList.contains("form-label"), "Email címke megfelelő osztályt kapott");
    } else {
      assert(false, "Email címke megfelelő osztályt kapott");
    }

    if (passwordLabel) {
      assert(passwordLabel.classList.contains("form-label"), "Jelszó label megfelelő osztályt kapott");
    } else {
      assert(false, "Jelszó label megfelelő osztályt kapott");
    }
  }

  // === 5. Gomb ellenőrzés ===
  function testButton() {
    const button = document.querySelector("button[type='submit']");
    assert(button !== null, "Bejelentkezés gomb megtalálható");
    assert(button?.classList.contains("btn"), "Gomb megfelelő osztályt - gomb");
    assert(button?.classList.contains("btn-success"), "Gomb megfelelő osztályt - zöld");
  }

  // === 6. Összes teszt futtatása ===
  function runAllTests() {
    testBootstrapCDN();
    testFormStructure();
    testInputFields();
    testLabelAssociations();
    testButton();
  }

  runAllTests();
});
