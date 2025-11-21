// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"

// solution 
function reverseString(word) {
    let reversedWord = "";
    for (let i = word.length - 1; i >= 0; i--) 
    {
    //تضيف في  كل مرة حرف حتي تكتمل الكلمة بشكل معكوس 
    reversedWord += word[i];
    }
    return reversedWord;
}


// Example:
console.log(reverseString("javascript")); //الناتج tpircsavaj







// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false


// solution 

//يمر علي كل محرف بالكلمة ولكن من الاخير للاول باستخدام حلقة ,
//  ثم تتم المقارنة بين الكلمتين ان تطابقتا فالخرج true  والا false
function reverseString(word) {
    let reversedWord = "";
    for (let i = word.length - 1; i >= 0; i--) 
    {
    reversedWord += word[i];
    }
    if(reversedWord==word)
        {
        return true;
    } else{
        return false;
        }
}


// Example:
console.log(reverseString("madam")); // Output: true
console.log(reverseString("hello")); // Output: false



// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9



// solution 

function maximumNumber(array) {
    let max = array[0]; 
    for (let i = 1; i < array.length; i++) 
    {
    if (array[i] > max) {
        max = array[i];
    }
    }

    return max;
}


// Example:
console.log(maximumNumber([1, 5, 3, 9, 2])); 
// Output: 9







// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120




// solution 
//يتم استخدام حلقة تنتهي ب الرقم المرر للتابعوتبدأ من 1 ثم تضرب القيم ببعضها  

function factorialCalculation(number) {
    let factorial = 1;

    for (let i = 1; i <= number; i++) {
        factorial *= i;
    }

    return factorial;
}


// Example:

console.log(factorialCalculation(5)); 
// Output: 120







// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number.//  A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. 
// // The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)




// solution
/*1.العدد<=1 ليس اوليا
2.العدد =2 العدد الزوجي الاولي الوحيد 
3.نقسم العدد علي الاعداد من 2 وحتي الجذر التربيعي للعدد وان وجد عدد باقي قسمته علي العدد هو 0 فهو ليس اولي
وان لم نجد فهو اولي  */


function isprimeNumberCheck(num) {
    if (num <= 1) return false; 
    if (num === 2) return true; 
    let sqrtNum =sqrtNewton(num);  

    for (let i = 2; i <= sqrtNum; i++) {
        if (num % i === 0) {
        return false;
        }
    }

    return true;  
    }



//تابع يدوي لحساب الجذر التربيعي بشكل دقيق 
function sqrtNewton(num) {
    let x = num;
    let y = 1;
    let precision = 0.000001;

    while (x - y > precision) {
        x = (x + y) / 2;
        y = num / x;
    }

    return x;
}
  //الاستدعاء 
  // Example:
console.log(isprimeNumberCheck(7));  //// Output: true
console.log(isprimeNumberCheck(10)); //// Output: false







// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

//solution 

//1.ننشئ مصفوفة فارغة .
//2.نمر علي كل عنصر بالمصفوفة ونفحص العناصر باستخدام حلقة فاذا وجدنا نتجاهله ..
// وان لم نجده نضيف العنصر للمصفوفة المنشأه 
//ونعيد بالخرج المصفوفة بعد ان تم المرور علي العناصر 

function removeDuplicates(inputarray) {
    let unique = [];
    let index = 0;

    for (let i = 0; i < inputarray.length; i++) {
    let isDuplicates = false;

    // حلقة داخلية تتحقق إذا العنصر موجود مسبقًا في unique
        for (let j = 0; j < index; j++) {
            if (inputarray[i] == unique[j]) {
            isDuplicates = true;
            break; // وجدنا التكرار، نخرج من الحلقة
        }
    }

    // إذا لم يكن مكررًا → نخزن العنصر
    if (!isDuplicates) {
        unique[index] = inputarray[i];
        index++;
    }
}

    return unique;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));
// Output: [1, 2, 3, 4, 5]





// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55


//solution 

// جمع الأرقام الموجودة فقط
 //الفرق هو الرقم المفقود 



function findMissingNumber(missing) {
    let sum = 0;

    for (let i = 1; i <= 100; i++) {
        if (i !== missing) {
            sum += i; 
        }
    }

    return (100 * 101 / 2) - sum;
}

// Example:
console.log(findMissingNumber(55)); //Output:  55





// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"


//solution 

//اذا كان الحرف هو اول حرف ===> فليكن حرف كبير 
//بعد اي مسافه نجعل الحرف الاول كبير 




