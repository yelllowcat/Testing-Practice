function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function reverseString(params) {
  let reversed = "";
  for (let i = params.length - 1; i >= 0; i--) {
    if (params[i] != undefined) {
      reversed += params[i];
    }
  }
  return reversed;
}
const calculator = {
  sum: function sum(n1, n2) {
    return n1 + n2;
  },
  substract: function substract(n1, n2) {
    return n1 - n2;
  },
  divide: function divide(n1, n2) {
    return n1 / n2;
  },
  multiply: function multiply(n1, n2) {
    return n1 * n2;
  },
};

function ceasar(string, int) {
  const wordsArray = string.split(" ");

  let result = "";

  for (let char of string) {
    let code = char.charCodeAt(0);
    if (code >= 65 && code <= 90) {
      let shifted = ((code - 65 + int) % 26) + 65;
      result += String.fromCharCode(shifted);
    } else if (code >= 97 && code <= 122) {
      let shifted = ((code - 97 + int) % 26) + 97;
      result += String.fromCharCode(shifted);
    } else {
      result += char;
    }
  }
  return result;
}
function analyzeArray(arr) {
  let average = arr.reduce((prev, index) => prev + index, 0) / arr.length;
  average = Math.floor(average);

  let min = arr.reduce((a, b) => Math.min(a, b), Infinity);
  let max = arr.reduce((a, b) => Math.max(a, b), -Infinity);
  let length = arr.length;
  return { average, min, max, length };
}
export { capitalize, reverseString, calculator, analyzeArray, ceasar };
