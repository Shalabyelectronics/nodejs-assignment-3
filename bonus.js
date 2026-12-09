// Bonus (2 Grades)
// How to deliver the bonus?
// 1- Solve the problem Longest Common Prefix on LeetCode
// 2- Inside your assignment folder, create a SEPARATE FILE and name it “bonus.js”
// 3- Copy the code that you have submitted on the website inside ”bonus.js” file

//https://leetcode.com/problems/longest-common-prefix/submissions/2213102938

var longestCommonPrefix = function(strs) {
    const shortestString = strs.reduce((min, current) =>
    current.length < min.length ? current : min,
  );
  const updatedArr = strs.filter((word) => word !== shortestString);

  const commonPrefix = [];

  for (let [outerIndex, outerLetter] of shortestString.split("").entries()) {
    const isAllMatch = [];
    for (let [innerIndex, innerWrod] of updatedArr.entries()) {
      isAllMatch.push(outerLetter === innerWrod[outerIndex]);
    }
    if (!isAllMatch.every(Boolean)) break;
    commonPrefix.push(outerLetter);
  }

  return commonPrefix.join("");
    
};