function capitalizeTheFirstLetter(words) {
    let result = "";
    let capitalize = true; // أول حرف من الكلمة يجب أن يكون كبير

    for (let i = 0; i < words.length; i++) {
        let char = words[i];

        // إذا لازم نحوله لحرف كبير
        if (capitalize && char >= 'a' && char <= 'z') {
            // تحويل حرف صغير إلى كبير باستخدام كود الحروف
            char = String.fromCharCode(char.charCodeAt(0) - 32);
        }

        result += char;

        // إذا وجدنا مسافة، الحرف التالي يجب أن يكون كبير
        if (char === ' ') {
            capitalize = true;
        } else {
            capitalize = false;
        }
    }

    return result;
}

// Example:
console.log(capitalizeTheFirstLetter("hello world from javascript"));
// Output: "Hello World From Javascript"








// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

//solution 


function isAnagram(str1, str2) {
    if (str1.length !== str2.length) return false;

    let count = [];

    
    for (let i = 0; i < 256; i++) 
    count[i] = 0;


    for (let i = 0; i < str1.length; i++) {
        count[str1.charCodeAt(i)]++; 
        count[str2.charCodeAt(i)]--; 
    }


    for (let i = 0; i < 256; i++) {
        if (count[i] !== 0) return false;
    }

    return true;
}

// Example
console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("hello", "world"));   // false





// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number,
//  and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]



//solution 



function chunkArray(array, sizeNumber) {
    let result = []
    let chunkIndex = 0
    count = 0

    for (let i = 0; i < array.length; i++) {
    result[chunkIndex] = result[chunkIndex] || [];
    result[chunkIndex][count] = arr[i];
    count++;
    if (count === sizeNumber) {
        chunkIndex++; 
        count = 0; }
    }

    return result;
}

// Example
let arr = [1, 2, 3, 4, 5, 6, 7];
console.log(chunkArray(arr, 3));

// Output: [[1, 2, 3], [4, 5, 6], [7]]




// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]


//solution 

function findAPair(array, targetvalue) {

    for (let i = 0; i < array.length; i++)
        for (let j = i + 1; j < array.length; j++)
            if (array[i] + array[j] === targetvalue)
    return [array[i], array[j]];

    return null; 
}

// Example
let array = [10, 5, 2, 7, 8, 3];
console.log(findAPair(array, 10));

// Output: [2, 8]




// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]


//نحسب موقع كل عنصر بعد التدوير وان كان الاندكس هو سالب نضيف طول المصفوفة 



function rotateLeft(arr, n) {
  let result = [];
  let len = arr.length;

  for (let i = 0; i < len; i++) {

    let newIndex = i - n;
    if (newIndex < 0) newIndex += len; 
    result[newIndex] = arr[i];
  }

  return result;
}

// Example:
let arr11 = [1, 2, 3, 4, 5];
console.log(rotateLeft(arr11, 2));

// Output: [3, 4, 5, 1, 2]






// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]




function intersection(array1, array2) {
    let result = [];
    for (let i = 0; i < array1.length; i++)
        for (let j = 0; j < array2.length; j++)
        if (array1[i] === array2[j]) {
            result[result.length] = array1[i]; 
            break; 
        }
    return result;
}

// Example
let a = [1, 2, 3, 4];
let b = [3, 4, 5, 6];
console.log(intersection(a, b)); // Output: [3, 4]




// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }
 //يتاكد ان كان الظهور الاول للحرف فان كان الظهور الاول يضع له القيمه 1 وان كان ليس الظهور الاول ==يزيد عداد الظهور للحرف بمقدار واحد في كل ظهور جديد 

function charFrequency(text) {
    let freq = {};
    for (let i = 0; i < text.length; i++) {
        let ch = text[i];
        if (freq[ch] === undefined) {
        freq[ch] = 1;
        } else {
        freq[ch] = freq[ch] + 1;
        }
    }
    return freq;
}

// Example:
let text = "hello";
console.log(charFrequency(text)); // Output: { h: 1, e: 1, l: 2, o: 1 }




// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]


//سنختبر العناصر ونتأكد ان كان العنصر ليس مصفوفة نضيفه بشكل طبيعي والا ان كان مصفوفة فنضيف العناصر للمصفوفة النهائية ليصبحوا مصفوفة واحدة 


function flattenArray(arr) {
    let result = [];
    let index = 0; 

    function helper(a) {
        for (let i = 0; i < a.length; i++) {
        if (Array.isArray(a[i])) {
            helper(a[i]); 
        } else {
            result[index] = a[i]; 
            index++;
        }
        }
    }

    helper(arr); 
    return result;
}

