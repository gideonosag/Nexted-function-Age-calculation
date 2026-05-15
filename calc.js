"use strict";

function forCalcAge(value) {
  return 2026 - value;
}

const ageCalc = function (name, birthYear, retirement) {
  const currentAge = forCalcAge(birthYear);
  const yrTORetire = `${retirement - currentAge}`;

  if (yrTORetire > 0) {
    return yrTORetire;
  } else {
    return -1;
  }

  // const message = ` My name is ${name}, i am ${currentAge} years old and i have ${yrTORetire} years remaining to retire`
};

console.log(ageCalc("Gideon", 2002, 65));
console.log(ageCalc("Tayo", 1950, 65));