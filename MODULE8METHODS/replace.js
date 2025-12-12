let str = "hello,hello,hello";

let newstr = str.replace("hello","hey");

console.log(newstr);

//globally replaced
let newstr2= str.replace(/hello/g,"hey");
console.log(newstr2);