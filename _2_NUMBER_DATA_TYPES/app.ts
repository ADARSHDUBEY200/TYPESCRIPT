var num1:number = 3 ;
var num2:number = 4 ;

// var data = 30;
// data = "adarsh";  error prone due to declaration of the number data type to string data.


var num3 = "30";
var num3Converted = Number(num3);

var data:  number | string = "30";
console.log(data);
console.log(num3Converted);

console.log(num1 + +num3);

console.log(num1 , num2);