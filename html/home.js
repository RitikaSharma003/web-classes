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
tinder.isLoggedInn = false;

console.log(tinderuser);

const regularUser = {
  email: "some@gmail.com",
  fullname: {
    userfullname: {
      firstname: "ritika",
      lastname: "sharma",
    },
  },
};
console.log(regularUser.fullname.userfullname.firstname);

const obj1 = { 1: "a", 2: "b", 3: "c" };
const obj2 = { 4: "d", 5: "e", 6: "f" };
// const obj3={obj1,obj2};
const obj3 = Object.assign({}, obj1, obj2);
//target,source
console.log(obj3.hasOwnProperty(4));

// function calcuatearea(length,breadth)
// {
//     if(length<0)
//     {
//         throw new Error("length cannot be negative");

//     }
//     else if(breadth<0)
//     {
//         throw new Error("breadth cannot be negative");
//     }
//     return length*breadth;

// }
// try{
//     let a=calcuatearea(2,-5);
// console.log(a);
// }
// catch(error){
//     console.log(error);

// }
//in a javascript we need to wrap the code that might throw new error inside try catch block.

// find the smallest no
function smallestno(a, b, c) {
  let smallestno = a;
  if (b < smallestno) {
    smallestno = b;
  }
  if (c < smallestno) {
    smallestno = c;
  }
  return smallestno;
}
ab = smallestno(3, 4, 5);
console.log(ab);

function reverseaString(str) {
  let result = "";
  for (let i = str.length - 1; i >= 0; i--) {
    // result=result+str[i];
    result += str[i];
  }
  return result;
}
console.log(reverseaString("ritika"));

function calculatefactorial(n) {
  let re = 1;

  for (let i = 1; i <= n; i++) {
    re *= i;
  }
  return re;
}
console.log(calculatefactorial(5));

function calculatesumofdigits(inputno) {
  if (inputno < 1) {
    throw new error("input no must be a postive no ");
  }
  const inputnostring = inputno.toString();
  let val = inputnostring.split("");
  let result = 0;
  val.forEach((element) => {
    result += parseInt(element);
  });

  console.log(result);
}
calculatesumofdigits(34);

function sumofdigits2(inputno) {
  let sum = 0;
  let number = inputno;
  while (number > 0) {
    let lastdigit = number % 10;
    sum += lastdigit;
    number = Math.floor(number / 10);
  }
  return sum;
}

console.log(sumofdigits2(45));

function multiplicationtable(n) {
  let mul = 1;

  for (let i = 1; i <= 10; i++) {
    mul = n * i;
    console.log(mul);
  }
}
console.log(multiplicationtable(4));

function maximum(arr) {
  let biggest = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > biggest) {
      biggest = arr[i];
    }
  }
  console.log(biggest);
}
maximum([1, 2, 3, 4, 5, 6]);

function palindrome(inputString) {
  inputString = inputString.toLowerCase();
  let start = 0;
  let end = inputString.length - 1;
  for (start, end; start < end; start++, end--) {
    if (inputString[start] !== inputString[end]) {
      return false;
    }
  }
}
palindrome("madam");

function calculatePower(base, exponent) {
  let result = 1;
  for (let i = 1; i <= exponent; i++) {
    result *= base;
  }
  console.log(result);
}

console.log(calculatePower(4, 5));

function findvowelandcons(str) {
  let vowels = "aeiou";
  let consonants = "bcdfghjklmnpqrstvwxyz";
  let vowelcount = 0;
  let consonantcount = 0;

  str = str.toLowerCase();
  str = str.replace(/ /g, "");

  console.log(str);
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      vowelcount++;
    } else if (consonants.includes(str[i])) {
      consonantcount++;
    } else {
      console.log("invalid character");
    }
  }
  return { vowelcount, consonantcount };
}
console.log(findvowelandcons(" hello  world 67"));

function calculateFactor(inputno) {
  let result = [];
  if (inputno < 1) {
    throw new Error("input num should be greater than zero ");
  }
  for (let i = 1; i < inputno; i++) {
    if (inputno % i == 0) {
      console.log(i);
      result.push(i);
    } else {
      console.log(i, "is not a factor");
    }
  }
  console.log(inputno);
  return result;
}
console.log(calculateFactor(6));

