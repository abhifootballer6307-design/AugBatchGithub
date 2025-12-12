const arr=[2,9,10,7,6,5,6];

const even_sum = arr.reduce((acc,currvalue)=>{
      return acc+currvalue;
},0);
console.log(even_sum);