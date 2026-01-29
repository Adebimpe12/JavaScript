//VARIABLES
var numb = 5;  


// JS Tags 
//Comments // in-line comment deqwef
/* this is a multi-line 
HJKL
comment*/
<script>
    {/* Js is always encased in script tags */}
</script>

alert("Hello, World") //pop up , you need to click ok to get rid of it

//Data Types and Variables
//undefined, null, boolean, string, symbol, number, object
//Rules
//Always declare variables
//Lines end in ;
var myName = 'Tolu'  //universal, preferred variable declaration
myName = 8
let ourName = "FCC"  // local , it doesn't allow for reassignment, or assigning twice in the same block 
const pi = 3.14  // never changes


// Declare variable v Assign Variable
// Assigned Variables
{ x: 45 }	//Object with property x = 45
size.x = 45	//Set x property of size to 45
x = 45	//Assign 45 to variable x


// var are hoisted to the top and can be initialized at any time. You can use the variable before it is declared
// Declared Variables
var a;
var b = 2;

a=7;
b=a;
console.log(a)


// Operators
+	Addition
-	Subtraction
*	Multiplication
**	Exponentiation
/	Division
%	Modulus (Division Remainder)
++	Increment //It adds 1 to a number
--	Decrement //It subtracts 1 from a number 

// Postfix (x++ or x--): First use the value, then change it.
// Prefix (++x or --x): First change the value, then use it.


// Mathematical Operators
=	x = y	x = y
+=	x += y	x = x + y
-=	x -= y	x = x - y
*=	x *= y	x = x * y
/=	x /= y	x = x / y
%=	x %= y	x = x % y
**=	x **= y	x = x ** y


// Comparisons Operators
==	equal to	x == 5
===	equal value and equal type	x === 5 //Checks both value and data type. Returns true only if both match.
!=	not equal	x != 5
!==	not equal value or not equal type	x !== 5
>	greater than	x > 5
<	less than	x < 5
>=	greater than or equal to	x >= 5
<=	less than or equal to	x <= 5


// Opening the Browser Console
// Ctrl + Shift + I
// console.log() is used to print output or debug code by showing messages in the browser's console.
let z = 5;
console.log(z !== 5);    // false (same value, same type)
console.log(z !== "5");  // true  (same value, different type)
console.log(z !== 6);    // true  (different value)

// Logical Operators
&&	logical and //Returns true if both conditions are true. If one condition is false → returns false.
||	logical or
!	logical not

let a = 5;
console.log(a > 2 && a < 10); // true (both are true)
console.log(a > 2 && a > 10); // false (second is false)

let b = 5;
console.log(b < 2 || b < 10); // true (second is true)
console.log(b < 2 || b > 10); // false (both false)

let c = true;
console.log(!c);  // false (opposite of true)
console.log(!(5 > 10)); // true (because 5 > 10 is false)


let x = 10;
let x = 10 + y; //10y
let text = "Hello"; text += " World"; //Hello World


// Logical Assignment Operators
// &&= Logical AND Assignment, Assigns value only if the variable is truth
// ??= Nullish Coalescing Assignment, Assigns value only if the variable is null or undefined
// `, =`, ||= Logical OR Assignment


// &&=	 //Assign 10 to x only if x is truthy (not false, 0, "", null, undefined, or NaN)
let x = true;   // start with a variable
x &&= 10;       // assign 10 only if x is truth
console.log(x); // 10

let x = false;
x &&= 10;
console.log(x); // false

// ||=	
let y = false;
y ||= 10;
console.log(y); // 10 → because y was false, it now gets assigned 10


// Spread (...) Operator
// splits items into individual element
// Array/Object: A box with items inside. Spread (...): Dumps everything out so you can use them one by one.
let arr = [1, 2, 3];
let copy = [...arr];      // simpler & clearer

let a = [1, 2];
let b = [3, 4];
let combined = [...a, ...b];

// ask for help

FUNCTIONS
// Variable functions: or Function expressions that are stored in a variables. const doesn't change
const greet = function() 
{
  console.log("Hello!");
};


// Arrow functions
const greet = () => console.log("Hello!");


// Normal Function Declaration
function greet() {
  console.log("Hello!");
}







 