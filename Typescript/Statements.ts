/*Conditional Statement 
- it allows us to exceute different block of code based on different conditions 

tHERE are diffrent types of conditional statments available 
1-If statement 
2-if else statement 
3-if else if statement 
4-switch statement 
5-Ternary Operator -- short form of if else statement 

*/

//1-if statement --it will execute the if block of code only if the condition will be true 

/*ｓyntax 

if(condition){

}

*/

let country = ["inida","japan2","america"]
for ( let name of country) {
    if (name == "japan2"){
        console.log(name ,"Country is selected ")
    }
}

let text = "Login"
if(text == "login")
console.log("the text value of console is matching ")

//2- if else statemnt --if the condition is true then if block of code will be executed otherwise else block of code will be exceuted 
/*ｓyntax 

if(condition){
if block of code 
}
else{
    else block of code 
}
*/

if(text == "login"){
console.log("the text value of console is matching ")
}
else {
    console.log("the text value of console is not matching ")}

//3-if else if statement-will validate multiple conditions , depending on the result of condition the specific block of code will be executed 
/*ｓyntax 

if(condition1){
if block of code -- if the condition1 is true it will get executed
}
else if (condition2){
    else if block of code ---- if the condition2 is true it will get executed
}
    else if (condition3){
    else if block of code ---- if the condition3 is true it will get executed
}
   else{
    else block of code --if none of the condition will be true it will get executed
} 
*/


