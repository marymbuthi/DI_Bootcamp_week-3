// 1. Retrieve the h1 and console.log it
const h1 = document.querySelector("h1");
console.log(h1);

// 2. Remove the last paragraph in the <article>
const article = document.querySelector("article");
const paragraphs = article.querySelectorAll("p");
paragraphs[paragraphs.length - 1].remove();

// 3. Change background of h2 to red on click
const h2 = document.querySelector("h2");
h2.addEventListener("click", () => {
    h2.style.backgroundColor = "red";
});

// 4. Hide h3 when clicked
const h3 = document.querySelector("h3");
h3.addEventListener("click", () => {
    h3.style.display = "none";
});

// 5. Add button to make paragraph text bold
// Note: Make sure to add <button id="boldBtn">Click Me</button> to your HTML!
const button = document.createElement("button");
button.textContent = "Make Bold";
document.body.appendChild(button); // Adding it dynamically

button.addEventListener("click", () => {
    const allParagraphs = document.querySelectorAll("p");
    allParagraphs.forEach(p => p.style.fontWeight = "bold");
});

// BONUS 1: Random font size on h1 hover
h1.addEventListener("mouseover", () => {
    const randomSize = Math.floor(Math.random() * 101); // 0 to 100
    h1.style.fontSize = `${randomSize}px`;
});

// BONUS 2: Fade out 2nd paragraph on hover
// First, add this fade class to your CSS:
// .fade { opacity: 0; transition: opacity 1s ease; }
const secondP = document.querySelectorAll("p")[1];
secondP.addEventListener("mouseover", () => {
    secondP.classList.add("fade");
});
// 1. Retrieve the form
const form = document.querySelector("form");
console.log(form);

// 2. Retrieve by ID
const fNameById = document.getElementById("fname");
const lNameById = document.getElementById("lname");
console.log(fNameById, lNameById);

// 3. Retrieve by name attribute
const fNameByName = document.getElementsByName("firstname")[0];
const lNameByName = document.getElementsByName("lastname")[0];
console.log(fNameByName, lNameByName);

// 4. Handle submit event
form.addEventListener("submit", (event) => {
    // We use event.preventDefault() to stop the page from refreshing 
    // when the form submits. This keeps our JS state alive!
    event.preventDefault();

    const firstNameValue = fNameById.value.trim();
    const lastNameValue = lNameById.value.trim();

    // Check if inputs are empty
    if (firstNameValue === "" || lastNameValue === "") {
        alert("Please fill in both fields.");
        return;
    }

    const ul = document.querySelector(".usersAnswer");
    ul.innerHTML = ""; // Clear previous answers

    const liFirst = document.createElement("li");
    const liLast = document.createElement("li");

    liFirst.textContent = firstNameValue;
    liLast.textContent = lastNameValue;

    ul.appendChild(liFirst);
    ul.appendChild(liLast);
});
// 1. Declare global variable
let allBoldItems;

// 2. Function to collect bold items
function getBoldItems() {
    allBoldItems = document.querySelectorAll("strong");
}

// 3. Function to highlight blue
function highlight() {
    allBoldItems.forEach(item => {
        item.style.color = "blue";
    });
}

// 4. Function to return to black
function returnItemsToDefault() {
    allBoldItems.forEach(item => {
        item.style.color = "black";
    });
}

// Execute collection first so array isn't empty!
getBoldItems();

const paragraph = document.querySelector("p");

// 5. Add event listeners to the paragraph
paragraph.addEventListener("mouseover", highlight);
paragraph.addEventListener("mouseout", returnItemsToDefault);
const sphereForm = document.getElementById("MyForm");

sphereForm.addEventListener("submit", (event) => {
    event.preventDefault(); // Stop page reload

    const radiusInput = document.getElementById("radius").value;
    const volumeInput = document.getElementById("volume");

    const r = parseFloat(radiusInput);

    if (isNaN(r) || r < 0) {
        alert("Please enter a valid positive number for the radius.");
        return;
    }

    // Applying formula: (4/3) * pi * r^3
    const volume = (4 / 3) * Math.PI * Math.pow(r, 3);

    // Output formatted to 2 decimal places
    volumeInput.value = volume.toFixed(2);
});