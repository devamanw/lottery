// Function to generate a random ticket of length n
function genticket(n) {
  let arr = new Array(n);
  for (let i = 0; i < n; i++) {
    arr[i] = Math.floor(Math.random() * 10); // random number 0–9
  }
  return arr;
}

// Function to calculate the sum of ticket numbers
function sum(arr) {
  return arr.reduce((total, curr) => total + curr, 0);
}

// Export both functions
export { genticket, sum };
