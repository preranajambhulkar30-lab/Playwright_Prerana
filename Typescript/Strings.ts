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

let singlequotes = 'this is a single quote string '
let doublequotes ="this is a double quote  string "

// multi line string example 

let multilinequotes = `hii
hello 
bye bye `

console.log(multilinequotes)

//string parameterisation - calling a variable inside a string -${variable name  }
//it is imp in Plawright for data driven testing 
let agee = 23

let messages2 = (`my age is ${agee}`)

console.log(messages2)

console.log("********************************************")

let string = "welcome To type script "

//-length -it is aproperty ,it returns the number of chracter in the string 
/*syntax
stringname.length()

*/
console.log(string.length)

//2-charat(index)--returns the character at the specified index 

console.log(string.charAt(0))
console.log(string.charAt(6))

//3-concat(str1,str2,..)--merges all the string and return us a new string 

console.log(string.concat("wer","qwe"))
console.log(string) // the string will never get changed 

//4-includes(searchstring)
//5-indexof(searchvale,startindex?)--returns the index of first occurance of an character in the array or -1 if not found and it will start searching and counting it from the begining of array which is left to right side 
//? question mark means it,s optional
//6-lastindexof(searchvale,startindex?)-return the index of last occurances of an character inside an  array 
//basicall it will start the conunt from right to left which will be the last character of array 

//7-slice(startindex?,endindex?)-returns the portion(sub string )of a string 

console.log (string.slice())
console.log (string.slice(1,5))
console.log (string.slice(5,1))//start index should be greater than end index

//8-substring(startindex,endindex?)-returns the portion of a string 
//note - startindex is mandatory in substring method

console.log (string.substring(1,5))
console.log (string.substring(5,1)) // start index is greater than end index then it will reverse the index value to end index to start index
console.log (string.substring(1))

//9-startsWith(string)--it checks if the string is starting with the specified string or character and returns with boolean value
console.log (string.startsWith("welcome"))
console.log (string.startsWith("lcome"))
//10-endwith(string)--it checks if the string is ending with the specified string or character and returns with boolean value
console.log (string.startsWith("welcome"))
console.log (string.startsWith("script"))

//11-toUpperCase()--it converts all the string to upper case letter and return a new string 

console.log (string.toUpperCase())

//12-toLowerCase()--it converts all the string to Lower case letter and return a new string 

console.log (string.toLowerCase())

//13-trim()--it removes the leading and traling white space from a string and return us a new string 

let str45="   this is an element   "
console.log(str45)

console.log(str45.trim().length)

//14-trimStart()--it removes the space from begining of the string 
console.log(str45.trimStart().length)


//15-trimEnd()--it removes the space from ending of the string 
console.log(str45.trimEnd().length)

//16-split(seprator)--splits the string into an array of substring based on specified seprator

let str6 = "apple orange banana "
console.log(str6.split(" "))