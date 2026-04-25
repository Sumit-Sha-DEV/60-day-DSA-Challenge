/*
 * Problem: Two Sum
 * Description: Given an array of integers nums and an integer target, 
 *              return the indices of the two numbers that add up to target.
 * 
 * Difficulty: Easy
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * 
 * Reference: https://leetcode.com/problems/two-sum/
 */

/**
 * Solution using Hash Map (Most Efficient)
 * Approach: Store each number and its index in a map, 
 *          then check if complement exists for each number
 */
function twoSum(nums, target) {
  // Create a map to store value -> index mapping
  const numMap = new Map();

  // Iterate through the array
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i]; // Calculate what number we need

    // Check if complement already exists in our map
    if (numMap.has(complement)) {
      // Found the pair! Return their indices
      return [numMap.get(complement), i];
    }

    // Store current number and its index in map
    numMap.set(nums[i], i);
  }

  // No two numbers found that add up to target
  return [];
}

// ============================================
// Alternative Solution: Brute Force (O(n²))
// ============================================
function twoSumBruteForce(nums, target) {
  // Check every pair of numbers
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
  return [];
}

// ============================================
// Test Cases
// ============================================
console.log("🧪 Test Cases:");
console.log("===============\n");

// Test 1: Basic case
const test1 = twoSum([2, 7, 11, 15], 9);
console.log("Test 1 - Input: [2,7,11,15], Target: 9");
console.log("Output:", test1);
console.log("Expected: [0, 1]");
console.log("✅ Pass:", JSON.stringify(test1) === JSON.stringify([0, 1]));
console.log();

// Test 2: Different order
const test2 = twoSum([3, 2, 4], 6);
console.log("Test 2 - Input: [3,2,4], Target: 6");
console.log("Output:", test2);
console.log("Expected: [1, 2]");
console.log("✅ Pass:", JSON.stringify(test2) === JSON.stringify([1, 2]));
console.log();

// Test 3: Negative numbers
const test3 = twoSum([-1, -2, -3, 5, 10], 7);
console.log("Test 3 - Input: [-1,-2,-3,5,10], Target: 7");
console.log("Output:", test3);
console.log("Expected: [3, 4]");
console.log("✅ Pass:", JSON.stringify(test3) === JSON.stringify([3, 4]));
console.log();

// Test 4: No solution
const test4 = twoSum([1, 2, 3], 10);
console.log("Test 4 - Input: [1,2,3], Target: 10");
console.log("Output:", test4);
console.log("Expected: []");
console.log("✅ Pass:", JSON.stringify(test4) === JSON.stringify([]));
