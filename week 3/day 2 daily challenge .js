// 1. Create the array of objects for the planets
const planets = [
    { name: "Mercury", color: "gray", moons: 0 },
    { name: "Venus", color: "orange", moons: 0 },
    { name: "Earth", color: "blue", moons: 1 },
    { name: "Mars", color: "red", moons: 2 },
    { name: "Jupiter", color: "brown", moons: 4 }, // It has dozens, but let's stick to a visible few!
    { name: "Saturn", color: "yellow", moons: 3 },
    { name: "Uranus", color: "lightblue", moons: 2 },
    { name: "Neptune", color: "darkblue", moons: 1 }
];

// 2. Target the section in the HTML
const solarSystem = document.querySelector(".listPlanets");

// 3. Loop through the planets to create the DOM elements
planets.forEach((planet) => {
    // Create the planet div
    const planetDiv = document.createElement("div");
    
    // Add the shared "planet" class
    planetDiv.classList.add("planet");
    
    // Set the specific background color
    planetDiv.style.backgroundColor = planet.color;
    
    // Add text to know which planet it is
    planetDiv.textContent = planet.name;
    planetDiv.style.color = "white"; 
    planetDiv.style.fontWeight = "bold";

    // --- BONUS: Add Moons ---
    // We loop the exact amount of times this planet has moons
    for (let i = 0; i < planet.moons; i++) {
        const moonDiv = document.createElement("div");
        moonDiv.classList.add("moon");
        
        // Positioning the moons so they don't stack on top of each other.
        // Since the planet is 'position: relative' and the moon is 'position: absolute',
        // we can push them outward horizontally.
        moonDiv.style.left = `${120 + i * 35}px`;
        moonDiv.style.top = `${10 + i * 5}px`;
        
        // Append the moon directly to the planet
        planetDiv.appendChild(moonDiv);
    }

    // Append the final planet (with its moons inside) to the section
    solarSystem.appendChild(planetDiv);
});
