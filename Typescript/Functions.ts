/*function -it is a set of instrsuction 
example of functions --Login to app
if you writing a 100 test script and the first initial steps is to login to app
then instead of writing it in repatedly for  all 100 script you can write a function 1 time and call it in other scripts 
that way code will not be duplicated in each script and it will save the time 

there are 4 types of functions available 
1-Named function -- function declaration 
2-Anonamus funcation -- function expression 
3-Arrow function -- ES6(2015)- lambda function 
4-Constructor function --Class--define function inside a class
*/

//Named Function - a function which will be decalred along with the name 

/*syntax for js

Function Functionname(parameters(optional)){
//defining the function 
block of code 
return (optional)
}
functionname(arguments) // calling the funcyions 
void-no data --it does not return anything 
*/

/*syntax for ts

Function Functionname(parameters(optional)):returntype(optional) {
//defining the function 
block of code 
return (optional)
}
functionname(arguments) // calling the funcyions 
void-no data --it does not return anything 
*/

// there are 4 different scenarios and combinations for function 
/*
1-non-parameterised and non returning functions 
2-non-parameterised and returning functions
3-parameterised and non returning functions
4-parameterised and returning functions
*/

//1-non-parameterised and non returning functions
function greet (){
    console.log("welcome to function") // declaring the function
}

greet()// calling a function 
//note if you only decalre a function and don:t call it it will not return any value wehn you run the code 
// you call a function by function name 

//2-non-parameterised and returning functions

function greeting (){
    return "welcome to ts "
   
}
let result = greeting()
console.log(result)

function print (){
    console.log(result + "js")
}
print()


//3-parameterised and non returning functions

function login (username:string, pass:string){
    console.log("enter user name ")
console.log("enter pass ")
console.log("welcome to app ")
}

login("userprerana", "pasa123") //arguments

//Paramaters- you provide as a veribale at the time of declartion of the function , it used to recive the value when the function is called
//Arguemnts -is the value you provide to parameter at the time of calling the functions

//4-parameterised and returning functions

function add (any:number, pre:number){
    return any + pre
}
let sum= add (10,20)
console.log(sum)


//2-Anonamus funcation -- function expression -- a function which will not have any name ,
//a function which is declared wothout a name that function will be stored inside a variable 
//the variable where we store the function becomes the name of the function 

/*syntax
let functionname =function (parameter:datatype):returntype(optional){
//code to be executed 
}
functionname (arguments)

*/
function adds(fun:Function ) {
    fun()
} 
adds(function() {
    console.log("this is a call back function ")
})

let messages =function(name:string , age:string){
  console.log(`your name is ${name} and your age is ${age}`)
}

messages ("rahul","23") 


//3-Arrow function -- ES6(2015)- lambda function 
/*-this is also part on anonymus function and will not have any names 
--this function will declare using (=>) arrow symbol after the paranthesis
--arrow function use to shorten the number of lines of code 
--if there is only one line of code inside the function then , we can skip the curly brases({})inside the arrow function body 

Syntax 
let variable =(params) => {
//code
}

*/
let messages1 =(name:string , age:string)=> {
  console.log(`your name is ${name} and your age is ${age}`)
}

messages1 ("rahulj","53") 


//Method Overloading -- is  aprocess where you can declare the same method different parameters 
// it is like same name of the function with different paramenter 
//and java script and type script dont support menthod overloading 

//but there is way where which we can achieve a method overlading 
//which is Default Parameter and optional parameter 

//Default Parameter --you can give a value at the time of declaration 
//if you do not provide value when calling a function it will take the value you  gave to parameter when declare  a function 
function addition (a:number=12 , b:number=34){
    console.log(a+b)
}

addition(100,10)
addition(10)
addition()

//Optional parameter (ｐ?)--you need to give variable name along with ? and it will become optional parameter
//a parameter which may or may not be provided with the value during function call

function display (name:string ,age?:number){
    console.log(name,age)
}
display ("Prerana",27)
display ("Prerana")

//note "if you have only one default or optional paramenter it should be the last parameter inside the function 

//complete the display function by writing the logic to print only the name if the age parametrs is not given any value and print both age and name if age value has also been given at the time of calling a function 



