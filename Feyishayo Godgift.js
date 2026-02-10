// Number one
function createCounter() {
  let count = 0;
  return {
    increment: function () {
      count++;
    },
    getValue: function () {
      return count;
    },
  };
}

// Number two
const students = [
  { name: "bright", score: 40 },
  { name: "John", score: 95 },
  { name: "Doe", score: 75 },
  { name: "Caleb", score: 50 },
];

function aboveAverageStudents(students) {
  const avg = students.reduce((sum, s) => sum + s.score, 0) / students.length;
  return students.filter((s) => s.score > avg);
}

// Number three
async function fetchAPI(url) {
const start = Data.now()
    try {
    const response = await fetch(url);
    if(!response.ok)throw Error('Network response was not ok')
    const data = await response.json();
    console.log('Data', 'data');
  } catch (error) {
    console.error("Error fetching recipes:", error);
  } finally {
    console.log('Time taken:', Data.now() - start, 'ms')
  }
}

// Number four
function myMap(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i], i, arr));
  }
  return result;
}

// Number five
function isValidVariableName(name) {
  return /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(name);
}

// Number six
function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

// Number seven
function flatten(arr) {
    const result = []
    arr.forEach(item => {
        if (Array.isArray(item)) {
result.push
        }
    })
}