// >85 = distiction
// >70 = grade1
// >60= grade2
// >50 = grade3
// >40 = grade4
// else fail

/**const percentage = 57;

if(percentage >= 85){
    console.log("distiction");
}else if(percentage > 70){
    console.log("grade1");
}else if(percentage > 60){
    console.log("grade2");
}else if(percentage > 50){
    console.log("grade3");
}else if(percentage > 40){
    console.log("grade4");
}else{
    console.log("fail");
}**/

const  grade = "grade3";

switch(grade){
    case "distiction":
    console.log("marks are greater than or equal to 85");
    break;
    case "grade 1":
        console.log("marks are greater than 70 but less than 85");
        break;
        case "grade2":
        console.log("marks are greater than 60 but less than 70");
        break;
        case "grade3":
        console.log("marks are greater than 50 but less than 60");
        break;
        case "grade4":
        console.log("marks are greater than 40 but less than 50");
        break;
        default:
            console.log("you have failed");
}