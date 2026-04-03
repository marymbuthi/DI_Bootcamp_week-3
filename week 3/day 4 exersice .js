<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>JS Exercises</title>
</head>
<body>
<script>

// ── Inject styles ────────────────────────────────────────────
const style = document.createElement('style');
style.textContent = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: sans-serif; background: #f4f4f4; }

  nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #111;
    padding: 12px 24px;
  }
  .brand { color: #fff; font-weight: 600; font-size: 16px; }
  .user-div { display: flex; align-items: center; gap: 10px; }
  .user-div img { width: 36px; height: 36px; border-radius: 50%; }
  .user-div span { color: #fff; font-size: 14px; }

  main { max-width: 700px; margin: 2rem auto; padding: 0 1rem; }

  .card {
    background: #fff;
    border-radius: 10px;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
    border: 1px solid #e8e8e8;
  }
  .card h2 {
    font-size: 15px;
    font-weight: 600;
    color: #111;
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid #eee;
  }
  .card p, .card pre {
    font-size: 13px;
    color: #444;
    line-height: 1.7;
    margin-bottom: 0.5rem;
  }
  .card pre {
    background: #f4f4f4;
    border-radius: 6px;
    padding: 10px 14px;
    font-family: monospace;
    white-space: pre-wrap;
  }
  .tag {
    display: inline-block;
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 20px;
    margin-bottom: 0.75rem;
    background: #ede9fe;
    color: #5b21b6;
  }
  .result { color: #1d9e75; font-weight: 500; }
  .comment { color: #888; font-style: italic; }
`;
document.head.appendChild(style);

// ── Helper: create a card ─────────────────────────────────────
function makeCard(title, tag) {
  const card = document.createElement('div');
  card.classList.add('card');

  const badge = document.createElement('span');
  badge.classList.add('tag');
  badge.textContent = tag;

  const h2 = document.createElement('h2');
  h2.textContent = title;

  card.appendChild(badge);
  card.appendChild(h2);
  return card;
}

// ── Helper: add a line to a card ──────────────────────────────
function addLine(card, text, isCode = false) {
  const el = document.createElement(isCode ? 'pre' : 'p');
  el.textContent = text;
  card.appendChild(el);
}

// ── Helper: add a result line ─────────────────────────────────
function addResult(card, label, value) {
  const p = document.createElement('p');
  p.innerHTML = `${label}: <span class="result">${value}</span>`;
  card.appendChild(p);
}

// ── Build navbar ──────────────────────────────────────────────
const nav = document.createElement('nav');
const brand = document.createElement('span');
brand.classList.add('brand');
brand.textContent = 'JS Exercises';
nav.appendChild(brand);
document.body.appendChild(nav);

// ── Main container ────────────────────────────────────────────
const main = document.createElement('main');
document.body.appendChild(main);


// ============================================================
// EXERCISE 1 : SCOPE
// ============================================================
const card1 = makeCard('Exercise 1 — Scope', 'JS Scope');

addLine(card1, `// #1 — funcOne()`, true);
addLine(card1, `function funcOne() {
  let a = 5;
  if (a > 1) {
    a = 3; // reassigns same 'a' — if block does NOT create new scope for let
  }
  alert(a);
}
// PREDICTION: 3
// 'let' is function-scoped here. The if block reassigns the same variable.
// #1.2 — with const: TypeError — cannot reassign a const variable.`, true);

addLine(card1, `// #2 — funcTwo() + funcThree()`, true);
addLine(card1, `let a = 0;
function funcTwo()  { a = 5; }       // mutates global 'a'
function funcThree(){ alert(a); }

funcThree(); // PREDICTION: 0  — funcTwo hasn't run yet
funcTwo();   // global a is now 5
funcThree(); // PREDICTION: 5  — global a was mutated
// #2.2 — with const: TypeError in funcTwo (can't reassign const).`, true);

addLine(card1, `// #3 — funcFour() + funcFive()`, true);
addLine(card1, `function funcFour() { window.a = "hello"; }
function funcFive() { alert(a); }

funcFour(); funcFive();
// PREDICTION: "hello"
// window.a sets a global property. funcFive finds it via scope chain.`, true);

addLine(card1, `// #4 — funcSix()`, true);
addLine(card1, `let a = 1;
function funcSix() {
  let a = "test"; // local 'a' shadows the outer 'a'
  alert(a);
}
funcSix();
// PREDICTION: "test"
// The inner let creates a new binding — outer 'a' is untouched.
// #4.2 — with const inside: same result, but 'a' couldn't be reassigned later.`, true);

addLine(card1, `// #5 — block scope with if`, true);
addLine(card1, `let a = 2;
if (true) {
  let a = 5;          // NEW binding, block-scoped to the if block
  alert(a);           // PREDICTION: 5
}
alert(a);             // PREDICTION: 2 — outer 'a' was never touched
// #5.2 — with const: same output. const is also block-scoped.`, true);

main.appendChild(card1);


// ============================================================
// EXERCISE 2 : TERNARY OPERATOR
// ============================================================
const card2 = makeCard('Exercise 2 — Ternary Operator', 'Ternary');

const winBattle = () => true;
const experiencePoints = winBattle() ? 10 : 1;

addLine(card2, `const winBattle = () => true;
const experiencePoints = winBattle() ? 10 : 1;
console.log(experiencePoints);`, true);
addResult(card2, 'experiencePoints', experiencePoints);
console.log('Ex2 — experiencePoints:', experiencePoints);

main.appendChild(card2);


// ============================================================
// EXERCISE 3 : IS IT A STRING?
// ============================================================
const card3 = makeCard('Exercise 3 — Is it a String?', 'typeof');

const isString = (value) => typeof value === 'string';

addLine(card3, `const isString = (value) => typeof value === 'string';

console.log(isString('hello'));    // true
console.log(isString([1, 2, 4, 0])); // false`, true);
addResult(card3, "isString('hello')", isString('hello'));
addResult(card3, 'isString([1,2,4,0])', isString([1, 2, 4, 0]));
console.log('Ex3 — isString("hello"):', isString('hello'));
console.log('Ex3 — isString([1,2,4,0]):', isString([1, 2, 4, 0]));

main.appendChild(card3);


// ============================================================
// EXERCISE 4 : FIND THE SUM
// ============================================================
const card4 = makeCard('Exercise 4 — Find the Sum', 'Arrow Function');

const sum = (a, b) => a + b;

addLine(card4, `const sum = (a, b) => a + b;

console.log(sum(3, 7));   // 10
console.log(sum(12, 8));  // 20`, true);
addResult(card4, 'sum(3, 7)', sum(3, 7));
addResult(card4, 'sum(12, 8)', sum(12, 8));
console.log('Ex4 — sum(3,7):', sum(3, 7));
console.log('Ex4 — sum(12,8):', sum(12, 8));

main.appendChild(card4);


// ============================================================
// EXERCISE 5 : KG AND GRAMS
// ============================================================
const card5 = makeCard('Exercise 5 — Kg and Grams', 'Functions');

// 1. Function declaration
function kgToGramsDeclared(kg) { return kg * 1000; }

// 2. Function expression
const kgToGramsExpression = function(kg) { return kg * 1000; };

// 3. Arrow function
const kgToGrams = (kg) => kg * 1000;

addLine(card5, `// 1. Function declaration
function kgToGramsDeclared(kg) { return kg * 1000; }

// 2. Function expression
const kgToGramsExpression = function(kg) { return kg * 1000; };

// Difference: function declarations are HOISTED — they can be called
// before they appear in the code. Function expressions cannot.

// 3. Arrow function (one line)
const kgToGrams = (kg) => kg * 1000;`, true);

addResult(card5, 'kgToGramsDeclared(3)', kgToGramsDeclared(3));
addResult(card5, 'kgToGramsExpression(3)', kgToGramsExpression(3));
addResult(card5, 'kgToGrams(3)', kgToGrams(3));
console.log('Ex5 — declaration:', kgToGramsDeclared(3));
console.log('Ex5 — expression:', kgToGramsExpression(3));
console.log('Ex5 — arrow:', kgToGrams(3));

main.appendChild(card5);


// ============================================================
// EXERCISE 6 : FORTUNE TELLER
// ============================================================
const card6 = makeCard('Exercise 6 — Fortune Teller', 'IIFE');

addLine(card6, `(function(children, partner, location, job) {
  const sentence = \`You will be a \${job} in \${location}, 
  and married to \${partner} with \${children} kids.\`;
  // display in DOM...
})(2, 'Alice', 'Nairobi', 'Software Engineer');`, true);

(function(children, partner, location, job) {
  const sentence = `You will be a ${job} in ${location}, and married to ${partner} with ${children} kids.`;
  addResult(card6, 'Fortune', sentence);
})(2, 'Alice', 'Nairobi', 'Software Engineer');

main.appendChild(card6);


// ============================================================
// EXERCISE 7 : WELCOME (added to navbar)
// ============================================================
const card7 = makeCard('Exercise 7 — Welcome', 'IIFE + DOM');

addLine(card7, `(function(username) {
  // Creates profile picture + greeting and appends to navbar
})('John');`, true);
addLine(card7, '→ See the top navbar for the welcome message.');

(function(username) {
  const userDiv = document.createElement('div');
  userDiv.classList.add('user-div');

  const img = document.createElement('img');
  img.src = `https://ui-avatars.com/api/?name=${username}&background=7F77DD&color=fff&