//chaecking prime no
function isPrime(n) {
  for (let i = 2; i < n; i++) {
    if (n % i == 0) {
      return "it is not a prime";
    } else {
      return "it is a prime no ";
    }
  }
}
console.log(isPrime(7));

function countWords(sentence) {
  console.log(sentence);
  const splittedsentence = sentence.split(" ");
  console.log(splittedsentence);
  const nonemptylength = splittedsentence.filter((element) => element != "");
  console.log(nonemptylength);
  return nonemptylength.length;
}
console.log(countWords("ritika    is a looser in every thing ."));

function converttofahrenheit(temp) {
  return (temp * 9) / 5 + 32;
}
converttofahrenheit(37);
console.log(converttofahrenheit(37));

function generatepyramid(inputno) {
  for (let i = 1; i <= inputno; i++) {
    let linecontent = "";
    for (let space = 1; space <= inputno - i; space++) {
      linecontent = linecontent + " ";
    }
    for (let count = 1; count <= i; count++) {
      linecontent = linecontent + count;
    }

    for (let reverse = i - 1; reverse >= 1; reverse--) {
      linecontent = linecontent + reverse;
    }
    console.log(linecontent);
  }
}
generatepyramid(5);

function countocuurences(inputstring) {
  let result = [];
  inputstring = inputstring.toLowerCase();
  inputstring = inputstring.replace(/ /g, "");
  for (let i = 0; i < inputstring.length; i++) {
    if (!result[inputstring[i]]) {
      result[inputstring[i]] = 0;
    }

    result[inputstring[i]] = result[inputstring[i]] + 1;
  }
  return result;
}
console.log(countocuurences("hi how are you "));

// Reduce function
function countocuurences2(inputstring) {
  inputstring = inputstring.toLowerCase();
  inputstring = inputstring.split("");
  const result = inputstring.reduce((acc, char) => {
    console.log(char);
    if (!acc[char]) {
      acc[char] = 0;
    }
    acc[char] = acc[char] + 1;
    return acc;
  }, {});

  console.log(result);
}
countocuurences2("hi how are you");

// checking alphabetical order

console.log("a".charCodeAt(0));

// function  isStringAlphabteicalOrder(inputString){
//   inputString=inputString.replace(/ /g,'');
//   for(let i=0;i<inputString.length;i++)
//   {
//     if(inputString[i]>inputString[i+1])
//     {
//       return false;
//     }

//   }
//   return true;

// }
// console.log(isStringAlphabteicalOrder("aac ghei"));

// anagrams string
function anagrams(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }

  const charstr1 = {};

  for (let values of str1) {
    if (!charstr1[values]) charstr1[values] = 0;
    charstr1[values] = charstr1[values] + 1;
  }
  console.log(charstr1);

  const charstr2 = {};

  for (let values of str2) {
    if (!charstr2[values]) charstr2[values] = 0;
    charstr2[values] = charstr2[values] + 1;
  }
  console.log(charstr2);

  for (let key in charstr1) {
    if (charstr1[key] !== charstr2[key]) return false;
  }
  return true;
}
console.log(anagrams("pooas", "spool"));

// write a program that transpose a given matrix

function transposematrix(matrix) {
  console.log(matrix);
  let result = [];
  console.log(numberofrows, numberofcolumns);
  const numberofrows = matrix.length;
  const numberofcolumns = matrix[0].length;

  for(let i=0;i<numberofrows;i++)
  {
    console.log(matrix[i]);

  }
  return result;
}

const matrix = [
  [4, 5, 6],
  [1, 2, 3],
];


function perfectcheckerno(num)
{
  const proeprno=[];
  for(let i=1;i<num;i++)
  {
    if(num%i===0)
    proeprno.push(i);

  }

  let sum=0;
  proeprno.forEach((element)=>{
    sum=sum+element;

  })

return sum===num;
}



console.log(perfectcheckerno(5));
