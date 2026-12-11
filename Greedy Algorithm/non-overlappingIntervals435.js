var eraseOverlapIntervals = function (arr) {
  arr.sort((a, b) => a[1] - b[1]);
  let ans = 0;
  let k = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    // if it is overlapping previous interval
    // k = previous end time
    if (arr[i][0] < k) {
      ans++;
    } else {
      k = arr[i][1];
    }
  }
  return ans;
};


// Main concept is to take the interval that is ending early.

// also this ques can be framed as maximun intervals without overlapping.

// Time-Complexity = O(nlogn).
