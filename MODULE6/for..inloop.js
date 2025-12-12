const user= {
    name : "abhishek",
    age : 30,
    occupation : "student",
};

for(const  keys in  user){
   console.log(keys);
}

//for getting index
const arr = [3,"alice",89,"mayank",78];

for(const index in arr){
    console.log(index);
}