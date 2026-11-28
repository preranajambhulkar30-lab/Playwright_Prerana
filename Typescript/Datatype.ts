/*data types - which defines what type of data a variable is storing 

ｓyntax 
keyword(var/let/const)ｖariable name : datatype(optional)= ｖalue 
there are 2types of data type 
1- ｐrimitive ｄata types - can store only 1 value 
2- non primitive data types-can store more than 1 value 

*ｐrimitive data types  - only have a  single value 
                          user will define 
                          there are differnt types of primitive data typ

1-ｎumber - combination of integer (98,78)and floating point number (89.789,-10.2330)*/

let num34 = 12
let num5:number =23

// typeof - typeof is a operator which return the datatype of the variable , baiscally to check the datatype 
//how to check is 
console.log(typeof num34) // write the variable whose data type you want to check 

//what is the difference between type anotation and Type inference 
// whenever we define the data type of a variable explicitly is known as type anotation 
// whenever JS/TS is able to identify the datat type of the variable implicitly is know as type inference 

/*2.String 
string is sequence of characters ex.string ,text ,word ,house
there are 3 ways which we can define string in JS/TS
1-single quote ('') -string literal --directly deifne the value to variable 
2-double quote (" ")-string literal --directly deifne the value to variable 
3-backtick (``) - Template Literal
 there are 2 purpose of defining the string by using backtick(``)
 1- multi-line string 
 2- string parameterisation 
*/

// single and double line string example

let singlequote = 'this is a single quote string '
let doublequote ="this is a double quote  string "

// multi line string example 

let multilinequote = `hii
hello 
bye bye `

console.log(multilinequote)

//string parameterisation - calling a variable inside a string -${variable name  }
//it is imp in Plawright for data driven testing 
let age = 23

let message = (`my age is ${age}`)

console.log(message)

//boolean -- true or false 

console.log(5>67)

// ｎull -Intentional absence of the value 

let num12:null = null

//Undefined --you have defined a variable but not assigned any value to it 
// by default any type of variable will have value as "undefined"
// by default data type of variable will be  "any "

let num38 

let num67:undefined = undefined

console.log(num38)

//(|) is known as union 
 
let num89 :number | string|true =10
num89 = "ts"
num89 = "rt"

// any - it is free to accpet anytype of data 

let pj:any = true
pj = '12'
pj = 'tyo'

console.log(pj)












