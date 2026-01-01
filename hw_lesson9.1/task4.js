const testResults = [
  { name: "Login test", passed: true },
  { name: "Checkout test", passed: false },
  { name: "Profile test", passed: true }
];


function analyzeTests(testResults) {
  let passed = 0;
  let failed = 0;
  let status = "";

  for (const testResult of testResults) {
    if (testResult.passed === true) {
      passed = passed + 1;
    } else {
      failed = failed + 1;
    }
  }

  if (failed > 0) {
    status = "Build failed";
  } else {
    status = "Build passed";
  }

  return {
    passed,
    failed,
    status
  };
}

const result = analyzeTests(testResults);
console.log(result);

