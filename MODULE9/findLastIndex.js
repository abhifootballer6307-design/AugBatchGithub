let marks = [
    {
      first_name : 'Ritik',
      marks: 70,
    },
    {
      first_name : 'Anmol',
      marks: 20,
    },
    {
     first_name : 'Abhishek',
      marks: 76,
    },
    {
     first_name : 'Mohini',
      marks: 30,
    },
    {
     first_name : 'Himanshu',
      marks: 87,
    },
];
//finding the last element index
let last_index = marks.findLastIndex((elem)=>{
    if(elem.marks < 33){
        return true;
    }
    return false;
});
console.log(last_index);