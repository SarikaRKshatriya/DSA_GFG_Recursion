//Given a set represented as a string, write a recursive code to print all subsets of it. The subsets can be printed in any order. 
//Using Bottom Up Approach
//The idea is to pick each element one by one from the input set, then generate a subset for the same, and we follow this process recursively. 
//javascript code for the above approach
function getSubset(set, index) {
  let allSubsets = [];

  if (index < 0) {
    let v = [];
    allSubsets.push(v);
  } else {
    allSubsets = getSubset(set, index - 1);
    let item = set[index];
    let moreSubsets = [];

    for (let subset of allSubsets) {
      let newSubset = [];
      for (let it of subset)
        newSubset.push(it);
      newSubset.push(item);
      moreSubsets.push(newSubset);
    }

    for (let it of moreSubsets)
      allSubsets.push(it);
  }
  
  return allSubsets;
}

let set = ["a", "b", "c"];
let index = set.length - 1;
let result = getSubset(set, index);

for (let it of result) {
  console.log(" [ " + it.join(",") + " ],");
}
    
