// 1) Multiply by 10
const nums1 = [1, 2, 3];
const timesTen = nums1.map(num => num * 10);
console.log("1) Multiply by 10:", timesTen);


// 2) Short Names (< 5 letters)
const names = ["James", "Ada", "Lily", "Alberto"];
const shortNames = names.filter(name => name.length < 5);
console.log("2) Short Names:", shortNames);


// 3) Log Everything
const nums2 = [5, 10, 15];
nums2.forEach(num => {
  console.log(num + " - logged in terminal");
});


// 4) Uppercased
const words = ["hello", "world", "javascript"];
const upperWords = words.map(word => word.toUpperCase());
console.log("4) Uppercased:", upperWords);


// 5) Even Only
const nums3 = [1, 2, 3, 4, 5, 6];
const evens = nums3.filter(num => num % 2 === 0);
console.log("5) Even Only:", evens);


// 6) Price Tags
const prices1 = [5, 10];
const formattedPrices = prices1.map(price => price.toFixed(2));
console.log("6) Price Tags:", formattedPrices);


// 7) Search for 'A'
const names2 = ["Alex", "Brian", "Amanda", "Chris"];
const startsWithA = names2.filter(name => name.startsWith("A"));
console.log("7) Starts with A:", startsWithA);


// 8) Server Logs
const statusCodes = [200, 404, 500];
statusCodes.forEach(code => {
  console.log(`Status received: ${code}`);
});


// 9) Half Price
const prices2 = [20, 40, 60];
const halfPrice = prices2.map(price => price / 2);
console.log("9) Half Price:", halfPrice);


// 10) Passing Grade (> 65)
const scores = [55, 60, 88, 92, 40];
const passing = scores.filter(score => score > 65);
console.log("10) Passing Grades:", passing);