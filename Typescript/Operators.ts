/*Operators is a symbol that perform various Operations 
there are different types of operators available 
1-Arithmatic Operator 
2-Comparison Operator 
3-Logical Operator 
4-Assignment Operator 
5-Ternary Operator -- if else statement 
*/

/*
Arithmatic Operator - Used to Perform mathematical Calculation 
1- Addition (+) calculation of 2 or more number when data type is number 
(+) it also work as concatination when data types is string 
2-substraction (-)
3-ｄivision (/)
4-ｍultiplication (*)
5-ｍodulus(%) - ｒeminder after the division 
6-Exponential (**)
7-increment （＋＋）increase the value by 1
8-Decrement （－－）decrease value by 1
*/

//Addition (+)

let num123  = 12
let num11　 = 34
console.log(num123+num11)

console.log("hello" + "world")

//Substaraction (-)
let num10 = 12
let num13 = 3

console.log(num10-num13)

//addition (*)
console.log(num10*num13)

//Division (/)- divide the first number with second number 

console.log(num10/num13) //34/12

//Modules (%)
console.log(num10%num13) //34%12

//exponential(**) second value will become power of 1 value 

console.log(num10**num13) //12**3 --12*12*12 (whatver the 1 st value you will have will get mulitpy by itself right hand (2) no of thime )

//increment oppertaors (++) -increases the value by 1 
 
let num14 = 10

// there are 2 type of incremental Operator 
//a- pre increment (++num14)-first the value of the variable will get incremented and then the action will be perform

console.log(++ num14) //++10 - 1+10=11

//b- post increment (num14++) -first the action will be perform and then the value of the variable will get incremented

let num15 = 5 // you declare the variable 
console.log(num15++) //5 - it will print the vaule as 5 --you printed the variable 

console.log(num15) // now it will print 6 after the action-- you perform the action by printing again 

// decrement operator(--) there are 2 types of decrement operators 
let num18 = 12
//a-Pre Decrement (--num18) it will decrese the value first before any action

console.log(--num18) //--12 =11 -will decrese the value by 1 

//b-post decrement 
let num20 = 12 // declared new variable 
console.log(num20--) // it will keep the value same --printing the variable 
console.log(num20) // it will probt 11perfromed action  so it will now decrese the value by 1 

//2 Comparison Operator --used to compare the 2 values or variables 
// return the result in the form of boolean which will always be true or false 
/*1-Equal to (==) -- check if the two values are same or not if the values are same it will retuen true if values are diffrent it will returen false , it does not check the data type only check if the values are same 
2-not equal to (!=)
3-strict equal to(===)--check if the two values along with the data type of variable are same or not 
4-strict not equal to(!==)
5-greater than(>)
6-greater than or equal (>=)
7-less than (<)
8-less than or equal (<=)
*/

/*
Logical Operartor - It used to compare mulitiple conditions to get the final result
,it will compare 2 expressions or conditions and return the result in the form of boolen value which is true or false 
there are 3 types of  logical operators 

1- And Operator (&&)- when both the conditions are true then it will return as true 



2-or おpeartor (||)- when either 1 condition will be true then it will retuen true 


3 ｌogical not (!) - it will reverse the result from true to false and false to true 

*/
// and (&&)

// true && true --True 
// true && False --False 
// False && true --False 
// False && False --False 

console.log("And &&", (10>6) && (10>8)) //true 
console.log("And &&", (10>6) && (10>80)) //False 
console.log("And &&", (10>60) && (10>8))  //False 
console.log("And &&", (10>60) && (10>80))  //False 


//OR Operator (||)

// true || true --True 
// true || False --True
// False || true --True
// False || False --False 

console.log("Or ||", (10>6) || (10>8)) //true 
console.log("Or ||", (10>6) ||(10>80)) //True
console.log("Or ||", (10>60) || (10>8))  //True
console.log("Or ||", (10>60) ||(10>80))  //False 

//logical not (!) - Reverse the result 


//4- Assignment Operator (=)- it used to assign the value to a avriable 

let m = 12


