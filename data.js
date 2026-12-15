/* =====================================================
   1. DATA: places (lat/lng) and transport modes
   ===================================================== */
const PLACES = [
  {name:"Pune Railway Station", lat:18.5285, lng:73.8744, metro:true},
  {name:"Shivajinagar",         lat:18.5308, lng:73.8475, metro:true},
  {name:"Deccan Gymkhana",      lat:18.5167, lng:73.8410, metro:true},
  {name:"Swargate",             lat:18.5018, lng:73.8636, metro:true},
  {name:"Kothrud",              lat:18.5074, lng:73.8077, metro:true},
  {name:"Koregaon Park",        lat:18.5362, lng:73.8940},
  {name:"Viman Nagar",          lat:18.5679, lng:73.9143},
  {name:"Pune Airport",         lat:18.5822, lng:73.9197},
  {name:"Hadapsar",             lat:18.5089, lng:73.9259},
  {name:"Kharadi",              lat:18.5515, lng:73.9400},
  {name:"Katraj",               lat:18.4575, lng:73.8677},
  {name:"Aundh",                lat:18.5590, lng:73.8075},
  {name:"Baner",                lat:18.5590, lng:73.7868},
  {name:"Wakad",                lat:18.5990, lng:73.7600},
  {name:"Hinjawadi",            lat:18.5912, lng:73.7389},
  {name:"Pimpri Chinchwad",     lat:18.6279, lng:73.8009}
];

// speed in km/h, wait = average waiting minutes, color for the timeline bar
const MODES = {
  walk :{label:"Walk",     icon:"🚶", speed:4.5, wait:0,  color:"#94a3b8"},
  bus  :{label:"Bus",      icon:"🚌", speed:16,  wait:12, color:"#f59e0b"},
  metro:{label:"Metro",    icon:"🚇", speed:32,  wait:6,  color:"#8b5cf6"},
  auto :{label:"Rickshaw", icon:"🛺", speed:20,  wait:4,  color:"#10b981"},
  cab  :{label:"Cab",      icon:"🚕", speed:24,  wait:5,  color:"#ef4444"}
};

// Fare formulas (₹) based on distance in km. Approximate, for demo only.
const FARE = {
  walk : km => 0,
  bus  : km => Math.min(40, 5 + 1.3 * km),
  metro: km => Math.min(35, 10 + 2.5 * km),
  auto : km => 25 + Math.max(0, km - 1.5) * 17,
  cab  : km => 60 + 15 * km
};
