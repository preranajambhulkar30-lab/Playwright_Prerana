//Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned 
//variable is storage container which store either single avlue or multiple value 
//there are there keywords which we use to decalre variables 
//1 var -- in moderm js/ts we do not use var keyword after 2015
//2 let -- value of variable can change at any point of time 
//3 const -- to declare a constant variable / you can not change the value once you define it

// SCOPE OF VARIABLES 
// there are 2 type of scope local scope variable /global scope variable 

let i = 30
console.log (i)

//diff between local scope variable and global scope variable 
//example of local variable
{
    let b = 40
    console.log(b)
}

//console.log(b) // when i try to call b outside the curly backet it is giving error that can not find b 
//beacuse we are calling it outside the curly bracket 

// when you try to declare variable inside the bracket it will become local variable)
// when you try to decale variable outside the bracket it will become global variable 
 
// example of global variable 

let p  = 18
console.log(p)

//this rule is applicable for variable -ｌet and ｃonst 
// VAR 
//but for ｖar there is an exception 
// for var key words or varoable the scope is either functinal or globale variable  
//anything you decalre inside function will treat as local scope variable
//var keywords we don:t use after 2015 bcz of this issues 
//hosting - we can access the variable before it is declaration 
//it is not mandatory to assign the value of the variable at the time of decalaration  
var x = "python"

 {
    var v = "java"
    console.log(x)

 }
  console.log(v)

  function name1()
  {
    var language = "ts"
    console.log(language)
  }

  name1()

  //console.log language ---it is giving error can not find the language 

  //whenever you declare variable using var keyword it can be re decalared and re initialized 

  var num = 90
  var num =80
  var num = 100 

  console.log(num) //it will give you the lat value you have given 

  // what is decalaration and what is initaliazation 
  //decalaration --you are only declaring the variable 
   var num1 
// initaliazation -- here you are giving value when you decalare a variable 
var num2= 100

//LET
//1 -scope -block scoped 
//2-whenever you decalre variable using "let" keyword it can be reinitialized but can not be re declared
//3-hoisting * we can not access the variable before it,s decalaration 
//4- it is not mandatory to assign the value of the variable at the time of declaration 

let lang1 = "ts" //global scope 

{
   let lang1 = "js" //local scope 
   lang1 = "python" // here you hare reinitalize (change the value)
   //let lang1 = "js" -- you tried declaring same variable it will throw a error 
}


console.log(lang1)


//const 
// 1 -scope -block scoped 
//2-whenever you decalre variable using "ｃonst" keyword it can not be reinitialized and can not  re declared
//3-hoisting * we can not access the variable before it,s decalaration 
//4- it is mandatroy to assign value of the  variable  at the time of decalaration 
 
{
   const a ="prerana " //local variable 
}

 const a ="akshay "//global variable 

