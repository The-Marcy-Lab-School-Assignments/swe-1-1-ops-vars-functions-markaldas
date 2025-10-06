// Basic Variable & Expression Functions
const calculateArea = (width, height) => {
  // TODO: Calculate and return the area of a rectangle
  //State the problem: 
  //Input: Needs 2 numbers that will multiply to get the area W * H = Area 
  //Output: return the Area of any given number A * B = Area 
  // Examples: 
  // calculateArea(3, 4) = 12
  // Data Structure: 
  // - 2 perameters 
  // - 1 variable that will hold the equation and result.
  // - return or log the value of the variable. 
  //Algorithm:
  // We wii need 2 parameters, in order to hold any numbers that the user inputs as arguments.
  // Create a variable holding the formula that will use these 2 parameters and output them to the variable. const area= a * b; 
  // we will need to mulitply these parematers in a variable and then return the variable, to get the Area. 
  // Code: 
  const area = width * height;
  return area
};
console.log(calculateArea(5, 3));

const isEven = (number) => {
  // TODO: Return true if the number is even, false if odd
  /*
  State the Problem: 
  -inputs: a perameter that takes a number.
  -Output: Function should check if the number is even.
  Example: 
  - isEven(2) = true
  -isEven(5) = false
  -isEven(10)= true
  Data structure: 
  - 1 perameter
  - if statement
  - remainder statement
  Algorithm: 
  - Take in a perameter, input the perameter into a if statement to check if the number is even.
  -To check if number is even use remainder statement stating if the remainder of the given number by 2 === 0 then it is even
  - If the perameter is even return true
  -else return false
  - call the function
Code:
  */
  if (number % 2 === 0) {
    return true
  } else {
    return false;
  }
};
console.log(isEven(2));

const convertToFahrenheit = (celsius) => {
  // TODO: Convert celsius to fahrenheit using the formula: (celsius * 9/5) + 32
  /*
  State the Problem: 
  input: we need to revieve a number in our perameter, which will be the tempature in celsius,
  output: We need to convert the input into Fahrenheit
  Example: 
  convertToFahrenheit(0) = 32;
  Data Structure: 
  - Need a perameter
  - Need a variable to hold the equation;
  - return statement;
  Algorithm: 
  -we will have a input for celsius in the perameters, we will then make a const variable that will hold the equation to tranform celsius to fahrenheit.
  -In the equation we will use the variable that we put inside the perameters so that we can plug any number.
  -Finally we want to return the const variable to get our converstion.
  Code: 
  */
  const tempF = (celsius * 9 / 5) + 32;
  return tempF;
};
console.log(convertToFahrenheit(0));

// String & Variable Functions
const createGreeting = (name) => {
  // TODO: Return a greeting string like "Hello, [name]!"
  /* 
  Problem: 
  input: we need a perameter for the name;
  output: should console.log "Hello, Alice";
  Example: 
  createGreeting('Alice') = "Hello, Alice";
  Data Structure: 
  -a perameter
  -return 'Hello, name'
  Algorithm:
  -We need to have a perameter so that we can input any name.
  -We need to console.log that name combined with a string
  */
  return 'Hello, ' + name + '!';
};

console.log(createGreeting('Alice'));

const getInitials = (firstName, lastName) => {
  // TODO: Return initials by taking first letter of each name
  /*
  Problem:
  input: last name, first name in the perameters. 
  output: we want the first letter of the first name and first letter of the last name to log into console.
  Example:
  getInitials("John", "Doe") = JD
  Data Structure: 
  - 2 perameters
  - 2 variables, 1 to hold first name letter, and the second to hold last name letter
  - String interpolation to combine variables and return initals. 
  Algorithm: 
  -We need to create 2 perameters, then we create 2 variables to hold the value of each perameter
  -In each variable we will use the .charAt() method to print out the first letter of the string.
  - We will then use string interpolation to combine the 2 variables which hold the 2 letter;
  -Output should then be the first letter of first name, and the first letter of last name.
  */
  const firstN = firstName.charAt(0);
  const lastN = lastName.charAt(0);
  return `${firstN}${lastN}`;
};

console.log(getInitials('John', 'Doe'));

const formatPrice = (price) => {
  // TODO: Return price formatted as "$[price].00" (e.g., "$5.00")
  /*
 Problem: 
 input: takes in a integer as an agrument.
 output: returns a number formated into price.
 Example: 
 formatPrice(5) = $5.00
 Data Structure:
 -need a perameter 
 - need a variable 
 -return variable as a string format 
 Algorithm:
 - We need a perameter that will take in a integer, This integer will be held in a variable and then returned using string interpolation to output a number as price string.
 Code: 
  */
  const priceAsString = price;
  return `$${price}.00`
};

console.log(formatPrice(5));

// Function Logic Functions
const getLarger = (num1, num2) => {
  // TODO: Return the larger of the two numbers
  /*
  Problem: 
  input: We need 2 perameters, which will need to be checked to see if one is larger than the other. 
  output: we need to return the bigger number out of the 2. 
  Examples:
  getLarger(5, 3) = 5
  Data Structure: 
  -2 perameters
  - an if statement with else if.
  return values
  Algorithm: 
  We have 2 perameters that will take in 2 arguements, They will then be inputed into the If statement
  -The if statement will say, if num 1 is greater than num 2 return num 1 else if num 2 is greater than num 1 return num 2;
  -then we log it to the console.
  Code:
  */
  if (num1 > num2 || num1 === num2) {
    return num1;
  } else if (num2 > num1) {
    return num2;
  };
};



console.log(getLarger(5, 3));
console.log(getLarger(10, 10));

const isValidAge = (age) => {
  // TODO: Return true if age is between 0 and 120, false otherwise
  if (age >= 0 && age <= 120) {
    return true;
  } else {
    return false;
  };
};
console.log(isValidAge(0));

module.exports = {
  calculateArea,
  isEven,
  convertToFahrenheit,
  createGreeting,
  getInitials,
  formatPrice,
  getLarger,
  isValidAge,
};
