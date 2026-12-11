// cycle-length = n+1;
// formula to calculat will be [(n+1)*(maxFreq-1)+no of elements having max freq]

var leastInterval = function (arr, n) {
  let freq = Array(26).fill(0);
  let maxFreq = 0;
  for (let i = 0; i < arr.length; i++) {
    let curr = arr[i].charCodeAt() - 65;
    freq[curr]++;
    maxFreq = Math.max(maxFreq, freq[curr]);
  }
  let countOfMaxFreqElements = 0;
  for (let i = 0; i < 26; i++) {
    if (freq[i] === maxFreq) {
      countOfMaxFreqElements++;
    }
  }
  let cycles = [(n + 1) * (maxFreq - 1) + countOfMaxFreqElements];

  return Math.max(cycles, arr.length);
};

//-------------------------Using Map-----------------------------------------------

var leastInterval = function (arr, n) {
  let freq = new Map();
  let maxFreq = 0;
  for (let i = 0; i < arr.length; i++) {
    let curr = arr[i];
    if (freq.has(curr)) {
      freq.set(curr, freq.get(curr) + 1);
    } else {
      freq.set(curr, 1);
    }
    maxFreq = Math.max(maxFreq, freq.get(curr));
  }
  let countOfMaxFreqElements = 0;
  for (let values of freq.values()) {
    if (values === maxFreq) {
      countOfMaxFreqElements++;
    }
  }
  let cycles = [(n + 1) * (maxFreq - 1) + countOfMaxFreqElements];

  return Math.max(cycles, arr.length);
};
