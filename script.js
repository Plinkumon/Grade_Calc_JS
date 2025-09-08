
let marks = [];

for (let i = 1; i <= 5; i++) {
    let input = prompt(`Enter marks for subject ${i}:`);
    let mark = Number(input);

    // Check if input is a valid number
    while (input === null || input.trim() === "" ||isNaN(mark) || mark < 0 || mark > 100) {
        input = prompt(`Invalid input. Please enter valid marks (0-100) for subject ${i}:`);
        mark = Number(input);
    }

    marks.push(mark);
}
console.log("Marks entered:", marks);
let totalMark = 0;
for (let i = 0; i < 5; i++) {
    totalMark += marks[i];
}
alert("Total Mark : " + totalMark);


let avgMark = totalMark / 5;
alert("Average Mark : " + avgMark);

const calculateGrade = (marks) => {

    if (marks <= 100 && marks >= 90) {
        alert("Grade : A+ ")
    }
    else if (marks <= 89 && marks >= 80) {
        alert("Grade : A ")
    }
    else if (marks <= 79 && marks >= 70) {
        alert("Grade : B ")
    }
    else if (marks <= 69 && marks >= 60) {
        alert("Grade : C ")
    }
    else if (marks <= 59 && marks >= 50) {
        alert("Grade : D ")
    }
    else{
        alert("Grade : F ")
    }

}

calculateGrade(avgMark);





