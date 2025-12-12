const mysym = Symbol("key1");

const jsuser = {
  name: "ritika",
  age: 23,
  [mysym]: "mykey1",
  location: "ghaziabad",
  email: "rrrrn@gmail.com",
  lastlogindays: ["Monday", "tuesday"],
};

console.log(jsuser.email);
console.log(jsuser["email"]);
console.log(jsuser[mysym]);
jsuser["email"] = "iiiii@gmail.com";
console.log(jsuser["email"]);

const tinderuser = new Object(); //singleton object
const tinder = {};
tinder.id = "12345";
tinder.name = "riti";
tinder.isLoggedInn=false;



console.log(tinderuser);

const regularUser={
    email:"some@gmail.com",
    fullname:{
        userfullname:{
            firstname:"ritika",
            lastname:"sharma"
 
        }
    }
}
console.log(regularUser.fullname.userfullname.firstname);



const obj1={1:"a",2:"b",3:"c"};
const obj2={4:"d",5:"e",6:"f"};
// const obj3={obj1,obj2};
const obj3=Object.assign({},obj1,obj2);
//target,source
console.log(obj3.hasOwnProperty(4));
