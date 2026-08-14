// SustainabilityTest.js

// Charger & emission settings
const chargerPowerKW = 7; // kW
const emissionFactor = 0.7; // kg CO2 per kWh

// Test bookings: durations in hours
const bookings = [1, 2, 3]; // hours

console.log("Sustainability Analytics Validation\n");

bookings.forEach((duration) => {
  const energyUsed = chargerPowerKW * duration; // kWh
  const co2Saved = energyUsed * emissionFactor; // kg CO2

  console.log(`Booking duration: ${duration} hour(s)`);
  console.log(`Energy used: ${energyUsed.toFixed(2)} kWh`);
  console.log(`CO₂ saved: ${co2Saved.toFixed(2)} kg\n`);
});