function displayNumbersDivisible(divisor = 23) {
    let numbers = [];
    let sum = 0;

    for (let i = 0; i <= 500; i++) {
        if (i % divisor === 0) {
            numbers.push(i);
            sum += i;
        }
    }

    console.log(numbers.join(" "));
    console.log(`Sum: ${sum}`);
}

// Running without parameters (defaults to 23)
displayNumbersDivisible();

// Bonus: Running with another number
// displayNumbersDivisible(3);
// displayNumbersDivisible(45);
const stock = { "banana": 6, "apple": 0, "pear": 12, "orange": 32, "blueberry": 1 };
const prices = { "banana": 4, "apple": 2, "pear": 1, "orange": 1.5, "blueberry": 10 };

const shoppingList = ["banana", "orange", "apple"];

function myBill() {
    let total = 0;

    for (const item of shoppingList) {
        // Rule: Check if the item exists in stock and is available (> 0)
        if (item in stock && stock[item] > 0) {
            total += prices[item];
            
            // Bonus: Decrease stock by 1
            stock[item] -= 1;
        }
    }

    return total;
}

console.log(`Total Bill: $${myBill()}`);
function changeEnough(itemPrice, amountOfChange) {
    // Quarters, Dimes, Nickels, Pennies
    const coinValues = [0.25, 0.10, 0.05, 0.01];
    let totalCash = 0;

    for (let i = 0; i < amountOfChange.length; i++) {
        totalCash += amountOfChange[i] * coinValues[i];
    }

    return totalCash >= itemPrice;
}

// Testing the examples
console.log(changeEnough(4.25, [25, 20, 5, 0])); // true
console.log(changeEnough(14.11, [2, 100, 0, 0])); // false
console.log(changeEnough(0.75, [0, 0, 20, 5])); // true
function hotelCost() {
    let nights;
    while (!nights || isNaN(nights)) {
        nights = Number(prompt("How many nights will you stay?"));
    }
    return nights * 140;
}

function planeRideCost() {
    let destination = "";
    while (destination === "") {
        destination = prompt("Where are you flying to?").trim().toLowerCase();
    }
    
    if (destination === "london") return 183;
    if (destination === "paris") return 220;
    return 300;
}

function rentalCarCost() {
    let days;
    while (!days || isNaN(days)) {
        days = Number(prompt("How many days will you rent the car?"));
    }
    
    let cost = days * 40;
    if (days > 10) {
        cost = cost * 0.95; // Applying 5% discount
    }
    return cost;
}

function totalVacationCost() {
    const hotel = hotelCost();
    const plane = planeRideCost();
    const car = rentalCarCost();
    
    console.log(`The car cost: $${car}, the hotel cost: $${hotel}, the plane tickets cost: $${plane}.`);
    return hotel + plane + car;
}

// To run the prompts:
// console.log(`Total cost: $${totalVacationCost()}`);
// Retrieve the div and log it
const containerDiv = document.getElementById("container");
console.log(containerDiv);

// Change Pete to Richard
const allLists = document.querySelectorAll("ul.list");
allLists[0].children[1].textContent = "Richard";

// Delete the second <li> of the second <ul>
allLists[1].children[1].remove();

// Change first <li> of each <ul> to your name
allLists.forEach(ul => {
    ul.children[0].textContent = "Alex";
});

// Adding classes
allLists.forEach(ul => ul.classList.add("student_list"));
allLists[0].classList.add("university", "attendance");

// Styles
containerDiv.style.backgroundColor = "lightblue";
containerDiv.style.padding = "10px";

// Hide "Dan" (Dan is actually in the second <ul> in your provided HTML)
const lis = document.querySelectorAll("li");
lis.forEach(li => {
    if (li.textContent === "Dan") li.style.display = "none";
});

// Add border to Richard
lis.forEach(li => {
    if (li.textContent === "Richard") li.style.border = "2px solid red";
});

document.body.style.fontSize = "18px";

// Bonus
if (containerDiv.style.backgroundColor === "lightblue") {
    alert("Hello Alex and Richard"); 
}
// Change ID
const navBar = document.getElementById("navBar");
navBar.setAttribute("id", "socialNetworkNavigation");

// Add Logout
const ul = navBar.querySelector("ul");
const newLi = document.createElement("li");
const textNode = document.createTextNode("Logout");
newLi.appendChild(textNode);
ul.appendChild(newLi);

// Text of first and last <li>
const firstLi = ul.firstElementChild;
const lastLi = ul.lastElementChild;
console.log("First item:", firstLi.textContent);
console.log("Last item:", lastLi.textContent);
const allBooks = [
    {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        image: "https://example.com/hobbit.jpg",
        alreadyRead: true
    },
    {
        title: "Dune",
        author: "Frank Herbert",
        image: "https://example.com/dune.jpg",
        alreadyRead: false
    }
];

const section = document.querySelector(".listBooks");

allBooks.forEach(book => {
    const bookDiv = document.createElement("div");
    
    // Create text
    const bookDetails = document.createElement("p");
    bookDetails.textContent = `${book.title} written by ${book.author}`;
    
    // Create image
    const bookImg = document.createElement("img");
    bookImg.src = book.image;
    bookImg.style.width = "100px";
    
    // Read status color
    if (bookAlreadyRead) {
        bookDetails.style.color = "red";
    }
    
    bookDiv.appendChild(bookDetails);
    bookDiv.appendChild(bookImg);
    section.appendChild(bookDiv);
});