// Example:
const nested = [1, [2, 3], [4, [5, 6]]];
console.log(flattenArray(nested)); // Output: [1, 2, 3, 4, 5, 6]





// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"



//متغير لتخزين أطول كلمة ومتغير لتخزين الكلمة الحالية أثناء الفحص
//ان لم يكن المحرف هو فراغ ==> نضيف المحرف للكلمة والا ان وجد فراغ فهذا يدل ان الكلمة قد انتهت 





function findLongestWord(sentence) {
    let longest = "";       
    let currentWord = "";   

    for (let i = 0; i < sentence.length; i++) {
        let charset = sentence[i];

        if (charset !== " ") {
        
        currentWord += charset;
        } else {
        
        if (currentWord.length > longest.length) {
            longest = currentWord; 
        }
        currentWord = ""; 
        }
    }

    
    if (currentWord.length > longest.length) {
        longest = currentWord;
    }

    return longest;
}

// Example:
const sentence = "The quick brown fox jumped over the lazy dog";
console.log(findLongestWord(sentence)); 
// Output: "jumped"






// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'

function mostFrequent(arr) {
    let maxCount = 0;
    let mostElement;

    for (let i = 0; i < arr.length; i++) {
        let count = 0;

        
        for (let j = 0; j < arr.length; j++) {
        if (arr[i] === arr[j]) {
            count++;
        }
        }

        if (count > maxCount) {
        maxCount = count;
        mostElement = arr[i];
        }
    }

    return mostElement;
}


// Example:
console.log(mostFrequent([1, 2, 3, 2, 2, 4, 5, 2])); // Output: 2
console.log(mostFrequent(['a', 'b', 'c', 'a', 'b', 'a']));  // Output: 'a'





// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)


function sortByAge(arr) {

    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = 0; j < arr.length - 1 - i; j++) {

        if (arr[j].age > arr[j + 1].age) {
            let temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;
        }
        }
    }
    return arr;
}

//Example:

const people = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Charlie", age: 35 }
    ];

console.log(sortByAge(people));
// الناتج: 
// [
//   { name: "Bob", age: 25 },
//   { name: "Alice", age: 30 },
//   { name: "Charlie", age: 35 }
// ]



// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)

//الحلقة الخارجية تمثل كل حرف موجود لدينا في النص 
//الحلقة الداخلية تفحص كل حرف للمقارنة 
//isunique لنعرف ان كان الحرف مكرر ام  لا 
//ان وجد الحرف في مكان اخر فهو مكرر 
//سيتم اعادة اول حرف غير مكرر او ان لم يجد فسيعيد التابع القيمة Null 

function firstNonRepeatingChar(string) {
    for (let i = 0; i < string.length; i++) {
        let isUnique = true;

        for (let j = 0; j < string.length; j++) {
        if (i !== j && string[i] === string[j]) {
            isUnique = false; 
            break;          
        }
        }

        if (isUnique) {
        return string[i]; 
        }
    }

    return null; 
}

// Example:
console.log(firstNonRepeatingChar("swiss")); // الناتج: "w"
console.log(firstNonRepeatingChar("aabbcc")); // الناتج: null




// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]


//كل عنصر في المصفوفة الاولى نفحصه مقابل كل عنصر في المصفوفة الثانية وان لم نجد تطابق نعتبر العنصر فريد 
//كذلك الامر بالنسبة للمضفوفة الثانية ويتم الاختبار بالنسبة لعناصر المصفوفة الاولى 
function symmetricDifference(arr1, arr2) {
    let result = [];
    let index = 0;

    for (let i = 0; i < arr1.length; i++) {
        let isUnique = true;
        for (let j = 0; j < arr2.length; j++) {
        if (arr1[i] === arr2[j]) {
            isUnique = false;
        }
        }
        if (isUnique) {
        result[index] = arr1[i];
        index++;
        }
    }
    for (let i = 0; i < arr2.length; i++) {
        let isUnique = true;
        for (let j = 0; j < arr1.length; j++) {
        if (arr2[i] === arr1[j]) {
            isUnique = false;
        }
        }
        if (isUnique) {
        result[index] = arr2[i];
        index++;
        }
    }

    return result;
}

// Example:
console.log(symmetricDifference([1, 2, 3], [3, 4, 5]));
//  Output: [1, 2, 4, 5]
