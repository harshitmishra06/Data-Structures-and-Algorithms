var maxProfit = function (prices) {
  let min = prices[0];
  let maxProfit = 0;
  for (let i = 0; i < prices.length; i++) {
    if (prices[i] > min) {
      maxProfit += prices[i] - min;
      min = prices[i];
    }

    if (prices[i] < min) {
      min = prices[i];
    }
  }
  return maxProfit;
};

// Time-Complexity = O(n)
// Space-Complexity = O(1)

// -------------------------------------------------------------------

var maxProfit = function (prices) {
  let ans = 0;
  for (let i = 1; i < prices.length; i++) {
    let profit = prices[i] - prices[i - 1];
    if (profit > 0) {
      ans += profit;
    }
  }
  return ans;
};
