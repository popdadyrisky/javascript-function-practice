// 1. Create a function named checkResult
// 2. Add parameters (name, score)
function checkResult(name, score) {
  
  // 3. Write the condition inside the function
  if (score >= 50) {
    // 4. Use a return statement for the "passed" message
    return "Congratulations " + name + ", you passed!";
  } else {
    // 4. Use a return statement for the "failed" message
    return "Sorry " + name + ", you failed. Keep practicing!";
  }
}

// 5. Invoke (call) the function and pass in arguments
// 6. Store the result in a variable
let finalMessage = checkResult("Alex", 72);

// 7. Display the result
console.log(finalMessage);
