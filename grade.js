// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >=81) {
  grade = "B"
} else if (score >= 71) {
  grade = "C"
} else if (grade >= 61) {
  grade = "D"
} else if (grade >= 51) {
  grade = "E"
} 
const result = score < 51 
? console.log("Not Passed")
: console.log("Passed")

switch (grade) {
  case "A":
    console.log(`Your degree level : ${grade}`)
      break;
  case "B":
    console.log(`Your degree level : ${grade}`)
      break;
  case "C":
    console.log(`Your degree level : ${grade}`)
      break;
  case "D":
    console.log(`Your degree level : ${grade}`)
      break;
  default:
    console.log(`Try again`)
  }