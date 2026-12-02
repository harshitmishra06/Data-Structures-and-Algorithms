var lemonadeChange = function (bills) {
  let five = 0;
  let ten = 0;
  for (let i = 0; i < bills.length; i++) {
    if (bills[i] === 5) {
      five++;
    } else if (bills[i] === 10 && five > 0) {
      ten++;
      five--;
    } else {
      if (ten > 0) {
        ten--;
        five--;
      } else {
        five = five - 3;
      }
      if (five < 0) return false;
    }
  }
  return true;
};

// Time - Complexity = O(n).
// Space - Complexity = O(1).