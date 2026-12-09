let students =document.querySelectorAll('.student');
console.log(students);
console.log(students.length);


for(let i=0;i<students.length;i++){
    console.log(students[i].textContent);
    students[i].style.color="red";
} 