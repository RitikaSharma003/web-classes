//? Higher Order Functions  : A function which accepts another function as an argument or return a function .

// ?Callback Function : A function which passes as  an argument  to another function  .
// example 1
function Student(callback) {
  //parameter //anonymous
  callback();
}

Student(function () {
  //callback
  console.log("i am a callback");
});

// example 2
function parent() {
  return function () {
    console.log(" i am return function ");
  };
}
parent()(); // when called return another function

//! Arrow functions : shorter synatx of  a traditional function introduced in  ES-6

// *way-1
const greet = (num) => {
  console.log("it is a num", num);
};
greet(5);

const a = () => {
  console.log(a);
};

//* way-2 (If no paramter needed.)
const a2 = (_) => {
  console.log("hello i am arrow function 2");
};
a2();

//*way-3 (If having of only one parameter , ignore ())

const a3 = (x) => {
  console.log(x);
};
a3(5);

//*way-4 (If having only oneline of code , ignore{})
const a4 = (y) => console.log(y);
a4(4);

//*way-5 Explicit return ,{} and return keyword is mandatory (return keyword is used explicit return )
const a5 = () => {
  return "I am arrow function 5, Explicit return ";
};
console.log(a5());

//*way-6 Implicit return ,{} and return keyword is  not mandatoryconst a5 = () => {
const a6 = () => "I am arrow function 6, Implicit return ";
console.log(a6());

//!IMMEDIATELY INVOKED FUNCTION EXPRESSION(IIFE)
//?example1

(function iife() {
  console.log("IIFE 1 ");
})();

//?example2
(() => {
  console.log("iife 2 ");
})();

//?example3
let ab = (() => {
  console.log("iife 2 ");
  return "hii";
})();
console.log(ab);

//?example4
function demo3() {
  return "hello";
}
let val = demo3();
console.log(val);

//!STRINGS

let str1 = "Hello";
let str2 = "world";
let str3 = `Hey how are you ${str1} ${str2}`; //*String Interpolation ${}

console.log(str1 + str2);
console.log(str3);

console.log(str2.length);



// !String Methods
let str4 ="Hello World"
//*charAt (indexpos):return index at particular position 
console.log(str4.charAt());
console.log(str4.length);

console.log(str4.charAt(12));

//*slice(startindex,endindex): last index always get ignored, return sliced part of string 
console.log(str4.slice(4,10));

console.log(str4.slice(-11,-7));
console.log(str4.slice(-7,-1));
console.log(str4.slice(0,-7));

console.log(str4.split(-1,-4));
console.log(str4.substring(-5,0)); //we cannot use negative indexing in substring 
console.log(str4.substring(-5,11));//internally it is considering -5 as 0

let description ="javascript is a programming language."
let value=`${description.slice(0,12)}....`
console.log(value);


let statement1="Hello everyone,Hello to javascript";
let new1 =statement1.replace("Hello" ,"Welcome");
console.log(new1);
console.log(statement1);

let stat1="hello";
let stat2="world";
console.log(stat1+stat2);
console.log(stat1.concat(",",str2,"!"));

let str5="remove white spaces from string "
// console.log(str5.trim());
console.log(str5.length);
str6=str5.trim()
console.log(str6);
console.log((str6.length))
console.log(str5.toUpperCase())
console.log(str5.toLowerCase());


 let str7="  helllo";
 console.log((str7.length))
 console.log(str7.trimStart());
console.log((str7.length))
 let str8="world  " ;
 console.log((str8.length))
console.log(str8.trimEnd());
console.log((str8.length));


let str9="world 9";
let s=str9.padStart(10,"0");
console.log(s)
let t=s.padEnd(20,"4");

console.log(t);


 //!method chaining 
let phoneno="8533049045"
console.log(phoneno.slice(0,4).padEnd(10,"X"));//?phone no form 8533XXXXX
console.log(phoneno.slice(-4,).padStart(10,"X"));

let w="html";
console.log(w.split(""));//space not pass character by character split
console.log(w.split("t"));
console.log(`charcode at index ${ w.charCodeAt(3)}`);

console.log(str5.split(" "));// space is passed word by word split

