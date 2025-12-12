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
//find the last failed student
let last_student = marks.findLast((elem,ind)=>{
    if(elem.marks < 33){
        return true;
    }else{
        return false;
    }
});
console.log(last_student);