function analyzeGrades(grades) {
  let sum = 0;
  let average = 0;

  for (const item of grades) {
    sum = sum + item;
  }

  average = sum / grades.length;

  if (average < 3) {
    return "Failed";
  } else if (average >= 3 && average <= 4) {
    return "Passed";
  } else {
    return "Excellent";
  }
}

const result = analyzeGrades([2, 3, 5, 4]);
console.log(result);