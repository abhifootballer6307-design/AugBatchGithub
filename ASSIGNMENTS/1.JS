//div by 3 and 5 -> fizz and buzz
//div by 3 -> fizz
//div by 5 -> buzz
//otherwise -> numbers
//write a loop to print this series from 1 to 200

for( let Num=1;Num<=200;Num++){
   /**  console.log(Num);**/
if(Num%3==0 && Num%5==0){
    console.log("fizz and buzz");
}else if(Num%3==0){
    console.log("fizz");
}else if(Num%5==0){
    console.log("buzz");
}else{
    console.log("numbers");
}
}