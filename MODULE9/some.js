
//some method will check single condition in whole array either true or false
let marks = [56,76,32,89,78,90];

//want to check if any of the student is failing-(marks>=33)

let check = marks.some((elem,ind)=>{
     if(elem<33){
        return true;
     }else{
        return false;
     }
});
console.log(check);