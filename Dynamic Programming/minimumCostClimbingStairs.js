// Bottom - Up Approach

var minCostClimbingStairs = function (cost) {
 let n = cost.length;
  let dp = [0, 0];
  for (let i = 2; i <= n; i++) {
    dp[i] = Math.min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]);
  }
  return dp[n];
};

//-----------------------------------------------------------------------------------

// Top-Down Approach

var minCostClimbingStairs = function (cost) {
  let n = cost.length;
  let dp = {};

  function solve(i) {
    // Base case
    if (i <= 1) return 0;

    // Memoization check
    if (dp[i] != undefined) return dp[i];

    // Recurrence
    dp[i] = Math.min(solve(i - 1) + cost[i - 1], solve(i - 2) + cost[i - 2]);

    return dp[i];
  }

  return solve(n);
};
