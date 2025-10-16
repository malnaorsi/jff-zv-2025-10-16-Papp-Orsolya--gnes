/*
* Ide hozza létre a createEmployee(), rollCube(), isAddEven függvényeket.
*   
*/
function isAddEven(vizsgaltTomb: number[]) number{
  let szam: number = 0;
  for (const szam of vizsgaltTomb){
    if (szam % 2 == 0)
      return false;
  }
  else 
    return true;
}
console.log(isAddEven([1,2,6,8,56]));

// Employee típus létrehozása
type Employee = {
  // egészítse ki (id, fullName, email megnevezésekkel és tipusokkal)  

};


/* ====== TESZTEK – createEmployee(), rollCube(), isAddEven() ====== */
function isInt(n: any): boolean {
  return typeof n === 'number' && isFinite(n) && Math.floor(n) === n;
}

/* UI elemek */
var taskResults = document.getElementById("task-results");
var testResults = document.getElementById("test-results");
var testCounter = 1;

function addTaskOutput(text: string) {
  if (!taskResults) return;
  var li = document.createElement("li");
  li.textContent = text;
  taskResults.appendChild(li);
}

function addTestResult(desc: string, passed: boolean) {
  if (!testResults) return;
  var tr = document.createElement("tr");
  tr.innerHTML =
    '<td>' + (testCounter++) + '</td>' +
    '<td>' + desc + '</td>' +
    '<td class="' + (passed ? 'success' : 'fail') + '">' +
    (passed ? '✅ OK' : '❌ HIBA') +
    '</td>';
  testResults.appendChild(tr);
}

var createEmployeeFn = (window as any)['createEmployee'];
var rollCubeFn       = (window as any)['rollCube'];
var isAddEvenFn      = (window as any)['isAddEven'];

/* --------- Kiírás (védetten) --------- */
if (typeof createEmployeeFn === 'function') {
  try { addTaskOutput("Employee: " + JSON.stringify(createEmployeeFn())); }
  catch { addTaskOutput("Employee: ❌ createEmployee() hiba futás közben"); }
} else {
  addTaskOutput("Employee: ❌ createEmployee() nincs definiálva");
}

if (typeof rollCubeFn === 'function') {
  try { addTaskOutput("Rolls (5): " + rollCubeFn(5).join(", ")); }
  catch { addTaskOutput("Rolls: ❌ rollCube() hiba futás közben"); }
} else {
  addTaskOutput("Rolls: ❌ rollCube() nincs definiálva");
}

if (typeof isAddEvenFn === 'function') {
  try { addTaskOutput("isAddEven(3,5): " + isAddEvenFn(3, 5)); }
  catch { addTaskOutput("isAddEven: ❌ isAddEven() hiba futás közben"); }
} else {
  addTaskOutput("isAddEven: ❌ isAddEven() nincs definiálva");
}

/* --------- Tesztek (védetten) --------- */

/* createEmployee tesztek */
if (typeof createEmployeeFn === 'function') {
  try {
    var emp = createEmployeeFn();
    addTestResult("createEmployee() hívható", true);
    addTestResult("Employee id szám", typeof emp.id === "number");
    addTestResult("Employee fullName szöveg", typeof emp.fullName === "string");
    addTestResult("Employee email szöveg", typeof emp.email === "string");
    addTestResult("Email formailag helyes (@ és .)", /\S+@\S+\.\S+/.test(emp.email));
    addTestResult("ID nem negatív egész", isInt(emp.id) && emp.id >= 0);
  } catch {
    addTestResult("createEmployee() futási hiba", false);
  }
} else {
  addTestResult("createEmployee() definiálva van", false);
  addTestResult("Employee id szám", false);
  addTestResult("Employee fullName szöveg", false);
  addTestResult("Employee email szöveg", false);
  addTestResult("Email formailag helyes (@ és .)", false);
  addTestResult("ID nem negatív egész", false);
}

/* rollCube tesztek */
if (typeof rollCubeFn === 'function') {
  try {
    var r10 = rollCubeFn(10);
    addTestResult("rollCube(10) tömbbel tér vissza", Array.isArray(r10));
    addTestResult("rollCube(10) hossza 10", r10.length === 10);
    addTestResult(
      "Értékek 1..6 között és egész számok",
      r10.every(function (n: number): boolean {
      return isInt(n) && n >= 1 && n <= 6;
      })
    );

    var r0 = rollCubeFn(0);
    addTestResult("rollCube(0) üres tömb", Array.isArray(r0) && r0.length === 0);

    var threw = false;
    try { rollCubeFn(-1); } catch { threw = true; }
    addTestResult("rollCube(-1) hibát dob", threw === true);
  } catch {
    addTestResult("rollCube() futási hiba", false);
  }
} else {
  addTestResult("rollCube() definiálva van", false);
  addTestResult("rollCube(10) tömbbel tér vissza", false);
  addTestResult("rollCube(10) hossza 10", false);
  addTestResult("Értékek 1..6 között és egész számok", false);
  addTestResult("rollCube(0) üres tömb", false);
  addTestResult("rollCube(-1) hibát dob", false);
}

/* isAddEven tesztek */
if (typeof isAddEvenFn === 'function') {
  try {
    addTestResult("isAddEven(2,4) → true", isAddEvenFn(2, 4) === true);
    addTestResult("isAddEven(1,2) → false", isAddEvenFn(1, 2) === false);
    addTestResult("isAddEven(-1,-1) → true", isAddEvenFn(-1, -1) === true);
    addTestResult("isAddEven(0,0) → true", isAddEvenFn(0, 0) === true);
    addTestResult("isAddEven(7,8) → false", isAddEvenFn(7, 8) === false);
  } catch {
    addTestResult("isAddEven() futási hiba", false);
  }
} else {
  addTestResult("isAddEven() definiálva van", false);
  addTestResult("isAddEven(2,4) → true", false);
  addTestResult("isAddEven(1,2) → false", false);
  addTestResult("isAddEven(-1,-1) → true", false);
  addTestResult("isAddEven(0,0) → true", false);
  addTestResult("isAddEven(7,8) → false", false);
}
