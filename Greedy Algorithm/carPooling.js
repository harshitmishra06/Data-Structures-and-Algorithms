var carPooling = function (trips, carCapacity) {
  let location = Array(1001).fill(0);
  for (let i = 0; i < trips.length; i++) {
    let [passengers, from, to] = trips[i];
    location[from] += passengers;
    location[to] -= passengers;
  }
  let usedCapacity = 0;
  for (let i = 0; i < 1000; i++) {
    usedCapacity += location[i];
    if (usedCapacity > carCapacity) {
      return false;
    }
  }
  return true;
};
