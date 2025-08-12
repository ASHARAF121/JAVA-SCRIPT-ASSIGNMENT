let maths = prompt("enter your marks in maths");
let science = prompt("enter your marks in science");
let english = prompt("enter your marks in english");
let hindi  = prompt("enter your marks in hindi");
let malayalam = prompt("enter your marks in malayalam");
let total = parseInt(maths)+parseInt(science)+parseInt(english)+parseInt(hindi)+parseInt(malayalam);
let percentage = (total/500)*100;
let average = (total/5);
if(percentage>=90){
    score = "A+";

}
if(percentage>=90){
    score = "A+";

}else if(percentage>=80){
    score = "A";

}else if(percentage>=70){
    score = "B+";

}else if(percentage>=60){
    score = "B";

}else if(percentage>=50){
    score = "C+";

}else if(percentage>=50){
    score = "C";

}
else if(percentage>=40){

    score = "D+";
}
else if(percentage>=30){
    score = "D";
}else if (percentage>=20){
    score = "E";    
}else{
    score = "F";    
}   
alert(` TOTAL MARK : ${total} \n PERCENTAGE : ${percentage}% \n AVERAGE MARK: ${average} \n GRADE : ${score}`);