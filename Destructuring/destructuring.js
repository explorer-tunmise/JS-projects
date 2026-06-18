"use strict";

// Array Destructuring
// It is basically a way of packing values from an array or object into a new variable

const restaurant = {
  name: "Just Rite",
  location: "No 119, Fajuyi Road, Ile Ife",
  categories: ["Amala", "Iyan", "Ogufe", "Ofada rice"],
  starterMenu: ["Peppered poms", "Burger", "Agege Bread", "Otin"],
  mainMenu: ["Pizza", "Pasta", "Asun"],
  order: function placeOrder(starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]]
  }
};

// Example 1
const arr = [1, 2, 3];

const [x, y, z] = arr; //this is destructuring assignment because JS now sees the variable name that holds the array
//on the right side of the equals sign. But the original array is not affected.
console.log(x, y, z);
console.log(arr);

// Working with the restaurant example
let [main, , secondary] = restaurant.categories;
console.log(main, secondary);

[main, secondary] = [secondary, main];
console.log(main, secondary);

const [starterCourse, mainCourse] = restaurant.order(2, 0);
console.log(starterCourse, mainCourse);

// Destructuring for nested Arrays
const nestedArr = [2, 4, [5, 6]]
const [first, second, [third, fourth]] = nestedArr
console.log(first, second, third, fourth)
