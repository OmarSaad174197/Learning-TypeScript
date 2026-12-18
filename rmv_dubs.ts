// removes duplicates from an array with any type using generics
function removeDuplicates<T>(arr: T[]): T[] {
    return Array.from(new Set(arr));
}


let arrOfNums = [1, 2, 3, 4, 5, 5, 6, 7, 8, 9, 9];
let uniqueNums = removeDuplicates<number>(arrOfNums);

console.log(`Original array of numbers: ${arrOfNums}`);
console.log(`Array of numbers after removing duplicates: ${uniqueNums}`);

console.log('-----------------------------------');

let arrOfStrings = ["apple", "banana", "orange", "apple", "kiwi", "banana"];
let uniqueStrings = removeDuplicates<string>(arrOfStrings);

console.log(`Original array of strings: ${arrOfStrings}`);
console.log(`Array of strings after removing duplicates: ${uniqueStrings}`);
