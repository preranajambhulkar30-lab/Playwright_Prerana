//Array is something you will stor in []
//it used to stor more than 1 value inside the element []
//Array is a non primitive data type and it will consider as a object 
//what it means in whatever value you store in the element [] wherter it;s a string or number or any other when you check the data type it will show as a object 
//array is a collection of data which can have different datatype and more than 1 value in element 
//Array is an ordered collection, means can also access the elements from the array using the position(index)--it will never allow to change the position of values inside the element unless and undtill you delete the value and re write 
//index /postion start with zero 0 in an array 
//Array is dynmaic in size --the no of element/value  insid the array 

/*Declaration of array 
1-using array literal -- directly defining the value inside the variable []
let i =[10]
2-by using array constructor --
new array ()
*/

//1-using array literal 
/*Syntax 
let arrayname:data type(optional)  =[vale 1, value2 ,...]
console.log(array name )
*/
let arr1:Number[]=[1,2,3,4,5,]
let arr=[1,2,3,4,5,]
let arr3:any[]=["string",12]

console.log(arr3)

//2-array constructor
/*syntax
let arrayname = new Array<data type（optional）>（Values1,value3,....）
console.log(array name )
*/

let arry = new Array<any>(12,23,34,"pj")
console.log(arry)
let arrys = [12,23,34,"pj"]


//Length --it returns the total no of elements inside an Array ,length is a property 

console.log(arrys[0])
console.log(arrys[1])
console.log(arrys[2])

//Using loop to iterate through to the element of an array 
//Traditional for loop-- it works on index level
for (let i=0 ;i<arrys.length; i++){
console.log(arrys[i])
}

//for of loop- it  directly work on element level
/*Syntax 
for (let variable name of arrayname ){
//body of for loop
}
*/
for (let element of arrys){
console.log(element)
}


console.log("**********methods of array*****************")

//Methods of Array / Array manubulation 
let array1=[1,2,3,4,5,"meena","agu",]
console.log(array1)
//1-push -it adds the elements to the end of an array ,upending the element inside the array in the end of the list of value

/*syntax
arrayname.push（ele1,ele2,..)
*/

array1.push(12,"pj")
console.log(array1)

//2-POP()Method -- it will not take any parameters , it will remove the last element from the array 

/*syntax
arrayname.pop()
*/
array1.pop()
console.log(array1)

//3-unshift (ele1,ele2,ele3...) it adds the element to the beginning of the array

array1.unshift("pret",10)
console.log(array1)

//4-shift() --it will not take any parameters , it will remove the first element from the array 
array1.shift()
console.log(array1)

//5-splice(startindex ,deletecount ,element1,element2...)
//startindex-the position where you want to add or remove the element
//deletecount-the number of element that you want to delete 
//element1,element2...--the element you want to add at  the startindex
// splice is a method which will add or remove or both of the action from array at a sepcified index 

let arraypre=[1,2,3,4,5,"pre","ake"]
console.log(arraypre)

arraypre.splice(2,3,23,"rash")
console.log(arraypre)

//6-slice (startindex?,endindex?)-- this method returns the portion of an element from start index to end index
//startindex--the position where you want to start the slice 
//? question mark means it,s optional
//endindex(exclusive)--the position where you want to end the slice

console.log(arraypre.slice(1,5))

//7-indexof(element,startindex?)--returns the index of first occurance of an element in the array or -1 if not found and it will start searching and counting it from the begining of array which is left to right side 
//? question mark means it,s optional

/*syntax
arrayname.indexof(element,startindex?)

*/

let array12 =[1,1,2,3,2,3,12,12,4,4,5,5,1,1,2,3]

let index=array12.indexOf(3,5)

console.log(index)


//8-lastindexof(element ,start index)-return the index of last occurances of an element inside an  array 
//basicall it will start the conunt from right to left which will be the last element of array 

console.log(array12.lastIndexOf(3,1))
console.log(array12.lastIndexOf(3,2))


//9-includes(element)-return true if the elememt is found in the array / otherwise false 
//it use to check if the perticualr element is available or not 
console.log(array12.includes(2))
console.log(array12.includes(200))

//10-join(seprator)-joins all the elemnt of an  array and return as a string 

let arry67=[11,4,2026]//dd/mm/yyyy
console.log(arry67)

let joinresult=arry67.join("-")

console.log(joinresult)

//11-tostring()--convert the array in to string , it will seprate the elements ","
console.log(arry67.toString())
