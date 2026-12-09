var merge = function (arr) {
  arr.sort((a, b) => a[0] - b[0]);
  let n = arr.length;
  let ans = [arr[0]];

  for (let i = 1; i < arr.length; i++) {
    // overlapping case
    if (arr[i][0] <= ans[ans.length - 1][1]) {
      ans[ans.length - 1][1] = Math.max(ans[ans.length - 1][1], arr[i][1]);
    } else {
      ans.push(arr[i]);
    }
  }
  return ans;
};


