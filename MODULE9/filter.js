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
//i want the list of name of the student who are failings
let failing_students = marks.filter((elem,ind)=>{
    if(elem.marks < 33){
        return true;
    }else{
        return false;
    }
});
//if i want to get name only then we have to trace index
for(let i=0 ; i<failing_students.length;i++){
    console.log(failing_students[i].first_name);
}
