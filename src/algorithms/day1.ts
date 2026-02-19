export const day1 = {
    id: 1,
    title: "Two Sum",
    description: "Find two numbers such that they add up to a specific target.",
    complexity: {
        time: "O(n)",
        space: "O(n)"
    },
    code: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return null;
}`,
    testCases: [
        { input: [[2, 7, 11, 15], 9], expected: [0, 1] },
        { input: [[3, 2, 4], 6], expected: [1, 2] }
    ]
};