function checkPalindrome(st){
let value=st.split("").reverse().join("");

if(value===st){
console.log("pallindrome");
console.log(value);
}
else
{
  console.log("not ");
console.log(value);
}

}checkPalindrome("abc");
checkPalindrome("mom");



//!Array
let arr1=[10,20,30,40]
console.log(arr1[0]);
console.log(arr1.push(100));

// ?var is used for global scope
for(let i=0;i<arr1.length;i++)
{
  console.log(arr1[i]);

}


// ? for in loop: indexing 
for(let i  in arr1){
  console.log(i);

}

// ? for of loop: values

for(let i  of arr1){
  console.log(i);

}

 //!Array Methods 
 let arr2=["hello",89,43,23,"world"];

  console.log(arr2.length);

let popvalue=console.log(arr2.pop()); //? used to remove last element  

console.log(popvalue)
console.log(arr2);

  console.log(arr2.length);

  //? shift and unshift method remove and add element from first 
  let shiftvalue=console.log(arr2.shift());
  console.log(shiftvalue);
  let p=arr2.unshift("hi");
  console.log(arr2);

//!splice and slice method


  let arr5=[10,20,30,40,50];
  arr5.splice(2,1);
  console.log(arr5);
  arr5.splice(2,0,500);//* splice method will mdify the original array 
  console.log(arr5);
   arr5.splice(2,2,700,700);  
   console.log(arr5);
   console.log(arr5.slice(1,4));//* slice method will return new array it does not modify original array or  we can say it returns shallow copy of a portion of a array 

 let arr6=[90,70,6,56,67,21,12];
 let asort=arr6.sort();
 console.log(asort);
 console.log(arr6);//?console.log(arr6);//?By default, the JavaScript sort() method converts the array elements into strings and sorts them based on their Unicode code point values (lexicographically), not numerically.


let arr7=[40,1,45,56,23,2,9,12];
let sortedarr3=arr7.sort((a,b)=>
  a-b
)
console.log(sortedarr3);


//!Advance Array Methods 
//?forEach(callback) , map(callback) , filter(callback), find (callback), findIndex(callback),reduce(callback)
//* forEach method

let arr12=[10,20,30,40,50];
let val1=arr12.forEach((ele,idx,array)=>{ //!given  parameter sequence should be same ele,idx,array
console.log(ele,idx,array);
return ele+5 ;


})

console.log(val1);//!undefined 

//*map method

let val2=arr12.map((ele,idx,array)=>{ //! given  parameter sequence should be same ele,idx,array
console.log(ele,idx,array);

 return ele>5 //map will return  a boolean values
// return ele+5; 

})
console.log(val2);// ! map will provide a new array after iterating on elements and we use map when we want to return something . 

//*filter : returns arrays of filtered elements according to the specific condition met  
let val3=arr12.filter((ele,idx,array)=>{ //! given  parameter sequence should be same ele,idx,array
console.log(ele,idx,array);

return ele>15

})
console.log(val3);


 //*find :returns single element
 let arr21=[20,56,34,23,78,34];
 let value2=arr21.find((ele)=>ele===34);
 console.log(value2);

 //* findIndex element : returns first index only if same elements are repeating two or more times .
 let arr22=[20,56,34,23,78,34];
 let value3=arr21.findIndex((ele)=>ele===34);
 console.log(value3);


 //*reduce method: reduce(accumlatorvalue(initialised value,ele,idx,array));
 let x=arr22.reduce((acc,ele,idx,array)=>{
  console.log(acc,ele);
return acc+ele;


 },0)
  //?if we not intialise it by zero then acc value will take arr first value of array as here it is 20

console.log(x);


//!Array Destructuring 
let arr23=[10,20,30,40];
let[ar1,ar2,ar3]=arr23;
console.log(ar2);


// skip value
let arr24=[100,200,300];
let[,,b1]=arr24;
console.log(b1);


//nested array 
let arr25=[1000,[10,20,["hi"]],90];
console.log(arr25.length);
let [,[cc1,,[cc2]],s1]=arr25;console.log(cc1,cc2,s1);

