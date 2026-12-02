var findContentChildren = function (g, s) {
  g.sort((a, b) => a - b);
  s.sort((a, b) => a - b);

  let i = 0;
  let j = 0;
  let ans = 0;

  while (j < s.length && i < g.length) {
    if (s[j] >= g[i]) {
      i++;
      ans++;
    }
    j++;
  }
  return ans;
};

// Time - Complexity = O(n log n)
