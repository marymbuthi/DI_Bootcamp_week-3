const people = ["Greg", "Mary", "Devon", "James"];

// 1. Remove "Greg"
people.shift();

// 2. Replace "James" with "Jason"
people[people.indexOf("James")] = "Jason";

// 3. Add your name at the end
people.push("Alex"); // replace "Alex" with your actual name

// 4. Console.log Mary’s index
console.log(people.indexOf("Mary"));

// 5. Make a copy that does not include “Mary” or your name
// Now people = ["Mary", "Devon", "Jason", "Alex"]
const peopleCopy = people.slice(1, 3);
console.log(peopleCopy);

// 6. Index of "Foo"
console.log(people.indexOf("Foo")); 
// returns -1 because "Foo" is NOT in the array

// 7. Create a variable last with the last element of the array
const last = people[people.length - 1];
console.log(last);

// Part II - Loops

// 8. Log each person
for (let person of people) {
  console.log(person);
}

// 9. Log each person and stop after “Devon”
for (let person of people) {
  console.log(person);
  if (person === "Devon") break;
}
const colors = ["blue", "red", "green", "purple", "black"];

// Regular version
for (let i = 0; i < colors.length; i++) {
  console.log(`My #${i + 1} choice is ${colors[i]}`);
}

// Bonus: add suffixes
const suffixes = ["st", "nd", "rd", "th", "th"];
for (let i = 0; i < colors.length; i++) {
  console.log(`My ${i + 1}${suffixes[i]} choice is ${colors[i]}`);
}
let num = prompt("Please enter a number:");

// Convert string to number
num = Number(num);

while (num < 10) {
  num = Number(prompt("Number is too small, enter a new number:"));
}
console.log("Number is 10 or greater.");
const building = {
  numberOfFloors: 4,
  numberOfAptByFloor: {
    firstFloor: 3,
    secondFloor: 4,
    thirdFloor: 9,
    fourthFloor: 2,
  },
  nameOfTenants: ["Sarah", "Dan", "David"],
  numberOfRoomsAndRent: {
    sarah: [3, 990],
    dan: [4, 1000],
    david: [1, 500],
  },
};

// 1. Number of floors
console.log(building.numberOfFloors);

// 2. Apartments on floors 1 and 3
console.log(building.numberOfAptByFloor.firstFloor);
console.log(building.numberOfAptByFloor.thirdFloor);

// 3. Name of second tenant and number of rooms
const secondTenant = building.nameOfTenants[1];
console.log(secondTenant, building.numberOfRoomsAndRent.dan[0]);

// 4. Compare Sarah + David rent with Dan’s
const sarahRent = building.numberOfRoomsAndRent.sarah[1];
const davidRent = building.numberOfRoomsAndRent.david[1];
const danRent = building.numberOfRoomsAndRent.dan[1];

if (sarahRent + davidRent > danRent) {
  building.numberOfRoomsAndRent.dan[1] = 1200;
}
console.log(building.numberOfRoomsAndRent.dan[1]);
const family = {
  father: "John",
  mother: "Lisa",
  son: "Mike",
  daughter: "Anna"
};

// Log keys
for (let key in family) {
  console.log(key);
}

// Log values
for (let key in family) {
  console.log(family[key]);
}
const details = { my: 'name', is: 'Rudolf', the: 'reindeer' };

let sentence = "";
for (let key in details) {
  sentence += `${key} ${details[key]} `;
}
console.log(sentence.trim());
// Output: "my name is Rudolf the reindeer"
const names = ["Jack", "Philip", "Sarah", "Amanda", "Bernard", "Kyle"];

// Sort alphabetically, take first letter, join into a string
const secretName = names.map(name => name[0]).sort().join('');
console.log(secretName); // Output: "ABJKPS"
