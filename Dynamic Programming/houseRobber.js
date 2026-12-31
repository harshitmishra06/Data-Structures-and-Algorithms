// Bottom - Up Approach

var rob = function (nums) {
  let n = nums.length;
  if (n === 1) return nums[0];
  let dp = [nums[0], Math.max(nums[0], nums[1])];
  for (let i = 2; i < n; i++) {
    dp[i] = Math.max(dp[i - 2] + nums[i], dp[i - 1]);
  }
  return dp[n - 1];
};

// here time- complexity = O(n)
// Space - Complexity = O(n)

// Ques - can we improve space complexity ? ans - yes 

var rob = function (nums) {
    let n = nums.length;
    let p2 = 0;
    let p1 = 0;
    for (let i = 0; i < n; i++) {

       let curr = Math.max(nums[i] + p2, p1);
        p2 = p1;
        p1=curr;
    }
    return p1 ;
};
