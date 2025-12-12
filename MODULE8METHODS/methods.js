const obj = {
    first_name:"ritik",
    last_name:"Masand",
    age:25,
    verify_age: function(){
        console.log(obj.age);
        //return 0 will give 0 in output after giving 25
    },
};
obj.verify_age();//verify is a method acting as object