//!Object 
//* create 
let obj1={
  id:1,
  fname:"ritika",
  isLoggedIn:true,
  havingLaptop:null,
  accountNO:87985648034784948476743,
  greet:function(){
    console.log("goodmorning")
  }
}
console.log(obj1);


//*read
console.log(obj1.fname);
console.log(obj1["greet"]);

console.log(obj1["accountNO"]);
//? why we need square brackets if we already have  dot operator 
// we can iterate objects only using for in loop
for (let  i in obj1)
{
  console.log(i,obj1[i]);
  console.log(i,obj1.i);//**iska mtlb hai obj1 mei i  name ka koi  key present ase upr bhi obj1.fname fname ka koi key present hai ya nhi but there it was present so it give value but here obj1.i there is no key present so undefined .

}
//*update and also adding a new property 
obj1.havinglaptop="yes"
obj1.fname="sharma";
console.log(obj1.fname);
console.log(obj1);

//*delete
delete(obj1.accountNO);
console.log(obj1);

//!OBJECT PROPERTIES
let obj2={id:1,fname:"hjj",lname:"sharma"};
let keys=(Object.keys(obj2));
console.log(keys);
console.log(Object.values(obj2));

console.log(Object.entries(obj2));//it will change every key valu pair element into single aaray as a nested array  //!objet to array
let obj3=Object.fromEntries([['lname','sharma'],['id',1]]);
console.log(obj3); //!array to object
  

//! "this keyword"
// ?this refers to always window object present in browser as a object.
let phone=89778765;
let user1={
  fname:"ritika",
  lname:"sharma",
  phone,
  getfullname:function(){ //!here if we use normal function we then "this" will point to current object .
    console.log(this);
    console.log(this.fname,this.lname,this.phone);


  },
  getEmail(){ //?it will be the same key and value 
console.log(`${this.fname}${this.lname}@gmail.com`);

  }
}
user1.getfullname();
user1.getEmail();

// let user2={
//   fname:"ritika",
//   lname:"sharma",
//   getfullname:()=>{//!here if we are using arrow function inside object and use "this" then it will point to window object of a browser .
//     console.log(this);
//     console.log(this.fname,this.lname);
    

//   }
// }
// user1.getfullname();


//!Constructor Function :used to create objects 
//?class Constuctor
class Student1{
  constructor(x,y)
  {
this.id=x;
this.name=y
}

getStudentname(){
  console.log(`this is a ${this.name}`)
}
}
let st1=new Student1(1,"clark") //?new create a object
console.log(st1);
console.log(st1.getStudentname);



//!call, apply and bind 
let user3={
  fname:"ram",
  age:"25",
  designation:"SE",
  printDetails:function(state,country){
    console.log(`${this.fname}` + "state is"+ state+country);

  }
}
user4={
  fname:"rahul",
  age:"26",
  designation:"web dev",
}
// user3.printDetails.call(user4,"delhi");

user3.printDetails.apply(user4,["delhi,India"]);




//Promises
// let p1=new Promise((resolve,reject)=>{ //?function name promise resolver
// if(1>2){
//   resolve("hellowrold");

// }
// else{
//   reject("wrong");
// }
// });

// p1.then((resolve)=>{
// console.log(resolve);

// })
// p1.catch((err)=>{
// console.log(err)
// })
// p1.finally(()=>{
// console.log("promise executed ")
// })


// function getTodos(){
//   const url=fetch("https://jsonplaceholder.typicode.com/todos")


//   .then((response)=>{


// let t=response.json();
// t.then((data)=>{console.log(data);
//   displayTodo(data);
//   // console.log(data.title);
// t.catch((error)=>{
// console.log("error");

// })
// })

//   })
//   .catch((err)=>{
//     console.log("rejectd",err);

//   })
// }
// getTodos();





// function displayTodo(todos)
// {
  
//   todos.forEach((todo=>{
//     console.log(todo.title)
//   }))
// }

//! Async and Await
async function getdata(){
const url="https://jsonplaceholder.typicode.com/photos";

response=await fetch(url);
console.log(response);

const data=await response.json();
console.log(data);
displayphotos(data);


}
getdata();


function displayphotos(photos)
{
photos.forEach((photo)=>{
  console.log(photo.title);
  
})
}