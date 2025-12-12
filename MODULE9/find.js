let marks = [
    {
      first_name : 'Ritik',
      marks: 70,
    },
    {
      first_name : 'Anmol',
      marks: 90,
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
// find the first student who are failings

let first_student = marks.find((elem,ind)=>{
    if(elem.marks<33){
        return true;
    }else{
        return false;
    }
});
console.log(first_student);
console.log(first_student.first_name);//in this it is single used case 