// Filter planets that fall within the "habitable" ranges
const habitablePlanets = planets
  .filter(planet => {
    // Check that temperature is between 253 K and 323 K (inclusive)
    const tempOK = planet.temperature >= 253 && planet.temperature <= 323;
    
    // Check that distance from the Sun is between 0.75 AU and 1.5 AU (inclusive)
    const distanceOK = planet.distance >= 0.75 && planet.distance <= 1.5;

    // Only keep planets that meet BOTH conditions
    return tempOK && distanceOK;
  })
  // After filtering, return only the planet names
  .map(planet => planet.name);

// Print the result
console.log(habitablePlanets);
