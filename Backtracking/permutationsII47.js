// Akshay Saini Code
var permuteUnique = function (nums) {
  let result = [];
  nums.sort((a, b) => a - b);

  let backtrack = (path, choices) => {
    if (path.length === nums.length) {
      result.push([...path]);
      return;
    }
    for (let i = 0; i < choices.length; i++) {
      if (i > 0 && choices[i] === choices[i - 1]) continue;

      path.push(choices[i]);
      backtrack(path, [...choices.slice(0, i), ...choices.slice(i + 1)]);
      path.pop();
    }
  };
  backtrack([], nums);
  return result;
};

// Time-Complexity = O(n.n!);
// Space-Complexity = O(n);




// ------------in this we are tracking values  already selected at the current recursion level-----------------

var permuteUnique = function (nums) {
    let result = [];
 // no sorting is required in this set method

    let backtrack = (path, choices) => {
        if (path.length === nums.length) {
            result.push([...path]);
            return;
        }
        let used = new Set();
        for (let i = 0; i < choices.length; i++) {
            if (used.has(choices[i])) continue;
        
            used.add(choices[i]);
        
            path.push(choices[i]);
            backtrack(path, [...choices.slice(0, i), ...choices.slice(i + 1)]);
            path.pop();
        }
    }
    backtrack([], nums);
    return result;
};

// Time-Complexity = O(n.n!);