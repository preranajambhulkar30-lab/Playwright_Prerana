//Loops -will execute the block{....}of code multiple times unless and untill the condition becomes false 

//Print 1 to 5

for (let i=1; i<6; i++){
    console.log(i)
}

/*there are different type of loops avialbe in JS and TS
1-For Loop -- further classified in to 3 ways 
a-for loop -Normal for loop - used when we know that how many times we need to iteration then we will use for loop 
b-for of loop- loop through the iterable objects like array ,String..-- 
c-for in loop- loop through the properties of an object 
2-While loop - we used it when we do not know how many times we have to run the iterations
3-Do while Loop --you will not use this in test otomation -used when we want to use the block of code atleast for one time 

*/


//  For loop
/*syntax
For(initialization ;condtion ; increament/ decrement){
block of code 
}
---------------------------------------------------------------------------------
a-initialization --initialize the value of the variable to start iteration 
b-condtion --condition to check weather the loop should continue or not ,it will contine to run till the condition become false 
c-increament/ decrement--increase or decrease the value of variable to move towards the condition (i++ or i--)
*/
//Eaxmple 
for (let i=3; i<5; i++){
    console.log(i)
}

for (let i=10; i>0; i--){
    console.log(i)
    if (i==5) {
break
    } 
}

// break --exit a loop when  a certain condition is met
// Continue --to skip the current iteration and move to the next iteration 

//2-while loop

/*Syntax
initialization --let j =1
while (condition){
//code
increment /decrement
}
*/

let attempt = 1
while (attempt <= 4) {
console.log("please enter user name and pass")
attempt++ ///if you do not increase or decrease it will act as a infinite loop
}

//do while loop
/*Synatx 
initialization -let k=1
do
{ 
code 
 }
while(condition)
*/

let attempts =1
do
{ 
console.log("check the do while loop")
attempts++
}
while (attempts >= 3) // here condition is not matching but it will still run for 1 time 



