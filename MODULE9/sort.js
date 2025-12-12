let arr = [6,1,8,3,4,9];

let arr_sort = arr.sort((a,b)=>{
    return a-b;//ascending order
});
console.log(arr_sort);

let arr2_sort = arr.sort((a,b)=>{
    return b-a;//descending order
});
console.log(arr2_sort);

