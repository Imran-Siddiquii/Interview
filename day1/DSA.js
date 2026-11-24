// Day 1 – DSA Problem 1
// Medium
// Strings
// Sliding Window

// Longest Substring Without Repeating Characters
// Problem statement

// Given a string s, find the length of the longest substring that contains no repeating characters.

// A substring must contain consecutive characters from the original string.

// Examples
// Input: s = "abcabcbb"
// Output: 3
// Explanation: "abc" is the longest substring.

const s = 'abcabcbb';

// let newArray = [];

// const longestSubstrings = (s) => {
//   newArray.push(s[0]);  console.log(s[0],'test');
//   for (let i = 1; i < s.length; i++) {   //  a b c a b c b b    i=
//     // i = 0 s[0] = a
//     console.log(s[i], 'sssssssss', newArray[i - 1],s[i]);
//     if (newArray[0] != s[i]) {
//       newArray.push(s[i]);
//     }

//     for (let j = i + 1; j < s.length; j++) {
//       // j= 1 = j = b
//     //   console.log(s[j],'........');
//       if (s[j] != s[j + 1]) {
//         newArray.push(s[j+1]);
//       }
//     }
//   }

//   return newArray;
// };

const longestSubstring = (s) => {
  let maxLength = 0;
  for(i=0;i<s.length;i++){
    const newArray =[];
    for(j=i;j<s.length;j++){
      if(newArray.includes(s[j])){
        break;
      }else{
        newArray.push(s[j]);
        if(newArray[i] == newArray[j]){
          break;
        }
      }
      maxLength = newArray.length;
    }
  }
  return maxLength;
};

console.log(longestSubstring('ccagbbb')); // 3

// console.log(longestSubstrings(s));

// Input: s = "bbbbb"
// Output: 1
// Explanation: "b" is the longest substring.

// Input: s = "pwwkew"
// Output: 3
// Explanation: "wke" is the longest substring.

// Constraints
// - 0 <= s.length <= 5 * 10^4
// - s consists of English letters, digits, symbols and spaces.
// Your task
// Solve this using JavaScript.

// Please follow these steps:
// 1. Explain your approach in simple words.
// 2. Write your JavaScript solution.
// 3. Explain how your code works with "abcabcbb".
// 4. Tell me the time and space complexity.

const longSubString = (test) => {
  let stringLength = 0;
  const newArray = [];
  for (i = 0; i < test.length; i++) {
    for (j = i; j < test.length; j++) {
      if (newArray.includes(test[j])) {
        break;
      }
      newArray.push(test[j]);
      stringLength = newArray.length;
    }
  }
  return { newArray, stringLength };
};

console.log(longSubString('abcabcbb'));

console.log(longSubString('ccagbbb')); // 5
console.log(longSubString('abcabc')); // 2
