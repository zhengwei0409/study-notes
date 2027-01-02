---
typora-copy-images-to: "./assets"
---

# Blind 150

## Contents

1. [Contains Duplicate](#1-contains-duplicate)
2. [Valid Anagram](#2-valid-anagram)
3. [Two Sum](#3-two-sum)
4. [Group Anagrams](#4-group-anagrams)
5. [Top K Frequent Elements](#5-top-k-frequent-elements)
6. [Encode and Decode Strings](#6-encode-and-decode-strings)
7. [Product of Array Except Self](#7-product-of-array-except-self)
8. [Valid Sudoku](#8-valid-sudoku)
9. [Valid Parentheses](#9-valid-parentheses)
10. [Min Stack](#10-min-stack)
11. [Evaluate Reverse Polish Notation](#11-evaluate-reverse-polish-notation)
12. [Daily Temperatures](#12-daily-temperatures)
13. [Car Fleet](#13-car-fleet)
14. [Valid Palindrome](#14-valid-palindrome)
15. [Two Sum II - Input Array Is Sorted](#15-two-sum-ii---input-array-is-sorted)
16. [3Sum](#16-3sum)
17. [Container With Most Water](#17-container-with-most-water)
18. [Trapping Rain Water](#18-trapping-rain-water)
19. [Best Time to Buy and Sell Stock](#19-best-time-to-buy-and-sell-stock)
20. [Longest Substring Without Repeating Characters](#20-longest-substring-without-repeating-characters)
21. [Longest Repeating Character Replacement](#21-longest-repeating-character-replacement)
22. [Permutation in String](#22-permutation-in-string)
23. [Reverse Linked List](#23-reverse-linked-list)
24. [Merge Two Sorted Lists](#24-merge-two-sorted-lists)
25. [Linked List Cycle](#25-linked-list-cycle)
26. [Reorder List](#26-reorder-list)
27. [Remove Nth Node From End of List](#27-remove-nth-node-from-end-of-list)
28. [Copy List with Random Pointer](#28-copy-list-with-random-pointer)
29. [Add Two Numbers](#29-add-two-numbers)
30. [Find the Duplicate Number](#30-find-the-duplicate-number)
31. [LRU Cache](#31-lru-cache)
32. [Binary Search](#32-binary-search)
33. [Search a 2D Matrix](#33-search-a-2d-matrix)
34. [Koko Eating Bananas](#34-koko-eating-bananas)
35. [Find Minimum in Rotated Sorted Array](#35-find-minimum-in-rotated-sorted-array)
36. [Search in Rotated Sorted Array](#36-search-in-rotated-sorted-array)
37. [Time Based Key-Value Store](#37-time-based-key-value-store)
38. [Invert Binary Tree](#38-invert-binary-tree)
39. [Maximum Depth of Binary Tree](#39-maximum-depth-of-binary-tree)
40. [Diameter of Binary Tree](#40-diameter-of-binary-tree)
41. [Balanced Binary Tree](#41-balanced-binary-tree)
42. [Same Tree](#42-same-tree)

---

## 1. Contains Duplicate

### 1.1 Question

Problem Description

Given an integer array `nums`, return `true` if any value appears at least twice in the array, and return `false` if every element is distinct.

Examples

**Example 1**

```
Input:  nums = [1, 2, 3, 1]
Output: true
```

Explanation: 元素 `1` 出现了两次（index `0` 和 `3`）。

**Example 2**

```
Input:  nums = [1, 2, 3, 4]
Output: false
```

Explanation: 所有元素都不相同。

**Example 3**

```
Input:  nums = [1, 1, 1, 3, 3, 4, 3, 2, 4, 2]
Output: true
```

Explanation: 多个元素出现至少两次。

Constraints

- `1 <= nums.length <= 10^5`
- `-10^9 <= nums[i] <= 10^9`

Source: [LeetCode 217 — Contains Duplicate](https://leetcode.com/problems/contains-duplicate/?utm_source=chatgpt.com)

### 1.2 Idea

Approach 1: Brute Force

核心思想：Compare Every Pair of Elements

最直接的方法是使用 Nested Loops，检查数组中每一对元素是否相同。

Algorithm:

1. 使用 Outer Loop 遍历数组中的每个元素 `nums[i]`。
2. 使用 Inner Loop，从 `i + 1` 开始，检查之后的每一个元素 `nums[j]`。
3. 如果 `nums[i] == nums[j]`，说明存在重复元素，立即返回 `true`。
4. 如果所有元素都比较完毕，仍然没有找到重复元素，返回 `false`。

Example:

```
nums = [1, 2, 3, 1]

Compare:
1 vs 2 → Different
1 vs 3 → Different
1 vs 1 → Duplicate found!

Return true
```

Complexity Analysis

- Time Complexity: \(O(n^2)\) — Worst Case，需要比较大约 \(n(n-1)/2\) 对元素。
- Space Complexity: \(O(1)\) — 不需要额外的数据结构。

缺点：当数组很大时，Nested Loops 会导致大量重复比较。

Approach 2: Sorting

核心思想：After Sorting, Duplicate Elements Become Adjacent

如果先对数组进行排序（Sorting），所有相同的元素都会排列在一起。

因此，不再需要将每个元素与其他所有元素进行比较，只需要比较相邻元素。

Algorithm:

1. Sort the array in ascending order。
2. 从第二个元素开始遍历数组。
3. 比较当前元素 `nums[i]` 和前一个元素 `nums[i - 1]`。
4. 如果两个元素相同，立即返回 `true`。
5. 如果遍历结束仍未找到重复元素，返回 `false`。

Complexity Analysis

- Time Complexity: \(O(n\log n)\) — Sorting 需要 \(O(n\log n)\)，之后遍历需要 \(O(n)\)。
- Space Complexity: 取决于 Sorting Algorithm；通常需要额外的调用栈或临时空间。如果忽略 Sorting 的辅助空间，检查相邻元素只需要 \(O(1)\)。

优点：比 Brute Force 更有效率，而且不需要 Hash Set。

缺点：需要先排序，也会改变原数组的元素顺序。

Approach 3: Hash Set (Recommended)

核心思想：Store Previously Seen Elements in a Hash Set

Hash Set 是一种不允许重复元素的数据结构，通常使用 Hash Table 实现。

<img src="./assets/screenshot-2026-10-30-at-11-25-09-pm-dc5aaedfcc7d.png" alt="Screenshot 2026-10-30 at 11.25.09 PM" style="zoom:100%;" />

Hash Set 是一种通用的数据结构概念，而 `unordered_set` 和 `HashSet` 是具体语言中的实现名称。

它提供两个重要操作：

- `contains(x)` — 检查元素是否已经存在，Average \(O(1)\)。
- `add(x)` / `insert(x)` — 插入元素，Average \(O(1)\)。

因此，我们可以使用 Hash Set 记录已经遍历过的元素，不需要重新扫描数组寻找重复值。

Algorithm:

1. 创建一个 Empty Hash Set。
2. 遍历数组中的每个元素 `num`。
3. 检查 `num` 是否已经存在于 Hash Set。
   - 如果存在，说明之前已经遇到相同元素，返回 `true`。
   - 如果不存在，将 `num` 加入 Hash Set。
4. 如果遍历结束仍没有发现重复元素，返回 `false`。

Complexity Analysis

- Time Complexity: \(O(n)\) — 遍历数组一次，每次 Hash Set 操作平均为 \(O(1)\)。
- Space Complexity: \(O(n)\) — 最坏情况下，Hash Set 需要存储所有 \(n\) 个不同元素。

优点：通过使用额外的 Memory，减少 Time Complexity，是这道题最推荐的解法。

Complexity Comparison

| Approach    | Time             | Extra Space        |
| ----------- | ---------------- | ------------------ |
| Brute Force | \(O(n^2)\)       | \(O(1)\)           |
| Sorting     | \(O(n\log n)\)   | Depends on sorting |
| Hash Set    | \(O(n)\) average | \(O(n)\)           |

Key Takeaway: 这道题展示了 Time-Space Tradeoff：通过使用额外的 \(O(n)\) Space，可以把平均 Time Complexity 从 \(O(n^2)\) 降低到 \(O(n)\)。

Final Concept: Hash Set 的关键作用是记录 Previously Seen Elements。当我们再次遇到已经存在的元素时，就可以立即判断数组包含 Duplicate，而不必继续遍历。

### 1.3 Solution

Approach 1: Brute Force

C++

```cpp
#include <vector>
using namespace std;

class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        int n = nums.size();

        for (int i = 0; i < n; i++) {
            // Compare with every element after i
            for (int j = i + 1; j < n; j++) {
                if (nums[i] == nums[j]) {
                    return true;
                }
            }
        }

        return false;
    }
};
```

Java

```java
class Solution {
    public boolean containsDuplicate(int[] nums) {
        int n = nums.length;

        for (int i = 0; i < n; i++) {
            // Compare with every element after i
            for (int j = i + 1; j < n; j++) {
                if (nums[i] == nums[j]) {
                    return true;
                }
            }
        }

        return false;
    }
}
```

Approach 2: Sorting

C++

```cpp
#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        // Sort the array in ascending order
        sort(nums.begin(), nums.end());

        // Compare adjacent elements
        for (int i = 1; i < nums.size(); i++) {
            if (nums[i] == nums[i - 1]) {
                return true;
            }
        }

        return false;
    }
};
```

Java

```java
import java.util.Arrays;

class Solution {
    public boolean containsDuplicate(int[] nums) {
        // Sort the array in ascending order
        Arrays.sort(nums);

        // Compare adjacent elements
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] == nums[i - 1]) {
                return true;
            }
        }

        return false;
    }
}
```

Approach 3: Hash Set (Recommended)

C++

```cpp
#include <vector>
#include <unordered_set>
using namespace std;

class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        // Store previously seen elements
        unordered_set<int> seen;

        for (int num : nums) {
            // Check whether num already exists
            if (seen.count(num)) {
                return true;
            }

            // Add the current element
            seen.insert(num);
        }

        return false;
    }
};
```

C++ Key Methods:

- `unordered_set<int>` — 创建存储 `int` 的 Hash Set。
- `seen.count(num)` — 如果元素存在，返回 `1`；否则返回 `0`。
- `seen.insert(num)` — 将元素插入 Hash Set。

Java

```java
import java.util.HashSet;

class Solution {
    public boolean containsDuplicate(int[] nums) {
        // Store previously seen elements
        HashSet<Integer> seen = new HashSet<>();

        for (int num : nums) {
            // Check whether num already exists
            if (seen.contains(num)) {
                return true;
            }

            // Add the current element
            seen.add(num);
        }

        return false;
    }
}
```

Java Key Methods:

- `HashSet<Integer>` — 创建存储 `Integer` 的 Hash Set。
- `seen.contains(num)` — 如果元素存在，返回 `true`；否则返回 `false`。
- `seen.add(num)` — 将元素加入 Hash Set。

注意：Java 的 `HashSet` 使用 `Integer`，而不是 `int`，因为 Java Generics 需要 Reference Type。Java 会自动通过 Autoboxing 将 `int` 转换成 `Integer`。

---

## 2. Valid Anagram

### 2.1 Question

Problem Description

Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.

An anagram is a word or phrase formed by rearranging the characters of another word or phrase, using all the original characters exactly once.

换句话说，两个 Strings 是 Anagrams，必须满足：

- 两个 Strings 的长度相同。
- 两个 Strings 包含完全相同的 Characters。
- 每个 Character 出现的次数（Frequency）必须相同。
- Characters 的顺序可以不同。

Examples

**Example 1**

```
Input:  s = "anagram", t = "nagaram"
Output: true
```

Explanation:

两个 Strings 都包含：

```
a → 3 times
n → 1 time
g → 1 time
r → 1 time
m → 1 time
```

每个 Character 的 Frequency 完全相同，因此返回 `true`。

**Example 2**

```
Input:  s = "rat", t = "car"
Output: false
```

Explanation:

虽然两个 Strings 长度相同，但是 `s` 包含 `t`，而 `t` 包含 `c`，因此它们不是 Anagrams。

Constraints

- `1 <= s.length, t.length <= 5 * 10^4`
- `s` and `t` consist of lowercase English letters.

Source: [LeetCode 242 — Valid Anagram](https://leetcode.com/problems/valid-anagram/?utm_source=chatgpt.com)

### 2.2 Idea

Approach 1: Hash Map (Recommended)

Core Idea: Count Character Frequencies Using One Hash Map

我们可以使用一个 Hash Map 来记录每个 Character 出现的次数。

Hash Map 存储：

- Key: Character
- Value: Frequency of that Character

只需要一个 Hash Map，分别对两个 Strings 进行 Increment 和 Decrement。

Algorithm:

1. 检查 `s` 和 `t` 的长度。如果不同，直接返回 `false`。
2. 创建一个 Empty Hash Map。
3. 遍历 `s`，每遇到一个 Character，将它的 Frequency 增加 1。
4. 遍历 `t`，每遇到一个 Character，将它的 Frequency 减少 1。
5. 如果任何 Frequency 减少后小于 `0`，立即返回 `false`。
6. 如果遍历结束，没有出现负数，返回 `true`。

为什么只需要检查是否小于 `0`？

因为我们已经确保 `s` 和 `t` 长度相同。如果 `t` 中某个 Character 出现的次数超过 `s`，对应 Frequency 一定会变成负数。

如果所有 Frequency 都没有变成负数，那么在总 Character 数量相等的情况下，它们最终必然全部为 `0`。

Complexity Analysis

令 \(n\) 为 String 的长度，\(k\) 为不同 Character 的数量。

- Time Complexity: \(O(n)\) — 遍历两个 Strings，每个 Hash Map 操作平均为 \(O(1)\)。
- Space Complexity: \(O(k)\) — Hash Map 存储不同 Characters 的 Frequency。

由于题目限制只有 26 个 lowercase English letters，\(k \leq 26\)，所以对于本题：

\[ \boxed{\text{Time: }O(n),\quad\text{Space: }O(1)} \]

如果不限制 Character 的种类，Space Complexity 最坏可达到 \(O(n)\)。

Approach 2: Sorting

Core Idea: Anagrams Become Identical After Sorting

两个 Strings 如果包含相同 Characters，而且每个 Character 的 Frequency 也相同，那么将它们排序之后，得到的 Strings 一定完全相同。

Algorithm:

1. 检查两个 Strings 长度是否相同。如果不同，返回 `false`。
2. Sort both strings in ascending order。
3. 比较排序后的两个 Strings。
4. 如果完全相同，返回 `true`；否则返回 `false`。

Example:

```
s = "anagram"
t = "nagaram"

After Sorting:

s = "aaagmnr"
t = "aaagmnr"

s == t → true
```

Complexity Analysis

- Time Complexity: \(O(n\log n)\) — Sorting 两个 Strings。
- Space Complexity: 取决于 Sorting Algorithm 和具体实现。创建 String 或 Character Array 的副本通常需要 \(O(n)\) Space。

Complexity Comparison

| Approach     | Time             | Extra Space              |
| ------------ | ---------------- | ------------------------ |
| One Hash Map | \(O(n)\) average | \(O(1)\) for 26 letters  |
| Sorting      | \(O(n\log n)\)   | Implementation-dependent |

Key Takeaway: Hash Map 通过记录 Frequency 来比较两个 Strings，因此不需要对 Characters 排序，时间效率更高。

Further Optimization: Fixed-Size Array

由于本题 Characters 只包含 `a` 到 `z`，还可以使用一个固定大小的 `int[26]` Array 代替 Hash Map。通过 `c - 'a'` 将 Character 映射到 Index `0` 至 `25`，实现同样的 Increment / Decrement 逻辑。

这种实现同样具有 \(O(n)\) Time 和 \(O(1)\) Space，而且通常比 Hash Map 更轻量

### 2.3 Solution

Approach 1: Hash Map (Recommended)

C++

```cpp
#include <string>
#include <unordered_map>
using namespace std;

class Solution {
public:
    bool isAnagram(string s, string t) {
        // Different lengths cannot form anagrams
        if (s.size() != t.size()) {
            return false;
        }

        // Store character frequencies
        unordered_map<char, int> count;

        // Count characters in s
        for (char c : s) {
            count[c]++;
        }

        // Decrement characters in t
        for (char c : t) {
            count[c]--;

            // t contains too many occurrences of c
            if (count[c] < 0) {
                return false;
            }
        }

        return true;
    }
};
```

C++ Key Methods:

- `unordered_map<char, int>` — 创建以 `char` 为 Key、`int` 为 Value 的 Hash Map。
- `count[c]++` — 增加 Character 的 Frequency。
- `count[c]--` — 减少 Character 的 Frequency。
- `count[c]` — 如果 Key 不存在，`operator[]` 会自动创建该 Key，并将 `int` Value 初始化为 `0`。

Java

```java
import java.util.HashMap;

class Solution {
    public boolean isAnagram(String s, String t) {
        // Different lengths cannot form anagrams
        if (s.length() != t.length()) {
            return false;
        }

        // Store character frequencies
        HashMap<Character, Integer> count = new HashMap<>();

        // Count characters in s
        for (char c : s.toCharArray()) {
            count.put(c, count.getOrDefault(c, 0) + 1);
        }

        // Decrement characters in t
        for (char c : t.toCharArray()) {
            int remaining = count.getOrDefault(c, 0) - 1;

            // t contains too many occurrences of c
            if (remaining < 0) {
                return false;
            }

            count.put(c, remaining);
        }

        return true;
    }
}
```

Java Key Methods:

- `HashMap<Character, Integer>` — 创建存储 Character Frequency 的 Hash Map。
- `getOrDefault(c, 0)` — 取得 Character 的 Frequency；如果 Key 不存在，返回 `0`。
- `put(c, value)` — 插入或更新 Character 对应的 Frequency。
- `toCharArray()` — 将 String 转换为 `char[]`，方便遍历 Characters。

注意，C++ 的 `unordered_map` 可以直接使用 `count[c]++`，但是 Java 的 `HashMap` 没有对应的 `[]` Operator，因此需要使用 `getOrDefault()` 和 `put()`。

Approach 2: Sorting

C++

```cpp
#include <string>
#include <algorithm>
using namespace std;

class Solution {
public:
    bool isAnagram(string s, string t) {
        // Check if both strings have the same length
        if (s.size() != t.size()) {
            return false;
        }

        // Sort both strings
        sort(s.begin(), s.end());
        sort(t.begin(), t.end());

        // Compare sorted strings
        return s == t;
    }
};
```

Java

```java
import java.util.Arrays;

class Solution {
    public boolean isAnagram(String s, String t) {
        // Check if both strings have the same length
        if (s.length() != t.length()) {
            return false;
        }

        // Convert strings into character arrays
        char[] sChars = s.toCharArray();
        char[] tChars = t.toCharArray();

        // Sort both arrays
        Arrays.sort(sChars);
        Arrays.sort(tChars);

        // Compare sorted arrays
        return Arrays.equals(sChars, tChars);
    }
}
```

Java Key Methods:

- `toCharArray()` — 将 String 转换为 Character Array。
- `Arrays.sort()` — Sort Character Array in ascending order。
- `Arrays.equals()` — 检查两个 Arrays 是否包含完全相同且顺序一致的 Elements。

---

## 3. Two Sum

### 3.1 Question

Problem Description

Given an integer array `nums` and an integer `target`, return the indices of two numbers whose sum equals `target`.

Examples

**Example 1**

```
Input:
nums = [2, 7, 11, 15]
target = 9

Output: [0, 1]

Explanation:
nums[0] + nums[1] = 2 + 7 = 9
```

**Example 2**

```
Input:
nums = [2, 1, 5, 3]
target = 4

Output: [1, 3]

Explanation:
nums[1] + nums[3] = 1 + 3 = 4
```

Constraints

- Exactly one valid solution exists.
- You cannot use the same array element twice.
- You may return the two indices in any order.

### 3.2 Idea

Approach 1: Brute Force

The simplest solution is to check every possible pair of elements.

For each element `nums[i]`, check all elements that come after it (`nums[j]`) to see whether their sum equals `target`.

Example:

```
nums = [2, 1, 5, 3]
target = 4

Check:
2 + 1 = 3  ✗
2 + 5 = 7  ✗
2 + 3 = 5  ✗
1 + 5 = 6  ✗
1 + 3 = 4  ✓

Return [1, 3]
```

We only check elements after the current element because pairs involving earlier elements have already been checked.

Complexity Analysis:

- Time Complexity: \(O(n^2)\) — Nested loops check up to \(n(n-1)/2\) pairs.
- Space Complexity: \(O(1)\) — No additional data structure is needed.

Approach 2: Hash Map (Optimal)

Instead of checking every possible pair, use a Hash Map to find the required number efficiently.

Key Observation:

For each number `num`, we need another number `complement` such that:

\[ num+complement=target \]

Therefore:

\[ \boxed{complement=target-num} \]

If the `complement` already exists in our Hash Map, we have found the solution.

How the Hash Map works

Store previously visited elements using:

- Key: Number (`nums[i]`)
- Value: Index (`i`)

For each element:

1. Calculate `complement = target - nums[i]`.
2. Check whether `complement` exists in the Hash Map.
3. If it exists, return the stored index and the current index.
4. Otherwise, insert the current number and its index into the Hash Map.

Why check before inserting?

We must check for the complement before inserting the current number.

Consider:

```
nums = [2, 1, 5, 3]
target = 4
```

When visiting `nums[0] = 2`:

```
complement = 4 - 2 = 2
```

If we insert `2` first, the Hash Map will contain `2 → 0`. We might incorrectly use `nums[0]` twice.

By checking before inserting, the Hash Map contains only previously visited elements, guaranteeing that we never reuse the same array element.

Why does one pass work?

Suppose the two numbers forming the solution are at indices `i` and `j`, where `i < j`.

- When visiting `i`, the complement at `j` may not be in the Hash Map yet.
- We then insert `nums[i]` into the Hash Map.
- When visiting `j`, `nums[i]` is guaranteed to already exist in the Hash Map.
- Therefore, we can find the solution without scanning the array twice.

Complexity Analysis:

- Time Complexity: \(O(n)\) — We iterate through the array once. Hash Map lookup and insertion take \(O(1)\) on average.
- Space Complexity: \(O(n)\) — The Hash Map may store up to \(n\) elements.

Complexity Comparison

| Approach    | Time Complexity  | Space Complexity |
| ----------- | ---------------- | ---------------- |
| Brute Force | \(O(n^2)\)       | \(O(1)\)         |
| Hash Map    | \(O(n)\) average | \(O(n)\)         |

Key Takeaway: Two Sum uses the Complement Lookup technique. Instead of searching through every pair, calculate `target - nums[i]` and use a Hash Map to check whether that complement was previously visited. This reduces the average Time Complexity from \(O(n^2)\) to \(O(n)\), at the cost of \(O(n)\) extra space.

### 3.3 Solution

Approach 1: Brute Force

O(n²) Time · O(1) Space

C++

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        int n = nums.size();

        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (nums[i] + nums[j] == target) {
                    return {i, j};
                }
            }
        }

        return {};
    }
};
```

Java

```java
class Solution {
    public int[] twoSum(int[] nums, int target) {
        int n = nums.length;

        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (nums[i] + nums[j] == target) {
                    return new int[]{i, j};
                }
            }
        }

        return new int[]{};
    }
}
```

Approach 2: Hash Map (Optimal)

O(n) Average Time

C++ — `unordered_map`

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Key: Number, Value: Index
        unordered_map<int, int> prevMap;

        for (int i = 0; i < nums.size(); i++) {
            // Calculate the number needed to reach target
            int complement = target - nums[i];

            // Check if complement was previously visited
            if (prevMap.find(complement) != prevMap.end()) {
                return {prevMap[complement], i};
            }

            // Store current number and its index
            prevMap[nums[i]] = i;
        }

        return {};
    }
};
```

Java — `HashMap`

```java
import java.util.HashMap;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Key: Number, Value: Index
        HashMap<Integer, Integer> prevMap = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {
            // Calculate the number needed to reach target
            int complement = target - nums[i];

            // Check if complement was previously visited
            if (prevMap.containsKey(complement)) {
                return new int[]{prevMap.get(complement), i};
            }

            // Store current number and its index
            prevMap.put(nums[i], i);
        }

        return new int[]{};
    }
}
```

---

## 4. Group Anagrams

### 4.1 Question

Problem Description

Problem: 给定一个 String Array `strs`，将所有互为 Anagram 的 Strings 分组，并返回一个二维 Array。

Anagram（字母异位词）： 两个 Strings 包含完全相同的 Characters，并且每个 Character 出现的次数相同，只是排列顺序可能不同。

Examples

**Example 1**

```
Input:
strs = ["eat", "tea", "tan", "ate", "nat", "bat"]

Output:
[
    ["eat", "tea", "ate"],
    ["tan", "nat"],
    ["bat"]
]
```

Explanation:

- `"eat"`, `"tea"`, `"ate"` 包含相同的 Characters，因此属于同一个 Group。
- `"tan"`, `"nat"` 属于另一个 Group。
- `"bat"` 没有其他 Anagram，因此单独成为一个 Group。

注意：Groups 之间以及 Group 内部的排列顺序不重要。

Constraints

- `1 <= strs.length <= 10^4`
- `0 <= strs[i].length <= 100`
- `strs[i]` 只包含 lowercase English letters（`a` 到 `z`）。

### 4.2 Idea

Approach 1: Sorting + HashMap

核心思想：两个 Strings 如果是 Anagrams，那么 Sorting 后的结果一定相同。

例如：

```
"eat" → "aet"
"tea" → "aet"
"ate" → "aet"

"tan" → "ant"
"nat" → "ant"

"bat" → "abt"
```

我们可以使用 HashMap：

- Key: Sorted String
- Value: `List<String>`，储存属于同一个 Anagram Group 的 Strings。

处理完成后：

```
HashMap:
"aet" → ["eat", "tea", "ate"]
"ant" → ["tan", "nat"]
"abt" → ["bat"]
```

最后返回 HashMap 中所有的 Values。

Complexity Analysis

假设：

- `m` = Number of Strings
- `n` = Average Length of Each String

| Complexity | Result                 | Explanation                           |
| ---------- | ---------------------- | ------------------------------------- |
| Time       | \(O(m \cdot n\log n)\) | 每个 String 需要 Sorting，重复 `m` 次 |
| Space      | \(O(mn)\)              | HashMap 储存 Keys 和 Groups           |

Approach 2: Character Frequency + HashMap (Optimal)

核心思想：两个 Strings 如果是 Anagrams，那么每个 Character 的 Frequency 必须完全相同。

由于题目限制只有 `a` 到 `z`，我们可以使用一个长度为 26 的 Integer Array 来统计 Character Frequency。

Step 1: Count Character Frequencies

例如：

```
String: "eat"

Character: a b c d e f ... t ... z
Frequency: 1 0 0 0 1 0 ... 1 ... 0
```

对于 `"tea"` 和 `"ate"`，我们会获得完全相同的 Frequency Array。

因此，Frequency Array 可以用来识别 Anagrams，而不需要 Sorting。

Step 2: Map Characters to Array Indices

使用：

```
count[c - 'a']++;
```

原理是 Character Arithmetic：

```
'a' - 'a' = 0
'b' - 'a' = 1
'c' - 'a' = 2
...
'z' - 'a' = 25
```

因此：

- `count[0]` 储存 `'a'` 的 Frequency。
- `count[1]` 储存 `'b'` 的 Frequency。
- `count[25]` 储存 `'z'` 的 Frequency。

Step 3: Use Frequency as HashMap Key

我们需要一个 HashMap：

```
Key   → Character Frequency
Value → List of Anagrams
```

不过，在 C++ 和 Java 中，直接使用 Integer Array 作为 HashMap Key 并不方便：

- C++: `std::array<int, 26>` 没有内置的标准 `std::hash` 实现。
- Java: `int[]` 默认使用 Object Identity，而不是 Array Contents 来判断 Key 是否相等。

因此，我们可以将 Frequency Array 转换成一个 String Key。

例如：

```
"eat" → "#1#0#0#0#1 ... #1 ..."
"tea" → "#1#0#0#0#1 ... #1 ..."
```

这里使用 `#` 分隔每个 Frequency，避免不同 Frequency Arrays 产生相同的 Key。

Step 4: Group Anagrams

Example Input

```
["eat", "tea", "tan", "ate", "nat", "bat"]
```

相同 Character Frequency 的 Strings 会被放进同一个 Group。

Step 5: Return All Groups

HashMap 构建完成后，我们不再需要 Keys。

直接提取所有 Values，并返回二维 List / Vector。

Complexity Analysis

| Complexity | Result    | Explanation                                |
| ---------- | --------- | ------------------------------------------ |
| Time       | \(O(mn)\) | 每个 String 只需要遍历一次来统计 Frequency |
| Space      | \(O(mn)\) | HashMap 储存所有 Strings 的 Groups         |

为什么 Time Complexity 是 \(O(mn)\)？

对于每个 String：

1. 创建长度为 26 的 Frequency Array：\(O(26)=O(1)\)。
2. 遍历 `n` 个 Characters：\(O(n)\)。
3. 构建长度固定为 26 项的 Frequency Key：在题目长度限制下为 \(O(1)\)。
4. 插入 HashMap：Average \(O(1)\) 的 Lookup，加上储存 String 的成本。

对 `m` 个 Strings 重复以上步骤：

\[ T(m,n)=O(m(n+26))=O(mn) \]

这里的 \(O(mn)\) 假设平均 String Length \(n\geq1\)；更一般地也可写作 \(O(m(n+26))\)。

Comparison

| Approach            | Time            | Space     |
| ------------------- | --------------- | --------- |
| Sorting + HashMap   | \(O(mn\log n)\) | \(O(mn)\) |
| Frequency + HashMap | \(O(mn)\)       | \(O(mn)\) |

Frequency Approach 不需要 Sorting，因此更高效。

Key Takeaway: Group Anagrams 的关键不是比较每两个 Strings，而是为每个 String 构建一个相同 Anagrams 共享的 Canonical Key。

- Sorting Approach：使用 Sorted String 作为 Key。
- Frequency Approach：使用 Character Frequency Signature 作为 Key。

利用 HashMap 将相同 Key 的 Strings 分组，就能避免两两比较，将 Time Complexity 优化到 \(O(mn)\)。

### 4.3 Solution

Approach 1: Sorting + HashMap

C++

```cpp
class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        // Key: Sorted string
        // Value: Group of anagrams
        unordered_map<string, vector<string>> groups;

        for (const string& s : strs) {
            // Step 1: Create a copy of the original string
            string key = s;

            // Step 2: Sort the copy
            sort(key.begin(), key.end());

            // Step 3: Group strings with the same sorted key
            groups[key].push_back(s);
        }

        // Step 4: Extract all groups
        vector<vector<string>> result;

        for (auto& entry : groups) {
            result.push_back(entry.second);
        }

        return result;
    }
};
```

Java

```java
import java.util.*;

class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        // Key: Sorted string
        // Value: Group of anagrams
        Map<String, List<String>> groups = new HashMap<>();

        for (String s : strs) {
            // Step 1: Convert string to character array
            char[] chars = s.toCharArray();

            // Step 2: Sort the characters
            Arrays.sort(chars);

            // Step 3: Convert sorted characters to a string
            String key = new String(chars);

            // Step 4: Group strings with the same sorted key
            groups.computeIfAbsent(
                key, k -> new ArrayList<>()
            ).add(s);
        }

        // Step 5: Extract all groups
        return new ArrayList<>(groups.values());
    }
}
```

> `HashMap.computeIfAbsent()` 的作用是：
>
> **如果指定的 key 没有对应的 value，就计算一个新的 value，并把它存入 HashMap。**
>
> 如果 key 已经有非 `null` 的 value，就直接返回现有的 value，不会重新计算。
>
> **1. 基本语法**
>
> ```
> map.computeIfAbsent(key, k -> newValue);
> ```
>
> 它接收两个参数：
>
> - `key`：要查找的 key。
> - `mappingFunction`：如果 key 没有对应的非 `null` value，就执行这个 function 来生成 value。
>
> 返回值是现有的 value，或者新计算出来的 value。
>
> **2. 简单例子**
>
> ```
> Map<String, Integer> map = new HashMap<>();
> 
> map.put("Alice", 20);
> 
> // Alice 已经存在
> int a = map.computeIfAbsent("Alice", k -> 100);
> 
> // Bob 不存在
> int b = map.computeIfAbsent("Bob", k -> 100);
> 
> System.out.println(a);   // 20
> System.out.println(b);   // 100
> System.out.println(map); // {Bob=100, Alice=20}
> ```
>
> 注意：
>
> - `"Alice"` 已有 value `20`，所以不会执行 `k -> 100`。
> - `"Bob"` 不存在，所以执行 `k -> 100`，并将 `100` 存入 HashMap。

Approach 2: Character Frequency + HashMap (Optimal)

C++

```cpp
class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        // Key: Character frequency signature
        // Value: Group of anagrams
        unordered_map<string, vector<string>> groups;

        for (const string& s : strs) {
            // Step 1: Count character frequencies
            int count[26] = {0};

            for (char c : s) {
                count[c - 'a']++;
            }

            // Step 2: Convert frequency array to a string key
            string key = "";

            for (int freq : count) {
                key += "#" + to_string(freq);
            }

            // Step 3: Group strings with the same key
            groups[key].push_back(s);
        }

        // Step 4: Extract all groups
        vector<vector<string>> result;

        for (auto& entry : groups) {
            result.push_back(entry.second);
        }

        return result;
    }
};
```

Important C++ Concepts

```
unordered_map<string, vector<string>>
```

- `string`: Key，用来识别 Character Frequency。
- `vector<string>`: Value，用来储存 Anagram Group。
- `unordered_map` 基于 Hash Table，Average Lookup 和 Insertion 为 \(O(1)\)。

```
groups[key].push_back(s);
```

- 如果 `key` 不存在，`operator[]` 会自动创建一个 Empty `vector<string>`。
- 如果 `key` 已经存在，直接将 `s` 加入现有 Group。

Java

```java
import java.util.*;

class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        // Key: Character frequency signature
        // Value: Group of anagrams
        Map<String, List<String>> groups = new HashMap<>();

        for (String s : strs) {
            // Step 1: Count character frequencies
            int[] count = new int[26];

            for (char c : s.toCharArray()) {
                count[c - 'a']++;
            }

            // Step 2: Convert frequency array to a string key
            StringBuilder keyBuilder = new StringBuilder();

            for (int freq : count) {
                keyBuilder.append("#").append(freq);
            }

            String key = keyBuilder.toString();

            // Step 3: Group strings with the same key
            groups.computeIfAbsent(
                key, k -> new ArrayList<>()
            ).add(s);
        }

        // Step 4: Extract all groups
        return new ArrayList<>(groups.values());
    }
}
```

Important Java Concepts

```
Map<String, List<String>>
```

- `String`: Key。
- `List<String>`: Anagram Group。
- `HashMap`: 基于 Hash Table 的 Key-Value Data Structure。

```
computeIfAbsent(key, k -> new ArrayList<>())
```

相当于：

```
if (!groups.containsKey(key)) {
    groups.put(key, new ArrayList<>());
}

groups.get(key).add(s);
```

这样就可以避免手动检查 Key 是否存在。

Why use `StringBuilder`?

Java 的 `String` 是 Immutable。使用 `StringBuilder` 可以更高效地重复 Append Character Frequencies，最后通过 `toString()` 生成 HashMap Key。

---

## 5. Top K Frequent Elements

### 5.1 Question

Problem Description

给你一个 Integer Array `nums` 和一个整数 `k`。

你需要找出 出现次数最多的 k 个不同元素。

Examples

```
nums = [1, 1, 1, 2, 2, 3]
k = 2
```

首先，计算每个元素出现的次数（Frequency）。

| Element | Frequency |
| ------- | --------- |
| 1       | 3         |
| 2       | 2         |
| 3       | 1         |

因为 `k = 2`，所以我们需要出现次数最多的两个元素。

Output:

```
[1, 2]
```

注意：Output 可以是任何顺序，例如 `[2, 1]` 也正确。

### 5.2 Idea

Approach 1: HashMap + Sorting

最容易想到的方法是：

1. 使用 `HashMap` 计算每个元素的 Frequency。
2. 根据 Frequency 进行 Descending Sorting。
3. 取出前 `k` 个元素。

这种方法可以解决问题，但 Sorting 的 Time Complexity 在最坏情况下是 O(n log n)。

问题是：

我们只需要前 `k` 个元素，却把所有不同元素都排序了。

有没有办法避免 Sorting？

Approach 2: HashMap + Max Heap

第二种方法是使用 `Max Heap`。

Max Heap 的特点是：Priority 最大的元素永远在 Heap 的顶部。

这里我们可以把 Frequency 作为 Priority。

例如：

```
(1, 3)  → Element 1 occurs 3 times
(2, 2)  → Element 2 occurs 2 times
(3, 1)  → Element 3 occurs 1 time
```

如果 `k = 2`：

1. Pop 第一次：得到 `1`。
2. Pop 第二次：得到 `2`。
3. 已经得到两个元素，结束。

Time Complexity：

- Count Frequency：O(n)
- Build Max Heap：O(d)
- Pop k times：O(k log d)

其中 `d` 是不同元素的数量。

总共：

\[ O(n+k\log d) \]

由于 `d ≤ n`，也可以表示为 `O(n + k log n)`。

这通常比 Sorting 更好，特别是当 `k` 很小的时候。

但是，我们还可以做到 O(n)。

Approach 3: HashMap + Bucket Sort

这是整个讲解最重要的部分。

Step 1: 使用 HashMap 计算 Frequency

还是同一个例子：

```
nums = [1, 1, 1, 2, 2, 3]
```

得到：

```
Element  Frequency
   1       3
   2       2
   3       1
```

到这里和前两个 Approach 完全一样。

Step 2: 用 Frequency 当作 Index

传统的计数数组，可以使用 Element 作为 Index，Frequency 作为 Value。

例如：

```
Index:     0   1   2   3
Frequency: 0   3   2   1
```

但是这种方法存在问题。

假设输入：

```
nums = [1, 1, 1, 2, 2, 1000000]
```

如果使用 Element 作为 Index，就可能需要一个非常大的 Array。

所以我们反过来！

使用 Frequency 作为 Index，使用 List 存储具有该 Frequency 的 Elements。

例如：

```
Index 1 → [3]
Index 2 → [2]
Index 3 → [1]
```

这代表：

- Element `3` 出现了 1 次。
- Element `2` 出现了 2 次。
- Element `1` 出现了 3 次。

Step 3: 建立 Frequency Buckets

因为 `nums.length = 6`，所以创建一个长度为 `7` 的 Array（Index 0 到 6）。

![Screenshot 2026-11-14 at 12.30.03 AM](<./assets/screenshot-2026-11-14-at-12-30-03-am-f001ebd65960.png>)

为什么 Array 长度只需要 `n + 1`？

假设 Array 只有 6 个元素：

```
[1, 1, 1, 1, 1, 1]
```

最多也只能出现 6 次。

因此，对于长度为 `n` 的 Array：

\[ 1 \leq Frequency \leq n \]

不管 Element 是 `1`、`100` 还是 `1000000`，Frequency 都不可能超过 `n`。

所以我们的 Bucket Array 大小是固定在 `n + 1`，不会随着 Element 的数值变大。

Step 4: 从右往左寻找 Top K

现在我们已经把元素按照 Frequency 放入不同 Bucket。

既然 Index 越大，代表 Frequency 越高，我们只需要从最后一个 Index 开始往左遍历。

这就是为什么我们完全不需要 Sorting 或 Max Heap。

我们已经知道不同 Frequency 对应的 Element 在哪里，只需要按照 Frequency 从大到小取出即可。

Complexity Analysis

这是理解算法效率最重要的地方。

Time Complexity — O(n)

| Operation                     | Complexity   |
| ----------------------------- | ------------ |
| Count Frequency using HashMap | O(n) average |
| Initialize Buckets            | O(n)         |
| Group Elements into Buckets   | O(d)         |
| Traverse Buckets              | O(n + d)     |

这里 `d` 是 Distinct Elements 的数量，而 `d ≤ n`。

你可能会有一个疑问：

为什么遍历 Buckets 使用 Nested Loop，不是 O(n²)？

```
for (int i = nums.length; i >= 1; i--) {
    for (int num : buckets.get(i)) {
        // ...
    }
}
```

关键在于：

- Outer Loop 最多执行 `n` 次。
- Inner Loop 虽然写在 Outer Loop 里面，但是所有 Bucket 的元素总数最多只有 `n`。
- 每个不同的 Element 只会被存储在一个 Bucket 中。

因此，Inner Loop 的总执行次数最多是 `n`，而不是每次 Outer Loop 都执行 `n` 次。

所以：

\[ O(n)+O(n)=\boxed{O(n)} \]

Space Complexity — O(n)

我们使用了：

- HashMap：最多存储 `n` 个不同元素。
- Buckets：`n + 1` 个 List，总共最多存储 `n` 个 Element。
- Result：长度为 `k`，且 `k ≤ n`。

所以：

\[ \boxed{O(n)} \]

Complexity Comparison

| Approach              | Time Complexity | Space Complexity |
| --------------------- | --------------- | ---------------- |
| HashMap + Sorting     | O(n + d log d)  | O(n)             |
| HashMap + Max Heap    | O(n + k log d)  | O(n)             |
| HashMap + Bucket Sort | O(n)            | O(n)             |

以上 HashMap 操作按 average-case 计算，d 是不同元素数量。

Key Takeaway

最值得记住的并不是 Java Code，而是这个思考方式：

如果题目要求按照 Frequency 找出元素，不一定需要 Sorting。

你可以考虑：

- 使用 HashMap 计算 Frequency。
- 使用 Frequency 作为 Bucket Index。
- 把拥有相同 Frequency 的 Elements 放进同一个 Bucket。
- 从最高 Frequency 开始寻找答案。

这道题最巧妙的地方是：Frequency 有明确的上限 `n`，即使 Element 的 Value 很大，也不影响 Bucket Array 的大小。

这就是为什么这个方法能够达到 O(n) Time Complexity。

### 5.3 Solution

Approach 3: HashMap + Bucket Sort

下面是完整的 Java Solution。

Java

```java
import java.util.*;

class Solution {
    public int[] topKFrequent(int[] nums, int k) {

        // Step 1: Count frequency
        HashMap<Integer, Integer> map = new HashMap<>();

        for (int num : nums) {
            map.put(num, map.getOrDefault(num, 0) + 1);
        }

        // Step 2: Create frequency buckets
        List<List<Integer>> buckets = new ArrayList<>();

        for (int i = 0; i <= nums.length; i++) {
            buckets.add(new ArrayList<>());
        }

        // Step 3: Group elements by frequency
        for (Map.Entry<Integer, Integer> entry : map.entrySet()) {
            int num = entry.getKey();
            int freq = entry.getValue();

            buckets.get(freq).add(num);
        }

        // Step 4: Collect top k elements
        int[] result = new int[k];
        int index = 0;

        for (int i = nums.length; i >= 1; i--) {
            for (int num : buckets.get(i)) {
                result[index] = num;
              	index++;

                if (index == k) {
                    return result;
                }
            }
        }

        return result;
    }
}
```

Code Explanation

1. Why `getOrDefault(num, 0) + 1`?

```
map.put(num, map.getOrDefault(num, 0) + 1);
```

如果 Element 不存在于 HashMap，就使用默认值 `0`，然后加 `1`。

例如连续遇到三次 `1`：

```
First 1:  0 + 1 = 1
Second 1: 1 + 1 = 2
Third 1:  2 + 1 = 3
```

2. Why use `List<List<Integer>>`?

因为多个 Element 可能拥有相同的 Frequency。

例如：

```
nums = [1, 1, 2, 2, 3]
```

此时：

```
Bucket[1] = [3]
Bucket[2] = [1, 2]
```

因此每个 Bucket 必须能够存储多个 Element，而不是只有一个。

3. Why return immediately when `index == k`?

```
if (index == k) {
    return result;
}
```

因为我们只需要 `k` 个 Element。

一旦找到足够的元素，就可以结束，不需要继续遍历剩下的 Bucket。

---

## 6. Encode and Decode Strings

### 6.1 Question

Problem Description

我们需要实现两个 Functions：

- `encode()`：把一个 List of Strings 转换成一个 String。
- `decode()`：把这个 String 还原成原本的 List of Strings。

**要求：** `decode()` 的结果必须和原来的 List 完全相同，包括每个 String 的内容、顺序和数量。

Examples

![Screenshot 2026-11-15 at 11.35.45 PM](<./assets/screenshot-2026-11-15-at-11-35-45-pm-dd26090f2cfe.png>)

### 6.2 Idea

这道题不需要复杂的 Algorithm。最重要的是理解 **为什么要使用 String Length 和 Delimiter（`#`）**。

Why Simple Concatenation Fails

假设输入：

```
["neet", "code"]
```

最简单的方法是直接连接：

```
"neetcode"
```

但问题来了：

当我们执行 `decode()` 时，怎么知道应该在哪里分割？

```
"neetcode"

Possibility 1: ["neet", "code"]
Possibility 2: ["nee", "tcode"]
Possibility 3: ["ne", "etcode"]
```

我们无法知道原本的 Strings 是什么。

因此，我们需要一种方法来区分不同的 Strings。

Approach 1: Use a Delimiter

我们可以在每个 String 之间加入一个特殊字符，例如 `#`。

```
["neet", "code"]

        ↓ encode()

"neet#code"
```

执行 `decode()` 时，只需要使用 `#` 来分割：

```
"neet#code"

        ↓ split("#")

["neet", "code"]
```

看起来解决了问题！

但是，**如果原本的 String 就包含** `#` **呢？**

例如：

```
["neet", "co#de"]
```

使用相同方法：

```
"neet#co#de"
```

执行 `decode()`：

```
["neet", "co", "de"]
```

**Wrong!** 原本只有两个 Strings，现在却变成了三个。

所以，不能单纯依靠一个 Delimiter 来区分 Strings，因为输入可以包含任何字符。

Approach 2: String Length + Delimiter

**核心思路：在每个 String 前面储存它的 Length。**

我们使用以下格式：

![Screenshot 2026-11-15 at 11.37.27 PM](<./assets/screenshot-2026-11-15-at-11-37-27-pm-3312d92cdd6b.png>)

为什么这样就能解决问题？

因为 `decode()` 会按照以下规则读取：

1. 先读取 `#` 前面的数字，知道 String Length。
2. 跳过这个 `#`。
3. 根据 Length 读取指定数量的字符，而不是寻找下一个 `#`。
4. 重复以上步骤，直到读取完整个 Encoded String。

例如：

```
5#co#de
```

我们知道 Length 是 `5`，所以只需要读取后面五个字符：

```
c o # d e
1 2 3 4 5
```

即使里面包含 `#`，也不会造成问题。

**关键区别：** `#` 只有在 Length 后面才是 Delimiter。String 内部的 `#` 只是普通字符。

How Decoding Works

这是整道题最重要的部分。

我们使用两个 Pointers：

- `i`：指向当前 String 的 Length 起始位置。
- `j`：用来寻找 Length 后面的 `#`。

假设：

```
4#neet5#co#de3#you
```

先来看第一个 String。

![Screenshot 2026-11-15 at 11.43.42 PM](<./assets/screenshot-2026-11-15-at-11-43-42-pm-0dc1586fdd54.png>)

Step 3 — Move i to the Next String

更新 `i = j + 1 + length = 6`。

现在 `i` 指向下一个 String 的 Length：`5`。接着重复同样的过程。

注意：Java 的 `substring(start, end)` 包含 `start`，但不包含 `end`。

Complexity Analysis

设 `N` 是 Encoded String 的总字符数量。

| Function   | Time | Space |
| ---------- | ---- | ----- |
| `encode()` | O(N) | O(N)  |
| `decode()` | O(N) | O(N)  |

原因很简单：

`encode()` 需要处理每一个输入 String，`decode()` 则从左到右读取 Encoded String。两者都只需要线性数量的工作。

Space Complexity 是 O(N)，因为我们需要创建新的 String 或 List 来保存结果。（这里将 Length Prefix 也计入 N。）

### 6.3 Solution

Approach 2: String Length + Delimiter

Java — `encode()`

```java
public String encode(List<String> strs) {
    StringBuilder result = new StringBuilder();

    for (String s : strs) {
        result.append(s.length());
        result.append("#");
        result.append(s);
    }

    return result.toString();
}
```

这里我们使用 `StringBuilder`，因为我们需要不断 Append Strings，而不是反复创建新的 String。

Java — `decode()`

```java
public List<String> decode(String s) {
    List<String> result = new ArrayList<>();

    int i = 0;

    while (i < s.length()) {

        // Step 1: Find the delimiter
        int j = i;

        while (s.charAt(j) != '#') {
            j++;
        }

        // Step 2: Get the length
        int length = Integer.parseInt(
            s.substring(i, j)
        );

        // Step 3: Extract the string
        int start = j + 1;
        int end = start + length;

        String word = s.substring(start, end);

        result.add(word);

        // Step 4: Move to the next string
        i = end;
    }

    return result;
}
```

为什么 `i = end`？

因为 `end` 正好是当前 String 结束后的位置，也就是下一个 Encoded String 的 Length 开始的位置。

例如：

```
4#neet5#code
      ↑
      i = 6
```

下一次 Loop 会从 `5` 开始，而不是重新读取 `neet`。

---

## 7. Product of Array Except Self

### 7.1 Question

Problem Description

给定一个 Integer Array `nums`，我们需要创建一个新的 Array `answer`。

对于每个位置 `i`，`answer[i]` 必须等于 **除了** `nums[i]` **之外，所有其他元素相乘的结果**。

Examples

```
nums = [1, 2, 3, 4]
```

我们逐个计算：

| Index | Exclude | Calculation | Answer |
| ----- | ------- | ----------- | ------ |
| 0     | 1       | 2 × 3 × 4   | 24     |
| 1     | 2       | 1 × 3 × 4   | 12     |
| 2     | 3       | 1 × 2 × 4   | 8      |
| 3     | 4       | 1 × 2 × 3   | 6      |

最终：

```
answer = [24, 12, 8, 6]
```

Constraints

1. Time Complexity 必须是 `O(n)`。
2. 不可以使用 Division Operator `/`。
3. 进阶要求：使用 `O(1)` Extra Space（不计算 Output Array）。

### 7.2 Idea

Why Not Use Division?

如果可以使用 Division，这道题就非常简单。

我们先计算整个 Array 的乘积：

```
1 × 2 × 3 × 4 = 24
```

之后，对于每个元素，只需要用整个 Array 的乘积除以当前元素。

例如：

```
answer[0] = 24 / 1 = 24
answer[1] = 24 / 2 = 12
answer[2] = 24 / 3 = 8
answer[3] = 24 / 4 = 6
```

但是题目不允许使用 Division，而且如果 Array 包含 `0`，直接除以当前元素也会出现问题。

所以我们需要另一个方法。

Prefix Product + Postfix Product

这是整道题最重要的概念。

假设我们想计算：

```
nums = [1, 2, 3, 4]
              ↑
         Exclude 3
```

我们要计算除了 `3` 之外的所有元素。

我们可以把 Array 分成两部分：

也就是说，对于每一个位置：

- **Prefix Product:** 当前位置左边所有元素的乘积。
- **Postfix Product:** 当前位置右边所有元素的乘积。

因此：

\[ \boxed{answer[i] = Prefix[i] \times Postfix[i]} \]

注意：Prefix 和 Postfix **都不包含当前位置的元素**。

注意一个特殊情况：

如果当前位置左边或者右边没有元素，我们就使用 `1` 作为默认乘积。

为什么是 `1`？

因为 `1` 是 Multiplication 的 Identity Element：

\[ x \times 1 = x \]

因此，乘以 `1` 不会改变结果。

Approach 1: Using Prefix and Postfix Arrays

最容易理解的方法是创建两个额外的 Arrays。

```
int[] prefix = new int[n];
int[] postfix = new int[n];
int[] answer = new int[n];
```

Step 1: Calculate Prefix Product

```
nums = [1, 2, 3, 4]
```

对于每个位置，我们计算它左边所有元素的乘积。

| Index | Left Elements | Prefix Product |
| ----- | ------------- | -------------- |
| 0     | None          | 1              |
| 1     | 1             | 1              |
| 2     | 1, 2          | 2              |
| 3     | 1, 2, 3       | 6              |

结果：

```
prefix = [1, 1, 2, 6]
```

Step 2: Calculate Postfix Product

相同的做法，但这次计算右边所有元素的乘积。

| Index | Right Elements | Postfix Product |
| ----- | -------------- | --------------- |
| 0     | 2, 3, 4        | 24              |
| 1     | 3, 4           | 12              |
| 2     | 4              | 4               |
| 3     | None           | 1               |

结果：

```
postfix = [24, 12, 4, 1]
```

Step 3: Multiply Prefix and Postfix

现在直接将两个 Arrays 相同位置的元素相乘。

```
prefix  = [ 1,  1,  2, 6]
postfix = [24, 12,  4, 1]
           ──────────────
answer  = [24, 12,  8, 6]
```

这样就完成了！

**Complexity Analysis:**

- Time Complexity: `O(n)`
- Extra Space Complexity: `O(n)`，因为我们创建了两个额外的 Arrays。

但是我们还能进一步优化 Space Complexity。

Approach 2: O(1) Extra Space

我们发现，其实不需要创建 `prefix[]` 和 `postfix[]`。

因为题目说明：

> The output array does not count as extra space.

因此，我们可以直接利用 `answer[]` 来储存计算结果。

只需要遍历 Array 两次：

1. **First Pass:** 从左到右，计算 Prefix Product，存入 `answer[]`。
2. **Second Pass:** 从右到左，计算 Postfix Product，再乘上 `answer[]` 已有的 Prefix Product。

Step 1: First Pass — Calculate Prefix Product

首先：

```
nums = [1, 2, 3, 4]

answer = [0, 0, 0, 0]

prefix = 1
```

从左到右遍历。

每次都做两件事情：

```
answer[i] = prefix;
prefix *= nums[i];
```

**为什么先储存** `prefix`**，再乘以** `nums[i]`**？**

因为 `answer[i]` 必须是当前元素左边的乘积，**不能包含** `nums[i]` **本身**。

看看每次 Iteration：

| i    | prefix before | answer[i] | prefix after |
| ---- | ------------- | --------- | ------------ |
| 0    | 1             | 1         | 1 × 1 = 1    |
| 1    | 1             | 1         | 1 × 2 = 2    |
| 2    | 2             | 2         | 2 × 3 = 6    |
| 3    | 6             | 6         | 6 × 4 = 24   |

最终：

```
answer = [1, 1, 2, 6]
```

到这里，我们已经把所有的 Prefix Product 存在 `answer[]` 里面了。

Step 2: Second Pass — Calculate Postfix Product

接下来，从右到左遍历。

首先：

```
postfix = 1
```

每次执行：

```
answer[i] *= postfix;
postfix *= nums[i];
```

这里和刚才有一点不同。

我们不可以直接写：

```
answer[i] = postfix; // Wrong
```

因为这样会覆盖之前储存的 Prefix Product。

我们要做的是：

\[ answer[i] = Prefix[i] \times Postfix[i] \]

所以使用 `*=`。

### 7.3 Solution

Java — O(1) Extra Space

```java
class Solution {
    public int[] productExceptSelf(int[] nums) {

        int n = nums.length;
        int[] answer = new int[n];

        // First Pass: Prefix Product
        int prefix = 1;

        for (int i = 0; i < n; i++) {
            answer[i] = prefix;
            prefix *= nums[i];
        }

        // Second Pass: Postfix Product
        int postfix = 1;

        for (int i = n - 1; i >= 0; i--) {
            answer[i] *= postfix;
            postfix *= nums[i];
        }

        return answer;
    }
}
```

Understanding the Two Important Lines

**First Pass:**

```
answer[i] = prefix;
prefix *= nums[i];
```

- 第一行：将左边所有元素的乘积存进 `answer[i]`。
- 第二行：把当前元素乘进去，供下一个位置使用。

**Second Pass:**

```
answer[i] *= postfix;
postfix *= nums[i];
```

- 第一行：将之前储存的 Prefix Product 乘以 Postfix Product。
- 第二行：把当前元素乘进去，供左边下一个位置使用。

重点在于：**两个 Pass 都是先计算当前位置的 Answer，再更新 Running Product。**

否则就可能错误地包含当前元素。

Time and Space Complexity

Time Complexity — O(n)

我们有两个 Loops：

```
for (int i = 0; i < n; i++)
```

执行 `n` 次。

```
for (int i = n - 1; i >= 0; i--)
```

也执行 `n` 次。

所以：

\[ T(n) = n+n=2n=O(n) \]

Extra Space Complexity — O(1)

我们只使用了两个变量：

```
int prefix = 1;
int postfix = 1;
```

无论 `nums` 有多大，都只需要这两个 Running Product 变量，以及固定数量的其他变量。

虽然创建了：

```
int[] answer = new int[n];
```

但根据题目要求，Output Array 不计入 Extra Space。

因此：

- Auxiliary Space: `O(1)`
- Total Space Including Output: `O(n)`

Summary

这道题最重要的不是背 Code，而是理解以下思路：

**任何一个元素以外的所有元素的乘积，都可以拆成左边的乘积 × 右边的乘积。**

| Concept                | Meaning                                      |
| ---------------------- | -------------------------------------------- |
| Prefix Product         | 当前元素左边所有元素的乘积                   |
| Postfix Product        | 当前元素右边所有元素的乘积                   |
| First Pass             | 从左到右，将 Prefix Product 存入 `answer[]`  |
| Second Pass            | 从右到左，将 Postfix Product 乘入 `answer[]` |
| Time Complexity        | `O(n)`                                       |
| Extra Space Complexity | `O(1)`                                       |

**你需要记住的核心 Pattern：**

```
// Left → Right
answer[i] = prefix;
prefix *= nums[i];

// Right → Left
answer[i] *= postfix;
postfix *= nums[i];
```

这种技巧叫作 **Prefix/Suffix Product Pattern**，也是 Prefix Sum 思想的一个变体。以后遇到需要计算某个元素左边和右边的信息，而又希望避免重复计算的问题，就可以考虑使用这个 Pattern。

---

## 8. Valid Sudoku

### 8.1 Question

**LeetCode 36**

Problem Description

给你一个 9×9 的 Sudoku Board，你需要判断它目前是否有效（Valid）。

<img src="./assets/screenshot-2026-11-18-at-12-25-09-am-ac7404c61fa2.png" alt="Screenshot 2026-11-18 at 12.25.09 AM" style="zoom:50%;" />

Example Sudoku Board：`.` 表示 Empty Cell。

Sudoku 有三个规则：

1. **Row（行）**：每一行不能出现重复的数字。
2. **Column（列）**：每一列不能出现重复的数字。
3. **3×3 Box（九宫格）**：每个 3×3 Box 不能出现重复的数字。

数字必须在 `1–9` 之间。不过题目已经保证输入格式正确，所以不需要额外检查数字范围。

Check the Filled Cells

这道题只需要判断**已经填写的数字有没有违反规则**。

例如：

```
5  3  .  .  7  .  .  .  .
```

这一行只有三个数字，没有任何重复。

因此这一行是 Valid 的。

我们不需要把空格填完，也不需要判断 Sudoku 最终能不能成功完成。

**即使某个空格根据 Row 和 Column 推导出互相冲突的数字，只要目前填写的数字没有重复，这道题仍然将它视为 Valid。**

### 8.2 Idea

Using HashSet

我们可以使用 `HashSet` 检查重复数字。

你已经学过 `HashSet`，所以可以利用它的两个特点：

- `contains(value)`：检查数字是否已经存在。
- `add(value)`：把数字加入 `HashSet`。

这两个操作平均都是 O(1)。

例如，假设我们正在检查：

```
Row 0: 5  3  .  .  7  .  .  5  .
```

处理过程：

| Current Value | HashSet Before | Result     |
| ------------- | -------------- | ---------- |
| `5`           | `{}`           | Add 5      |
| `3`           | `{5}`          | Add 3      |
| `.`           | `{5, 3}`       | Skip       |
| `7`           | `{5, 3}`       | Add 7      |
| `5`           | `{5, 3, 7}`    | Duplicate! |

当我们遇到第二个 `5`，就知道这个 Row 是 Invalid，可以立即 `return false`。

但 Sudoku 不只是检查 Row，还必须同时检查 Column 和 3×3 Box。

因此，我们需要三组 HashSet。

Three Groups of HashSets

![Screenshot 2026-11-18 at 12.26.22 AM](<./assets/screenshot-2026-11-18-at-12-26-22-am-bccb5bb5ddea.png>)

每个 HashSet 负责记录一个 Row、Column 或 Box 已经出现过的数字。

例如，处理 Cell `(0, 0)`，里面是数字 `5`。

我们需要把 `5` 加入：

- `rows[0]`：第 0 行。
- `cols[0]`：第 0 列。
- `boxes[0]`：左上角第一个 3×3 Box。

当处理下一个 Cell 时，再检查它对应的三个 HashSet。

如果任意一个 HashSet 已经包含当前数字，直接 `return false`。

Finding the 3×3 Box

这是整个解法最关键的部分。

我们知道 Sudoku 有九个 3×3 Boxes。

<img src="./assets/screenshot-2026-11-18-at-12-28-47-am-723321d272d9.png" alt="Screenshot 2026-11-18 at 12.28.47 AM" style="zoom:50%;" />

注意：这里的 Coordinates 是指 **Box 的位置**，不是 Cell 的位置。

现在的问题是：

假设我们正在处理 Cell `(4, 4)`，如何知道它属于哪个 Box？

Understand Integer Division

在 C++ 和 Java 中，两个 `int` 做除法会产生 Integer Division。

```
0 / 3 = 0
1 / 3 = 0
2 / 3 = 0

3 / 3 = 1
4 / 3 = 1
5 / 3 = 1

6 / 3 = 2
7 / 3 = 2
8 / 3 = 2
```

观察这个规律：

| Cell Index | Index / 3 | Box Group |
| ---------- | --------- | --------- |
| 0, 1, 2    | 0         | First     |
| 3, 4, 5    | 1         | Second    |
| 6, 7, 8    | 2         | Third     |

这正好将九行分成三个 Groups！

对于 Column 也是一样。

因此：

\[ \boxed{\text{Box Row} = \text{row} / 3} \]

\[ \boxed{\text{Box Column} = \text{col} / 3} \]

例如：

```
int row = 4;
int col = 4;

int boxRow = row / 3; // 1
int boxCol = col / 3; // 1
```

因此，Cell `(4, 4)` 属于 Box `(1, 1)`，也就是中间的 3×3 Box。

**为什么这个方法有效？**

因为同一个 3×3 Box 内所有 Cell 的 `row / 3` 和 `col / 3` 结果都相同。

例如：

```
Cell (3, 3) → Box (1, 1)
Cell (3, 5) → Box (1, 1)
Cell (4, 4) → Box (1, 1)
Cell (5, 5) → Box (1, 1)
```

这样我们就知道，这些 Cell 必须共用同一个 HashSet 来检测重复数字。

Convert Box Coordinates to One Index

视频使用 `(row / 3, col / 3)` 作为 HashMap Key。

```
Key                 Value
Box Coordinates     HashSet
----------------------------------
(0, 0)           →  {5, 3, 6}
(0, 1)           →  {7, 1, 9, 5}
(0, 2)           →  {6}
(1, 0)           →  {8, 4, 7}
(1, 1)           →  {6, 8, 3, 2}
...
```

所以：

- **Key**：告诉我们是哪一个 Box。
- **Value**：保存那个 Box 已经出现的数字（HashSet）。

例如，Cell `(4, 4)` 属于 Box `(1, 1)`，那么我们就利用 Key `(1, 1)` 找到它对应的 HashSet。

但在 C++ 或 Java 中，我们可以进一步把 Box Coordinates 转换成一个整数，方便使用 Array。

公式：

\[ \boxed{\text{boxIndex}=(row/3)\times3+(col/3)} \]

我们想把九个 Box 编号成 `0–8`：

<img src="./assets/screenshot-2026-11-18-at-12-45-39-am-46f358499854.png" alt="Screenshot 2026-11-18 at 12.45.39 AM" style="zoom:50%;" />

观察编号：

```
Box Row 0:  0   1   2
Box Row 1:  3   4   5
Box Row 2:  6   7   8
```

我们要把二维 Coordinates 转换成一维 Index。

思考一下：

- 如果在 Box Row 0，编号从 `0` 开始。
- 如果在 Box Row 1，编号从 `3` 开始。
- 如果在 Box Row 2，编号从 `6` 开始。

所以，**每向下移动一排 Box，编号就增加 3**。

这就是为什么要用：

```
boxRow * 3
```

接着，同一排中：

- Box Column 0：不增加。
- Box Column 1：增加 1。
- Box Column 2：增加 2。

所以再加上：

```
+ boxCol
```

组合起来：

```
int boxIndex = boxRow * 3 + boxCol;
```

而我们知道：

```
boxRow = row / 3;
boxCol = col / 3;
```

代入就得到：

```
int boxIndex = (row / 3) * 3 + (col / 3);
```

例如：

```
int row = 4;
int col = 4;

int boxIndex = (row / 3) * 3 + (col / 3);
// 1 * 3 + 1 = 4
```

所以我们使用：

```
boxes[4]
```

记录这个 Box 出现过的数字。

这个方法和视频中的 `(row / 3, col / 3)` 完全一样，只是使用不同方式表示 Box。

Complete Algorithm

现在，我们已经知道如何检查 Row、Column 和 Box。

整个算法只需要遍历一次 Sudoku Board。

<img src="./assets/screenshot-2026-11-18-at-12-32-06-am-c660c54bd4b3.png" alt="Screenshot 2026-11-18 at 12.32.06 AM" style="zoom:50%;" />

### 8.3 Solution

C++

```c++
class Solution {
public:
    bool isValidSudoku(vector<vector<char>>& board) {

        unordered_set<char> rows[9];
        unordered_set<char> cols[9];
        unordered_set<char> boxes[9];

        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {

                char num = board[r][c];

                // Skip empty cells
                if (num == '.') {
                    continue;
                }

                // Find the 3x3 box
                int boxIndex = (r / 3) * 3 + (c / 3);

                // Check duplicates
                if (rows[r].count(num) ||
                    cols[c].count(num) ||
                    boxes[boxIndex].count(num)) {

                    return false;
                }

                // Record the number
                rows[r].insert(num);
                cols[c].insert(num);
                boxes[boxIndex].insert(num);
            }
        }

        return true;
    }
};
```

Java

```java
class Solution {
    public boolean isValidSudoku(char[][] board) {

        HashSet<Character>[] rows = new HashSet[9];
        HashSet<Character>[] cols = new HashSet[9];
        HashSet<Character>[] boxes = new HashSet[9];

        for (int i = 0; i < 9; i++) {
            rows[i] = new HashSet<>();
            cols[i] = new HashSet<>();
            boxes[i] = new HashSet<>();
        }

        for (int i = 0; i < 9; i++) {
            for (int j = 0; j < 9; j++) {
                char c = board[i][j];
                if (c == '.') continue;

                int boxIdx = (i / 3) * 3 + (j / 3);

                if (rows[i].contains(c) || cols[j].contains(c) || boxes[boxIdx].contains(c)) 								 {
                    return false;
                }

                rows[i].add(c);
                cols[j].add(c);
                boxes[boxIdx].add(c);
            }
        }

        return true;
    }
}
```

Time and Space Complexity

| Complexity | Generalized Analysis | Fixed 9×9 Sudoku |
| ---------- | -------------------- | ---------------- |
| Time       | O(N²)                | O(1)             |
| Space      | O(N²)                | O(1)             |

这里的 `N` 代表 Board 每边的 Cell 数量。

**Time Complexity**

我们遍历整个 Board：

```
for (int r = 0; r < 9; r++) {
    for (int c = 0; c < 9; c++) {
        // O(1) average HashSet operations
    }
}
```

总共最多检查 81 个 Cells。

如果 Board 是 N×N，那么 Time Complexity 就是 O(N²)。

**Space Complexity**

我们创建了三组 HashSets，每组有九个 HashSets。

由于标准 Sudoku 固定为 9×9，每个 Set 最多保存九个不同数字，因此占用的额外空间有固定上限。

所以严格来说，固定 9×9 Sudoku 的 Time 和 Space Complexity 都是 **O(1)**。视频使用 O(N²) 是从 Board 大小可变化的角度分析。

---

## 9. Valid Parentheses

### 9.1 Question

**LeetCode 20**

Problem Description

Valid Parentheses 是一道经典的 Stack（栈）题目，主要考察你是否理解 Last In, First Out (LIFO)。

给定一个 String `s`，其中只包含以下六种括号：

- Opening brackets：`(`、`[`、`{`
- Closing brackets：`)`、`]`、`}`

判断这个 String 中的括号是否有效（Valid）。

一个 String 必须满足三个条件：

1. 每个 Opening Bracket 都必须有对应的 Closing Bracket。
2. 括号类型必须匹配，例如 `(` 对应 `)`。
3. 括号必须按照正确的顺序关闭。

Examples

| Input      | Output  | Explanation           |
| ---------- | ------- | --------------------- |
| `"()"`     | `true`  | 正确匹配              |
| `"()[]{}"` | `true`  | 三组括号都正确匹配    |
| `"(]"`     | `false` | 括号类型不匹配        |
| `"([)]"`   | `false` | 括号关闭顺序错误      |
| `"{[]}"`   | `true`  | 正确的嵌套顺序        |
| `"((("`    | `false` | 缺少 Closing Brackets |

### 9.2 Idea

为什么使用 Stack？

先观察：

```
Input: "{[]}"
```

我们从左往右读取每个 Character。

Stack 的变化过程（Bottom → Top）

<img src="./assets/screenshot-2026-11-19-at-11-31-26-pm-d74d1d119386.png" alt="Screenshot 2026-11-19 at 11.31.26 PM" style="zoom:67%;" />

遇到 Opening Bracket 就 Push；遇到 Closing Bracket 就检查 Stack 顶部，并在匹配后 Pop。

关键是：

当我们遇到 `]` 时，必须先关闭最近打开的 `[`，而不是更早打开的 `{`。

这正好符合 Stack 的 LIFO 特性：

- `push()`：将 Element 放入 Stack 顶部。
- `peek()`：查看 Stack 顶部的 Element，不删除。
- `pop()`：移除并返回 Stack 顶部的 Element。

因此，最后打开的括号，必须最先关闭。

### 9.3 Solution

Java

Java 中推荐使用 `ArrayDeque` 来实现 Stack。

```java
import java.util.ArrayDeque;
import java.util.Deque;

class Solution {
    public boolean isValid(String s) {
        if((s.length() % 2) != 0) return false;

        Deque<Character> stack = new ArrayDeque<>();

        for(char c : s.toCharArray()) {
            if(c == '(') {
                stack.push(')');
            } else if(c == '[') {
                stack.push(']');
            } else if(c == '{') {
                stack.push('}');
            } else {
                if(stack.isEmpty()) return false;

                if(c != stack.pop()) return false;
            }
        }

        return stack.isEmpty(); 
    }
}
```

Java Deque Notes

> 你之前学过的 Java Collection Framework 中，主要有：
>
> - `List`：`ArrayList`、`LinkedList`、`Vector`
> - `Set`：`HashSet`、`LinkedHashSet`、`TreeSet`
>
> 其实，`Deque` 和 `ArrayDeque` 也是 Java Collection Framework 的一部分
>
> **什么是 Deque？**
>
> `Deque` = Double-Ended Queue（双端队列）。
>
> 它是一个 Interface，继承自 `Queue`，而 `Queue` 继承自 `Collection`。
>
> ```
>        Collection (Interface)
>              |
>          Queue (Interface)
>              |
>          Deque (Interface)
>              |
>        ArrayDeque (Class)
> ```
>
> 普通 `Queue` 通常在一端添加元素，在另一端删除元素。
>
> - `Deque` Interface 提供 Stack 和 Queue 的操作。
> - `Queue` Interface 只暴露 Queue 的操作，不提供 `push()` 和 `pop()`
>
> 但 `Deque` 可以在两端添加和删除元素。
>
> ![Screenshot 2026-11-19 at 11.59.06 PM](<./assets/screenshot-2026-11-19-at-11-59-06-pm-70cb0d3c3812.png>)
>
> **什么是 ArrayDeque？**
>
> `ArrayDeque` 是实现 `Deque` Interface 的 Class。
>
> 它内部使用可扩容的 Array 来存储元素。
>
> ```
> Deque<Integer> deque = new ArrayDeque<>();
> ```
>
> 一样的概念：
>
> | Interface | Implementation Class |
> | --------- | -------------------- |
> | `List`    | `ArrayList`          |
> | `Set`     | `HashSet`            |
> | `Deque`   | `ArrayDeque`         |
>
> 另外，你学过的 `LinkedList` 其实也实现了 `Deque`！
>
> `ArrayDeque` can act as both a Stack (LIFO) and a Queue (FIFO). 因为 `ArrayDeque` 实现了 `Deque` Interface（Double-Ended Queue），允许我们从两端添加和删除元素。
>
> |                | Stack (LIFO) | Queue (FIFO) |
> | -------------- | ------------ | ------------ |
> | Add            | `push()`     | `offer()`    |
> | Remove         | `pop()`      | `poll()`     |
> | View next      | `peek()`     | `peek()`     |
> | Implementation | `ArrayDeque` | `ArrayDeque` |
>
> **使用 LinkedList 实现 Deque**
>
> 因为 `LinkedList` 也实现了 `Deque`，Valid Parentheses 的代码可以这样写：
>
> ```
> Deque<Character> stack = new LinkedList<>();
> ```
>
> 其他代码完全不需要改变。
>
> Java 还有一个专门叫 `Stack` 的 Class：
>
> ```
> Stack<Character> stack = new Stack<>();
> ```
>
> 它继承自你学过的 `Vector`，属于比较旧的 Java API。现代 Java 通常推荐使用 `ArrayDeque` 实现 Stack。

Time and Space Complexity

设 `n = s.length()`。

| Complexity | Result | Reason                                             |
| ---------- | ------ | -------------------------------------------------- |
| Time       | O(n)   | 最多遍历 `n` 个 Characters，每次 Stack 操作是 O(1) |
| Space      | O(n)   | 最坏情况下所有 Characters 都是 Opening Brackets    |

核心总结： 遇到 Opening Bracket 就 `push()`；遇到 Closing Bracket 就检查并 `pop()`；最后确认 `stack.isEmpty()`。这就是 Valid Parentheses 最重要的解题思路。

---

## 10. Min Stack

### 10.1 Question

**LeetCode 155**

Problem Description

这道题主要考察 Stack（栈） 和如何利用额外的空间，让我们能够在 O(1) time 内找到 Stack 中的最小值。

设计一个 `MinStack` class，支持以下 4 个操作：

| Method          | 功能                        |
| --------------- | --------------------------- |
| `push(int val)` | 把元素放入 Stack            |
| `pop()`         | 删除 Stack 顶部元素         |
| `top()`         | 返回 Stack 顶部元素         |
| `getMin()`      | 返回当前 Stack 中最小的元素 |

重点：所有操作都必须在 O(1) time 内完成。

Examples

```
MinStack minStack = new MinStack();

minStack.push(-2);
minStack.push(0);
minStack.push(-3);

minStack.getMin(); // -3

minStack.pop();

minStack.top();    // 0
minStack.getMin(); // -2
```

### 10.2 Idea

为什么普通 Stack 不够？

假设我们有以下 Stack：

![Screenshot 2026-11-21 at 12.14.55 AM](<./assets/screenshot-2026-11-21-at-12-14-55-am-f60d42cac6ae.png>)

普通 Stack 能够直接访问 Top，但不能直接知道最小值。

如果我们每次调用 `getMin()` 时，都遍历整个 Stack 寻找最小值：

- `getMin()` → O(n)
- 题目要求 → O(1)

所以不能使用这种方法。

保存一个 `min` variable

例如：

```
int min = Integer.MAX_VALUE;
```

每次 `push()` 时更新 `min`，似乎可以解决问题。

但是，如果最小值被 `pop()` 删除呢？

```
push(5)   → min = 5
push(3)   → min = 3
push(1)   → min = 1

pop()     → 删除 1

现在 min 应该恢复成 3！
```

问题是：我们不知道之前的最小值是多少。

这就是这道题的关键。

Two Stacks

我们可以使用两个 Stack：

1. `stack`：存储实际元素。
2. `minStack`：存储每个位置对应的最小值。

核心思想：每当我们 `push()` 一个元素，也在 `minStack` 中保存当前的最小值。

### 10.3 Solution

Java

```java
import java.util.ArrayDeque;
import java.util.Deque;

class MinStack {

    private Deque<Integer> stack;
    private Deque<Integer> minStack;

    public MinStack() {
        stack = new ArrayDeque<>();
        minStack = new ArrayDeque<>();
    }

    public void push(int val) {
        stack.push(val);

        if (minStack.isEmpty()) {
            minStack.push(val);
        } else {
            int min = Math.min(val, minStack.peek());
            minStack.push(min);
        }
    }

    public void pop() {
        stack.pop();
        minStack.pop();
    }

    public int top() {
        return stack.peek();
    }

    public int getMin() {
        return minStack.peek();
    }
}
```

`push()` Walkthrough

```
int min = Math.min(val, minStack.peek());
minStack.push(min);
```

假设：

```
stack:     [5, 3, 7]
minStack:  [5, 3, 3]
```

现在执行：

```
push(4);
```

那么：

```
Math.min(4, 3); // 3
```

所以变成：

```
stack:     [5, 3, 7, 4]
minStack:  [5, 3, 3, 3]
```

即使新加入的元素是 `4`，我们还是保存 `3`，因为目前最小值仍然是 `3`。

而 `getMin()` 只需执行：

```
return minStack.peek();
```

不需要遍历。

Time and Space Complexity

| Operation  | Time Complexity |
| ---------- | --------------- |
| `push()`   | O(1)            |
| `pop()`    | O(1)            |
| `top()`    | O(1)            |
| `getMin()` | O(1)            |

Space Complexity: O(n)

因为使用两个 Stack，每个 Stack 最多存储 n 个元素。

Summary

这道题真正想让你学到的是：

利用额外的 Data Structure，保存过去的信息，避免每次重新计算。

普通 Stack 只能知道最顶部的元素；通过增加 `minStack`，我们也能在 O(1) 内知道当前的最小值。

最关键的是：`minStack` 会随着 `stack` 一起 `push()` 和 `pop()`，所以当最小值被删除时，之前的最小值可以自动恢复。

这种做法也可以理解为一种 Space-Time Tradeoff：使用 O(n) 的额外空间，换取 O(1) 的查询时间。

---

## 11. Evaluate Reverse Polish Notation

### 11.1 Question

Problem Description

给你一个 String array `tokens`，每个 token 是数字或 Operator。计算这个 Reverse Polish Notation (RPN) 表达式并返回结果。整数除法向 0 截断。

什么是 Reverse Polish Notation (RPN)？

我们平时写的数学表达式称为 **Infix Notation（中缀表达式）**。

例如：

```
2 + 3
```

Operator `+` 放在两个数字的中间。

但在 **Reverse Polish Notation（逆波兰表达式）** 中，Operator 放在两个数字的后面。

```
2 3 +
```

它的意思仍然是：

```
2 + 3 = 5
```

看几个例子：

| Infix Notation | Reverse Polish Notation |
| -------------- | ----------------------- |
| `2 + 3`        | `2 3 +`                 |
| `5 - 2`        | `5 2 -`                 |
| `4 * 3`        | `4 3 *`                 |
| `(2 + 3) * 4`  | `2 3 + 4 *`             |
| `2 + (3 * 4)`  | `2 3 4 * +`             |

注意最后两个例子。

RPN 不需要括号，因为 **Operator 的位置已经决定了运算顺序**。

### 11.2 Idea

这道题主要考察 **Stack（栈）**。它的核心思想其实很简单：

**遇到数字就放进 Stack，遇到 Operator 就从 Stack 取出两个数字进行计算，再把结果放回 Stack。**

我们从基本概念开始。

如何使用 Stack 解决？

我们使用 `Stack<Integer>` 来存储数字。

遍历 `tokens` 中的每个 String：

1. 如果是数字，将它 `push()` 进入 Stack。
2. 如果是 Operator，从 Stack `pop()` 两个数字。
3. 根据 Operator 计算结果。
4. 把计算结果重新 `push()` 进入 Stack。

遍历结束后，Stack 中唯一剩下的数字就是答案。

### 11.3 Solution

Java

```java
class Solution {
    public int evalRPN(String[] tokens) {
        Stack<Integer> stack = new Stack<>();

        for (String token : tokens) {
            switch (token) {
                case "+":
                    int b = stack.pop();
                    int a = stack.pop();
                    stack.push(a + b);
                    break;

                case "-":
                    b = stack.pop();
                    a = stack.pop();
                    stack.push(a - b);
                    break;

                case "*":
                    b = stack.pop();
                    a = stack.pop();
                    stack.push(a * b);
                    break;

                case "/":
                    b = stack.pop();
                    a = stack.pop();
                    stack.push(a / b);
                    break;

                default:
                    stack.push(Integer.parseInt(token));
            }
        }

        return stack.pop();
    }
}
```

这里的 `Integer.parseInt(token)` 是把 String 转换成 Integer。

例如：

```
Integer.parseInt("123");  // 123
Integer.parseInt("-11");  // -11
```

因此即使 token 是负数，也可以正常处理。

为什么 Pop 的顺序非常重要？

这是这道题最容易犯错的地方。

假设：

```
tokens = ["10", "3", "-"];
```

我们先：

```
stack.push(10);
stack.push(3);
```

Stack：

**3** ← Top

**10** ← Bottom

当遇到 `-` 时：

```
int b = stack.pop(); // 3
int a = stack.pop(); // 10

stack.push(a - b);   // 10 - 3 = 7
```

**第一次** `pop()` **得到的是右边的 Operand，第二次** `pop()` **得到的是左边的 Operand。**

因为 Stack 是 **LIFO (Last In, First Out)**。

对于 `+` 和 `*`，交换顺序不影响结果。

但对于 `-` 和 `/`，交换顺序会导致答案错误。

例如：

```
10 - 3 = 7
3 - 10 = -7
```

Division 为什么说 Truncates Toward Zero？

题目要求：

> The division between two integers always truncates toward zero.

意思是整数相除时，直接去掉小数部分，结果向 `0` 靠近。

例如：

| Expression | Result |
| ---------- | ------ |
| `7 / 2`    | `3`    |
| `-7 / 2`   | `-3`   |
| `7 / -2`   | `-3`   |
| `-7 / -2`  | `3`    |

在 Java 中：

```
int a = -7;
int b = 2;

System.out.println(a / b); // -3
```

因此直接使用 Java 的整数除法 `/` 就满足题目的要求。

Time and Space Complexity

假设 `n` 是 `tokens.length`。

| Complexity | Result   | Explanation                    |
| ---------- | -------- | ------------------------------ |
| Time       | **O(n)** | 每个 token 只处理一次          |
| Space      | **O(n)** | Stack 最多需要存储 O(n) 个数字 |

总结

这道题是典型的 Stack 应用。

你只需要记住：

- **Number → Push**
- **Operator → Pop twice → Calculate → Push result**
- **End → Return remaining value**

特别注意 `a` 和 `b` 的顺序：

```
int b = stack.pop(); // Right operand
int a = stack.pop(); // Left operand
```

还有一个值得理解的地方：为什么 RPN 特别适合使用 Stack？

因为 **每个 Operator 都直接作用于它前面最近的两个尚未被运算消耗的值**。Stack 的 LIFO 特性刚好符合这个需求，所以不需要处理括号或 Operator Precedence（运算优先级）。

---

## 12. Daily Temperatures

### 12.1 Question

Problem Description

给你一个 `temperatures` array，每个元素代表当天的温度。

你需要返回一个 `answer` array，其中：

- `answer[i]` 表示从第 `i` 天开始，需要等待多少天，才会遇到**比当天更高的温度**。
- 如果未来没有更高温度，就返回 `0`。

例如：

```
int[] temperatures = {73, 74, 75, 71, 69, 72, 76, 73};
```

![Screenshot 2026-11-22 at 11.25.21 PM](<./assets/screenshot-2026-11-22-at-11-25-21-pm-fb62af893869.png>)

例如：

- Day 0：73° → Day 1 是 74°，等待 `1` 天。
- Day 2：75° → Day 6 才出现 76°，等待 `6 - 2 = 4` 天。
- Day 3：71° → Day 5 是 72°，等待 `5 - 3 = 2` 天。
- Day 6：76° → 后面没有更高温度，返回 `0`。

最终答案：

```
[1, 1, 4, 2, 1, 1, 0, 0]
```

### 12.2 Idea

这道 **LeetCode 739. Daily Temperatures** 是一道经典的 **Monotonic Stack（单调栈）** 题目。

它和你之前做的 `Valid Parentheses`、`Min Stack` 一样会使用 Stack，但这次我们会用 Stack 来找出 **下一个温度更高的日子**。

最简单的解法：Brute Force

最容易理解的方法就是使用两个 `for` loops。

对于每一天，往后寻找第一个更高温度。

这种方法正确，但是 Time Complexity 是 **O(n²)**，因为每一天可能都需要检查之后的很多天。

我们可以使用 Stack 优化到 **O(n)**。

最佳解法：Monotonic Stack

什么是 Monotonic Stack？

Monotonic Stack 并不是 Java 的新 Data Structure，而是**使用普通 Stack，并且让里面的元素保持某种顺序**的一种技巧。

例如：

- Monotonic Increasing Stack：元素从底到顶保持递增顺序。
- Monotonic Decreasing Stack：元素从底到顶保持递减顺序。

这道题使用的是 **Monotonic Decreasing Stack（单调递减栈）**，温度从 Stack 底部到顶部保持非递增顺序。

**关键：Stack 存储的是** `index`**，不是温度本身。**

为什么？因为我们不仅需要比较温度，还需要计算等待天数：

```
answer[previousDay] = currentDay - previousDay;
```

### 12.3 Solution

Brute Force — Java

```java
class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int n = temperatures.length;
        int[] answer = new int[n];

        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (temperatures[j] > temperatures[i]) {
                    answer[i] = j - i;
                    break;
                }
            }
        }

        return answer;
    }
}
```

Monotonic Stack — Java

```java
class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int n = temperatures.length;
        int[] answer = new int[n];

        Deque<Integer> stack = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {

            while (!stack.isEmpty() &&
                   temperatures[i] > temperatures[stack.peek()]) {

                int previousDay = stack.pop();
                answer[previousDay] = i - previousDay;
            }

            stack.push(i);
        }

        return answer;
    }
}
```

这里使用你之前学过的 `Deque` 和 `ArrayDeque` 来实现 Stack。

- `stack.push(i)`：把当天的 index 放进 Stack。
- `stack.peek()`：查看 Stack 顶部的 index。
- `stack.pop()`：取出并删除 Stack 顶部的 index。

为什么这个解法是 O(n)？

你可能会想：

> 这里有一个 `for` loop，里面又有一个 `while` loop，不应该是 O(n²) 吗？

不一定。

因为每一个 index：

- 最多被 `push()` 一次。
- 最多被 `pop()` 一次。

即使 `while` loop 在某一天执行多次，所有日期加起来最多也只有 `n` 次 pop。

因此：

| Complexity | 结果     | 原因                             |
| ---------- | -------- | -------------------------------- |
| Time       | **O(n)** | 每个 index 最多 push 和 pop 一次 |
| Space      | **O(n)** | Stack 最多存储 n 个 index        |

记住这道题的核心

**Monotonic Stack 的作用，就是保存那些还没有找到答案的日期。**

当遇到新的温度时：

- 比 Stack 顶部的温度高 → 找到答案，pop 并计算等待天数。
- 不比 Stack 顶部的温度高 → 暂时无法解决，push 当前 index。
- 遍历结束仍在 Stack 中 → 没有未来更高温度，`answer` 保持 `0`。

尤其记住这个条件：

```
while (!stack.isEmpty() &&
       temperatures[i] > temperatures[stack.peek()])
```

这里的意思是：**只要今天的温度比 Stack 顶部代表的那一天更高，就不断解决之前等待的日期。**

这就是 Monotonic Stack 在这道题的核心思想。

---

## 13. Car Fleet

### 13.1 Question

**LeetCode 853**

假设有一条公路，5 辆车都朝着同一个终点行驶。

- `target`：终点的位置。
- `position[i]`：第 `i` 辆车的起始位置。
- `speed[i]`：第 `i` 辆车的速度。

题目有两个重要规则：

1. **汽车不能超车。** 如果后面的快车追上前面的慢车，它必须减速，跟着前面的车一起行驶。
2. **追上后形成 Car Fleet。** 多辆车组成一个车队，整个车队以最慢的车速前进。

我们的任务是计算：最终有多少个 Car Fleet 到达终点？

Example 1

```
target = 12;

position = [10, 8, 0, 5, 3];
speed    = [ 2, 4, 1, 1, 3];
```

先按照 `position` 从小到大排序，方便理解车辆的排列。

![Screenshot 2026-11-23 at 11.34.21 PM](<./assets/screenshot-2026-11-23-at-11-34-21-pm-e636e1b71384.png>)

第一步：计算每辆车到达终点所需的时间

公式：

\[ Time = \frac{target-position}{speed} \]

| Position | Speed | Time              |
| -------- | ----- | ----------------- |
| 10       | 2     | (12 − 10) / 2 = 1 |
| 8        | 4     | (12 − 8) / 4 = 1  |
| 5        | 1     | (12 − 5) / 1 = 7  |
| 3        | 3     | (12 − 3) / 3 = 3  |
| 0        | 1     | (12 − 0) / 1 = 12 |

注意，这些时间是假设每辆车都不受其他汽车影响时计算出来的。

第二步：判断哪些车会形成 Fleet

Fleet 1

**Position 10 和 8**

前面的车需要 1 小时，后面的车也需要 1 小时。两辆车恰好在终点相遇，因此形成一个 Fleet。

Fleet 2

**Position 5 和 3**

前面的车需要 7 小时，后面的车只需要 3 小时。

后面的车更快，因此会在终点之前追上前面的车，形成 Fleet。之后两辆车以 speed = 1 行驶。

Fleet 3

**Position 0**

需要 12 小时才能到达终点，无法追上前面的 Fleet，因此单独形成一个 Fleet。

所以答案是：

```
Output: 3
```

### 13.2 Idea

这道题是 **Stack + Sorting** 的经典题目。虽然属于 Stack 类型，但实际上只用一个变量就能解决。

核心思路是：**按照汽车距离终点的远近排序，再判断后面的车能不能追上前面的车。**

解题思路：Sorting + Stack

最重要的技巧是：

**从最接近终点的汽车开始，往后检查。**

为什么？

因为只有后面的车可能追上前面的车，而前面的车不可能倒退去追后面的车。

因此，我们先按照 `position` 从大到小排序。

排序之后：

```
Position: 10   8   5   3   0
Time:      1   1   7   3  12
```

接下来判断：

- 如果后面的车 `time <=` 前面 Fleet 的到达时间，说明它能够追上前面的 Fleet。
- 如果后面的车 `time >` 前面 Fleet 的到达时间，说明它追不上，必须创建一个新 Fleet。

### 13.3 Solution

Java — Sorting + 一个变量

先看最容易理解的版本：**Sorting + 一个变量**。

```java
import java.util.Arrays;

class Solution {
    public int carFleet(int target, int[] position, int[] speed) {
        int n = position.length;

        // cars[i][0] = position
        // cars[i][1] = speed
        int[][] cars = new int[n][2];

        for (int i = 0; i < n; i++) {
            cars[i][0] = position[i];
            cars[i][1] = speed[i];
        }

        // Sort by position in descending order
        Arrays.sort(cars, (a, b) ->
            Integer.compare(b[0], a[0])
        );

        int fleets = 0;
        double maxTime = 0;

        for (int[] car : cars) {
            double time = (double) (target - car[0]) / car[1];

            if (time > maxTime) {
                fleets++;
                maxTime = time;
            }
        }

        return fleets;
    }
}
```

解释关键代码

**1. 为什么要创建** `int[][] cars`**？**

因为 `position[i]` 和 `speed[i]` 代表同一辆车。

我们必须把它们放在一起排序，否则会出现 Position 和 Speed 不匹配的问题。

```
cars = {
    {10, 2},
    { 8, 4},
    { 0, 1},
    { 5, 1},
    { 3, 3}
};
```

**2. 为什么排序要使用** `b[0]` **和** `a[0]`**？**

```
Arrays.sort(cars, (a, b) ->
    Integer.compare(b[0], a[0])
);
```

因为 `a[0]` 和 `b[0]` 是汽车的 Position。比较 `b[0]` 和 `a[0]` 可以按照 Position 降序排列。

`Integer.compare(b[0], a[0])` 和 `b[0] - a[0]` 通常效果一样，但 `Integer.compare()` **更安全**。

**Integer Overflow**

例如：

```
int a = Integer.MIN_VALUE;
int b = Integer.MAX_VALUE;

System.out.println(b - a);                // -1 (Overflow!)
System.out.println(Integer.compare(b,a)); // 1
```

数学上 `b - a` 应该是正数，但因为超过 `int` 的范围，发生 Overflow，导致结果错误。

所以在实际开发中，推荐：

```
// Ascending Order
Arrays.sort(cars, (a, b) -> Integer.compare(a[0], b[0]));

// Descending Order
Arrays.sort(cars, (a, b) -> Integer.compare(b[0], a[0]));
```

**3. 为什么** `time > maxTime` **才增加 Fleet？**

```
if (time > maxTime) {
    fleets++;
    maxTime = time;
}
```

这里的 `maxTime` 代表目前前方 Fleet 中最大的到达时间。

如果当前汽车的 `time <= maxTime`，说明当前汽车可以在终点前或终点处追上前面的 Fleet，不需要新建 Fleet。

相反，`time > maxTime` 说明它到达得更晚，无法追上，因此 `fleets++`。

注意必须使用 `double`，避免 Java 的整数除法截断小数。

Java — Stack 版本

这道题在 LeetCode 被归类为 Stack，因为我们也可以用 Stack 保存每个 Fleet 的到达时间。

```java
import java.util.*;

class Solution {
    public int carFleet(int target, int[] position, int[] speed) {
        int n = position.length;
        int[][] cars = new int[n][2];

        for (int i = 0; i < n; i++) {
            cars[i][0] = position[i];
            cars[i][1] = speed[i];
        }

        Arrays.sort(cars, (a, b) ->
            Integer.compare(b[0], a[0])
        );

        Deque<Double> stack = new ArrayDeque<>();

        for (int[] car : cars) {
            double time = (double) (target - car[0]) / car[1];

            if (stack.isEmpty() || time > stack.peek()) {
                stack.push(time);
            }
        }

        return stack.size();
    }
}
```

这里：

- `stack.peek()`：取得最靠后的已形成 Fleet 的到达时间。
- `stack.push(time)`：创建新的 Fleet，并存入它的到达时间。
- 不符合条件就不 Push，表示当前汽车加入前面的 Fleet。

因为 Stack 里的 Fleet 到达时间严格递增，实际上只需要保存最新的 `maxTime`，所以前一个版本更节省空间。

Time and Space Complexity

|             | 使用变量   | 使用 Stack |
| ----------- | ---------- | ---------- |
| Time        | O(n log n) | O(n log n) |
| Extra Space | O(n)       | O(n)       |

两个版本都需要 `int[][] cars`，所以总额外空间都是 O(n)。排序耗时 O(n log n)，遍历耗时 O(n)。

总结

记住这个解题模式：

**Sort by Position (Descending) → Calculate Time → Compare Time**

关键规则是：

\[ \boxed{ \begin{aligned} time \le maxTime &\Rightarrow \text{Join existing Fleet}\\ time > maxTime &\Rightarrow \text{Create new Fleet} \end{aligned} } \]

这道题最重要的不是 Stack 本身，而是理解：**后面的快车如果能追上前面的慢车，它最终会受到前车的速度限制。** 因此只需要比较它们到达终点所需的时间，就能知道是否会形成同一个 Fleet。

---

## 14. Valid Palindrome

### 14.1 Question

**Palindrome（回文）** 是指一个 String 从左往右读和从右往左读都是一样的。

例如：

- `"madam"` → `true`
- `"racecar"` → `true`
- `"hello"` → `false`
- `"12321"` → `true`

但是这道题有两个额外的规则：

- 忽略大小写（Uppercase 和 Lowercase 视为相同）。
- 忽略所有 Non-alphanumeric Characters，即只保留字母和数字。

例如：

```
String s = "A man, a plan, a canal: Panama";
```

经过处理后：

```
amanaplanacanalpanama
```

从左往右读和从右往左读完全一样，因此返回 `true`。

### 14.2 Idea

Two Pointers

这道题最适合使用 **Two Pointers**。

我们不需要创建一个新的 String 来存储处理后的结果，而是直接使用两个 Pointer：

- `left`：从 String 的开头向右移动。
- `right`：从 String 的末尾向左移动。

遇到 Non-alphanumeric Character 就跳过，否则转换成 Lowercase 后进行比较。

### 14.3 Solution

Java

```java
class Solution {
    public boolean isPalindrome(String s) {
        int left = 0;
        int right = s.length() - 1;

        while (left < right) {

            if (!Character.isLetterOrDigit(s.charAt(left))) {
                left++;
                continue;
            }

            if (!Character.isLetterOrDigit(s.charAt(right))) {
                right--;
                continue;
            }

            if (Character.toLowerCase(s.charAt(left)) !=
                Character.toLowerCase(s.charAt(right))) {
                return false;
            }

            left++;
            right--;
        }

        return true;
    }
}
```

Code Explanation

Step 1：初始化 Two Pointers

```
int left = 0;
int right = s.length() - 1;
```

分别指向 String 的第一个和最后一个 Character。

Step 2：跳过 Non-alphanumeric Characters

```
if (!Character.isLetterOrDigit(s.charAt(left))) {
    left++;
    continue;
}
```

`Character.isLetterOrDigit()` 是 Java `Character` class 提供的 Static Method，用于判断一个 `char` 是否为字母或数字。

| Expression                       | Result  |
| -------------------------------- | ------- |
| `Character.isLetterOrDigit('a')` | `true`  |
| `Character.isLetterOrDigit('A')` | `true`  |
| `Character.isLetterOrDigit('5')` | `true`  |
| `Character.isLetterOrDigit(',')` | `false` |
| `Character.isLetterOrDigit(' ')` | `false` |

如果不是字母或数字，就移动 Pointer，并通过 `continue` 进入下一次 Loop。

`right` 也是同样的处理方式，只是移动方向相反。

Step 3：忽略大小写进行比较

```
if (Character.toLowerCase(s.charAt(left)) !=
    Character.toLowerCase(s.charAt(right))) {
    return false;
}
```

`Character.toLowerCase()` 用于将 Character 转换成 Lowercase。

```
Character.toLowerCase('A'); // 'a'
Character.toLowerCase('a'); // 'a'
Character.toLowerCase('5'); // '5'
```

只要发现一对 Character 不相同，就可以直接返回 `false`。

Step 4：两个 Pointer 向中间移动

```
left++;
right--;
```

如果两个 Character 相同，就继续比较下一对 Character。

当 `left >= right` 时，代表所有需要比较的 Character 都已经比较完毕，因此返回 `true`。

Time and Space Complexity

| Complexity       | Result | 原因                                               |
| ---------------- | ------ | -------------------------------------------------- |
| Time Complexity  | O(n)   | 每个 Character 最多被检查常数次                    |
| Space Complexity | O(1)   | 不需要额外的 Array 或 String，只使用固定数量的变量 |

为什么使用 Two Pointers？

其实也可以先清理 String，再使用 `StringBuilder.reverse()`：

```
public boolean isPalindrome(String s) {
    String cleaned = s.replaceAll("[^a-zA-Z0-9]", "")
                      .toLowerCase();

    String reversed = new StringBuilder(cleaned)
                      .reverse()
                      .toString();

    return cleaned.equals(reversed);
}
```

但是两种 Solution 存在以下区别：

|                  | Two Pointers | StringBuilder            |
| ---------------- | ------------ | ------------------------ |
| Time Complexity  | O(n)         | O(n)                     |
| Space Complexity | O(1)         | O(n)                     |
| 创建新的 String  | 不需要       | 需要                     |
| 提前结束比较     | 可以         | 不可以提前结束清理和反转 |

**推荐掌握 Two Pointers Solution。** 这也是一种常见的 Algorithm Pattern，尤其适合需要从 Array 或 String 的两端向中间进行比较的问题。

---

## 15. Two Sum II - Input Array Is Sorted

### 15.1 Question

这道题要求你在一个已经排序的 array `numbers` 中，找出两个数字，使它们的总和等于 `target`，并返回这两个数字的 index。

不过，这道题有几个特别的条件：

- Array 已经按照 **non-decreasing order** 排序，也就是从小到大排列，允许重复数字。
- 返回的 index 必须是 **1-indexed**，而不是 Java 默认的 0-indexed。
- 保证只有一个正确答案。
- 不能重复使用同一个 element。
- 必须使用 **O(1) Space Complexity**，也就是 constant extra space。

例如：

![Screenshot 2026-11-26 at 12.06.32 AM](<./assets/screenshot-2026-11-26-at-12-06-32-am-772261c8908a.png>)

注意，虽然 `2` 和 `7` 在 Java 中的 index 是 `0` 和 `1`，但题目要求 1-indexed，所以返回 `[1, 2]`。

### 15.2 Idea

与普通 Two Sum 的区别

| 特点             | Two Sum (1)  | Two Sum II (167) |
| ---------------- | ------------ | ---------------- |
| Array 是否已排序 | 不保证       | 已排序           |
| 返回 index       | 0-indexed    | 1-indexed        |
| Space 限制       | 没有特别要求 | O(1)             |
| 最常用 Algorithm | HashMap      | Two Pointers     |
| Time Complexity  | O(n)         | O(n)             |
| Space Complexity | O(n)         | O(1)             |

之前普通的 Two Sum，我们可以使用 `HashMap` 存储已经遍历过的数字以及它们的 index，然后寻找 `target - numbers[i]`。

但是这道题要求 O(1) extra space，因此不能使用需要 O(n) space 的 `HashMap`。

好消息是，**由于 Array 已经排序，我们可以利用 Two Pointers Algorithm 来解决问题。**

Two Pointers Algorithm

首先创建两个 pointer：

```
int left = 0;
int right = numbers.length - 1;
```

`left` 指向最小的数字，`right` 指向最大的数字。

然后计算：

```
int sum = numbers[left] + numbers[right];
```

根据 `sum` 决定如何移动 pointer：

| 条件            | 操作      | 原因           |
| --------------- | --------- | -------------- |
| `sum == target` | 返回答案  | 找到正确组合   |
| `sum < target`  | `left++`  | 需要更大的数字 |
| `sum > target`  | `right--` | 需要更小的数字 |

因为 Array 已经排序，所以向右移动 `left` 可以增大（或保持）`sum`，向左移动 `right` 可以减小（或保持）`sum`。

### 15.3 Solution

Java

```java
class Solution {
    public int[] twoSum(int[] numbers, int target) {
        int left = 0;
        int right = numbers.length - 1;

        while (left < right) {
            int sum = numbers[left] + numbers[right];

            if (sum == target) {
                return new int[]{left + 1, right + 1};
            } else if (sum < target) {
                left++;
            } else {
                right--;
            }
        }

        return new int[]{};
    }
}
```

有三个地方需要注意。

**为什么使用** `while (left < right)`**？**

因为题目不允许使用同一个 element 两次。如果 `left == right`，两个 pointer 就指向同一个 element。

**为什么返回** `left + 1` **和** `right + 1`**？**

因为 Java 使用 0-indexed，而题目要求返回 1-indexed。

**为什么最后需要** `return new int[]{}`**？**

因为 Java 要求这个 method 在所有正常结束的 execution path 中返回一个 `int[]`。不过题目已经保证一定有一个正确答案，所以实际上不会执行到这一行。

为什么 Two Pointers 不会错过答案？

假设：

```
numbers = [2, 3, 4, 7, 9];
target = 7;
```

一开始：

```
left = 0;
right = 4;

sum = 2 + 9; // 11
```

因为 `2` 已经是最小的数字，而 `2 + 9` 都超过了 `target`，所以 `9` 与任何其他数字相加也一定会超过 `target`。

因此，我们可以安全地排除 `9`，执行 `right--`。

同样地，如果 `sum < target`，说明当前 `left` 指向的数字即使与当前最大的数字相加也不够大，因此可以安全地排除它，执行 `left++`。

这就是为什么 **Array 已经排序** 是这个 Algorithm 的关键条件。

Complexity Analysis

| Complexity       | 结果 | 原因                                                  |
| ---------------- | ---- | ----------------------------------------------------- |
| Time Complexity  | O(n) | 每次 iteration 至少移动一个 pointer                   |
| Space Complexity | O(1) | 只使用 `left`、`right` 和 `sum` 等固定数量的 variable |

![Screenshot 2026-11-26 at 12.11.03 AM](<./assets/screenshot-2026-11-26-at-12-11-03-am-e9e88311c973.png>)

---

## 16. 3Sum

### 16.1 Question

[LeetCode 15. 3Sum](https://leetcode.com/problems/3sum/?utm_source=chatgpt.com) 要求我们从一个 `int[] nums` 中，找出所有相加等于 `0` 的三个数字组合（Triplet）。

需要满足三个条件：

- 三个数字的 index 必须不同，不能重复使用同一个 element。
- 三个数字相加必须等于 `0`。
- 最终结果不能包含重复的 Triplet。

例如：

```
int[] nums = {-1, 0, 1, 2, -1, -4};
```

我们可以找到：

| Triplet     | Sum  |
| ----------- | ---- |
| [-1, 0, 1]  | 0    |
| [0, 1, -1]  | 0    |
| [-1, 2, -1] | 0    |

虽然前两个 Triplet 使用了不同的 index，但是它们包含相同的三个数字，因此属于重复的 Triplet。

最终返回：

```
[[-1, -1, 2], [-1, 0, 1]]
```

### 16.2 Idea

Sorting + Two Pointers

这道题可以看成 **Two Sum II 的进阶版本**。

Two Sum II 是寻找：

```
a + b = target
```

而 3Sum 是寻找：

```
a + b + c = 0
```

如果我们先固定 `a`，那么问题就变成：

```
b + c = -a
```

也就是在剩余的数字中解决一个 Two Sum 问题。

Sort Array

首先使用：

```
Arrays.sort(nums);
```

Sorting 有两个目的：让我们能够使用 Two Pointers，以及更容易跳过重复的数字。

固定第一个数字

使用 `for` loop 遍历 Array，通过 `i` 固定第一个数字。

```
for (int i = 0; i < nums.length - 2; i++) {
    int left = i + 1;
    int right = nums.length - 1;
}
```

- `i`：第一个数字。
- `left`：第二个数字，从 `i + 1` 开始。
- `right`：第三个数字，从 Array 最右边开始。

移动 Two Pointers

计算三个数字的 Sum：

```
int sum = nums[i] + nums[left] + nums[right];
```

由于 Array 已经按照从小到大排序：

| Condition  | Action                     | 原因                     |
| ---------- | -------------------------- | ------------------------ |
| `sum < 0`  | `left++`                   | Sum 太小，需要更大的数字 |
| `sum > 0`  | `right--`                  | Sum 太大，需要更小的数字 |
| `sum == 0` | 保存结果，移动两个 Pointer | 找到了一个有效的 Triplet |

### 16.3 Solution

Java

```java
class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();

        Arrays.sort(nums);

        for (int i = 0; i < nums.length - 2; i++) {

            // Skip duplicate first number
            if (i > 0 && nums[i] == nums[i - 1]) {
                continue;
            }

            int left = i + 1;
            int right = nums.length - 1;

            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];

                if (sum < 0) {
                    left++;
                } else if (sum > 0) {
                    right--;
                } else {
                    result.add(Arrays.asList(
                        nums[i], nums[left], nums[right]
                    ));

                    left++;
                    right--;

                    // Skip duplicate second number
                    while (left < right &&
                           nums[left] == nums[left - 1]) {
                        left++;
                    }

                    // Skip duplicate third number
                    while (left < right &&
                           nums[right] == nums[right + 1]) {
                        right--;
                    }
                }
            }
        }

        return result;
    }
}
```

Code Explanation

为什么是 `nums.length - 2`？

```
for (int i = 0; i < nums.length - 2; i++)
```

因为我们需要三个数字，所以 `i` 后面必须至少还有两个 element。

![Screenshot 2026-11-27 at 12.21.45 AM](<./assets/screenshot-2026-11-27-at-12-21-45-am-06c735a27dbc.png>)

i 最远只能到达 index 3

如果 `i = 4`，后面就只剩下一个数字，无法组成 Triplet。

为什么需要跳过重复的 `i`？

```
if (i > 0 && nums[i] == nums[i - 1]) {
    continue;
}
```

假设 Array 为：

```
[-4, -1, -1, 0, 1, 2]
```

当 `i = 1` 时，我们已经找到了：

```
[-1, -1, 2]
[-1, 0, 1]
```

当 `i = 2` 时，第一个数字仍然是 `-1`，再次寻找就可能产生已经存在的 Triplet。

因此直接使用 `continue` 跳过本轮 iteration。

注意：这并不是说 Triplet 内不能出现相同的数字，而是说不能产生重复的 Triplet。`[-1, -1, 2]` 本身是合法的。

为什么找到结果后，两个 Pointer 都需要移动？

```
result.add(Arrays.asList(
    nums[i], nums[left], nums[right]
));

left++;
right--;
```

因为当 `sum == 0` 时，由于 Array 已经排序，固定 `left` 或 `right` 中的任何一个 Pointer，都不可能找到新的、不重复的有效 Triplet。

假设已经找到一个有效的 Triplet：

![Screenshot 2026-11-27 at 12.30.34 AM](<./assets/screenshot-2026-11-27-at-12-30-34-am-50dbab90f6ea.png>)

情况一：固定 `left`，只移动 `right`

由于 Array 已经排序，`right--` 会让第三个数字变小（假设没有重复数字）。

```
-4 + 0 + 4 = 0  // Original
-4 + 0 + 2 = -2
-4 + 0 + 1 = -3
```

Sum 只会越来越小，不可能再次等于 `0`。

情况二：固定 `right`，只移动 `left`

同样，由于 Array 已经排序，`left++` 会让第二个数字变大。

```
-4 + 0 + 4 = 0  // Original
-4 + 1 + 4 = 1
-4 + 2 + 4 = 2
```

Sum 只会越来越大，不可能再次等于 `0`。

如果遇到相同的数字，即使 Sum 仍然等于 `0`，也只会产生重复的 Triplet。

因此，可以安全地同时移动两个 Pointer，而不会遗漏任何有效解。

为什么 `left` 和 `right` 也需要跳过重复数字？

考虑以下 Array：

```
[-2, 0, 0, 2, 2]
```

第一次找到 Triplet

Result: [-2, 0, 2]

执行 left++ 和 right-- 后

Result: [-2, 0, 2]（Duplicate）

虽然 Pointer 已经移动了，但是指向的数字仍然相同。

因此，我们需要：

```
while (left < right &&
       nums[left] == nums[left - 1]) {
    left++;
}

while (left < right &&
       nums[right] == nums[right + 1]) {
    right--;
}
```

使用 `while` 而不是 `if`，是因为可能连续出现多个相同的数字。

Optional Optimization

由于 Array 已经排序，我们还可以在 `for` loop 中加入：

```
if (nums[i] > 0) {
    break;
}
```

如果第一个数字已经大于 `0`，那么后面的数字一定也大于 `0`，三个数字相加不可能等于 `0`，因此不需要继续寻找。

Time and Space Complexity

| Operation                                 | Complexity |
| ----------------------------------------- | ---------- |
| Sorting                                   | O(n log n) |
| Outer `for` loop                          | O(n)       |
| Inner Two Pointers                        | O(n)       |
| **Total Time Complexity**                 | **O(n²)**  |
| Auxiliary Space（不计 Sorting 和 Result） | O(1)       |

相比于使用三个 nested `for` loops 的 Brute Force Solution，其 Time Complexity 从 O(n³) 降低到了 O(n²)。

Summary

这道题最重要的思想是：

**3Sum = Sorting + 固定一个数字 + Two Sum II + Duplicate Handling**

你不需要把它当成一个全新的 Algorithm。它本质上就是之前学过的 **Two Sum II**，只不过外面多了一层 `for` loop，并且需要额外处理重复的 Triplet。

---

## 17. Container With Most Water

### 17.1 Question

题目给你一个 Integer Array：

```
int[] height = {1, 8, 6, 2, 5, 4, 8, 3, 7};
```

每个 element 代表一条垂直线的高度，而它的 index 代表这条线的位置。

![Container With Most Water](<./assets/redrawn/container-height-input.png>)

你的任务是从这些垂直线中选择 **任意两条线**，作为 Container 的左右两面墙，让这个 Container 能够装最多的水。

注意：

- 不一定要选择相邻的两条线。
- 中间的其他线不会影响 Container 的容量。
- 水的高度取决于左右两条线中比较矮的那一条，因为水会从较矮的一边溢出。

### 17.2 Idea

How to Calculate the Amount of Water?

计算公式非常简单：

\[ Area = Width \times Height \]

其中：

```
int width = right - left;
int waterHeight = Math.min(height[left], height[right]);

int area = width * waterHeight;
```

例如，选择 `index 1` 和 `index 8`：

![Container 的面积怎么算？](<./assets/redrawn/container-width-times-height.png>)

- Width = `8 - 1 = 7`
- Height = `Math.min(8, 7) = 7`
- Area = `7 × 7 = 49`

因此，题目的答案是 `49`。

Brute Force

最容易想到的方法是使用两个 `for` loops，尝试所有可能的两条线，并记录最大的 Area。

Two Pointers

我们可以使用 Two Pointers 来避免检查不必要的组合。

首先，将两个 Pointers 放在 Array 的最左边和最右边。

```
int left = 0;
int right = height.length - 1;
```

这样一开始就拥有最大的 Width。

每一次 iteration：

1. 计算当前 Container 的 Area。
2. 更新 `maxArea`。
3. 将高度比较矮的那个 Pointer 向中间移动。
4. 重复以上步骤，直到两个 Pointers 相遇。

Why Do We Always Move the Shorter Line?

**这是整道题最重要的地方。**

假设现在：

```
height[left]  = 1;
height[right] = 7;
```

当前 Area：

\[ Area = 8 \times 1 = 8 \]

我们有两个选择。

![为什么移动较矮的一边？](<./assets/redrawn/container-move-shorter-wall.png>)

因为无论移动哪一个 Pointer，Width 都一定会减少。

所以，如果我们想获得更大的 Area，就必须尝试增加水的高度。而只有移动较矮的那条线，才有可能增加水的高度。

即使移动后遇到更矮的线也没关系，因为我们已经将之前的最大 Area 保存起来了。

如果两条线高度相同，移动任意一边都可以。

### 17.3 Solution

Brute Force — Java

```java
public int maxArea(int[] height) {
    int maxArea = 0;

    for (int i = 0; i < height.length - 1; i++) {
        for (int j = i + 1; j < height.length; j++) {

            int width = j - i;
            int h = Math.min(height[i], height[j]);
            int area = width * h;

            maxArea = Math.max(maxArea, area);
        }
    }

    return maxArea;
}
```

- Time Complexity：O(n²)
- Space Complexity：O(1)

这个方法是正确的，但是当 Array 很大时，会因为尝试太多组合而导致 Time Limit Exceeded (TLE)。

Two Pointers — Java

```java
class Solution {
    public int maxArea(int[] height) {

        int left = 0;
        int right = height.length - 1;
        int maxArea = 0;

        while (left < right) {

            int width = right - left;
            int h = Math.min(height[left], height[right]);
            int area = width * h;

            maxArea = Math.max(maxArea, area);

            if (height[left] < height[right]) {
                left++;
            } else {
                right--;
            }
        }

        return maxArea;
    }
}
```

Time & Space Complexity

|                  | Brute Force | Two Pointers |
| ---------------- | ----------- | ------------ |
| Time Complexity  | O(n²)       | **O(n)**     |
| Space Complexity | O(1)        | O(1)         |
| Nested Loop      | Yes         | No           |
| Sorting          | No          | No           |

Two Pointers 每次 iteration 都会将其中一个 Pointer 向中间移动，因此最多只需要执行 `n - 1` 次 iteration。

Key Takeaway

这道题不需要记住整个 Solution，只需要理解三个核心概念：

- **Area** = 两条线之间的距离 × 较矮的线的高度。
- **Two Pointers** 从两端开始，以获得最大的初始 Width。
- **Always move the shorter line**，因为移动较高的线只会减少 Width，却无法增加水的高度。

另外，与 Two Sum II 不同，这道题不能先使用 `Arrays.sort()`，因为原本的 index 决定了 Container 的 Width，Sorting 会破坏原本的位置关系。

---

## 18. Trapping Rain Water

### 18.1 Question

**LeetCode 42**

题目给你一个 Integer Array：

```
int[] height = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};
```

每个 element 代表一个柱子的高度，每个柱子的宽度都是 `1`。

假设下了一场足够大的雨，你需要计算这些柱子之间能够储存多少单位的雨水。

![Trapping Rain Water](<./assets/redrawn/trapping-rain-water-input.png>)

蓝色部分就是能够储存的雨水。

```
Output: 6
```

### 18.2 Idea

Core Concept

什么情况下可以储存雨水？

一个位置的左边和右边，都必须有比当前位置更高的柱子，否则雨水就会流走。

例如：

![两个较高边界才能留下水](<./assets/redrawn/rain-water-two-boundaries.png>)

如果左右柱子的高度不同呢？

假设：

```
height = {5, 1, 3};
```

![较矮的边界决定水位](<./assets/redrawn/rain-water-shorter-boundary.png>)

水位由较矮的边界决定，多余的雨水会从右边流走。

虽然左边的柱子高度是 `5`，但右边只有 `3`，所以最高水位只能达到 `3`。

```
water = Math.min(5, 3) - 1;
      = 2;
```

因此，我们得到这道题最重要的公式：

\[ \boxed{water[i]=\min(leftMax,rightMax)-height[i]} \]

- `leftMax`：当前位置及其左边最高的柱子。
- `rightMax`：当前位置及其右边最高的柱子。
- `height[i]`：当前位置的柱子高度。

Prefix Max & Suffix Max

这是最容易理解的解法。

既然每个位置都需要知道左边和右边最高的柱子，我们就提前创建两个 Array：

```
int[] leftMax = new int[n];
int[] rightMax = new int[n];
```

Step 1：计算 leftMax

从左往右遍历，记录截至当前位置最高的柱子。

```
leftMax[0] = height[0];

for (int i = 1; i < n; i++) {
    leftMax[i] = Math.max(leftMax[i - 1], height[i]);
}
```

Step 2：计算 rightMax

从右往左遍历，记录截至当前位置最高的柱子。

```
rightMax[n - 1] = height[n - 1];

for (int i = n - 2; i >= 0; i--) {
    rightMax[i] = Math.max(rightMax[i + 1], height[i]);
}
```

> 注意：
>
> 从字面上来说，`leftMax` 确实应该是当前位置左边最高的柱子，不包括自己。
>
> 但是在这道题中，我们**故意让** `leftMax` **和** `rightMax` **包含当前位置，以简化计算逻辑。**
>
> 如果不包含当前位置
>
> 假设：
>
> ```
> height = {2, 5, 3};
> ```
>
> ![出现负数时，储水量取 0](<./assets/redrawn/rain-water-negative-clamp.png>)
>
> 假设我们正在计算 `index = 1` 的储水量。
>
> ```
> leftMax = 2;
> rightMax = 3;
> height[i] = 5;
> ```
>
> 使用我们的公式：
>
> ```
> water = Math.min(2, 3) - 5;
>       = -3;
> ```
>
> 但储水量不可能是负数，因此我们需要额外处理：
>
> ```
> water = Math.max(0, Math.min(leftMax, rightMax) - height[i]);
> ```
>
> 这样才会得到正确答案 `0`。
>
> 如果包含当前位置
>
> 使用相同的例子：
>
> ```
> height = {2, 5, 3};
> ```
>
> 但是现在：
>
> ```
> leftMax = Math.max(2, 5);  // 5
> rightMax = Math.max(5, 3); // 5
> height[i] = 5;
> ```
>
> 计算储水量：
>
> ```
> water = Math.min(5, 5) - 5;
>       = 0;
> ```
>
> 直接得到正确答案，不需要额外使用 `Math.max(0, ...)`。
>
> 两种方式其实都可以
>
> |              | 不包含自己 | 包含自己 |
> | ------------ | ---------- | -------- |
> | `leftMax`    | 2          | 5        |
> | `rightMax`   | 3          | 5        |
> | 计算结果     | -3         | 0        |
> | 需要处理负数 | Yes        | No       |
>
> 而且，当当前位置真的能够储水时，两种方式的计算结果完全相同，因为当前位置的高度本来就小于左右两边最高的柱子。

Step 3：计算每个位置的储水量

![每个 index 分别算，再加总](<./assets/redrawn/rain-water-by-index.png>)

Total = 1 + 1 + 2 + 1 + 1 = **6**

例如，当 `i = 5`：

```
height[5]   = 0;
leftMax[5]  = 2;
rightMax[5] = 3;

water = Math.min(2, 3) - 0;
// 2
```

Two Pointers

其实我们不需要用两个 Array 储存所有的 `leftMax` 和 `rightMax`。

只需要使用两个 Pointer 和两个 Variable：

```
int left = 0;
int right = height.length - 1;

int leftMax = 0;
int rightMax = 0;
```

为什么 Two Pointers 可行？

回顾刚才的公式：

\[ water=\min(leftMax,rightMax)-height[i] \]

真正决定储水量的是**较小的 Max**。

假设目前：

```
leftMax  = 2;
rightMax = 5;
```

![先处理 Max 较小的一侧](<./assets/redrawn/rain-water-smaller-max.png>)

我们已经知道右边至少存在一个高度为 `5` 的柱子。

即使中间还有更高的柱子，当前 `left` 位置的水位仍然由 `leftMax = 2` 决定，因为左边只有这么高。

所以我们可以直接计算：

```
water += leftMax - height[left];
left++;
```

反过来，如果 `rightMax` 比 `leftMax` 小，就处理右边。

```
water += rightMax - height[right];
right--;
```

> Can i write like this? 
>
> ```
>         if (leftMax < rightMax) {
>             water += leftMax - height[right];
>             right++;
>         } else {
>             water += rightMax - height[left];
>             left--;
>         }
> ```
>
> 为什么不能使用** `leftMax - height[right]`**？
>
> 假设：
>
> ```
> height = {2, 1, 0, 1, 5};
> 
> left = 1;
> right = 3;
> 
> leftMax = 2;
> rightMax = 5;
> ```
>
> ![leftMax < rightMax 时，先确定 left](<./assets/redrawn/rain-water-unprocessed-right.png>)
>
> 当 `leftMax < rightMax` 时：
>
> - 对于 `left` 位置，我们确定它左边最高的柱子是 `2`，而右边至少有一个高度为 `5` 的柱子。
> - 对于 `right` 位置，我们还不能确定它左边最高的柱子是多少，因为中间尚未处理的区域可能存在更高的柱子。
>
> 例如，中间如果出现一个高度为 `4` 的柱子：
>
> ![如果中间还有一根高度 4 的柱子？](<./assets/redrawn/rain-water-interior-counterexample.png>)
>
> 此时，`right` 位置的实际储水量是：
>
> ```
> Math.min(4, 5) - 1 = 3
> ```
>
> 但按照你的写法：
>
> ```
> leftMax - height[right]
> = 2 - 1
> = 1  // Wrong!
> ```
>
> 而 `left` 位置的储水量仍然是 `1`，不受中间柱子影响。
>
> **这就是为什么我们只能先处理 Max 较小的那一侧。** 因为只有那一侧的储水量已经可以确定。

### 18.3 Solution

Prefix Max & Suffix Max — Java

```java
public int trap(int[] height) {
    int n = height.length;

    if (n == 0) return 0;

    int[] leftMax = new int[n];
    int[] rightMax = new int[n];

    // Calculate leftMax
    leftMax[0] = height[0];

    for (int i = 1; i < n; i++) {
        leftMax[i] = Math.max(leftMax[i - 1], height[i]);
    }

    // Calculate rightMax
    rightMax[n - 1] = height[n - 1];

    for (int i = n - 2; i >= 0; i--) {
        rightMax[i] = Math.max(rightMax[i + 1], height[i]);
    }

    // Calculate trapped water
    int water = 0;

    for (int i = 0; i < n; i++) {
        water += Math.min(leftMax[i], rightMax[i]) - height[i];
    }

    return water;
}
```

**Time Complexity:** O(n)

**Space Complexity:** O(n)，因为创建了两个额外的 Array。

Two Pointers — Java

```java
public int trap(int[] height) {
    int left = 0;
    int right = height.length - 1;

    int leftMax = 0;
    int rightMax = 0;
    int water = 0;

    while (left < right) {

        leftMax = Math.max(leftMax, height[left]);
        rightMax = Math.max(rightMax, height[right]);

        if (leftMax < rightMax) {
            water += leftMax - height[left];
            left++;
        } else {
            water += rightMax - height[right];
            right--;
        }
    }

    return water;
}
```

**Time Complexity:** O(n)，每次 Iteration 都会移动一个 Pointer。

**Space Complexity:** O(1)，只使用固定数量的 Variable。

Comparison

| Approach            | Time     | Space    |
| ------------------- | -------- | -------- |
| Prefix & Suffix Max | O(n)     | O(n)     |
| **Two Pointers**    | **O(n)** | **O(1)** |

建议先理解 Solution 1，再学习 Solution 2，因为 Solution 2 本质上就是 Solution 1 的 Space Optimization。

这道题虽然是 Hard，但最核心的思想只有一个：

**每个位置能够储存多少雨水，取决于左右两边最高柱子中较矮的那个，减去当前位置的高度。**

---

## 19. Best Time to Buy and Sell Stock

### 19.1 Question

**LeetCode 121**

给你一个 Array `prices`，其中 `prices[i]` 表示某只股票在第 `i` 天的价格。

你需要选择一天买入股票，然后在未来的某一天卖出股票，使获得的 Profit 最大。

规则：

- 只能买入一次、卖出一次。
- 必须先买入，再卖出。
- 不能在同一天买入和卖出。
- 如果无法获得任何 Profit，返回 `0`。

Example 1

```
prices = [7, 1, 5, 3, 6, 4]
```

<img src="./assets/redrawn/stock-buy-low-sell-later.png" alt="Best Time to Buy and Sell Stock" style="zoom:50%;" />

在 Day 2 以 `1` 买入，在 Day 5 以 `6` 卖出。

```
profit = 6 - 1 = 5
```

虽然整个 Array 的最高价格是 `7`，但它出现在最低价格 `1` 之前，所以不能以 `1` 买入，再以 `7` 卖出。

Example 2

```
prices = [7, 6, 4, 3, 1]
```

股票价格一直下降，无论在哪一天买入，未来卖出都会亏钱。

因此返回 `0`。

### 19.2 Idea

Brute Force

最直接的方法是使用 Nested Loop，尝试所有可能的买入和卖出组合，并找出最大的 Profit。

One Pass

核心思路

假设你今天要卖出股票，那么你应该在哪一天买入？

答案是：**今天之前，股票价格最低的那一天。**

因此，我们不需要使用 Nested Loop，只需要从左到右遍历 Array，同时维护两个 Variable：

| Variable    | 用途                            |
| ----------- | ------------------------------- |
| `minPrice`  | 到目前为止遇到的最低股票价格    |
| `maxProfit` | 到目前为止能够获得的最大 Profit |

每到达新的一天，就计算：

```
profit = prices[i] - minPrice;
```

然后更新 `maxProfit`。

如果发现更低的股票价格，就更新 `minPrice`，作为未来潜在的买入价格。

### 19.3 Solution

Brute Force — Java

```java
public int maxProfit(int[] prices) {
    int maxProfit = 0;

    for (int i = 0; i < prices.length; i++) {
        for (int j = i + 1; j < prices.length; j++) {
            int profit = prices[j] - prices[i];

            maxProfit = Math.max(maxProfit, profit);
        }
    }

    return maxProfit;
}
```

其中 `i` 代表买入的那一天，`j` 代表卖出的那一天。

- Time Complexity：`O(n²)`
- Space Complexity：`O(1)`

这个方法能够得到正确答案，但是效率太低，在 LeetCode 上会遇到 Time Limit Exceeded (TLE)。

One Pass — Java

```java
class Solution {
    public int maxProfit(int[] prices) {
        int minPrice = prices[0];
        int maxProfit = 0;

        for (int i = 1; i < prices.length; i++) {
            int profit = prices[i] - minPrice;

            maxProfit = Math.max(maxProfit, profit);

            minPrice = Math.min(minPrice, prices[i]);
        }

        return maxProfit;
    }
}
```

为什么这个 Algorithm 能够保证找到最大 Profit？

因为我们把每一天都当作一个潜在的卖出日，并且每次都使用这一天之前的最低价格来计算 Profit。

对于任何一个卖出日：

```
最大可能的 Profit = 当前价格 - 之前的最低价格
```

既然我们已经检查了所有可能的卖出日，并记录了其中最大的 Profit，那么最终得到的必然是整个 Array 中最大的合法 Profit。

同时，由于我们从左到右遍历 Array，`minPrice` 一定来自之前的日期，因此自然满足先买入、后卖出的条件。

Time & Space Complexity

| Complexity       | Brute Force | One Pass |
| ---------------- | ----------- | -------- |
| Time Complexity  | `O(n²)`     | `O(n)`   |
| Space Complexity | `O(1)`      | `O(1)`   |

One Pass 只需要遍历 Array 一次，也不需要额外的 Array。

这道题的 Algorithm Pattern

这道题可以归类为 **Greedy Algorithm / Running Minimum**，也可以使用 Two Pointers 的思路解决。

真正值得记住的不是代码，而是这个思考方式：

**如果当前 Element 的计算依赖于之前所有 Element 的最小值或最大值，我们可以在遍历过程中维护这个值，而不需要每次重新遍历。**

这样就有机会将 Time Complexity 从 `O(n²)` 降低至 `O(n)`。

---

## 20. Longest Substring Without Repeating Characters

### 20.1 Question

**LeetCode 3**

给定一个 String `s`，你需要找出其中**不包含任何重复 Character 的最长 Substring，并返回它的长度**。

例如：

```
String s = "abcabcbb";
```

其中符合条件的 Substring 有：

- `"abc"`：长度为 3
- `"bca"`：长度为 3
- `"cab"`：长度为 3
- `"abca"`：不符合条件，因为 `a` 重复了

因此：

```
Output: 3
```

注意，题目要求返回的是 **长度**，而不是 Substring 本身。

什么是 Substring？

Substring 是原本 String 中一段连续的 Characters。

假设：

```
String s = "abcde";
```

| 内容    | 是 Substring？ | 原因   |
| ------- | -------------- | ------ |
| `"abc"` | Yes            | 连续   |
| `"bcd"` | Yes            | 连续   |
| `"ace"` | No             | 不连续 |
| `"abd"` | No             | 不连续 |

不能跳过中间的 Character 来组成答案。

### 20.2 Idea

Sliding Window + HashSet

这道题最适合使用 **Sliding Window Algorithm**。

什么是 Sliding Window？

Sliding Window 是一种使用两个 Pointer 来维护一段连续范围的 Algorithm。

- `left`：Window 的起始位置。
- `right`：Window 的结束位置。

我们可以通过移动这两个 Pointer 来扩大或缩小 Window。

![Sliding Window 的两个边界](<./assets/redrawn/sliding-window-boundaries.png>)

Window 的长度计算方式：

```
right - left + 1
```

为什么使用 HashSet？

因为我们需要快速判断某个 Character 是否已经存在于当前 Window 中。

`HashSet` 提供以下 Operations：

| Method            | 用途                    |
| ----------------- | ----------------------- |
| `set.contains(c)` | 检查 Character 是否存在 |
| `set.add(c)`      | 添加 Character          |
| `set.remove(c)`   | 删除 Character          |

这些 Operations 平均只需要 O(1) Time Complexity。

核心思路

不断向右移动 `right`，尝试扩大 Window。

当遇到重复的 Character 时，不断向右移动 `left`，缩小 Window，直到重复的 Character 被移除。

这样就能保证 **每次处理完当前 Character 后，Window 内都不存在重复 Character**。

每次处理完一个 Character，就计算当前 Window 的长度，并记录最大的长度。

### 20.3 Solution

Java

```java
class Solution {
    public int lengthOfLongestSubstring(String s) {

        Set<Character> set = new HashSet<>();

        int left = 0;
        int maxLength = 0;

        for (int right = 0; right < s.length(); right++) {

            char c = s.charAt(right);

            while (set.contains(c)) {
                set.remove(s.charAt(left));
                left++;
            }

            set.add(c);

            maxLength = Math.max(maxLength, right - left + 1);
        }

        return maxLength;
    }
}
```

为什么使用 while，而不是 if？

这是理解这道题最重要的部分。

```
while (set.contains(c)) {
    set.remove(s.charAt(left));
    left++;
}
```

因为重复的 Character 不一定刚好位于 Window 的最左边。

假设当前情况如下：

<img src="./assets/redrawn/sliding-window-remove-duplicate.png" alt="遇到重复 b，为什么需要 while？" style="zoom:50%;" />

当前 Window 是 `"abc"`，准备加入新的 `b`。

如果使用 `if`，只会移除 `a`，但旧的 `b` 仍然存在。

因此必须使用 `while`，持续缩小 Window，直到重复的 Character 被移除。

Time & Space Complexity

| Complexity       | Result       |
| ---------------- | ------------ |
| Time Complexity  | O(n)         |
| Space Complexity | O(min(n, k)) |

其中 `n` 是 String 的长度，`k` 是可能出现的不同 Character 的数量。

为什么有 nested loop，Time Complexity 还是 O(n)？

虽然 `for` loop 里面还有一个 `while` loop，但是：

- `right` 最多向右移动 n 次。
- `left` 最多向右移动 n 次。

两个 Pointer 都不会向后移动，每个 Character 最多被加入和移除 HashSet 各一次。

因此整体是 O(n)，而不是 O(n²)。

Summary — 需要记住什么？

这道题属于 **Variable-size Sliding Window**，因为 Window 的大小会不断改变。

可以记住以下通用 Template：

```
for (int right = 0; right < n; right++) {

    // Shrink the window until it becomes valid
    while (/* invalid condition */) {
        // Remove element at left
        left++;
    }

    // Add current element

    // Update the result
}
```

这道题的核心逻辑就是：

**扩大 Window → 发现重复 Character → 缩小 Window 直到没有重复 → 更新最大长度。**

重点不是背下这道题的代码，而是理解如何使用 Sliding Window 维护一段始终满足特定条件的连续范围。这个思路也适用于很多其他 Substring 和 Subarray 问题。

---

## 21. Longest Repeating Character Replacement

### 21.1 Question

**LeetCode 424**

给你一个 String `s` 和一个 Integer `k`。

你最多可以修改 `k` 个 Character，将它们替换成任意其他大写英文字母。

你的目标是：**找到修改后，由相同 Character 组成的最长连续 Substring 的长度。**

注意：

- 最多修改 `k` 次，不一定要用完。
- Substring 必须是连续的。
- 只需要返回长度，不需要实际修改 String。

Example 1

```
s = "ABAB";
k = 2;
```

![ABAB，最多替换 2 次](<./assets/redrawn/replace-abab-at-most-two.png>)

Example 2

```
s = "AABABBA";
k = 1;
```

![AABABBA，最多替换 1 次](<./assets/redrawn/replace-aababba-at-most-one.png>)

最多只能修改一个 Character，因此最长的结果是长度为 `4` 的 Substring。

### 21.2 Idea

Core Idea

假设我们有一个 Substring：

```
A A B A C
```

如果想让所有 Character 都相同，应该选择出现次数最多的 Character，然后替换其他 Character。

![用出现最多的字符当目标](<./assets/redrawn/replacement-window-frequency.png>)

因为 `A` 出现了 3 次，所以我们保留所有 `A`，只需要替换 `B` 和 `C`。

因此，这道题最重要的公式是：

\[ \boxed{replacements=windowSize-maxFreq} \]

判断一个 Window 是否有效：

\[ windowSize-maxFreq\leq k \]

如果成立，代表我们可以在最多 `k` 次修改内，让整个 Window 的 Character 都相同。

Solution — Sliding Window

我们使用两个 Pointer 来维护一个 Window：

- `left`：Window 的左边界。
- `right`：Window 的右边界。
- `count`：记录 Window 内每个 Character 的出现次数。
- `maxFreq`：记录扫描过程中最高的 Character Frequency。
- `maxLength`：记录找到的最长长度。

处理过程：

1. 移动 `right`，扩大 Window。
2. 更新新 Character 的 Frequency 和 `maxFreq`。
3. 如果 `windowSize - maxFreq > k`，移动 `left`，缩小 Window。
4. 更新 `maxLength`。

### 21.3 Solution

Java

```java
class Solution {
    public int characterReplacement(String s, int k) {
        int[] count = new int[26];

        int left = 0;
        int maxFreq = 0;
        int maxLength = 0;

        for (int right = 0; right < s.length(); right++) {

            // Expand the window
            count[s.charAt(right) - 'A']++;

            maxFreq = Math.max(
                maxFreq,
                count[s.charAt(right) - 'A']
            );

            // Shrink the window
            while (right - left + 1 - maxFreq > k) {
                count[s.charAt(left) - 'A']--;
                left++;
            }

            // Update the longest length
            maxLength = Math.max(maxLength, right - left + 1);
        }

        return maxLength;
    }
}
```

Code Explanation

Record Character Frequency

```
int[] count = new int[26];
```

因为题目只包含 26 个大写英文字母，所以不需要使用 `HashMap`，直接使用 Array 即可。

通过 Character 相减，可以获得对应的 Array Index：

```
'A' - 'A' = 0
'B' - 'A' = 1
'C' - 'A' = 2
'Z' - 'A' = 25
```

所以：

```
count[s.charAt(right) - 'A']++;
```

就是将新进入 Window 的 Character 的 Frequency 增加 1。

Update Maximum Frequency

```
maxFreq = Math.max(
    maxFreq,
    count[s.charAt(right) - 'A']
);
```

每次加入新的 Character 后，检查它的 Frequency 是否超过之前记录的 `maxFreq`。

例如：

```
Window = "AABA"

A = 3
B = 1

maxFreq = 3
```

Shrink the Window

```
while (right - left + 1 - maxFreq > k) {
    count[s.charAt(left) - 'A']--;
    left++;
}
```

其中：

```
right - left + 1
```

代表当前 Window 的长度。

如果需要替换的 Character 数量超过 `k`，就从 Window 左边移除 Character。

注意，移除的是 `s.charAt(left)`，因为它才是实际离开 Window 的 Character。

Update Maximum Length

```
maxLength = Math.max(maxLength, right - left + 1);
```

记录目前找到的最长长度。

为什么缩小 Window 时不需要减少 `maxFreq`？

这是这道题最容易产生疑惑的地方。

例如 `k = 1`：

![为什么 maxFreq 可以保留历史最大值？](<./assets/redrawn/historical-max-frequency-window.png>)

虽然当前 Window 的实际 Maximum Frequency 已经变成了 `2`，但是 `maxFreq` 仍然是 `3`。

这是刻意的 Optimization。

因为我们已经找到过长度为 `4` 的有效 Substring，所以即使当前 Window 无效，只要它没有超过之前的最佳长度，就不会影响最终答案。

当 Window 可以进一步扩大时，历史上达到过的 Frequency 足以证明存在对应长度的有效 Substring。

因此：

- `count` 必须准确记录当前 Window 的 Frequency。
- `maxFreq` 不需要始终准确反映当前 Window，可以保留历史最大值。

如果你觉得这个 Optimization 难以理解，也可以每次缩小 Window 后重新计算 26 个 Character 的 Maximum Frequency，答案一样正确。

Time & Space Complexity

| Complexity       | Value  | 原因                                |
| ---------------- | ------ | ----------------------------------- |
| Time Complexity  | `O(n)` | `left` 和 `right` 最多各移动 `n` 次 |
| Space Complexity | `O(1)` | Array 的大小固定为 26               |

What Should You Remember?

这道题属于 **Variable-size Sliding Window**。

最重要的不是记住 Code，而是理解 Window 的判断条件：

```
windowSize = right - left + 1;

requiredReplacements = windowSize - maxFreq;
```

只要 `requiredReplacements > k`，就需要缩小 Window。

与 Longest Substring Without Repeating Characters 类似，两道题都使用 Sliding Window，只是判断 Window 是否有效的条件不同。

---

## 22. Permutation in String

### 22.1 Question

**LeetCode 567**

- **Difficulty:** Medium
- **Algorithm:** Sliding Window + Frequency Counting
- **Data Structure:** Array

首先，需要理解两个 terminology。

什么是 Permutation？

Permutation 指的是将原本的字符重新排列，**字符及其出现次数保持不变，只有排列顺序可以改变。**

例如：

```
String s1 = "abc";
```

它有 6 种 Permutations：

![CleanShot 2026-12-04 at 1.09.45 AM@2x](<./assets/95f9ea441a801fcc400a96e2-a6c23daf1bac.png>)

这些都是 `"abc"` 的 Permutation，因为它们都包含一个 `a`、一个 `b` 和一个 `c`。

什么是 Substring？

Substring 是一个 String 中**连续的一部分字符**。

例如：

```
String s = "abcde";
```

- `"abc"` 是 Substring。
- `"bcd"` 是 Substring。
- `"ace"` 不是 Substring，因为字符不连续。

题目要求什么？

给你两个 String：`s1` 和 `s2`。

判断 `s2` 中是否存在任何一个 Substring，是 `s1` 的 Permutation。

**Example 1：**

```
s1 = "ab";
s2 = "eidbaooo";
```

![CleanShot 2026-12-04 at 1.10.06 AM@2x](<./assets/c1389ffdc48b3ac22dd6eb0d-9209916f3f97.png>)

因此，返回 `true`。

**Example 2：**

```
s1 = "ab";
s2 = "eidboaoo";
```

虽然 `s2` 同时包含 `a` 和 `b`，但它们并不连续，因此不存在 `"ab"` 或 `"ba"`。

返回 `false`。

### 22.2 Idea

从 First Principle 思考解决方法

最直接的方法：Brute Force

我们可以先生成 `s1` 的所有 Permutations，然后检查它们是否存在于 `s2`。

例如：

```
s1 = "abc";
```

生成：

```
abc, acb, bac, bca, cab, cba
```

但是，这个方法非常低效。当 `s1` 有 \(n\) 个不同字符时，会产生 \(n!\) 种 Permutations。

| String Length | Permutations      |
| ------------- | ----------------- |
| 2             | 2                 |
| 3             | 6                 |
| 5             | 120               |
| 10            | 3,628,800         |
| 15            | 1,307,674,368,000 |

所以，我们需要一种不生成 Permutations 就能判断的方法。

关键发现：Permutation 不关心字符顺序

观察以下两个 String：

```
String a = "aab";
String b = "aba";
```

| Character | `aab` | `aba` |
| --------- | ----- | ----- |
| a         | 2     | 2     |
| b         | 1     | 1     |
| c         | 0     | 0     |

虽然它们的排列顺序不同，但是每个字符的出现次数完全相同。

**只要两个 String 的 Character Frequency 完全相同，它们就是彼此的 Permutation。**

因此，我们不需要生成所有 Permutations，只需要比较 Character Frequency。

如何记录 Character Frequency？

由于这道题规定 String 只包含 lowercase English letters，所以我们可以使用一个长度为 26 的 `int` Array。

```
int[] count = new int[26];
```

每一个 Index 代表一个字符。

![CleanShot 2026-12-04 at 1.10.31 AM@2x](<./assets/f50d63e728aa36c26a682c71-a545fba52f32.png>)

我们可以通过 `character - 'a'` 得到对应的 Index。

```
'a' - 'a'  // 0
'b' - 'a'  // 1
'c' - 'a'  // 2
'z' - 'a'  // 25
```

因此，统计 Character Frequency 的代码就是：

```
for (char c : s1.toCharArray()) {
    count[c - 'a']++;
}
```

关键发现：Substring 的长度必须等于 s1

假设：

```
s1 = "ab";
s2 = "eidbaooo";
```

因为 `s1.length()` 是 2，所以任何一个 `s1` 的 Permutation 长度也一定是 2。

因此，我们只需要检查 `s2` 中所有长度为 2 的 Substrings：

```
ei
 id
  db
   ba  ← Match!
    ao
     oo
      oo
```

我们不需要检查长度为 1、3 或 4 的 Substrings。

这就是为什么这道题适合使用 **Fixed-size Sliding Window**。

Sliding Window

什么是 Fixed-size Sliding Window？

在 String 上建立一个固定长度的 Window，然后不断向右移动，每次检查 Window 内的字符。

Window 的长度就是 `s1.length()`。

<img src="./assets/3cb76c52a275ae652ef4109f-44951e4a7a5e.png" alt="CleanShot 2026-12-04 at 1.10.53 AM@2x" style="zoom:50%;" />

<img src="./assets/43dd34e62d309a15782926d6-ed9229d6913f.png" alt="CleanShot 2026-12-04 at 1.11.01 AM@2x" style="zoom:50%;" />

<img src="./assets/9aed23520ae97447f57a4afd-c7ed53dcf179.png" alt="CleanShot 2026-12-04 at 1.11.11 AM@2x" style="zoom:50%;" />

<img src="./assets/9a2fd8068978ccbba87398a9-3e8ebe71c14f.png" alt="CleanShot 2026-12-04 at 1.11.21 AM@2x" style="zoom:50%;" />

为什么 Sliding Window 更有效率？

假设当前 Window 是 `"ei"`，下一个 Window 是 `"id"`。

<img src="./assets/6b946e323da01858c9bc3dde-5028c72189a4.png" alt="CleanShot 2026-12-04 at 1.12.23 AM@2x" style="zoom:50%;" />

我们不需要重新统计 `"id"` 中所有字符的 Frequency，因为 `i` 已经在之前的 Window 中。

我们只需要：

- 将离开 Window 的 `e` 的 Frequency 减 1。
- 将进入 Window 的 `d` 的 Frequency 加 1。

```
windowCount['e' - 'a']--;
windowCount['d' - 'a']++;
```

这样，无论 Window 有多大，每次移动都只需要更新两个字符的 Frequency。

这就是 Sliding Window 的核心思想：**重复利用上一次计算的结果，避免重复计算。**

### 22.3 Solution

Java

```
class Solution {
    public boolean checkInclusion(String s1, String s2) {

        if (s1.length() > s2.length()) {
            return false;
        }

        int[] s1Count = new int[26];
        int[] windowCount = new int[26];

        int windowSize = s1.length();

        // Initialize frequency arrays
        for (int i = 0; i < windowSize; i++) {
            s1Count[s1.charAt(i) - 'a']++;
            windowCount[s2.charAt(i) - 'a']++;
        }

        // Check the first window
        if (Arrays.equals(s1Count, windowCount)) {
            return true;
        }

        // Slide the window
        for (int right = windowSize; right < s2.length(); right++) {

            int left = right - windowSize;

            // Add the new character
            windowCount[s2.charAt(right) - 'a']++;

            // Remove the old character
            windowCount[s2.charAt(left) - 'a']--;

            // Check if frequencies match
            if (Arrays.equals(s1Count, windowCount)) {
                return true;
            }
        }

        return false;
    }
}
```

Code Explanation

Step 1：处理不可能的情况

```
if (s1.length() > s2.length()) {
    return false;
}
```

例如 `s1 = "abcde"`，`s2 = "ab"`。

一个长度为 2 的 String 不可能包含长度为 5 的 Substring，因此直接返回 `false`。

Step 2：创建两个 Frequency Arrays

```
int[] s1Count = new int[26];
int[] windowCount = new int[26];

int windowSize = s1.length();
```

| Variable      | Purpose                                |
| ------------- | -------------------------------------- |
| `s1Count`     | 记录 `s1` 的 Character Frequency       |
| `windowCount` | 记录当前 Window 的 Character Frequency |
| `windowSize`  | Window 的固定长度                      |

`s1Count` 初始化后不会再改变，而 `windowCount` 会随着 Window 移动而更新。

Step 3：初始化第一个 Window

```
for (int i = 0; i < windowSize; i++) {
    s1Count[s1.charAt(i) - 'a']++;
    windowCount[s2.charAt(i) - 'a']++;
}
```

假设：

```
s1 = "ab";
s2 = "eidbaooo";
```

这段代码同时统计 `s1` 和 `s2` 中第一个 Window `"ei"` 的 Character Frequency。

![CleanShot 2026-12-04 at 1.13.07 AM@2x](<./assets/a3a1e65ea2ef278c583ee794-9f352c518df6.png>)

Step 4：比较两个 Frequency Arrays

```
if (Arrays.equals(s1Count, windowCount)) {
    return true;
}
```

`Arrays.equals()` 是 Java 提供的方法，用于判断两个 Arrays 中对应 Index 的值是否全部相同。

例如：

```
int[] a = {1, 1, 0};
int[] b = {1, 1, 0};

Arrays.equals(a, b); // true
```

如果两个 Frequency Arrays 完全相同，说明当前 Window 就是 `s1` 的 Permutation。

我们必须单独检查第一个 Window，因为接下来的 Loop 是从第二个 Window 开始的。

Step 5：移动 Window

```
for (int right = windowSize; right < s2.length(); right++) {

    int left = right - windowSize;

    windowCount[s2.charAt(right) - 'a']++;
    windowCount[s2.charAt(left) - 'a']--;

    if (Arrays.equals(s1Count, windowCount)) {
        return true;
    }
}
```

这里最重要的是理解：

```
int left = right - windowSize;
```

假设 `windowSize = 2`，第一次 Iteration 时，`right = 2`，所以 `left = 0`。

<img src="./assets/4c4c34a015f319c8865eb8fe-9646fd9e5065.png" alt="CleanShot 2026-12-04 at 1.13.26 AM@2x" style="zoom:50%;" />

注意，这里的 `left` 代表即将离开 Window 的字符的 Index，而不是更新后的 Window 的起始 Index。

每次 Iteration 的过程如下：

| `right` | `left` | Remove | Add  | New Window |
| ------- | ------ | ------ | ---- | ---------- |
| 2       | 0      | e      | d    | `id`       |
| 3       | 1      | i      | b    | `db`       |
| 4       | 2      | d      | a    | `ba`       |

当 Window 变成 `"ba"` 时，两个 Frequency Arrays 完全相同，返回 `true`。

Step 6：没有找到任何 Permutation

```
return false;
```

如果遍历完 `s2` 中所有符合长度要求的 Windows，都没有找到匹配的 Frequency，那么返回 `false`。

Time and Space Complexity

假设：

- \(m\) = `s1.length()`
- \(n\) = `s2.length()`

| Operation               | Complexity   |
| ----------------------- | ------------ |
| 初始化 Frequency Arrays | O(m)         |
| 移动 Sliding Window     | O(n − m)     |
| 每次 `Arrays.equals()`  | O(26) = O(1) |
| **Time Complexity**     | **O(n)**     |
| **Space Complexity**    | **O(1)**     |

虽然我们使用了两个 Arrays，但它们的长度永远是 26，不会随着 Input Size 增加，因此 Space Complexity 是 O(1)。

What You Should Remember

这道题最重要的不是记住代码，而是理解三个推导过程。

![CleanShot 2026-12-04 at 1.13.50 AM@2x](<./assets/057542e5b80cd76a2a93f404-4e3975a9545c.png>)

以后遇到需要在 String 或 Array 中寻找**固定长度、连续且满足某个条件的元素组合**时，就应该考虑使用 Fixed-size Sliding Window。

---

## 23. Reverse Linked List

### 23.1 Question

**LeetCode 206**

题目给你一个 **Singly Linked List** 的 `head`，要求你将整个 Linked List 反转，并返回反转后的新 `head`。

<img src="./assets/CleanShot%202026-12-05%20at%2012.51.46%20AM@2x.png" alt="CleanShot 2026-12-05 at 12.51.46 AM@2x" style="zoom:50%;" />

```
Input:  head = [1,2,3,4,5]
Output: [5,4,3,2,1]
```

注意，虽然题目使用 `[1,2,3,4,5]` 来表示输入，但实际上给你的并不是 Array，而是一个 `ListNode` Object 的 reference。

### 23.2 Idea

Fundamental Knowledge

What is a Singly Linked List?

一个 Singly Linked List 由多个 Node 组成，每个 Node 包含两个东西：

- `val`：当前 Node 储存的数据。
- `next`：指向下一个 Node 的 reference。

在 Java 中，LeetCode 已经为我们定义了 `ListNode`：

```
public class ListNode {
    int val;
    ListNode next;

    ListNode(int val) {
        this.val = val;
    }
}
```

<img src="./assets/CleanShot%202026-12-05%20at%2012.52.11%20AM@2x.png" alt="CleanShot 2026-12-05 at 12.52.11 AM@2x" style="zoom:50%;" />

例如：

```
head.val       // 1
head.next.val  // 2
```

`head` 指向第一个 Node，而我们可以通过不断访问 `.next` 来遍历整个 Linked List。

What does reversing actually mean?

反转 Linked List，并不是交换每个 Node 的 `val`，而是**改变每个 Node 的** `next` **reference 的指向**。

<img src="./assets/CleanShot%202026-12-05%20at%2012.52.38%20AM@2x.png" alt="CleanShot 2026-12-05 at 12.52.38 AM@2x" style="zoom:50%;" />

Node 本身不需要移动，我们只需要改变它们之间的连接关系。

Iterative Approach

The problem we need to solve

假设我们现在有：

```
1 → 2 → 3 → null
```

我们想反转第一个 Node 的连接，因此执行：

```
head.next = null;
```

结果：

<img src="./assets/CleanShot%202026-12-05%20at%201.03.09%20AM@2x.png" alt="CleanShot 2026-12-05 at 1.03.09 AM@2x" style="zoom:50%;" />

问题出现了：我们切断了 `1` 和 `2` 之间的连接，导致我们无法再通过 `head` 访问剩余的 Node。

因此，**在改变一个 Node 的** `next` **之前，必须先保存下一个 Node 的 reference。**

Using three references

为了完成反转，我们需要三个变量。

| Variable | Purpose                       |
| -------- | ----------------------------- |
| `prev`   | 指向已经反转部分的第一个 Node |
| `curr`   | 指向目前正在处理的 Node       |
| `next`   | 暂时保存下一个要处理的 Node   |

初始化：

```
ListNode prev = null;
ListNode curr = head;
```

每次 Iteration 执行四个操作：

```
ListNode next = curr.next; // 1. Save next node
curr.next = prev;          // 2. Reverse connection
prev = curr;               // 3. Move prev forward
curr = next;               // 4. Move curr forward
```

这四行就是整道题的核心。

### 23.3 Solution

Java

```
class Solution {
    public ListNode reverseList(ListNode head) {

        ListNode prev = null;
        ListNode curr = head;

        while (curr != null) {

            ListNode next = curr.next;

            curr.next = prev;

            prev = curr;

            curr = next;
        }

        return prev;
    }
}
```

Time and Space Complexity

| Complexity       | Value | Reason                               |
| ---------------- | ----- | ------------------------------------ |
| Time Complexity  | O(n)  | 每个 Node 只处理一次                 |
| Space Complexity | O(1)  | 只使用固定数量的 reference variables |

这是一个 **In-place Algorithm**，因为我们直接修改原本的 Linked List，而不需要创建新的 Node 或 Linked List。

What Should You Remember?

这道题不需要死记整段代码，只需要理解以下四个操作的顺序：

```
ListNode next = curr.next; // Save
curr.next = prev;          // Reverse
prev = curr;               // Move prev
curr = next;               // Move curr
```

**Save → Reverse → Move prev → Move curr**

这道题真正考察的是你对 Object Reference 和 Linked List 连接关系的理解，而不仅仅是如何反转一组数字。

---

## 24. Merge Two Sorted Lists

### 24.1 Question

题目给你两个已经排序好的 Linked List：

```
list1 = [1, 2, 4]
list2 = [1, 3, 4]
```

这里的 `list1` 和 `list2` 并不是 Array，而是分别指向两个 Linked List 的第一个 Node（Head）的 Reference。

<img src="./assets/CleanShot%202026-12-06%20at%201.09.41%20AM@2x.png" alt="CleanShot 2026-12-06 at 1.09.41 AM@2x" style="zoom:50%;" />

你的任务是将这两个 Linked List 合并成一个新的排序好的 Linked List。

要求：

- 所有原本的 Node 都必须保留。
- Node 的值必须按照从小到大的顺序排列，允许重复。
- 通过修改原本 Node 的 `next` 来完成合并。
- 最后返回合并后的 Linked List 的 Head。

```
Output: [1, 1, 2, 3, 4, 4]
```

### 24.2 Idea

Thinking from First Principles

如何决定下一个 Node？

这道题最重要的信息是：**两个 Linked List 都已经排序好了。**

假设有：

```
list1:  2 → 5 → 8
list2:  3 → 4 → 9
```

如果我们要找出所有 Node 中最小的 Node，需要检查全部 Node 吗？

不需要。

因为两个 Linked List 都已经排序，所以：

- `list1` 中最小的值一定是当前的 `2`。
- `list2` 中最小的值一定是当前的 `3`。

我们只需要比较两个 Linked List 当前的第一个 Node，就可以找到所有剩余 Node 中最小的 Node。

<img src="./assets/CleanShot%202026-12-06%20at%201.10.03%20AM@2x.png" alt="CleanShot 2026-12-06 at 1.10.03 AM@2x" style="zoom:50%;" />

因为 `2` 比 `3` 小，所以我们将 `2` 放入结果中，然后让 `list1` 移动到下一个 Node。

```
Result: 2

list1:  5 → 8
list2:  3 → 4 → 9
```

接下来比较 `5` 和 `3`，选择 `3`。

```
Result: 2 → 3

list1:  5 → 8
list2:  4 → 9
```

不断重复这个过程，就可以得到排序好的 Linked List。

**核心思想：每次从两个 Linked List 中选择当前较小的 Node，并将它连接到结果的末尾。**

Dummy Node

在实现之前，我们需要解决一个小问题：如何建立结果 Linked List？

假设我们**不使用 Dummy Node**，从零开始建立一个 Linked List。

我们已经知道需要按照以下顺序连接 Node：

```
1 → 2 → 3
```

不使用 Dummy Node

一开始，结果 Linked List 是空的：

```
ListNode head = null;
ListNode current = null;
```

<img src="./assets/CleanShot%202026-12-06%20at%201.11.03%20AM@2x.png" alt="CleanShot 2026-12-06 at 1.11.03 AM@2x" style="zoom:50%;" />

添加第一个 Node（1）

由于 `current` 是 `null`，我们不能这样写：

```
current.next = node; // NullPointerException
```

因为现在根本没有一个 Node 让我们修改它的 `next`。

所以，我们必须直接赋值：

```
head = node;
current = node;
```

<img src="./assets/CleanShot%202026-12-06%20at%201.11.24%20AM@2x.png" alt="CleanShot 2026-12-06 at 1.11.24 AM@2x" style="zoom:50%;" />

添加第二个 Node（2）

现在已经有一个 Node 了，所以我们可以修改它的 `next`：

```
current.next = node;
current = current.next;
```

<img src="./assets/CleanShot%202026-12-06%20at%201.11.40%20AM@2x.png" alt="CleanShot 2026-12-06 at 1.11.40 AM@2x" style="zoom:50%;" />

你会发现，添加第一个 Node 和添加后续 Node 的代码是不一样的。

| 添加第一个 Node   | 添加后续 Node             |
| ----------------- | ------------------------- |
| `head = node;`    | `current.next = node;`    |
| `current = node;` | `current = current.next;` |

因此，每次添加 Node 时，我们需要判断：

```
if (head == null) {
    head = node;
    current = node;
} else {
    current.next = node;
    current = current.next;
}
```

**这就是我所说的「第一个 Node 需要特殊处理」。**

使用 Dummy Node

为了避免这个问题，我们可以提前创建一个辅助 Node。

```
ListNode dummy = new ListNode(0);
ListNode current = dummy;
```

这样，即使还没有添加任何真正的 Node，`current` 也不是 `null`。

<img src="./assets/CleanShot%202026-12-06%20at%201.14.08%20AM@2x.png" alt="CleanShot 2026-12-06 at 1.14.08 AM@2x" style="zoom:50%;" />

现在，无论添加第一个、第二个还是第 N 个 Node，都可以使用完全一样的代码：

```
current.next = node;
current = current.next;
```

不再需要 `if-else` 判断。

最后，我们跳过 Dummy Node，返回真正的 Head：

```
return dummy.next;
```

### 24.3 Solution

Java

```
class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {

        // 创建 Dummy Node，避免对第一个 Node 进行特殊处理
        // 其值为 0 并不重要，因为它不属于最终结果
        ListNode dummy = new ListNode(0);

        // current 用来追踪已合并部分的最后一个 Node
        // dummy 则始终指向 Dummy Node
        ListNode current = dummy;

        // 只有当两个 Linked List 都还有 Node 时，才继续比较
        while (list1 != null && list2 != null) {

            // 因为两个 Linked List 都已经排序，
            // 所以只需要比较两个当前 Node，就能找到剩余 Node 中最小的一个
            if (list1.val <= list2.val) {

                // 将 list1 当前的 Node 连接到结果的末尾
                current.next = list1;

                // 移动 list1 Reference，指向下一个尚未处理的 Node
                list1 = list1.next;

            } else {

                // 将 list2 当前的 Node 连接到结果的末尾
                current.next = list2;

                // 移动 list2 Reference，指向下一个尚未处理的 Node
                list2 = list2.next;
            }

            // 由于刚刚连接了一个新的 Node，
            // 将 current 移动到这个 Node，为下一次连接做准备
            current = current.next;
        }

        // 当 while loop 结束时，至少有一个 Linked List 已经为空
        // 由于另一个 Linked List 本身已经排序，
        // 因此不需要逐个比较，直接连接其剩余的所有 Node

        if (list1 != null) {
            current.next = list1;
        } else {
            current.next = list2;
        }

        // dummy 是辅助 Node，不属于最终结果
        // dummy.next 才是真正的 Head
        return dummy.next;
    }
}
```

Time and Space Complexity

假设 `list1` 有 `m` 个 Node，`list2` 有 `n` 个 Node。

| Complexity       | Value    | 原因                                                    |
| ---------------- | -------- | ------------------------------------------------------- |
| Time Complexity  | O(m + n) | 最坏情况下需要遍历两个 Linked List                      |
| Space Complexity | O(1)     | 复用原本的 Node，只创建一个 Dummy Node 和少量 Reference |

What You Should Remember

这道题有三个值得掌握的概念：

- **Two Pointers**：利用两个 Linked List 已经排序的特性，每次比较两个当前的 Node，选择较小的一个。
- **Dummy Node**：避免对 Head 进行特殊处理，简化 Linked List 的连接操作。
- **Reference Manipulation**：通过修改 `next` 来重新组织原本的 Node，而不是复制 Node 的值。

尤其要理解下面三个操作之间的区别：

```
current.next = list1;      // 连接 Node
list1 = list1.next;       // 移动 list1 Reference
current = current.next;  // 移动 current Reference
```

这三个操作就是整个 Algorithm 的核心。Dummy Node 的技巧在其他 Linked List 题目中也非常常用。

---

## 25. Linked List Cycle

### 25.1 Question

**LeetCode 141**

这道题给你一个 Linked List 的 `head`，要求你判断这个 Linked List 是否存在 **Cycle（环）**。

- 如果存在 Cycle，返回 `true`。
- 如果不存在 Cycle，返回 `false`。

什么是 Cycle？

正常的 Linked List，最后一个 Node 的 `next` 指向 `null`。

<img src="./assets/CleanShot%202026-12-07%20at%207.49.21%20PM.png" alt="CleanShot 2026-12-07 at 7.49.21 PM" style="zoom:80%;" />

当我们不断通过 `next` 遍历第二个 Linked List：

```
3 → 2 → 0 → -4 → 2 → 0 → -4 → 2 → ...
```

我们永远无法到达 `null`，因为我们会不断重复访问相同的 Node。

这就是 Cycle。

什么是 `pos`？

题目中的 Example：

```
Input: head = [3, 2, 0, -4], pos = 1
Output: true
```

`pos = 1` 表示最后一个 Node 的 `next` 指向 index 为 `1` 的 Node，也就是 Node `2`。

如果 `pos = -1`，则表示不存在 Cycle。

**注意：**`pos` **只是 LeetCode 用来构建测试数据的参数，并不会传入你的 method。**

你真正获得的只有：

```
public boolean hasCycle(ListNode head)
```

你必须自己通过 Linked List 的结构判断是否存在 Cycle。

### 25.2 Idea

HashSet

从 First Principle 思考

我们先不考虑任何复杂的 Algorithm。

正常情况下，遍历 Linked List 时，每一个 Node 只会被访问一次。

但是，如果存在 Cycle，我们一定会再次访问之前访问过的 Node。

所以，一个非常自然的想法是：

**每访问一个 Node，就记录下来。如果发现当前 Node 之前已经被访问过，就说明存在 Cycle。**

我们可以使用 `HashSet` 来记录已经访问过的 Node。

| 当前 Node | HashSet（以 val 表示） | 是否访问过？    |
| --------- | ---------------------- | --------------- |
| 3         | `{}`                   | No              |
| 2         | `{3}`                  | No              |
| 0         | `{3, 2}`               | No              |
| -4        | `{3, 2, 0}`            | No              |
| 2         | `{3, 2, 0, -4}`        | Yes，存在 Cycle |

这个方法很直观，但是需要额外的 Memory。有没有办法不记录任何已经访问过的 Node，也能判断是否存在 Cycle？

Fast and Slow Pointers（最优解）

这个方法也叫做 **Floyd's Cycle Detection Algorithm**，或者 Tortoise and Hare Algorithm。

核心思想

想象有两个人在跑步：

- `slow`：每次向前移动 1 步。
- `fast`：每次向前移动 2 步。

<img src="./assets/CleanShot%202026-12-07%20at%207.50.16%20PM.png" alt="CleanShot 2026-12-07 at 7.50.16 PM" style="zoom:80%;" />

这就是整个 Algorithm 的核心思想。

如果 Linked List 存在 Cycle，`fast` 和 `slow` 最终一定会指向同一个 Node。

如果不存在 Cycle，`fast` 最终一定会遇到 `null`。

为什么 fast 一定能追上 slow？

你可能会想：`fast` 每次移动两步，会不会刚好跳过 `slow`，导致它们永远无法相遇？

答案是不会。

因为当两个 Pointer 都进入 Cycle 后：

```
slow 每次移动 1 步
fast 每次移动 2 步

Relative Speed = 2 - 1 = 1 步
```

也就是说，每次 Iteration，`fast` 与 `slow` 沿着 Cycle 的追赶距离都会缩短 1 步，直到距离变成 0。

![CleanShot 2026-12-07 at 7.50.43 PM](./assets/CleanShot%202026-12-07%20at%207.50.43%20PM.png)

这就是为什么我们使用一个每次移动 1 步的 Pointer，以及一个每次移动 2 步的 Pointer。

### 25.3 Solution

HashSet — Java

```
class Solution {
    public boolean hasCycle(ListNode head) {

        // 记录所有已经访问过的 Node
        Set<ListNode> visited = new HashSet<>();

        ListNode current = head;

        while (current != null) {

            // 如果之前已经访问过这个 Node
            // 说明存在 Cycle
            if (visited.contains(current)) {
                return true;
            }

            // 记录当前 Node
            visited.add(current);

            // 移动到下一个 Node
            current = current.next;
        }

        // 能够到达 null，说明不存在 Cycle
        return false;
    }
}
```

注意，我们使用的是：

```
Set<ListNode> visited = new HashSet<>();
```

而不是：

```
Set<Integer> visited = new HashSet<>();
```

因为两个不同的 Node 可以拥有相同的 `val`。我们要判断的是是否重复访问了**同一个 Node object**，而不是是否遇到相同的数值。

Time & Space Complexity

| Complexity       | Result | 原因                   |
| ---------------- | ------ | ---------------------- |
| Time Complexity  | O(n)   | 每个 Node 最多处理一次 |
| Space Complexity | O(n)   | HashSet 需要储存 Node  |

Fast and Slow Pointers — Java（Recommended）

```
class Solution {
    public boolean hasCycle(ListNode head) {

        // 初始化两个 Pointer，都指向 head
        ListNode slow = head;
        ListNode fast = head;

        // 确保 fast 可以安全地向前移动两步
        while (fast != null && fast.next != null) {

            // slow 每次移动一步
            slow = slow.next;

            // fast 每次移动两步
            fast = fast.next.next;

            // 如果两个 Pointer 指向同一个 Node
            // 说明 Linked List 存在 Cycle
            if (slow == fast) {
                return true;
            }
        }

        // 如果 fast 到达 Linked List 的末尾
        // 说明不存在 Cycle
        return false;
    }
}
```

Understanding Important Parts of the Code

为什么 while condition 这样写？

```
while (fast != null && fast.next != null)
```

因为我们需要执行：

```
fast = fast.next.next;
```

假设 Linked List 没有 Cycle：

<img src="./assets/CleanShot%202026-12-07%20at%207.51.17%20PM.png" alt="CleanShot 2026-12-07 at 7.51.17 PM" style="zoom:80%;" />

此时：

```
fast       // Node 3
fast.next  // null
```

如果继续执行：

```
fast.next.next
```

就相当于尝试访问 `null` 的 `next`，导致 `NullPointerException`。

因此，我们必须确保：

- `fast != null`：当前 Node 存在。
- `fast.next != null`：下一个 Node 存在。

这样才能安全地移动两步。

为什么不需要检查 `slow != null`？

因为 `fast` 的移动速度比 `slow` 快，而且它们从相同的位置开始。

如果 Linked List 没有 Cycle，`fast` 一定会先到达末尾，所以只需要检查 `fast`。

为什么使用 `slow == fast`？

```
if (slow == fast)
```

在 Java 中，使用 `==` 比较两个 Object Reference，是判断它们是否指向同一个 Object。

我们不能写：

```
if (slow.val == fast.val)
```

例如：

<img src="./assets/CleanShot%202026-12-07%20at%207.51.37%20PM.png" alt="CleanShot 2026-12-07 at 7.51.37 PM" style="zoom:80%;" />

slow.val == fast.val → true

slow == fast → false

数值相同，但它们是两个完全不同的 Node。

我们要检测的是两个 Pointer 是否指向同一个 Node，而不是它们储存的数值是否相同。

为什么必须先移动，再判断是否相遇？

因为初始化时：

```
ListNode slow = head;
ListNode fast = head;
```

两个 Pointer 本来就指向同一个 Node。

如果一开始就检查 `slow == fast`，即使 Linked List 不存在 Cycle，也可能直接返回 `true`。

所以必须先移动，再判断是否相遇。

Time & Space Complexity

| Complexity       | HashSet | Fast & Slow Pointers |
| ---------------- | ------- | -------------------- |
| Time Complexity  | O(n)    | O(n)                 |
| Space Complexity | O(n)    | **O(1)**             |
| Extra Memory     | HashSet | 两个 Pointer         |

Fast and Slow Pointers 是这道题的最优解，因为它不需要记录之前访问过的 Node，只需要两个 Pointer。

What You Should Remember

这道题真正需要学习的并不是如何判断 Linked List 是否存在 Cycle，而是一个新的 Algorithm Pattern：**Fast and Slow Pointers**。

它经常用于解决 Linked List 相关的问题，例如：

- 1. Linked List Cycle
- 1. Linked List Cycle II
- 1. Middle of the Linked List
- 1. Palindrome Linked List
- 1. Find the Duplicate Number

记住它的基本 Code Template：

```
ListNode slow = head;
ListNode fast = head;

while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;

    // 根据题目要求进行处理
}
```

**核心思想：利用两个 Pointer 不同的移动速度，在不使用额外 Data Structure 的情况下，获取 Linked List 的结构信息。**

---

## 26. Reorder List

### 26.1 Question

**LeetCode 143**

题目给你一个 Singly Linked List，要求你重新排列里面的 Node。

原本的排列顺序是：

\[ L_0 \rightarrow L_1 \rightarrow L_2 \rightarrow \cdots \rightarrow L_n \]

要求变成：

\[ L_0 \rightarrow L_n \rightarrow L_1 \rightarrow L_{n-1}\rightarrow L_2 \rightarrow \cdots \]

简单来说，就是按照以下规律重新排列：

**第一个、最后一个、第二个、倒数第二个、第三个、倒数第三个……**

Example 1：偶数个 Node

![CleanShot 2026-12-07 at 11.09.01 PM](./assets/CleanShot%202026-12-07%20at%2011.09.01%20PM.png)

Example 2：奇数个 Node

![CleanShot 2026-12-07 at 11.09.21 PM](./assets/CleanShot%202026-12-07%20at%2011.09.21%20PM.png)



**题目限制：** 不允许修改 Node 的 `val`，只能通过修改 `next` 来改变 Node 之间的连接关系。

### 26.2 Idea

从 First Principle 思考

假设我们有以下 Linked List：

```
1 → 2 → 3 → 4 → 5 → 6 → null
```

我们想要：

```
1 → 6 → 2 → 5 → 3 → 4 → null
```

仔细观察，可以发现结果实际上是由两个不同方向的顺序交替组成的。

![CleanShot 2026-12-07 at 11.09.48 PM](./assets/CleanShot%202026-12-07%20at%2011.09.48%20PM.png)

问题在于，Singly Linked List 只有 `next`，没有 `prev`。

我们可以很容易地从 `1` 移动到 `2`，但是无法直接从 `6` 移动到 `5`。

如果每一次都从头开始寻找最后一个 Node，Time Complexity 就会达到 \(O(n^2)\)。

那么，有没有办法让 Linked List 的后半部分也能够按照我们需要的方向遍历？

**只需要 Reverse 后半部分的 Linked List。**

因此，这道题可以拆解成三个小问题：

![CleanShot 2026-12-07 at 11.10.16 PM](./assets/CleanShot%202026-12-07%20at%2011.10.16%20PM.png)

Step 1：Find the Middle of Linked List

首先，我们需要找到 Linked List 的中间位置，将它分成两个部分。

这里可以使用 **Slow and Fast Pointers**。

> **为什么 Slow and Fast Pointers 能找到中间位置？**
>
> 先不要考虑 Linked List 或 Java Code。我们从一个最基本的数学原理开始。
>
> 假设有一条 **100 米的跑道**，两个人同时从起点出发：
>
> - Slow：每秒跑 1 米。
> - Fast：每秒跑 2 米。
>
> 当 Fast 到达终点时，Slow 在哪里？
>
> <img src="./assets/CleanShot%202026-12-09%20at%2012.22.38%20AM.png" alt="CleanShot 2026-12-09 at 12.22.38 AM" style="zoom:80%;" />
>
> 当 Fast 跑完 100 米时，Slow 刚好跑完 50 米。
>
> 因为：
>
> \[ \text{Fast Distance}=2\times\text{Slow Distance} \]
>
> 所以：
>
> \[ \text{Slow Distance}=\frac{\text{Fast Distance}}{2} \]
>
> **只要 Fast 走完整段距离，Slow 就会走过一半的距离。**
>
> 这就是 Slow and Fast Pointers 的核心数学原理。

它的原理非常简单：

- `slow` 每次移动一个 Node。
- `fast` 每次移动两个 Node。
- 当 `fast` 到达末端或无法再移动两步时，`slow` 就位于中间位置。

![CleanShot 2026-12-07 at 11.10.44 PM](./assets/CleanShot%202026-12-07%20at%2011.10.44%20PM.png)

![CleanShot 2026-12-07 at 11.10.51 PM](./assets/CleanShot%202026-12-07%20at%2011.10.51%20PM.png)

![CleanShot 2026-12-07 at 11.10.59 PM](./assets/CleanShot%202026-12-07%20at%2011.10.59%20PM.png)

Java Code

```
ListNode slow = head;
ListNode fast = head;

while (fast.next != null && fast.next.next != null) {
    slow = slow.next;
    fast = fast.next.next;
}
```

执行完毕后，`slow` 指向 Node 3。

接下来，将 Linked List 分成两个独立的 Linked Lists：

```
ListNode second = slow.next;
slow.next = null;
```

![CleanShot 2026-12-07 at 11.11.53 PM](./assets/CleanShot%202026-12-07%20at%2011.11.53%20PM.png)

注意，`slow.next = null` 非常重要。它将两个 Linked Lists 彻底断开，避免之后 Merge 时出现 Cycle。

Step 2：Reverse the Second Half

现在我们有：

```
First:   1 → 2 → 3 → null

Second:  4 → 5 → 6 → null
```

我们需要将第二个 Linked List Reverse。

这实际上就是 **206. Reverse Linked List** 的解法。

使用三个 Reference：

| Reference | 作用                      |
| --------- | ------------------------- |
| `prev`    | 指向前一个已经处理的 Node |
| `second`  | 指向当前正在处理的 Node   |
| `temp`    | 暂时保存下一个 Node       |

Java Code

```
ListNode prev = null;

while (second != null) {
    // 保存下一个 Node，避免失去 Reference
    ListNode temp = second.next;

    // 反转当前 Node 的 next
    second.next = prev;

    // prev 移动到当前 Node
    prev = second;

    // second 移动到下一个 Node
    second = temp;
}
```

执行完毕后，`prev` 就是第二个 Linked List 的新 Head。

```
head → 1 → 2 → 3 → null

prev → 6 → 5 → 4 → null
```

Step 3：Merge Two Linked Lists Alternately

这是整道题最关键的部分。

现在，我们拥有两个 Linked Lists：

```
First:   1 → 2 → 3 → null

Second:  6 → 5 → 4 → null
```

我们不需要比较 Node 的大小，而是交替取出两个 Linked Lists 的 Node。

首先定义：

```
ListNode first = head;
second = prev;
```

第一次 Merge 的过程

假设 `first` 指向 Node 1，`second` 指向 Node 6。

我们需要将：

```
1 → 2
6 → 5
```

变成：

```
1 → 6 → 2
```

但是，如果直接修改 `first.next`，就会失去 Node 2 的 Reference。

因此，修改任何连接之前，需要先保存两个 Linked Lists 的下一个 Node。

![CleanShot 2026-12-07 at 11.12.38 PM](./assets/CleanShot%202026-12-07%20at%2011.12.38%20PM.png)

![CleanShot 2026-12-07 at 11.13.02 PM](./assets/CleanShot%202026-12-07%20at%2011.13.02%20PM.png)

![CleanShot 2026-12-07 at 11.13.16 PM](./assets/CleanShot%202026-12-07%20at%2011.13.16%20PM.png)

![CleanShot 2026-12-07 at 11.13.30 PM](./assets/CleanShot%202026-12-07%20at%2011.13.30%20PM.png)

![CleanShot 2026-12-07 at 11.13.45 PM](./assets/CleanShot%202026-12-07%20at%2011.13.45%20PM.png)

Java Code

```
ListNode first = head;
second = prev;

while (second != null) {

    // 保存两个 Linked Lists 的下一个 Node
    ListNode temp1 = first.next;
    ListNode temp2 = second.next;

    // 将 second 插入 first 后面
    first.next = second;
    second.next = temp1;

    // 移动到下一组需要处理的 Node
    first = temp1;
    second = temp2;
}
```

为什么使用 `while (second != null)`？

因为第二个 Linked List 的长度一定小于或等于第一个 Linked List。

例如，原本有 5 个 Node：

```
First:   1 → 2 → 3 → null

Second:  5 → 4 → null
```

Merge 完成后：

```
1 → 5 → 2 → 4 → 3 → null
```

当 `second == null` 时，第一个 Linked List 剩余的 Node 已经处于正确的位置，因此不需要额外处理。

### 26.3 Solution

Java

```
class Solution {
    public void reorderList(ListNode head) {

        if (head == null || head.next == null) {
            return;
        }

        // Step 1: Find the middle
        // 找到 Linked List 的中间位置

        ListNode slow = head;
        ListNode fast = head;

        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }

        // 保存第二个 Linked List 的 Head
        ListNode second = slow.next;

        // 将 Linked List 分成两个独立的部分
        slow.next = null;


        // Step 2: Reverse the second half
        // 反转第二个 Linked List

        ListNode prev = null;

        while (second != null) {

            // 保存下一个 Node
            ListNode temp = second.next;

            // 反转当前 Node 的 next
            second.next = prev;

            // 移动两个 Reference
            prev = second;
            second = temp;
        }


        // Step 3: Merge two lists alternately
        // 交替连接两个 Linked Lists

        ListNode first = head;
        second = prev;

        while (second != null) {

            // 保存两个 Linked Lists 的下一个 Node
            ListNode temp1 = first.next;
            ListNode temp2 = second.next;

            // 将 second 插入 first 后面
            first.next = second;
            second.next = temp1;

            // 移动到下一组 Node
            first = temp1;
            second = temp2;
        }
    }
}
```

为什么 Return Type 是 `void`？

因为我们直接修改原本 Linked List 中每个 Node 的 `next`。

而且重新排列之后，第一个 Node 始终没有改变，所以 `head` 仍然指向正确的第一个 Node，不需要返回新的 Head。

Time and Space Complexity

| Operation                 | Time Complexity |
| ------------------------- | --------------- |
| Find Middle               | \(O(n)\)        |
| Reverse Second Half       | \(O(n)\)        |
| Merge Two Lists           | \(O(n)\)        |
| **Total Time Complexity** | \(O(n)\)        |
| **Space Complexity**      | \(O(1)\)        |

Space Complexity 是 \(O(1)\)，因为我们只使用固定数量的 Reference，没有创建新的 Node，也没有使用额外的 Array 或 Stack。

Key Takeaway

这道题看起来比较复杂，但实际上是三个经典 Linked List 技巧的组合。

![CleanShot 2026-12-07 at 11.15.04 PM](./assets/CleanShot%202026-12-07%20at%2011.15.04%20PM.png)

最重要的 Algorithmic Thinking 是：当一个复杂的问题难以直接解决时，观察目标结果的规律，然后将其拆解成多个已经知道如何解决的小问题。

对于这道题，只需要记住：

**Find Middle → Split → Reverse → Merge**

---

## 27. Remove Nth Node From End of List

### 27.1 Question

**LeetCode 19**

给你一个 Linked List 的 `head` 和一个整数 `n`，要求你删除**从尾部数第 n 个 Node**，然后返回删除后的 `head`。

例如：

```
head = [1, 2, 3, 4, 5]
n = 2
```

![CleanShot 2026-12-09 at 9.38.06 AM](./assets/CleanShot%202026-12-09%20at%209.38.06%20AM.png)

因为从尾部数第二个 Node 是 `4`，所以删除它。

```
Output: [1, 2, 3, 5]
```

### 27.2 Idea

从 First Principles 思考

如何删除 Linked List 中的 Node？

Linked List 和 Array 不同。我们不需要移动后面的元素，只需要修改 Node 的 `next`。

![CleanShot 2026-12-09 at 9.38.28 AM](./assets/CleanShot%202026-12-09%20at%209.38.28%20AM.png)

假设 `current` 指向 Node `3`，那么只需要：

```
current.next = current.next.next;
```

就可以跳过 Node `4`。

因此，这道题真正的核心不是如何删除 Node，而是：

**如何找到需要删除的 Node 的前一个 Node？**

最容易想到的方法：Two Pass

假设 Linked List 的长度是 `L`。

从尾部数第 `n` 个 Node，相当于从头部数第 `L - n + 1` 个 Node。

所以它的前一个 Node，就是从头部数第 `L - n` 个 Node。

例如：

```
L = 5
n = 2

L - n = 3
```

![CleanShot 2026-12-09 at 9.38.56 AM](./assets/CleanShot%202026-12-09%20at%209.38.56%20AM.png)

我们可以：

1. 第一次遍历 Linked List，计算长度。
2. 第二次遍历，找到第 `L - n` 个位置。
3. 修改 `next`，删除目标 Node。

这个方法完全正确，但需要遍历两次。

**有没有办法在不知道 Linked List 长度的情况下，只进行一次遍历就找到目标位置？**

这就是 Two Pointers 方法的设计动机。

最优解法：Two Pointers

核心思想

我们使用两个 Pointer：

- `fast`：负责寻找 Linked List 的尾部。
- `slow`：负责定位需要删除的 Node 的前一个 Node。

假设我们让 `fast` 比 `slow` 提前 `n` 步，然后让它们以相同的速度向前移动。

因为它们的移动速度相同，所以它们之间的距离永远保持不变。

当 `fast` 到达最后一个 Node 时，`slow` 就会刚好位于目标 Node 的前面。

Step-by-step Visualization

这里先加入一个 `dummy` Node，稍后会解释为什么需要它。

<img src="./assets/CleanShot%202026-12-09%20at%209.39.52%20AM.png" alt="CleanShot 2026-12-09 at 9.39.52 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-09%20at%209.40.10%20AM.png" alt="CleanShot 2026-12-09 at 9.40.10 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-09%20at%209.40.16%20AM.png" alt="CleanShot 2026-12-09 at 9.40.16 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-09%20at%209.40.23%20AM.png" alt="CleanShot 2026-12-09 at 9.40.23 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-09%20at%209.40.30%20AM.png" alt="CleanShot 2026-12-09 at 9.40.30 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-09%20at%209.40.37%20AM.png" alt="CleanShot 2026-12-09 at 9.40.37 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-09%20at%209.40.44%20AM.png" alt="CleanShot 2026-12-09 at 9.40.44 AM" style="zoom:80%;" />

为什么这个方法一定有效？

假设 `n = 2`，我们让 `fast` 永远领先 `slow` 两步。

当 `fast` 到达最后一个 Node 时：

<img src="./assets/CleanShot%202026-12-09%20at%209.45.01%20AM.png" alt="CleanShot 2026-12-09 at 9.45.01 AM" style="zoom:80%;" />

因为：

- `fast` 指向倒数第 1 个 Node。
- `slow` 在 `fast` 后面 `n` 步，所以指向倒数第 `n + 1` 个 Node。
- `slow.next` 就是倒数第 `n` 个 Node。

所以直接删除 `slow.next` 即可。

这个算法巧妙的地方是：**我们利用两个 Pointer 之间的固定距离，代替了对 Linked List 长度的计算。**

为什么需要 Dummy Node？

考虑一个特殊情况：

```
head = [1, 2, 3]
n = 3
```

我们需要删除第一个 Node，也就是 `head`。

<img src="./assets/CleanShot%202026-12-09%20at%209.45.20%20AM.png" alt="CleanShot 2026-12-09 at 9.45.20 AM" style="zoom:80%;" />

如果没有 `dummy`，第一个 Node 没有前一个 Node，我们就需要额外处理这种情况。

加入 `dummy` 后，每一个真正的 Node 都拥有前一个 Node，包括 `head`。

这样所有删除操作都可以使用相同的代码：

```
slow.next = slow.next.next;
```

最后返回 `dummy.next`，因为原本的 `head` 可能已经被删除。

### 27.3 Solution

Java

```
class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {

        // 创建 dummy Node，避免删除 head 时需要特殊处理
        ListNode dummy = new ListNode(0);
        dummy.next = head;

        ListNode fast = dummy;
        ListNode slow = dummy;

        // 让 fast 提前 n 步
        // 在两个 Pointer 之间建立固定距离
        for (int i = 0; i < n; i++) {
            fast = fast.next;
        }

        // 两个 Pointer 同时移动
        // 直到 fast 到达最后一个 Node
        while (fast.next != null) {
            fast = fast.next;
            slow = slow.next;
        }

        // 此时 slow 指向目标 Node 的前一个 Node
        // 跳过目标 Node，完成删除
        slow.next = slow.next.next;

        // 返回删除后的真正 head
        return dummy.next;
    }
}
```

注意这里使用的是 `while (fast.next != null)`，而不是 `while (fast != null)`，因为我们需要让 `fast` 停留在最后一个 Node，而不是移动到 `null`。

Time and Space Complexity

| Complexity       | Result | 原因                                       |
| ---------------- | ------ | ------------------------------------------ |
| Time Complexity  | O(L)   | 一次线性遍历                               |
| Space Complexity | O(1)   | 只使用固定数量的 Pointer 和一个 dummy Node |

其中 `L` 是 Linked List 的长度。

What should you remember?

这道题最值得学习的不是代码本身，而是两个可以重复使用的设计思想：

- **Fixed-gap Two Pointers**：利用两个 Pointer 之间的固定距离，在不知道 Linked List 长度的情况下定位倒数第几个 Node。
- **Dummy Node**：人为提供一个前置 Node，让涉及 `head` 的操作和普通 Node 的操作使用相同的逻辑。

以后遇到 Linked List 中涉及 **Nth Node from End** 的问题，应该优先想到 Fixed-gap Two Pointers。

---

## 28. Copy List with Random Pointer

### 28.1 Question

**LeetCode 138**

这道题的核心并不是如何遍历 Linked List，而是如何**复制 Object，以及如何保留 Object 之间的引用关系（Reference）。**

要理解这道题，我们需要先理解 Random Pointer、Deep Copy，以及为什么普通 Linked List 的复制方法无法直接解决这个问题。

普通 Linked List

在之前学习的 Singly Linked List 中，每个 Node 有两个属性：

```
class ListNode {
    int val;
    ListNode next;
}
```

- `val`：当前 Node 存储的值。
- `next`：指向下一个 Node 的 Reference。

![CleanShot 2026-12-10 at 12.09.37 AM](./assets/CleanShot%202026-12-10%20at%2012.09.37%20AM.png)

这道题的 Linked List

每个 Node 多了一个属性：`random`。

```
class Node {
    int val;
    Node next;
    Node random;

    public Node(int val) {
        this.val = val;
        this.next = null;
        this.random = null;
    }
}
```

`random` 可以指向 Linked List 中的任何一个 Node，包括自己，也可以是 `null`。

![CleanShot 2026-12-10 at 12.10.04 AM](./assets/CleanShot%202026-12-10%20at%2012.10.04%20AM.png)

题目中的 Input：

```
[[7,null],[13,0],[11,4],[10,2],[1,0]]
```

每一组数据都是 `[val, random_index]`。

| Index | val  | random_index | random 指向 |
| ----- | ---- | ------------ | ----------- |
| 0     | 7    | null         | null        |
| 1     | 13   | 0            | Node 7      |
| 2     | 11   | 4            | Node 1      |
| 3     | 10   | 2            | Node 11     |
| 4     | 1    | 0            | Node 7      |

注意，`random` 并不是指向一个随机生成的 Node。它的指向关系已经确定，只是不像 `next` 那样必须按照顺序指向下一个 Node。

另外，LeetCode 只是使用 Array 来展示这个 Linked List。你的 Method 实际收到的只有 `head`，而不是这个 Array，也没有直接提供 `random_index`。

什么是 Deep Copy？

题目要求我们创建一个完全独立的新 Linked List。

假设有两个 Node：

```
Node original = new Node(7);
Node copy = original;
```

这并没有创建新的 Node，只是让两个 Reference 指向同一个 Object。

![CleanShot 2026-12-10 at 12.10.22 AM](./assets/CleanShot%202026-12-10%20at%2012.10.22%20AM.png)

要创建新的 Object，需要使用 `new`：

```
Node copy = new Node(original.val);
```

但是，仅仅复制 `val` 还不够。

如果这样写：

```
Node copy = new Node(original.val);

copy.next = original.next;
copy.random = original.random;
```

虽然创建了新的 Node，但它的 `next` 和 `random` 仍然指向原本 Linked List 中的 Node。这属于 Shallow Copy，而不是题目要求的 Deep Copy。

**Deep Copy 要求：**

- 创建完全独立的 n 个新 Node。
- 每个新 Node 保留原本 Node 的 `val`。
- 保留所有 `next` 和 `random` 的指向关系。
- 新 Linked List 中的任何 Pointer 都不能指向原本 Linked List 中的 Node。

### 28.2 Idea

从 First Principles 思考解决方法

假设我们有一个简单的 Linked List：

![CleanShot 2026-12-10 at 12.10.39 AM](./assets/CleanShot%202026-12-10%20at%2012.10.39%20AM.png)

当我们遍历到 Node A 时，可以创建一个新的 Node A'：

```
Node copy = new Node(current.val);
```

但是马上遇到了一个问题：

**A.random 指向 C，可是我们还没有创建 C'，那么 A'.random 应该指向谁？**

这就是这道题真正的难点。

我们可以将问题拆分成两个独立的步骤：

1. 先创建所有新 Node，暂时不处理任何 Pointer。
2. 等所有新 Node 都存在之后，再建立它们之间的 Pointer 关系。

但这样又产生另一个问题：我们如何根据原本的 Node C，找到对应的新 Node C'？

这正是 HashMap 可以解决的问题。

HashMap + Two Passes

我们使用一个 HashMap 来记录原本 Node 和新 Node 之间的对应关系。

```
Map<Node, Node> map = new HashMap<>();
```

这里：

- Key：Original Node。
- Value：对应的 Copied Node。

Step 1：第一次遍历，创建所有新 Node

```
Node current = head;

while (current != null) {
    map.put(current, new Node(current.val));
    current = current.next;
}
```

![CleanShot 2026-12-10 at 12.10.56 AM](./assets/CleanShot%202026-12-10%20at%2012.10.56%20AM.png)

第一次遍历结束后，HashMap 中存储了：

| Key (Original Node) | Value (Copied Node) |
| ------------------- | ------------------- |
| Node 7              | Node 7'             |
| Node 13             | Node 13'            |
| Node 11             | Node 11'            |
| Node 10             | Node 10'            |
| Node 1              | Node 1'             |

此时，所有新 Node 都已经存在，但它们的 `next` 和 `random` 都还是 `null`。

注意，这里使用的是 `Node` Object 作为 Key，而不是 `int val`。因为不同 Node 可能具有相同的 `val`，但仍然是不同的 Object。

Step 2：第二次遍历，建立 Pointer 关系

现在我们可以通过 HashMap 找到任何 Original Node 对应的 Copied Node。

假设当前正在处理 Node 13：

```
Node copy = map.get(current);
```

这会找到 Node 13'。

我们知道：

```
current.next    // Original Node 11
current.random  // Original Node 7
```

因此：

```
copy.next = map.get(current.next);
copy.random = map.get(current.random);
```

就相当于：

```
13'.next   → 11'
13'.random → 7'
```

关键在于，我们不是直接复制 Pointer，而是利用 HashMap 将指向 Original Node 的 Reference 转换为指向 Copied Node 的 Reference。

第二次遍历的完整逻辑：

```
current = head;

while (current != null) {
    Node copy = map.get(current);

    copy.next = map.get(current.next);
    copy.random = map.get(current.random);

    current = current.next;
}
```

Step 3：返回新的 head

```
return map.get(head);
```

原本的 `head` 指向 Node 7，而 `map.get(head)` 就会返回新创建的 Node 7'。

### 28.3 Solution

Java — HashMap + Two Passes

```
class Solution {
    public Node copyRandomList(Node head) {

        // Edge Case：空 Linked List
        if (head == null) {
            return null;
        }

        // Key: Original Node
        // Value: Copied Node
        Map<Node, Node> map = new HashMap<>();

        Node current = head;

        // First Pass：创建所有新的 Node
        while (current != null) {

            // 创建新 Node，并记录对应关系
            map.put(current, new Node(current.val));

            current = current.next;
        }

        // 回到 Linked List 的起点
        current = head;

        // Second Pass：建立 next 和 random 关系
        while (current != null) {

            // 找到当前 Original Node 对应的新 Node
            Node copy = map.get(current);

            // 找到 original.next 对应的新 Node
            copy.next = map.get(current.next);

            // 找到 original.random 对应的新 Node
            copy.random = map.get(current.random);

            current = current.next;
        }

        // 返回新 Linked List 的 head
        return map.get(head);
    }
}
```

为什么不需要判断 random 是否为 null？

你可能会疑惑：

```
copy.random = map.get(current.random);
```

如果 `current.random` 是 `null`，会不会发生 NullPointerException？

不会，因为 Java 的 `HashMap` 支持 `null` 作为 Key。

我们的 HashMap 没有存储 `null` 这个 Key，因此：

```
map.get(null); // returns null
```

所以同一行代码就能处理正常情况和 `null` 的情况，`next` 也是如此。

Time and Space Complexity

| Complexity                 | Result | 原因                                           |
| -------------------------- | ------ | ---------------------------------------------- |
| Time Complexity            | O(n)   | 遍历 Linked List 两次，HashMap 操作平均为 O(1) |
| Auxiliary Space Complexity | O(n)   | HashMap 存储 n 组对应关系                      |

创建新 Linked List 所需的 O(n) Output Space 通常不计入 Auxiliary Space Complexity。

还有更优化的 Solution 吗？

有，另一种方法叫 **Interweaving（也称 Interleaving）**，不需要 HashMap。

它的核心思想是将每个新 Node 暂时插入对应的 Original Node 后面。

![CleanShot 2026-12-10 at 12.11.44 AM](./assets/CleanShot%202026-12-10%20at%2012.11.44%20AM.png)

因为每个 Original Node 的下一个 Node 暂时就是它对应的 Copied Node，所以可以通过：

```
current.next.random = current.random.next;
```

建立 `random` 的关系（需要先判断 `current.random` 是否为 `null`）。

| Solution     | Time | Auxiliary Space |
| ------------ | ---- | --------------- |
| HashMap      | O(n) | O(n)            |
| Interweaving | O(n) | O(1)            |

Interweaving 的空间效率更高，但需要暂时修改并最终恢复 Original Linked List，代码也更加复杂。

建议先掌握 HashMap Solution，因为它不仅适用于 Linked List，也能帮助你理解后续的 Graph Deep Copy 问题，例如 LeetCode 133. Clone Graph。

Key Takeaway

这道题最值得学习的是一种通用的 Object 复制思想：

**先创建所有 Object，再建立 Object 之间的引用关系。**

```
// 创建对应的 Object
map.put(original, new Node(original.val));

// 转换 Object 之间的 Reference
copy.next = map.get(original.next);
copy.random = map.get(original.random);
```

HashMap 在这里充当了 Original Object 与 Copied Object 之间的 Mapping Table，让我们能够完整地复制数据结构，同时保留其内部的引用关系。

---

## 29. Add Two Numbers

### 29.1 Question

**LeetCode 2**

题目给你两个 non-empty Linked Lists，分别代表两个非负整数（Non-negative Integers）。

每个 Node 只储存一个 digit（0–9），而且数字以 **Reverse Order** 储存。

<img src="./assets/CleanShot%202026-12-11%20at%208.51.11%20AM.png" alt="CleanShot 2026-12-11 at 8.51.11 AM" style="zoom:80%;" />

注意：

```
l1 = [2, 4, 3]  →  342
l2 = [5, 6, 4]  →  465
```

并不是 `243` 和 `564`。

题目要求你将这两个数字相加：

\[ 342+465=807 \]

然后将答案同样以 Reverse Order 的 Linked List 返回。

<img src="./assets/CleanShot%202026-12-11%20at%208.51.29%20AM.png" alt="CleanShot 2026-12-11 at 8.51.29 AM" style="zoom:80%;" />

```
Output: [7, 0, 8]
```

### 29.2 Idea

这道题主要考察三个知识点：

- Linked List 的遍历与构建
- Carry（进位）的处理
- Dummy Node 的使用

它的核心思想其实就是我们小学学习的**竖式加法（Column Addition）**，只不过数字不再以 `int` 的形式储存，而是以 Linked List 的形式储存。

为什么题目使用 Reverse Order？

这是理解这道题设计的关键。

回想一下，我们平时做竖式加法时：

<img src="./assets/CleanShot%202026-12-11%20at%208.51.49%20AM.png" alt="CleanShot 2026-12-11 at 8.51.49 AM" style="zoom:80%;" />

我们必须从个位开始计算，因为低位产生的 Carry 会影响高位的计算。

但是 Singly Linked List 只能通过 `next` 从前往后遍历，不能直接向后遍历。

假设数字以正常顺序储存：

```
3 → 4 → 2 → null
        ↑
    需要从这里开始
```

我们就无法直接从个位开始计算，可能需要使用 Stack 或者 Reverse Linked List 来辅助处理。

但如果使用 Reverse Order：

```
2 → 4 → 3 → null
↑
直接从这里开始
```

Linked List 的遍历方向就刚好与竖式加法的计算方向一致。

**Reverse Order 让我们只需要遍历一次 Linked List，就能够完成整个加法过程。**

Derive the Solution from First Principles

Step 1：如何计算每一个 digit？

假设现在有两个数字：

```
int x = 4;
int y = 6;
```

相加得到：

```
int sum = x + y; // 10
```

但是题目规定，每个 Node 只能储存一个 digit。

所以我们不能直接创建一个储存 `10` 的 Node。

我们需要将 `10` 拆成两个部分：

<img src="./assets/CleanShot%202026-12-11%20at%208.52.21%20AM.png" alt="CleanShot 2026-12-11 at 8.52.21 AM" style="zoom:80%;" />

因此，我们可以使用两个 Mathematical Operations：

```
int digit = sum % 10;
int carry = sum / 10;
```

在 Java 中，两个 `int` 进行除法时，小数部分会被舍弃（向零截断）。

| sum  | `sum % 10` | `sum / 10` |
| ---- | ---------- | ---------- |
| 7    | 7          | 0          |
| 9    | 9          | 0          |
| 10   | 0          | 1          |
| 15   | 5          | 1          |
| 19   | 9          | 1          |

这两个 Operations 可以处理所有可能的 digit 加法。

Step 2：不要忘记上一次的 Carry

假设我们正在计算百位，而上一次计算十位时产生了 Carry。

那么当前的计算就不仅仅是：

```
sum = x + y;
```

而应该是：

```
sum = x + y + carry;
```

所以，整个 Algorithm 最核心的三行代码就是：

```
int sum = x + y + carry;

int digit = sum % 10;
carry = sum / 10;
```

What about Edge Cases?

现在我们已经理解了最基本的 Algorithm，但是还有两个重要问题必须解决。

Case 1：两个 Linked Lists 的长度不一样

假设：

```
l1 = 2 → 4 → 3    (342)
l2 = 5 → 6        (65)
```

<img src="./assets/CleanShot%202026-12-11%20at%208.53.33%20AM.png" alt="CleanShot 2026-12-11 at 8.53.33 AM" style="zoom:80%;" />

当 `l2` 遍历完毕时，`l1` 还有一个 Node。

我们只需要将不存在的 digit 当作 `0` 处理。

```
int x = (l1 != null) ? l1.val : 0;
int y = (l2 != null) ? l2.val : 0;
```

这里使用的是 Ternary Operator。

例如第一行相当于：

```
int x;

if (l1 != null) {
    x = l1.val;
} else {
    x = 0;
}
```

这样既可以处理长度不一致的问题，也可以避免 `NullPointerException`。

Case 2：最后还有剩余的 Carry

假设：

```
l1 = [9, 9]  // 99
l2 = [1]     // 1
```

\[ 99+1=100 \]

| Iteration | x    | y    | Old Carry | Sum  | Digit | New Carry |
| --------- | ---- | ---- | --------- | ---- | ----- | --------- |
| 1         | 9    | 1    | 0         | 10   | 0     | 1         |
| 2         | 9    | 0    | 1         | 10   | 0     | 1         |
| 3         | 0    | 0    | 1         | 1    | 1     | 0         |

虽然第二次 Iteration 后，两个 Linked Lists 都已经遍历完毕，但是 Carry 仍然是 `1`。

<img src="./assets/CleanShot%202026-12-11%20at%208.53.55%20AM.png" alt="CleanShot 2026-12-11 at 8.53.55 AM" style="zoom:80%;" />

因此，我们必须额外创建一个 Node 来储存最后的 Carry。

Deriving the While Loop Condition

现在我们可以推导出正确的 Loop Condition。

```
while (l1 != null || l2 != null || carry != 0)
```

为什么是 `||`，而不是 `&&`？

因为只要以下任何一个条件成立，我们就还有工作需要完成。

| Condition    | 意思                      |
| ------------ | ------------------------- |
| `l1 != null` | 第一个数字还没有处理完    |
| `l2 != null` | 第二个数字还没有处理完    |
| `carry != 0` | 还有剩余的 Carry 需要处理 |

只有当三个条件都不成立时，我们才能结束 Loop。

这个设计很巧妙，因为不需要在 Loop 外面额外处理长度不一致或最后剩余 Carry 的情况。

How to Build the Result Linked List?

每次计算出一个 digit，我们都需要创建一个新的 Node，并将它连接到 Result Linked List 的末尾。

这里可以使用 **Dummy Node**。

```
ListNode dummy = new ListNode(0);
ListNode current = dummy;
```

Dummy Node 是一个辅助 Node，它不属于最终答案。

<img src="./assets/CleanShot%202026-12-11%20at%208.54.15%20AM.png" alt="CleanShot 2026-12-11 at 8.54.15 AM" style="zoom:80%;" />

这里两个 References 有不同的职责：

| Reference | 职责                                                         |
| --------- | ------------------------------------------------------------ |
| `dummy`   | 永远指向 Dummy Node，用来找到最终 Linked List 的 head        |
| `current` | 永远指向当前 Result Linked List 的最后一个 Node，用来连接新的 Node |

每次加入新的 Node 时，我们执行：

```
current.next = new ListNode(digit);
current = current.next;
```

最后返回：

```
return dummy.next;
```

使用 Dummy Node 的好处是，我们不需要对第一个 Node 进行特殊处理。每个 Node 都可以使用完全相同的方式加入 Linked List。

### 29.3 Solution

Java

```
class Solution {
    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {

        // 创建 Dummy Node，方便构建 Result Linked List
        ListNode dummy = new ListNode(0);

        // current 永远指向 Result Linked List 的最后一个 Node
        ListNode current = dummy;

        // 储存上一次计算产生的 Carry
        int carry = 0;

        // 只要还有 digit 或 Carry 需要处理，就继续 Loop
        while (l1 != null || l2 != null || carry != 0) {

            // 如果 Node 已经不存在，就将 digit 当作 0
            int x = (l1 != null) ? l1.val : 0;
            int y = (l2 != null) ? l2.val : 0;

            // 当前两个 digit 加上之前的 Carry
            int sum = x + y + carry;

            // 计算下一次 Iteration 所需要的 Carry
            carry = sum / 10;

            // 取出个位数字，创建并连接新的 Node
            current.next = new ListNode(sum % 10);

            // 将 current 移动到刚刚创建的 Node
            current = current.next;

            // 将 l1 移动到下一个 Node（如果存在）
            if (l1 != null) {
                l1 = l1.next;
            }

            // 将 l2 移动到下一个 Node（如果存在）
            if (l2 != null) {
                l2 = l2.next;
            }
        }

        // 跳过 Dummy Node，返回真正的 head
        return dummy.next;
    }
}
```

注意，我们不可以直接写：

```
l1 = l1.next;
l2 = l2.next;
```

因为两个 Linked Lists 的长度可能不一样。如果其中一个已经是 `null`，访问它的 `next` 就会产生 `NullPointerException`。

为什么不直接将 Linked List 转换成 Integer？

你可能会想到一个更直观的 Solution：

```
Linked List → Integer
Linked List → Integer
         ↓
     两数相加
         ↓
Integer → Linked List
```

对于比较小的数字，这确实可行。

但是 Linked List 可能代表一个非常大的整数，而 Java 的 Primitive Data Types 有固定的储存范围。

| Data Type | Maximum Value             |
| --------- | ------------------------- |
| `int`     | 2,147,483,647             |
| `long`    | 9,223,372,036,854,775,807 |

如果 Linked List 代表一个拥有几十位 digit 的整数，那么转换成 `int` 或 `long` 就会遇到 Integer Overflow。

虽然也可以使用 `BigInteger`，但是直接进行 digit-by-digit addition 不需要将整个数字转换成其他 Data Type。

我们每一次计算的 `sum` 最大只会是：

\[ 9+9+1=19 \]

因此，即使数字非常大，我们也可以安全地完成加法。

这也是这道题背后一个更通用的概念：**Arbitrary-Precision Arithmetic**，即不受固定整数位数限制的算术运算。

Time and Space Complexity

假设 `l1` 的长度是 \(m\)，`l2` 的长度是 \(n\)。

| Complexity      | Value            | Explanation                                   |
| --------------- | ---------------- | --------------------------------------------- |
| Time Complexity | \(O(\max(m,n))\) | 遍历两个 Linked Lists，最多额外处理一次 Carry |
| Auxiliary Space | \(O(1)\)         | 只使用固定数量的 Variables 和 References      |
| Output Space    | \(O(\max(m,n))\) | 需要创建新的 Result Linked List               |

这里需要区分 Auxiliary Space 和 Output Space。即使 Result Linked List 占用了额外空间，Algorithm 本身所使用的辅助空间仍然是 \(O(1)\)。

Summary Notes

这道题不需要复杂的 Data Structure 或 Algorithm。它实际上是将人类进行竖式加法的过程转换成 Linked List 操作。

记住以下四个核心设计即可：

| Problem                        | Solution                                             |
| ------------------------------ | ---------------------------------------------------- |
| 如何计算每一个 digit？         | `sum = x + y + carry`                                |
| 如何处理 Carry？               | `digit = sum % 10`，`carry = sum / 10`               |
| 如何处理不同长度和剩余 Carry？ | `while (l1 != null \|\| l2 != null \|\| carry != 0)` |
| 如何构建 Result Linked List？  | Dummy Node + current Reference                       |

最重要的是理解以下三行，而不是背诵整个 Solution：

```
int sum = x + y + carry;
carry = sum / 10;
current.next = new ListNode(sum % 10);
```

**整个 Algorithm 的本质就是：每次处理一个 digit，将当前结果储存在新的 Node，然后通过 Carry 将低位的计算结果传递给高位。**

---

## 30. Find the Duplicate Number

### 30.1 Question

**LeetCode 287**

题目给你一个 Array `nums`，并且有以下条件：

- Array 包含 `n + 1` 个 integers。
- 每个 integer 的取值范围都是 `[1, n]`。
- 只有一种数字重复出现，但这个数字可能出现两次或更多次。
- 不允许修改原本的 Array。
- 只能使用 O(1) extra space。

例如：

```
nums = [1, 3, 4, 2, 2];
```

![CleanShot 2026-12-13 at 9.20.47 AM](./assets/CleanShot%202026-12-13%20at%209.20.47%20AM-7124875.png)

Output：

```
2
```

注意，题目要求返回的是重复的 **value**，而不是它的 index。

例如 `[3, 3, 3, 3, 3]` 也是一个合法的 input，因为只有 `3` 这一种数字重复出现。

为什么一定存在重复数字？

因为有 `n + 1` 个元素，却只有 `n` 种可能的数字。

假设你有 5 个球，却只有 4 个盒子，每个球都必须放进一个盒子，那么至少有一个盒子会包含两个球。

这就是 **Pigeonhole Principle**，也是题目保证一定存在 duplicate number 的数学基础。

### 30.2 Idea

这道题表面上是一道 Array 题，但实际上最经典的解法是将 **Array 转换成 Linked List 的思维模型，再使用 Floyd's Cycle Detection Algorithm（Fast and Slow Pointers）**。

它真正考察的是：如何利用数据本身的特性，在不额外存储数据的情况下寻找重复元素。

为什么不使用普通的解法？

如果没有任何限制，这道题其实非常简单。

| Approach                | Time       | Extra Space | 符合题目要求？   |
| ----------------------- | ---------- | ----------- | ---------------- |
| Brute Force             | O(n²)      | O(1)        | 是，但很慢       |
| HashSet                 | O(n)       | O(n)        | 否，使用额外空间 |
| Sorting（in-place）     | O(n log n) | 视实现而定  | 否，修改 Array   |
| Binary Search on Value  | O(n log n) | O(1)        | 是               |
| Floyd's Cycle Detection | O(n)       | O(1)        | 是               |

例如，使用 `HashSet`，每遇到一个数字就将它存进去。如果发现某个数字已经存在，那么它就是 duplicate number。

但是 `HashSet` 最坏需要存储 n 个数字，违反了 O(1) extra space 的限制。

因此，我们需要寻找一种不依赖额外数据结构的方法。

从 First Principles 思考：如何将 Array 变成 Linked List？

这是整道题最重要、也最不容易想到的地方。

重新理解 Array 中的数字

正常情况下，我们只是将 Array 中的数字当作普通的数据。

```
nums = [1, 3, 4, 2, 2];
```

但是，请注意题目一个非常特殊的设计：

- Index 的范围是 `[0, n]`。
- Value 的范围是 `[1, n]`。

这意味着，**每一个 value 都是一个合法的 index！**

因此，我们可以将每个 value 理解为一个指向下一个 index 的 pointer。

```
next = nums[current];
```

就像 Linked List 中的：

```
next = current.next;
```

两者本质上都是告诉你下一个位置在哪里。

<img src="./assets/CleanShot%202026-12-13%20at%209.21.30%20AM.png" alt="CleanShot 2026-12-13 at 9.21.30 AM" style="zoom:80%;" />

从 index 0 开始不断移动

假设我们从 index `0` 开始，每次读取当前 index 对应的 value，然后跳到那个 index。

| Current index | `nums[current]` | Next index |
| ------------- | --------------- | ---------- |
| 0             | `nums[0] = 1`   | 1          |
| 1             | `nums[1] = 3`   | 3          |
| 3             | `nums[3] = 2`   | 2          |
| 2             | `nums[2] = 4`   | 4          |
| 4             | `nums[4] = 2`   | 2          |
| 2             | `nums[2] = 4`   | 4          |
| 4             | `nums[4] = 2`   | 2          |

你会发现，我们永远在 `2` 和 `4` 之间循环。

将整个过程画出来：

<img src="./assets/CleanShot%202026-12-13%20at%209.21.47%20AM.png" alt="CleanShot 2026-12-13 at 9.21.47 AM" style="zoom:80%;" />

这不就是我们之前学过的 Linked List Cycle 吗？

虽然原本的数据结构是 Array，但是通过将 value 解释为 pointer，我们在逻辑上构建出了一个 Linked List，而且完全不需要创建任何 `ListNode` object。

为什么 Duplicate Number 一定是 Cycle Entrance？

这是这道题的核心逻辑。

为什么一定存在 Cycle？

因为每一个 index 都会指向另一个合法的 index。

与普通的 Linked List 不同，这里不存在 `null`，所以我们永远可以继续移动。

但是 Array 的 index 数量是有限的。

当我们不断移动，又永远不能停止，最终就一定会再次访问某个已经访问过的 index，从而形成 Cycle。

为什么 Cycle Entrance 就是 Duplicate Number？

观察刚才的 Array：

```
nums = [1, 3, 4, 2, 2];
```

其中：

```
nums[3] = 2;
nums[4] = 2;
```

两个不同的 index，拥有相同的 value。

换成 Linked List 的思维，就是两个不同的 Node 指向同一个 Node。

<img src="./assets/CleanShot%202026-12-13%20at%209.22.07%20AM.png" alt="CleanShot 2026-12-13 at 9.22.07 AM" style="zoom:80%;" />

还有一个很重要的条件：所有 value 都至少是 `1`，所以没有任何 Node 可以指向 index `0`。

因此，从 index `0` 出发，一定是从 Cycle 外部进入 Cycle。

而 Cycle Entrance 一定至少有两个 incoming pointers：

- 一个来自 Cycle 外部。
- 一个来自 Cycle 内部。

这两个 pointer 指向同一个 index，意味着 Array 中至少有两个相同的 value。

由于题目保证只有一种数字重复出现，所以：

**找到 Cycle Entrance，就等于找到 Duplicate Number。**

现在，我们已经成功将一道 Array 问题转换成一道 Linked List Cycle 问题。

Floyd's Cycle Detection Algorithm

这个 Algorithm 也叫 Tortoise and Hare Algorithm。

它分成两个 Phase：

| Phase   | 目的                                   |
| ------- | -------------------------------------- |
| Phase 1 | 找到 Slow 和 Fast 的 Meeting Point     |
| Phase 2 | 利用 Meeting Point 找到 Cycle Entrance |

注意：**Meeting Point 不一定是 Cycle Entrance。**

Phase 1：让 Slow 和 Fast 相遇

我们创建两个 pointers：

```
int slow = 0;
int fast = 0;
```

每次 iteration：

```
slow = nums[slow];
fast = nums[nums[fast]];
```

`slow` 每次移动一步，而 `fast` 每次移动两步。

这里的：

```
fast = nums[nums[fast]];
```

其实就等同于 Linked List 中的：

```
fast = fast.next.next;
```

下面可以逐步模拟整个 Algorithm。

<img src="./assets/CleanShot%202026-12-13%20at%209.22.29%20AM.png" alt="CleanShot 2026-12-13 at 9.22.29 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-13%20at%209.22.44%20AM.png" alt="CleanShot 2026-12-13 at 9.22.44 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-13%20at%209.23.00%20AM.png" alt="CleanShot 2026-12-13 at 9.23.00 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-13%20at%209.23.12%20AM.png" alt="CleanShot 2026-12-13 at 9.23.12 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-13%20at%209.23.24%20AM.png" alt="CleanShot 2026-12-13 at 9.23.24 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-13%20at%209.23.38%20AM.png" alt="CleanShot 2026-12-13 at 9.23.38 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-13%20at%209.24.01%20AM.png" alt="CleanShot 2026-12-13 at 9.24.01 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-13%20at%209.24.14%20AM.png" alt="CleanShot 2026-12-13 at 9.24.14 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-13%20at%209.24.27%20AM.png" alt="CleanShot 2026-12-13 at 9.24.27 AM" style="zoom:80%;" />

Phase 1 的 Java code：

```
int slow = 0;
int fast = 0;

do {
    slow = nums[slow];
    fast = nums[nums[fast]];
} while (slow != fast);
```

这里使用 `do-while` 而不是普通的 `while`，是因为一开始 `slow` 和 `fast` 都等于 `0`。

如果直接使用 `while (slow != fast)`，Loop 根本不会执行。

`do-while` 可以保证两个 pointers 至少移动一次之后，才判断它们是否相遇。

Phase 2：寻找 Cycle Entrance

现在 Slow 和 Fast 都在 index `4`，但是答案实际上是 `2`。

接下来：

1. 将 Slow 重置到起点 `0`。
2. Fast 保持在 Meeting Point。
3. 两个 pointers 都改为每次移动一步。
4. 再次相遇的位置就是 Cycle Entrance。

```
slow = 0;

while (slow != fast) {
    slow = nums[slow];
    fast = nums[fast];
}
```

| Step  | Slow  | Fast  |
| ----- | ----- | ----- |
| Reset | 0     | 4     |
| 1     | 1     | 2     |
| 2     | 3     | 4     |
| 3     | **2** | **2** |

最终它们在 `2` 相遇，因此答案就是 `2`。

为什么 Phase 2 一定能够找到 Cycle Entrance？

Phase 2 看起来有点像魔法：为什么将一个 pointer 放回起点，然后以相同速度移动，就一定会在 Cycle Entrance 相遇？

实际上，这是一个数学关系。

<img src="./assets/CleanShot%202026-12-13%20at%209.24.49%20AM.png" alt="CleanShot 2026-12-13 at 9.24.49 AM" style="zoom:80%;" />

Step 1：比较两个 Pointer 移动的距离

假设 Slow 移动的总距离为 \(d\)。

由于 Fast 的速度是 Slow 的两倍，所以：

\[ \begin{aligned} Slow &= d\\ Fast &= 2d \end{aligned} \]

当它们在 Cycle 中相遇时，Fast 比 Slow 多走的距离一定是若干个完整的 Cycle。

假设 Cycle 的长度为 \(L\)：

\[ 2d-d=kL \]

因此：

\[ d=kL \]

也就是说，相遇时 Slow 移动的总距离一定是 Cycle 长度的整数倍。

Step 2：建立距离之间的关系

Slow 到达 Meeting Point 时，至少走过距离 \(a+b\)，也可能额外绕了几圈。

因此可以得出：

\[ a+b=mL \]

又因为：

\[ L=b+c \]

所以：

\[ \begin{aligned} a+b&=mL\\ a&=mL-b\\ a&=(m-1)L+c \end{aligned} \]

**这就是整个 Algorithm 最关键的数学关系。**

如果 Slow 从起点走 \(a\) 步，它会到达 Cycle Entrance。

与此同时，Fast 从 Meeting Point 走同样的 \(a\) 步，相当于走 \(c\) 步，再额外绕若干个完整的 Cycle。

最终也会到达 Cycle Entrance。

因此，即使我们不知道 Cycle 有多长，也不需要计算任何距离，只需要将 Slow 重置到起点，然后让它们以相同速度移动即可。

### 30.3 Solution

Java

```
class Solution {
    public int findDuplicate(int[] nums) {

        // 两个 pointers 都从 index 0 开始
        int slow = 0;
        int fast = 0;

        // Phase 1: Find the Meeting Point
        do {

            // Slow 每次移动一步
            slow = nums[slow];

            // Fast 每次移动两步
            fast = nums[nums[fast]];

        } while (slow != fast);


        // Phase 2: Find the Cycle Entrance

        // 将 Slow 重置到起点
        // Fast 保持在 Meeting Point
        slow = 0;

        while (slow != fast) {

            // 两个 pointers 都每次移动一步
            slow = nums[slow];
            fast = nums[fast];
        }

        // 相遇的位置就是 Cycle Entrance
        // 也就是 Duplicate Number
        return slow;
    }
}
```

虽然这个 Algorithm 背后的数学原理比较复杂，但实际的 code 非常简洁。

Complexity Analysis

| Complexity       | Result | 原因                                |
| ---------------- | ------ | ----------------------------------- |
| Time Complexity  | O(n)   | 两个 Phase 都最多需要线性数量的移动 |
| Space Complexity | O(1)   | 只使用两个 integer variables        |
| Modify Array     | No     | 只读取 Array，从不修改元素          |

完全满足题目的要求。

与 Linked List Cycle 的关系

你之前学习过的 Linked List Cycle 和这道题，其实使用的是同一个 Algorithm。

|                    | 141. Linked List Cycle | 142. Linked List Cycle II | 287. Find the Duplicate Number |
| ------------------ | ---------------------- | ------------------------- | ------------------------------ |
| Data Structure     | Linked List            | Linked List               | Array                          |
| 目的               | 判断是否有 Cycle       | 找到 Cycle Entrance       | 找到 Duplicate                 |
| 移动一步           | `node.next`            | `node.next`               | `nums[index]`                  |
| Phase 1            | 需要                   | 需要                      | 需要                           |
| Phase 2            | 不需要                 | 需要                      | 需要                           |
| Cycle 是否一定存在 | 否                     | 否                        | 是                             |

实际上，287 可以看作是隐藏了 Linked List 结构的 142。

Key Takeaway

<img src="./assets/CleanShot%202026-12-13%20at%209.25.19%20AM.png" alt="CleanShot 2026-12-13 at 9.25.19 AM" style="zoom:80%;" />

这道题最值得学习的不是 Floyd's Algorithm 的 code，而是 **Problem Transformation** 的思维方式。

Data Structure 不一定只取决于数据在 Memory 中是如何存储的，也取决于我们如何解释数据之间的关系。

虽然题目给的是 Array，但通过利用 value 与 index 之间的关系，我们可以将它视为一个 Linked List，甚至更广义地视为一个 Directed Graph。

一旦成功转换问题，原本看起来很难解决的 Array 问题，就变成了一个已经学习过的经典问题。

---

## 31. LRU Cache

### 31.1 Question

**LeetCode 146**

这道题和之前的 Linked List 题目有些不同。之前的题目通常是给你一个 Data Structure，让你对它进行操作；而这道题要求你**自己设计一个 Data Structure，并且保证它的操作效率**。

题目要求我们实现一个 `LRUCache` class：

```
class LRUCache {

    public LRUCache(int capacity) {

    }

    public int get(int key) {

    }

    public void put(int key, int value) {

    }
}
```

| Method               | 功能                                |
| -------------------- | ----------------------------------- |
| `LRUCache(capacity)` | 初始化 Cache，设置最大容量          |
| `get(key)`           | 获取对应的 value，不存在则返回 `-1` |
| `put(key, value)`    | 添加数据，或者更新已有的数据        |

除此之外，还有三个重要规则：

- 成功执行 `get()` 后，该 key 成为最近使用的 key。
- 执行 `put()` 添加或更新数据后，该 key 成为最近使用的 key。
- 如果 Cache 超过最大容量，就删除 Least Recently Used 的 key。

而且，题目要求 `get()` 和 `put()` 的平均 Time Complexity 都必须是 **O(1)**。

从 First Principles 理解 Cache

为什么需要 Cache？

假设你正在开发一个 Spring Boot Application，每次用户请求个人资料时，你都需要从 Database 查询数据。

<img src="./assets/CleanShot%202026-12-14%20at%209.34.24%20AM.png" alt="CleanShot 2026-12-14 at 9.34.24 AM" style="zoom:80%;" />

假设同一个用户在短时间内请求了 100 次个人资料，而资料完全没有改变，那么查询 Database 100 次就是一种资源浪费。

我们可以将第一次查询得到的结果暂时存放在 Memory 中，之后直接从 Memory 获取数据。

这就是 Cache 的基本思想。

<img src="./assets/CleanShot%202026-12-14%20at%209.34.47%20AM.png" alt="CleanShot 2026-12-14 at 9.34.47 AM" style="zoom:67%;" />

Cache 的主要目的是用额外的 Storage Space 换取更快的访问速度。

但是 Cache 的容量是有限的

Memory 并不是无限的，因此 Cache 通常会设置一个最大容量。

假设 Cache 只能存放 3 个数据：

![CleanShot 2026-12-14 at 9.37.15 AM](./assets/CleanShot%202026-12-14%20at%209.37.15%20AM.png)

现在我们想加入新的数据 `D`，但是 Cache 已经满了。

我们必须删除 `A`、`B` 或 `C` 中的其中一个。

**问题是：应该删除哪一个？**

这就产生了 Cache Eviction Policy，也就是决定 Cache 满了之后应该移除哪个数据的规则。

| Eviction Policy             | 删除规则             |
| --------------------------- | -------------------- |
| FIFO (First In, First Out)  | 删除最早加入的       |
| LRU (Least Recently Used)   | 删除最久没有被使用的 |
| LFU (Least Frequently Used) | 删除使用次数最少的   |
| Random Replacement          | 随机删除一个         |

这道题要求我们实现的是 **LRU**。

什么是 LRU？

LRU = Least Recently Used。

它背后的思想是：

**如果一个数据最近被使用过，那么它在不久的将来也可能再次被使用。**

这个思想与 Computer Science 中的 Temporal Locality 有关。

例如，你正在学习 Java，经常打开以下三个文件：

| 文件                  | 最后使用时间 |
| --------------------- | ------------ |
| `UserController.java` | 1 分钟前     |
| `UserService.java`    | 10 分钟前    |
| `Main.java`           | 3 小时前     |

如果 Cache 满了，LRU 就会优先删除 `Main.java`，因为它是最久没有被使用的文件。

注意，LRU 关注的是**最后一次使用的时间**，而不是加入 Cache 的时间，也不是总共使用了多少次。

通过动画理解 Example

假设 `capacity = 2`。

我们将 Cache 从左到右排列：

- 左边：Least Recently Used（LRU）
- 右边：Most Recently Used（MRU）

<img src="./assets/CleanShot%202026-12-14%20at%209.37.54%20AM.png" alt="CleanShot 2026-12-14 at 9.37.54 AM" style="zoom:67%;" />

<img src="./assets/CleanShot%202026-12-14%20at%209.38.09%20AM.png" alt="CleanShot 2026-12-14 at 9.38.09 AM" style="zoom:67%;" />

<img src="./assets/CleanShot%202026-12-14%20at%209.38.14%20AM.png" alt="CleanShot 2026-12-14 at 9.38.14 AM" style="zoom:67%;" />

<img src="./assets/CleanShot%202026-12-14%20at%209.38.19%20AM.png" alt="CleanShot 2026-12-14 at 9.38.19 AM" style="zoom:67%;" />

<img src="./assets/CleanShot%202026-12-14%20at%209.38.24%20AM.png" alt="CleanShot 2026-12-14 at 9.38.24 AM" style="zoom:67%;" />

这里最值得注意的是 `get(1)`：它不仅返回 value，还改变了 Cache 内部的使用顺序。

这也是 LRU Cache 和普通 HashMap 最大的区别之一。

### 31.2 Idea

这道题的核心不是记住 LRU Algorithm，而是理解为什么我们需要将 **HashMap 和 Doubly Linked List 结合起来**，才能满足题目的要求。

如何从 First Principles 推导出 Solution？

先不要急着写代码。

我们需要分析这个 Data Structure 到底需要具备什么能力。

| 操作                     | Time Complexity 要求 |
| ------------------------ | -------------------- |
| 根据 key 找到数据        | O(1)                 |
| 添加新数据               | O(1)                 |
| 更新已有数据             | O(1)                 |
| 将使用过的数据移动到最后 | O(1)                 |
| 找到并删除 LRU 数据      | O(1)                 |

有没有一个 Data Structure 可以同时满足所有这些要求？

第一种想法：使用 HashMap

我们已经知道，HashMap 可以根据 key 在平均 O(1) 时间内找到对应的 value。

```
HashMap<Integer, Integer> map = new HashMap<>();
```

![CleanShot 2026-12-14 at 9.39.46 AM](./assets/CleanShot%202026-12-14%20at%209.39.46%20AM.png)

这样就可以很容易地实现 `get()` 和 `put()`。

但是，普通 HashMap 不会维护数据被使用的先后顺序。

假设我们执行：

```
map.get(2);
map.get(1);
map.get(3);
```

HashMap 本身并不知道哪个 key 是 Least Recently Used。

所以，**单独使用 HashMap 不够。**

第二种想法：使用 ArrayList

我们可以使用 ArrayList 维护数据的使用顺序。

![CleanShot 2026-12-14 at 9.40.22 AM](./assets/CleanShot%202026-12-14%20at%209.40.22%20AM.png)

但是，如果我们删除 ArrayList 中间的元素，后面的元素就需要向前移动。

即使我们知道元素所在的 index，删除操作仍然需要 O(n)。

所以 ArrayList 也不符合要求。

第三种想法：使用 Singly Linked List

Linked List 的优势是删除元素时不需要移动其他元素，只需要修改 reference。

![CleanShot 2026-12-14 at 9.40.47 AM](./assets/CleanShot%202026-12-14%20at%209.40.47%20AM.png)

例如，删除 Node 2 只需要：

```
node1.next = node2.next;
```

但是这里有一个问题。

假设 HashMap 直接帮我们找到 Node 2，我们知道：

```
node2.next
```

却不知道 Node 2 前面的 Node 是谁。

因为 Singly Linked List 只能向后访问，不能向前访问。

为了找到 Node 1，我们可能需要从 `head` 开始遍历整个 Linked List，Time Complexity 又变成了 O(n)。

第四种想法：使用 Doubly Linked List

Doubly Linked List 和 Singly Linked List 的区别是，每一个 Node 同时保存两个 reference：

```
class Node {
    int key;
    int value;

    Node prev;
    Node next;
}
```

![CleanShot 2026-12-14 at 9.41.47 AM](./assets/CleanShot%202026-12-14%20at%209.41.47%20AM.png)

每个 Node 都知道自己前面和后面的 Node。

现在如果我们直接获得 Node 2，就可以通过：

```
node2.prev
node2.next
```

立即找到 Node 1 和 Node 3。

删除 Node 2 只需要：

```
node2.prev.next = node2.next;
node2.next.prev = node2.prev;
```

整个过程不需要遍历 Linked List，所以是 O(1)。

不过，Doubly Linked List 本身仍然存在一个问题：如果要根据 key 找到某个 Node，仍然需要 O(n)。

最终方案：HashMap + Doubly Linked List

既然两种 Data Structure 各有优势，为什么不将它们结合起来？

| 操作                 | HashMap   | Doubly Linked List |
| -------------------- | --------- | ------------------ |
| 根据 key 找到数据    | O(1) 平均 | O(n)               |
| 删除指定 Node        | —         | O(1)               |
| 维护使用顺序         | 不支持    | 支持               |
| 移动已知 Node 到末尾 | 不支持    | O(1)               |

我们让它们各自负责自己擅长的工作。

**HashMap 负责快速查找，Doubly Linked List 负责维护使用顺序。**

<img src="./assets/CleanShot%202026-12-14%20at%209.42.17%20AM.png" alt="CleanShot 2026-12-14 at 9.42.17 AM" style="zoom:67%;" />

注意，我们现在的 HashMap 并不是：

```
HashMap<Integer, Integer>
```

而是：

```
HashMap<Integer, Node>
```

因为我们不仅需要 value，还需要直接获得 Linked List 中对应的 Node，才能在 O(1) 时间内移动或者删除它。

这是整道题最重要的设计思想。

如何设计 Doubly Linked List？

使用两个 Dummy Nodes

和之前 Merge Two Sorted Lists 使用 Dummy Node 的思想类似，这里我们使用两个 Dummy Nodes：

- `head`：Linked List 的起始边界。
- `tail`：Linked List 的结束边界。

<img src="./assets/CleanShot%202026-12-14%20at%209.42.37%20AM.png" alt="CleanShot 2026-12-14 at 9.42.37 AM" style="zoom:67%;" />

`head` 和 `tail` 不存放真正的 Cache 数据，也不计入 capacity。

使用它们之后，我们永远可以通过：

```
head.next  // Least Recently Used Node
tail.prev  // Most Recently Used Node
```

找到对应的 Node（前提是 Cache 不为空）。

Dummy Nodes 的好处是，我们不需要针对第一个 Node、最后一个 Node、空 Linked List 等情况分别编写大量的 `if-else`。

我们只需要两个基本操作

整个 LRU Cache 可以建立在两个简单的 Helper Methods 上：

```
remove(Node node);
insert(Node node);
```

其中 `remove()` 将指定 Node 从 Linked List 中移除，而 `insert()` 将 Node 插入到 `tail` 前面，使它成为 MRU。

所谓的 Move to Most Recently Used，本质上就是：

```
remove(node);
insert(node);
```

深入理解两个 Helper Methods

`remove()` — 删除指定 Node

假设我们想删除 Node B。

<img src="./assets/CleanShot%202026-12-14%20at%209.56.12%20AM.png" alt="CleanShot 2026-12-14 at 9.56.12 AM" style="zoom:67%;" />

<img src="./assets/CleanShot%202026-12-14%20at%209.56.27%20AM.png" alt="CleanShot 2026-12-14 at 9.56.27 AM" style="zoom:67%;" />

<img src="./assets/CleanShot%202026-12-14%20at%209.56.45%20AM.png" alt="CleanShot 2026-12-14 at 9.56.45 AM" style="zoom:67%;" />

对应代码：

```
private void remove(Node node) {
    Node prev = node.prev;
    Node next = node.next;

    prev.next = next;
    next.prev = prev;
}
```

注意，这里的删除并不意味着 Java 立即销毁这个 Object，只是将它从 Linked List 中脱离。我们之后还可以将同一个 Node 插入其他位置。

`insert()` — 将 Node 插入到 tail 前面

假设我们想将 Node B 变成 MRU。

原本的 Linked List：

<img src="./assets/CleanShot%202026-12-14%20at%209.57.34%20AM.png" alt="CleanShot 2026-12-14 at 9.57.34 AM" style="zoom:67%;" />

我们需要建立四个 reference：

```
private void insert(Node node) {
    Node prev = tail.prev;

    // 让新 Node 知道自己的前后 Node
    node.prev = prev;
    node.next = tail;

    // 让前后 Node 指向新 Node
    prev.next = node;
    tail.prev = node;
}
```

如果你觉得这四行很难记，可以将它们分成两组：

**第一组：新 Node 指向别人。**

```
node.prev = prev;
node.next = tail;
```

**第二组：别人指向新 Node。**

```
prev.next = node;
tail.prev = node;
```

这样就完成了 Doubly Linked List 的插入。

### 31.3 Solution

Java — HashMap + Doubly Linked List

下面使用我们刚刚推导出来的 HashMap + Doubly Linked List 方案，并将解释直接放在代码的 comment 中。

```java
import java.util.HashMap;

class LRUCache {

    // Doubly Linked List 的 Node
    private static class Node {
        int key;
        int value;
        Node prev;
        Node next;

        Node(int key, int value) {
            this.key = key;
            this.value = value;
        }
    }

    private final int capacity;

    // 根据 key 在平均 O(1) 时间内找到对应的 Node
    private final HashMap<Integer, Node> map;

    // 两个 Dummy Nodes
    private final Node head;
    private final Node tail;

    public LRUCache(int capacity) {
        this.capacity = capacity;
        this.map = new HashMap<>();

        head = new Node(0, 0);
        tail = new Node(0, 0);

        // 初始化一个空的 Doubly Linked List
        head.next = tail;
        tail.prev = head;
    }

    public int get(int key) {

        // 从 HashMap 找到对应的 Node
        Node node = map.get(key);

        // 如果 key 不存在，返回 -1
        if (node == null) {
            return -1;
        }

        // 该 Node 刚刚被使用
        // 将它从原来的位置移除
        remove(node);

        // 再插入到 tail 前面，使其成为 MRU
        insert(node);

        return node.value;
    }

    public void put(int key, int value) {

        Node node = map.get(key);

        // Case 1: key 已经存在
        if (node != null) {

            // 更新原本的 value
            node.value = value;

            // 更新也属于一次使用
            // 将该 Node 移动到 MRU 的位置
            remove(node);
            insert(node);

            return;
        }

        // Case 2: key 不存在
        // 创建一个新的 Node
        Node newNode = new Node(key, value);

        // 存入 HashMap，方便之后快速查找
        map.put(key, newNode);

        // 新加入的数据属于 MRU
        insert(newNode);

        // 检查是否超过 Cache 容量
        if (map.size() > capacity) {

            // head 后面的第一个真实 Node
            // 就是 Least Recently Used Node
            Node lru = head.next;

            // 从 Doubly Linked List 中移除
            remove(lru);

            // 同时从 HashMap 中删除
            map.remove(lru.key);
        }
    }

    // 将指定 Node 从 Doubly Linked List 中移除
    private void remove(Node node) {

        Node prev = node.prev;
        Node next = node.next;

        // 让前后两个 Node 直接连接
        prev.next = next;
        next.prev = prev;
    }

    // 将 Node 插入到 tail 前面，使其成为 MRU
    private void insert(Node node) {

        Node prev = tail.prev;

        // 新 Node 指向前后两个 Node
        node.prev = prev;
        node.next = tail;

        // 前后两个 Node 指向新 Node
        prev.next = node;
        tail.prev = node;
    }
}
```

理解代码中的几个重要设计

为什么 Node 需要同时存储 key 和 value？

你可能会觉得奇怪，既然 HashMap 已经存储了 key，为什么 Node 里面还需要一个 key？

```
class Node {
    int key;
    int value;
    Node prev;
    Node next;
}
```

原因是，当我们需要删除 LRU 时，我们是通过 Linked List 获得 Node，而不是通过 HashMap。

```
Node lru = head.next;
```

我们得到了需要删除的 Node，但是也必须将它从 HashMap 中删除：

```
map.remove(lru.key);
```

如果 Node 没有存储 key，我们就无法直接知道应该删除 HashMap 中的哪个 Entry。

所以存储 key 是为了支持 **O(1) Eviction**。

为什么移动 Node 时不需要更新 HashMap？

观察 `get()`：

```
Node node = map.get(key);

remove(node);
insert(node);

return node.value;
```

我们修改了 Linked List，却没有修改 HashMap。

这是因为 HashMap 存储的是 Node 的 reference，而不是 Node 在 Linked List 中的位置。

<img src="./assets/CleanShot%202026-12-14%20at%209.59.23%20AM.png" alt="CleanShot 2026-12-14 at 9.59.23 AM" style="zoom:67%;" />

这就是为什么我们不需要重新执行 `map.put()`。

为什么 Eviction 时必须同时删除两个地方？

```
remove(lru);
map.remove(lru.key);
```

HashMap 和 Doubly Linked List 是同一个 Cache 的两种组织方式，它们必须保持一致。

如果只从 Linked List 中删除，HashMap 仍然可以找到已经被 Evicted 的数据。

如果只从 HashMap 中删除，Linked List 中又会保留无效的 Node，导致使用顺序错误。

Time & Space Complexity

| Operation        | Complexity   | 原因                                     |
| ---------------- | ------------ | ---------------------------------------- |
| `get()`          | O(1) average | HashMap 查找 + 删除 + 插入               |
| `put()`          | O(1) average | HashMap 操作 + 固定数量的 reference 修改 |
| `remove()`       | O(1)         | 只修改两个 reference                     |
| `insert()`       | O(1)         | 只修改四个 reference                     |
| Space Complexity | O(n)         | n 为 Cache 的 capacity                   |

注意，HashMap 的操作是平均 O(1)，并不意味着任何情况下都保证 O(1)。这也是题目特意使用 **O(1) average time complexity** 的原因。

Java — LinkedHashMap

如果是在实际 Java Development 中，我们不一定需要自己实现 HashMap + Doubly Linked List。

Java 提供了 `LinkedHashMap`，它本身就结合了 Hash Table 和 Doubly Linked List，并且支持 Access Order。

```
import java.util.LinkedHashMap;

class LRUCache {

    private final int capacity;
    private final LinkedHashMap<Integer, Integer> map;

    public LRUCache(int capacity) {
        this.capacity = capacity;

        map = new LinkedHashMap<>(16, 0.75f, true);
    }

    public int get(int key) {
        return map.getOrDefault(key, -1);
    }

    public void put(int key, int value) {
        map.put(key, value);

        if (map.size() > capacity) {
            int lruKey = map.keySet().iterator().next();
            map.remove(lruKey);
        }
    }
}
```

这里最重要的是：

```
new LinkedHashMap<>(16, 0.75f, true);
```

| Parameter | Meaning                                   |
| --------- | ----------------------------------------- |
| `16`      | Initial Capacity                          |
| `0.75f`   | Load Factor                               |
| `true`    | 使用 Access Order，而不是 Insertion Order |

默认情况下，LinkedHashMap 使用 Insertion Order。但是设置 `true` 之后，成功访问的数据就会被移动到顺序的末尾。

这已经是 LRU 所需要的行为。

不过，在学习 DSA 和准备 Technical Interview 时，我建议你优先掌握第一种手动实现的 Solution，因为它才是这道题真正想考察的 Data Structure Design 能力。

Summary Notes

![CleanShot 2026-12-14 at 10.00.41 AM](./assets/CleanShot%202026-12-14%20at%2010.00.41%20AM.png)

这道题最值得学习的，其实不是 LRU 本身，而是一种更通用的 **Data Structure Design 思维**：

当一个 Data Structure 无法同时满足所有操作的效率要求时，可以组合多个 Data Structures，让它们分别负责不同的操作。

HashMap 解决了「如何快速找到」，Doubly Linked List 解决了「如何快速移动和删除」。

只要理解了这一点，即使以后忘记了 LRU Cache 的具体代码，你也能够从 First Principles 重新推导出整个 Solution，而不需要死记硬背。

---

## 32. Binary Search

### 32.1 Question

**LeetCode 704**

题目给你两个东西：

- `nums`：一个已经按照 ascending order 排序的整数 array。
- `target`：你需要寻找的整数。

如果 `target` 存在于 `nums` 中，返回它的 index；如果不存在，则返回 `-1`。

例如：

```
nums = [-1, 0, 3, 5, 9, 12]
target = 9
```

<img src="./assets/CleanShot%202026-12-15%20at%2010.04.03%20AM.png" alt="CleanShot 2026-12-15 at 10.04.03 AM" style="zoom:80%;" />

由于 `9` 位于 index `4`，所以返回：

```
return 4;
```

但是这道题有一个非常重要的限制：

**Time Complexity 必须是 O(log n)。**

这个限制决定了我们不能只是简单地遍历整个 array。

### 32.2 Idea

从 First Principles 思考

最直接的方法：Linear Search

假设你完全不知道 Binary Search，你最自然的想法应该是从第一个 element 开始，一个一个检查，直到找到 target。

```
for (int i = 0; i < nums.length; i++) {
    if (nums[i] == target) {
        return i;
    }
}

return -1;
```

<img src="./assets/CleanShot%202026-12-15%20at%2010.04.32%20AM.png" alt="CleanShot 2026-12-15 at 10.04.32 AM" style="zoom:80%;" />

从左到右逐个检查，共检查 5 次才找到 9。

这个方法当然是正确的。

但是，如果 array 有 1,000,000 个 elements，而 target 刚好在最后一个位置，那么你就需要检查 1,000,000 次。

因此，Linear Search 的 Time Complexity 是 O(n)，不符合题目要求。

我们有没有浪费已知的信息？

注意题目特意告诉我们：

> nums is sorted in ascending order.

既然 array 已经排序了，我们为什么还要一个一个寻找？

假设你有一本 1000 页的书，你想找到第 800 页。

你会从第 1 页开始一页一页翻吗？

通常你会直接翻到中间，例如第 500 页。

因为：

- 800 大于 500，所以前面的 500 页都不需要再检查。
- 接着翻到剩余部分的中间，例如第 750 页。
- 800 大于 750，所以又可以排除一大部分。
- 不断重复，直到找到第 800 页。

这就是 Binary Search 背后的核心思想。

**利用 sorted data 的特性，每次比较都排除大约一半的 search space，而不是只排除一个 element。**

这里的 search space，就是 target 仍然有可能存在的范围。

Binary Search 的核心机制

我们需要三个 variables：

| Variable | 作用                             |
| -------- | -------------------------------- |
| `left`   | 当前 search space 最左边的 index |
| `right`  | 当前 search space 最右边的 index |
| `mid`    | 当前 search space 中间的 index   |

每次找到中间位置后，只可能出现三种情况。

**情况 1：**`nums[mid] == target`

<img src="./assets/CleanShot%202026-12-15%20at%2010.05.10%20AM.png" alt="CleanShot 2026-12-15 at 10.05.10 AM" style="zoom:67%;" />

找到了 target，直接 `return mid`。

**情况 2：**`nums[mid] < target`

<img src="./assets/CleanShot%202026-12-15%20at%2010.05.38%20AM.png" alt="CleanShot 2026-12-15 at 10.05.38 AM" style="zoom:80%;" />

假设 target 是 `3`，而中间的 value 是 `7`。

右边的所有 elements 都大于或等于 `7`，因此不可能是 `3`。

```
right = mid - 1;
```

我们不需要真的删除 array 中的 elements，只需要移动 `left` 和 `right`，缩小我们需要寻找的范围。

### 32.3 Solution

Java

这里采用最经典的 iterative Binary Search，并且让 `left` 和 `right` 都包含在 search space 内。

```
class Solution {
    public int search(int[] nums, int target) {

        // 初始化 search space
        int left = 0;
        int right = nums.length - 1;

        // 只要 search space 还没有变成空的，就继续寻找
        while (left <= right) {

            // 找到当前 search space 的中间 index
            int mid = left + (right - left) / 2;

            if (nums[mid] == target) {

                // 找到 target，返回它的 index
                return mid;

            } else if (nums[mid] < target) {

                // Target 只可能在右半部分
                // 排除 mid 以及它左边的所有 elements
                left = mid + 1;

            } else {

                // Target 只可能在左半部分
                // 排除 mid 以及它右边的所有 elements
                right = mid - 1;
            }
        }

        // Search space 已经为空，仍然找不到 target
        return -1;
    }
}
```

理解代码中容易困惑的地方

为什么使用 `left <= right`，而不是 `left < right`？

因为当 `left == right` 时，search space 里面仍然有一个 element 尚未检查。

<img src="./assets/CleanShot%202026-12-15%20at%2010.06.51%20AM.png" alt="CleanShot 2026-12-15 at 10.06.51 AM" style="zoom:80%;" />

假设 target 就是 `5`。

如果使用：

```
while (left < right)
```

当 `left == right` 时，loop 就会结束，导致最后一个 element 没有被检查。

因此，在我们采用的这种 inclusive search space 写法中，应该使用：

```
while (left <= right)
```

只有当 `left > right` 时，search space 才真正变成空的。

为什么计算 `mid` 的方式那么复杂？

你可能会想，直接这样写不就可以了吗？

```
int mid = (left + right) / 2;
```

从数学角度来说，这是正确的。

但是在 Java 中，`int` 有一个最大值：

```
Integer.MAX_VALUE = 2147483647
```

如果 `left` 和 `right` 都非常大，那么 `left + right` 就有可能超过 `int` 可以表示的范围，导致 Integer Overflow。

因此，更安全的写法是：

```
int mid = left + (right - left) / 2;
```

直观理解：

```
left = 4;
right = 10;
```

<img src="./assets/CleanShot%202026-12-15%20at%2010.07.16%20AM.png" alt="CleanShot 2026-12-15 at 10.07.16 AM" style="zoom:67%;" />

先计算 `left` 和 `right` 之间的距离，再从 `left` 出发，向右移动一半的距离。

```
mid = 4 + (10 - 4) / 2;
mid = 4 + 3;
mid = 7;
```

结果相同，但避免了上述 Integer Overflow 问题。

为什么是 `mid + 1` 和 `mid - 1`？

为什么不直接写成：

```
left = mid;
right = mid;
```

因为我们已经检查过 `mid`，并且确定它不是 target，所以没有必要再保留它。

更重要的是，这样写可能导致 Infinite Loop。

例如：

```
nums = [3, 9];
target = 9;

left = 0;
right = 1;
mid = 0;
```

此时 `nums[mid]` 是 `3`，小于 target。

如果执行 `left = mid`，那么 `left` 依然是 `0`，整个 search space 完全没有变化。下一次 iteration 又会得到相同的 `mid`，不断重复。

所以必须使用：

```
left = mid + 1;
```

这样才能保证每一次 iteration 都会缩小 search space，最终结束 loop。

Time & Space Complexity

Time Complexity：O(log n)

假设有 64 个 elements，每次 iteration 都将剩余的 search space 缩小大约一半。

![CleanShot 2026-12-15 at 10.07.40 AM](./assets/CleanShot%202026-12-15%20at%2010.07.40%20AM.png)

最坏情况下，64 个 elements 只需要 7 次比较。

之所以叫 O(log n)，是因为我们关注的不是 array 有多少个 elements，而是需要进行多少次减半操作才能结束寻找。

比较一下 Linear Search 和 Binary Search 在 worst case 下所需要的比较次数：

| Array Size    | Linear Search | Binary Search |
| ------------- | ------------- | ------------- |
| 10            | 10            | 4             |
| 100           | 100           | 7             |
| 1,000         | 1,000         | 10            |
| 10,000        | 10,000        | 14            |
| 1,000,000     | 1,000,000     | 20            |
| 1,000,000,000 | 1,000,000,000 | 30            |

<img src="./assets/CleanShot%202026-12-15%20at%2010.08.04%20AM.png" alt="CleanShot 2026-12-15 at 10.08.04 AM" style="zoom:80%;" />

即使有 10 亿个已经排序的 elements，Binary Search 最多也只需要 30 次比较。

这就是 O(log n) 如此高效的原因。

Space Complexity：O(1)

我们只使用了三个额外的 integer variables：

```
int left;
int right;
int mid;
```

无论 array 有 10 个还是 1,000,000 个 elements，需要的额外 memory 都不会随着 array 的大小增长。

所以 Space Complexity 是 O(1)。

为什么叫 Binary Search？

Binary 本身有「二」的意思。

每次通过 `mid` 将 search space 分成两个部分，然后判断哪一个部分仍然有可能包含 target，舍弃另一个部分。

这里的 Binary 并不是指我们需要将数字转换成 Binary Number，而是指这种将寻找范围一分为二的策略。

Key Takeaway

不要只是记住 Binary Search 的代码，而是理解它背后的逻辑：

**如果已有的信息能够证明某个范围不可能包含答案，就没有必要继续检查那个范围。**

整个 Binary Search 可以归纳为：

```
nums[mid] == target  →  找到了
nums[mid] < target   →  去右边找
nums[mid] > target   →  去左边找
left > right         →  找不到
```

Binary Search 真正强大的地方不仅仅是寻找 sorted array 中的某个数字。在之后更高级的 LeetCode problems 中，只要你能够通过一次判断，有依据地排除一半的 search space，就有可能使用 Binary Search，即使题目没有直接给你一个 sorted array。

---

## 33. Search a 2D Matrix

### 33.1 Question

**LeetCode 74**

题目给你一个 `m × n` 的 Matrix，其中：

- `m`：Row 的数量。
- `n`：Column 的数量。
- `target`：你需要寻找的数字。

例如：

<img src="./assets/CleanShot%202026-12-17%20at%2012.19.44%20AM.png" alt="CleanShot 2026-12-17 at 12.19.44 AM" style="zoom:67%;" />

m = 3，n = 4，target = 3

如果 `target = 3`，返回 `true`，因为 3 存在于 Matrix 中。

如果 `target = 13`，返回 `false`，因为 13 不存在于 Matrix 中。

但是题目有两个非常重要的条件。

**条件一：每一个 Row 都按照 non-decreasing order 排列。**

也就是数字从小到大排列，允许出现相同的数字。

```
1  3  5  7
```

**条件二：每一个 Row 的第一个数字，都大于上一个 Row 的最后一个数字。**

```
 1   3   5   7
             ↓
10  11  16  20

10 > 7
```

这意味着不仅每一个 Row 是 sorted 的，实际上整个 Matrix 都具有全局的排序关系。

题目还要求 Time Complexity 必须为：

\[ O(\log(m \times n)) \]

这就是为什么我们需要使用 Binary Search，而不是逐个检查每一个元素。

### 33.2 Idea

这道题本质上是 **Binary Search 在 2D Array 中的应用**。

真正需要学习的不是一种新的搜索 Algorithm，而是如何利用 Matrix 的特殊性质，将一个看似二维的问题转换成一个一维的问题。

从第一性原理思考 Solution

最直接的做法：Brute Force

如果题目没有任何排序条件，我们只能逐个检查每一个元素。

```
for (int row = 0; row < m; row++) {
    for (int col = 0; col < n; col++) {
        if (matrix[row][col] == target) {
            return true;
        }
    }
}

return false;
```

由于一共有 `m × n` 个元素，最坏情况下需要检查所有元素。

Time Complexity：`O(m × n)`。

但这样没有利用题目提供的排序条件，也不满足题目的要求。

最关键的发现：Matrix 其实是一个 Sorted Array

仔细观察这个 Matrix。

<img src="./assets/CleanShot%202026-12-17%20at%2012.20.09%20AM.png" alt="CleanShot 2026-12-17 at 12.20.09 AM" style="zoom:67%;" />

如果我们将所有 Row 连接在一起，就会得到：

```
[1, 3, 5, 7, 10, 11, 16, 20, 23, 30, 34, 60]
```

这不就是一个普通的 Sorted Array 吗？

既然它是一个 Sorted Array，我们就可以直接使用之前学过的 Binary Search。

但是这里有一个问题：如果真的创建一个新的 Array，然后将所有元素复制进去，那么复制本身就需要 `O(m × n)` 的时间。

即使之后使用 Binary Search，整体 Time Complexity 依然不符合要求。

所以我们需要一个更聪明的方法：

**不实际创建 1D Array，只是在逻辑上将 2D Matrix 当成 1D Array 使用。**

这种思路可以称为 Virtual Flattening。

如何将 1D Index 转换成 2D Index？

这是整道题最重要、也是唯一比较陌生的部分。

假设我们有以下 Matrix，每一个位置都同时拥有一个虚拟的 1D Index 和真正的 2D Index。

<img src="./assets/CleanShot%202026-12-17%20at%2012.20.26%20AM.png" alt="CleanShot 2026-12-17 at 12.20.26 AM" style="zoom:67%;" />

例如，数字 `16`：

- 1D Index：`6`
- 2D Index：`matrix[1][2]`

问题是：如果 Binary Search 给我们 `mid = 6`，我们如何知道它对应的是 `matrix[1][2]`？

使用 Division 寻找 Row

每一个 Row 有 4 个元素。

```
Index 0 ~ 3   → Row 0
Index 4 ~ 7   → Row 1
Index 8 ~ 11  → Row 2
```

所以，只需要将 Index 除以每个 Row 的元素数量。

```
row = index / n;
```

例如：

```
row = 6 / 4;  // 1
```

因为 Java 的 Integer Division 会舍弃小数部分，所以结果是 `1`。

直觉上，它是在问：**到达 Index 6 之前，已经经过了多少个完整的 Row？**

使用 Modulo 寻找 Column

知道了 Row 之后，我们需要知道该元素在这个 Row 的第几个位置。

```
col = index % n;
```

例如：

```
col = 6 % 4;  // 2
```

Index 6 已经经过了一个完整的 Row（4 个元素），剩下 2 个位置，因此 Column 是 2。

最终：

```
matrix[6 / 4][6 % 4]
matrix[1][2]
```

得到数字 `16`。

Solution 的完整过程

现在我们已经解决了 Index 转换的问题，剩下的就是普通的 Binary Search。

假设 `target = 3`。

<img src="./assets/CleanShot%202026-12-17%20at%2012.21.32%20AM.png" alt="CleanShot 2026-12-17 at 12.21.32 AM" style="zoom:67%;" />

<img src="./assets/CleanShot%202026-12-17%20at%2012.21.57%20AM.png" alt="CleanShot 2026-12-17 at 12.21.57 AM" style="zoom:67%;" />

<img src="./assets/CleanShot%202026-12-17%20at%2012.22.10%20AM.png" alt="CleanShot 2026-12-17 at 12.22.10 AM" style="zoom:67%;" />

<img src="./assets/CleanShot%202026-12-17%20at%2012.22.23%20AM.png" alt="CleanShot 2026-12-17 at 12.22.23 AM" style="zoom:67%;" />

原本有 12 个元素，但是我们只需要进行 4 次比较，就能够找到 `target`。

每一次比较都能够排除大约一半的 Search Range。

### 33.3 Solution

Java

```
class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {

        int m = matrix.length;       // Number of rows
        int n = matrix[0].length;    // Number of columns

        // Treat the matrix as a virtual 1D array
        int left = 0;
        int right = m * n - 1;

        while (left <= right) {

            int mid = left + (right - left) / 2;

            // Convert 1D index to 2D index
            int row = mid / n;
            int col = mid % n;

            int value = matrix[row][col];

            if (value == target) {
                return true;
            } else if (value < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return false;
    }
}
```

Code Explanation

获取 Matrix 的大小

```
int m = matrix.length;
int n = matrix[0].length;
```

在 Java 中，2D Array 本质上是一个包含其他 Array 的 Array。

```
int[][] matrix = {
    {1, 3, 5, 7},
    {10, 11, 16, 20},
    {23, 30, 34, 60}
};
```

`matrix.length` 告诉我们外层 Array 包含多少个 Row。

`matrix[0].length` 告诉我们第一个 Row 包含多少个元素。

因此：

```
m = 3;
n = 4;
```

初始化 Binary Search 的范围

```
int left = 0;
int right = m * n - 1;
```

由于我们将 Matrix 想象成一个 1D Array，所以一共有：

```
3 * 4 = 12
```

个元素，Index 的范围就是 `0` 到 `11`。

注意，`left`、`right` 和 `mid` 都是虚拟的 1D Index，而不是 Row Index。

找到中间的元素

```
int mid = left + (right - left) / 2;
```

这与普通的 Binary Search 完全一样。使用这种写法而不是 `(left + right) / 2`，是为了避免潜在的 Integer Overflow。

将 1D Index 转换成 2D Index

```
int row = mid / n;
int col = mid % n;

int value = matrix[row][col];
```

这是整个 Solution 与普通 Binary Search 唯一重要的区别。

如果你已经熟悉这个公式，甚至可以直接写成：

```
int value = matrix[mid / n][mid % n];
```

缩小 Search Range

```
if (value == target) {
    return true;
} else if (value < target) {
    left = mid + 1;
} else {
    right = mid - 1;
}
```

因为整个 Matrix 具有全局排序关系：

- `value == target`：找到目标。
- `value < target`：排除 `mid` 以及左边所有元素。
- `value > target`：排除 `mid` 以及右边所有元素。

如果最终 `left > right`，说明 Search Range 已经为空，因此返回 `false`。

Time & Space Complexity

| Complexity       | Result          | 原因                                     |
| ---------------- | --------------- | ---------------------------------------- |
| Time Complexity  | `O(log(m × n))` | 每一次 Iteration 排除大约一半的元素      |
| Space Complexity | `O(1)`          | 没有创建新的 Array，只使用固定数量的变量 |

特别注意，这个 Solution 并没有真正将 Matrix 转换成 1D Array，因此不需要额外的 `O(m × n)` Space，也不需要花时间复制元素。

这个方法适用于所有 Sorted Matrix 吗？

不一定。

例如下面这个 Matrix：

```
1   4   7
2   5   8
3   6   9
```

虽然每个 Row 和每个 Column 都是 sorted 的，但是将它展开之后：

```
[1, 4, 7, 2, 5, 8, 3, 6, 9]
```

它不再是一个 Sorted Array，因此不能使用这道题的 Solution。

这实际上就是 LeetCode 240. Search a 2D Matrix II 所涉及的另一种问题。

所以，题目的第二个条件并不是多余的，而是让 Virtual Flattening + Binary Search 成立的关键。

Summary Notes

**Pattern：Binary Search + Virtual Flattening**

<img src="./assets/CleanShot%202026-12-17%20at%2012.23.10%20AM.png" alt="CleanShot 2026-12-17 at 12.23.10 AM" style="zoom:67%;" />

**Key Formula**

```
row = mid / n;
col = mid % n;
```

**Reverse Formula**

如果需要将 2D Index 转换回 1D Index：

```
index = row * n + col;
```

Time：`O(log(m × n))`

Space：`O(1)`

这道题真正值得学习的是一种 Problem Solving 思维：**当一个问题看起来比较复杂时，先观察它的性质，看看能不能改变看待数据的方式，将它转换成一个已经会解决的问题。**

在这里，我们没有改变 Data Structure 本身，只是改变了访问它的方式，就成功地将一个 2D Search 问题转换成了最普通的 Binary Search。

---

## 34. Koko Eating Bananas

### 34.1 Question

**LeetCode 875**

假设有 4 堆香蕉：

```
int[] piles = {3, 6, 7, 11};
int h = 8;
```

<img src="./assets/CleanShot%202026-12-18%20at%2012.42.13%20AM.png" alt="CleanShot 2026-12-18 at 12.42.13 AM" style="zoom:67%;" />

Koko 可以自行决定每小时吃多少根香蕉，这个速度称为 `k`。

但是有一个非常重要的规则：

**每个小时只能选择一堆香蕉。即使提前吃完这一堆，也不能在同一个小时继续吃另一堆。**

例如，当 `k = 4` 时：

| 香蕉数量 | 每小时吃的数量 | 所需时间   |
| -------- | -------------- | ---------- |
| 3        | 3              | 1 小时     |
| 6        | 4 + 2          | 2 小时     |
| 7        | 4 + 3          | 2 小时     |
| 11       | 4 + 4 + 3      | 3 小时     |
| **总计** |                | **8 小时** |

因此，`k = 4` 可以让 Koko 在规定时间内吃完所有香蕉。

题目要求的是：**能够在** `h` **小时内吃完所有香蕉的最小整数速度** `k`**。**

### 34.2 Idea

这道题的核心是 **Binary Search on Answer**，也就是对可能的答案进行 Binary Search，而不是在一个已有的 sorted array 中寻找元素。

如何计算所需时间？

假设一堆有 11 根香蕉，每小时吃 4 根。

<img src="./assets/CleanShot%202026-12-18%20at%2012.42.53%20AM.png" alt="CleanShot 2026-12-18 at 12.42.53 AM" style="zoom:87%;" />

**总共需要 3 小时。**

数学上，我们需要使用 Ceiling Division，即除法之后向上取整。

\[ \text{hours}=\left\lceil\frac{11}{4}\right\rceil=3 \]

在 Java 中，可以使用以下方式：

```
int hours = (piles[i] + k - 1) / k;
```

例如：

```
(11 + 4 - 1) / 4 = 14 / 4 = 3
```

由于 Java 的 Integer Division 会舍弃小数部分，所以我们提前加上 `k - 1`，就能实现向上取整。

当然，也可以写成：

```
int hours = (int) Math.ceil((double) piles[i] / k);
```

两者的目的相同，但前一种不需要 Floating-point Arithmetic。

从最简单的解决方法开始：Brute Force

既然不知道最快能够满足条件的最小速度，我们可以从 `k = 1` 开始逐个尝试。

逐个尝试的结果：

| 速度 k | 所需时间 | 是否满足条件 |
| ------ | -------- | ------------ |
| 1      | 27 小时  | ❌            |
| 2      | 15 小时  | ❌            |
| 3      | 10 小时  | ❌            |
| 4      | 8 小时   | ✅            |
| 5      | 8 小时   | ✅            |
| 6      | 6 小时   | ✅            |
| 7      | 5 小时   | ✅            |

第一个满足条件的速度就是答案 `4`。

但是，如果香蕉数量非常大，逐个尝试每一种速度就会非常慢。

为什么可以使用 Binary Search？

观察刚才的结果，你会发现一个非常重要的规律：

**随着吃香蕉的速度增加，所需的时间只会减少或者保持不变，不可能增加。**

![CleanShot 2026-12-18 at 12.44.19 AM](./assets/CleanShot%202026-12-18%20at%2012.44.19%20AM.png)

如果我们将每一个速度是否满足条件表示成 Boolean：

![CleanShot 2026-12-18 at 12.44.36 AM](./assets/CleanShot%202026-12-18%20at%2012.44.36%20AM.png)

寻找第一个 True

所有 `false` 都在左边，所有 `true` 都在右边。

这种性质叫作 **Monotonicity**。

例如：

- 如果 `k = 3` 太慢，那么 `k = 1` 和 `k = 2` 一定也太慢。
- 如果 `k = 6` 可以吃完，那么 `k = 7`、`k = 8` 等一定也可以吃完。

这意味着我们每一次尝试，都可以直接排除一半的搜索范围。

这就是 Binary Search 的本质，而不只是寻找 sorted array 中的某个元素。

确定 Binary Search 的搜索范围

我们需要确定 `left` 和 `right`。

**最小可能速度：**

```
int left = 1;
```

Koko 每小时至少需要吃一根香蕉。

**最大需要考虑的速度：**

```
int right = 11;
```

也就是 `piles` 中最大的元素。

为什么？因为当 `k = 11` 时，每一堆香蕉最多只需要一个小时就能吃完。再继续增加速度，也无法减少所需时间，因为一个小时只能吃一堆。

所以搜索范围是：

\[ [1,\max(piles)] \]

题目保证 `h` 不小于香蕉堆的数量，因此这个范围内一定存在有效答案。

### 34.3 Solution

Java

```
class Solution {
    public int minEatingSpeed(int[] piles, int h) {

        int left = 1;
        int right = 0;

        // 找出最大的香蕉堆，作为速度的上限
        for (int pile : piles) {
            right = Math.max(right, pile);
        }

        while (left < right) {

            // 计算中间速度
            int mid = left + (right - left) / 2;

            long hours = 0;

            // 计算以 mid 的速度吃完所有香蕉所需的时间
            for (int pile : piles) {
                hours += (pile + mid - 1) / mid;
            }

            if (hours > h) {
                // 速度太慢，需要提高速度
                left = mid + 1;
            } else {
                // 当前速度有效，尝试寻找更小的速度
                right = mid;
            }
        }

        return left;
    }
}
```

这里使用 `long hours` 而不是 `int hours`，是为了避免大量香蕉堆的所需时间相加时发生 Integer Overflow。

为什么是 `right = mid`，而不是 `right = mid - 1`？

这是这道题最值得理解的地方。

当：

```
hours > h
```

说明 `mid` 一定不是答案，因此可以直接排除它：

```
left = mid + 1;
```

但是当：

```
hours <= h
```

说明 `mid` 是一个有效答案。

虽然可能还有更小的有效答案，但我们不能确定。所以必须保留 `mid`：

```
right = mid;
```

举个例子，如果搜索范围已经缩小到 `[4, 5]`：

- `mid = 4`
- `4` 满足条件
- 如果使用 `right = mid - 1`，就会错误地排除真正的答案 `4`。
- 使用 `right = mid`，搜索范围变成 `[4, 4]`，正确结束。

Time & Space Complexity

设 `n` 为香蕉堆的数量，`m` 为最大香蕉堆的香蕉数量。

| Complexity | Brute Force | Binary Search |
| ---------- | ----------- | ------------- |
| Time       | O(n × m)    | O(n × log m)  |
| Space      | O(1)        | O(1)          |

Binary Search 每次需要遍历所有香蕉堆来计算时间，所以每次判断是 O(n)，总共进行 O(log m) 次判断。

需要掌握的核心思维

以后遇到要求寻找**满足某个条件的最小值或者最大值**的题目，可以思考三个问题：

1. 答案是否存在一个明确的搜索范围？
2. 给定一个候选答案，能否判断它是否满足条件？
3. 这个判断结果是否具有 Monotonicity？

如果三个条件都满足，就应该考虑 **Binary Search on Answer**。

这道题搜索的不是香蕉数组，而是所有可能的吃香蕉速度。这也是它和普通 Binary Search 最大的区别。

---

## 35. Find Minimum in Rotated Sorted Array

### 35.1 Question

[153. Find Minimum in Rotated Sorted Array](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/)

**Difficulty:** Medium
**Topic:** Array, Binary Search

假设我们原本有一个已经按照 ascending order 排列好的 Array。

```
[0, 1, 2, 4, 5, 6, 7]
```

现在我们对它进行一个操作，叫做 **Rotation**。

每一次 Rotation，都会把最后一个 element 移动到最前面，其余的 element 向右移动一个位置。

| Rotation 次数 | Array                   |
| ------------- | ----------------------- |
| 0             | `[0, 1, 2, 4, 5, 6, 7]` |
| 1             | `[7, 0, 1, 2, 4, 5, 6]` |
| 2             | `[6, 7, 0, 1, 2, 4, 5]` |
| 3             | `[5, 6, 7, 0, 1, 2, 4]` |
| 4             | `[4, 5, 6, 7, 0, 1, 2]` |
| 5             | `[2, 4, 5, 6, 7, 0, 1]` |
| 6             | `[1, 2, 4, 5, 6, 7, 0]` |
| 7             | `[0, 1, 2, 4, 5, 6, 7]` |

你会发现，Rotation 7 次之后，它又恢复成原本的样子。

现在题目给你一个已经经过 Rotation 的 Array，但是你不知道它被 Rotation 了多少次。

**你的任务就是找出这个 Array 里面最小的 element。**

Example 1

```
Input:  nums = [3, 4, 5, 1, 2]
Output: 1
```

Example 2

```
Input:  nums = [4, 5, 6, 7, 0, 1, 2]
Output: 0
```

Example 3

```
Input:  nums = [11, 13, 15, 17]
Output: 11
```

题目还有两个非常重要的条件。

- 所有 element 都是 unique，没有重复的数字。
- 你的 Algorithm 必须达到 **O(log n)** Time Complexity。

第二个条件才是这道题真正困难的地方。

### 35.2 Idea

这道题非常适合你现在学习 Binary Search，尤其是你前两天做的 **875. Koko Eating Bananas**，两道题背后的思维其实非常相似。

我们先不要急着看代码，从最基本的逻辑开始推导。

最直觉的做法 — Brute Force

如果题目没有限制 Time Complexity，你会怎么做？

非常简单。

我们只需要从头到尾检查每一个数字，然后记录目前看到的最小值。

```
class Solution {
    public int findMin(int[] nums) {
        int min = nums[0];

        for (int num : nums) {
            min = Math.min(min, num);
        }

        return min;
    }
}
```

假设：

```
nums = [4, 5, 6, 7, 0, 1, 2]
```

执行过程如下。

| Current Number | Minimum |
| -------------- | ------- |
| 4              | 4       |
| 5              | 4       |
| 6              | 4       |
| 7              | 4       |
| 0              | 0       |
| 1              | 0       |
| 2              | 0       |

最后返回 `0`。

这个方法完全正确。

但是：

- Time Complexity = O(n)
- Space Complexity = O(1)

不符合题目要求的 O(log n)。

那么我们应该如何优化？

为什么会想到 Binary Search？

我们先从 First Principle 思考。

假设我给你一个完全随机的 Array。

```
[8, 3, 9, 2, 7, 1, 6]
```

我要求你找到最小值。

你有没有办法在不检查所有 element 的情况下，保证找到最小值？

没有。

因为任何一个你没有检查过的位置，都有可能藏着一个更小的数字。

但是现在题目告诉你一个非常重要的信息。

> 这个 Array 原本是 Sorted Array，只是经过了 Rotation。

这意味着 Array 里面仍然保留着一些规律。

如果我们能够利用这个规律，每一次检查都排除掉一半不可能包含答案的范围，就可以达到 O(log n)。

这就是 Binary Search 的核心思想。

**Binary Search 最重要的能力，是通过一次判断，安全地排除一部分不可能包含答案的范围。**

观察 Rotated Sorted Array 的规律

我们再来看这个 Array。

```
[4, 5, 6, 7, 0, 1, 2]
```

如果我们将它拆开来看：

| Index | 0    | 1    | 2    | 3    | 4     | 5    | 6    |
| ----- | ---- | ---- | ---- | ---- | ----- | ---- | ---- |
| Value | 4    | 5    | 6    | 7    | **0** | 1    | 2    |
| Group | A    | A    | A    | A    | B     | B    | B    |

你有没有发现，它其实由两个 Sorted Array 组成？

- Group A — `[4, 5, 6, 7]`
- Group B — `[0, 1, 2]`

而且它们有三个非常重要的特性。

1. Group A 内部是 ascending order。
2. Group B 内部也是 ascending order。
3. Group A 的每一个数字都大于 Group B 的每一个数字。

如果把它画成 Line Chart，你就很容易看出这个规律。

```mermaid

xychart-beta
    title "Rotated Sorted Array"
    x-axis "Index" [0, 1, 2, 3, 4, 5, 6]
    y-axis "Value" 0 --> 8
    line [4, 5, 6, 7, 0, 1, 2]

```

你会看到数字一直上升，突然从 `7` 掉到 `0`，然后又继续上升。

**最小值就是突然下降之后的第一个 element。**

当然，如果 Array 已经恢复成原本的 ascending order，那么最小值就是第一个 element。

现在我们的问题就变成了：

> 我们如何快速找到这个下降的位置？

核心思路 — 如何判断 Minimum 在哪一边？

假设我们使用三个变量。

```
int left = 0;
int right = nums.length - 1;
int mid = left + (right - left) / 2;
```

| Variable | Meaning            |
| -------- | ------------------ |
| `left`   | 搜索范围的最左边   |
| `right`  | 搜索范围的最右边   |
| `mid`    | 搜索范围的中间位置 |

现在最重要的问题来了。

当我们站在 `mid` 的位置时，应该如何知道最小值在左边还是右边？

在普通的 Binary Search 里面，我们通常会这样做：

```
if (nums[mid] > target)
```

但是这道题我们根本不知道 `target` 是多少。

因为最小值本身就是我们正在寻找的答案。

所以我们需要找一个 **Reference Point**，帮助我们判断目前处于哪个 Group。

我们可以选择：

```
nums[right]
```

为什么选择它？我们通过两个 Case 来理解。

Case 1 — `nums[mid] > nums[right]`

假设：

```
nums = [4, 5, 6, 7, 0, 1, 2]
```

| Index   | 0    | 1    | 2    | 3     | 4    | 5    | 6     |
| ------- | ---- | ---- | ---- | ----- | ---- | ---- | ----- |
| Value   | 4    | 5    | 6    | **7** | 0    | 1    | **2** |
| Pointer | left |      |      | mid   |      |      | right |

现在：

```
nums[mid]   = 7
nums[right] = 2
```

进行比较：

```
7 > 2
```

先停下来想一下。

如果从 `mid` 到 `right` 之间一直保持 ascending order，那么 `7` 后面的数字应该越来越大。

但是我们现在发现，最右边的数字竟然比 `7` 还小。

这说明了什么？

**说明从 mid 到 right 之间，一定发生了一次下降。**

```
[7, 0, 1, 2]
```

而我们刚刚已经知道，最小值就出现在下降之后。

所以最小值一定在 `mid` 的右边。

| Index  | 0    | 1    | 2    | 3     | 4     | 5     | 6     |
| ------ | ---- | ---- | ---- | ----- | ----- | ----- | ----- |
| Value  | 4    | 5    | 6    | ~~7~~ | **0** | **1** | **2** |
| Status | ❌    | ❌    | ❌    | ❌     | ✅     | ✅     | ✅     |

因此我们可以直接写：

```
left = mid + 1;
```

为什么是 `mid + 1`，而不是 `mid`？

因为我们已经知道：

```
nums[mid] > nums[right]
```

既然已经存在一个数字比 `nums[mid]` 更小，那么 `nums[mid]` 就绝对不可能是最小值。

所以可以放心排除 `mid` 本身。

Case 2 — `nums[mid] < nums[right]`

我们换一个例子。

```
nums = [6, 7, 0, 1, 2, 4, 5]
```

| Index   | 0    | 1    | 2    | 3     | 4    | 5    | 6     |
| ------- | ---- | ---- | ---- | ----- | ---- | ---- | ----- |
| Value   | 6    | 7    | 0    | **1** | 2    | 4    | **5** |
| Pointer | left |      |      | mid   |      |      | right |

现在：

```
nums[mid]   = 1
nums[right] = 5
```

进行比较：

```
1 < 5
```

这说明从 `mid` 到 `right` 的范围是 Sorted 的。

```
[1, 2, 4, 5]
```

为什么可以这么确定？

因为如果中间发生过下降，那么 `mid` 就会处于前面的较大 Group，而 `right` 会处于后面的较小 Group。

根据两个 Group 的特性，`nums[mid]` 就必须大于 `nums[right]`。

但是现在恰好相反。

所以这段范围里面没有发生下降。

既然这段范围已经是 ascending order，那么：

```
[1, 2, 4, 5]
```

其中最小的数字一定是 `1`。

后面的 `2、4、5` 全部都可以排除。

| Index  | 0     | 1     | 2     | 3     | 4     | 5     | 6     |
| ------ | ----- | ----- | ----- | ----- | ----- | ----- | ----- |
| Value  | **6** | **7** | **0** | **1** | ~~2~~ | ~~4~~ | ~~5~~ |
| Status | ✅     | ✅     | ✅     | ✅     | ❌     | ❌     | ❌     |

因此：

```
right = mid;
```

为什么是 `mid`，而不是 `mid - 1`？

这是这道题最容易写错的地方。

因为 **`mid` 本身有可能就是最小值！**

例如：

```
nums = [4, 5, 1, 2, 3]
```

| Index   | 0    | 1    | 2     | 3    | 4     |
| ------- | ---- | ---- | ----- | ---- | ----- |
| Value   | 4    | 5    | **1** | 2    | 3     |
| Pointer | left |      | mid   |      | right |

现在：

```
nums[mid] < nums[right]

1 < 3
```

假设你写：

```
right = mid - 1;
```

那么剩下的搜索范围就会变成：

```
[4, 5]
```

你已经把正确答案 `1` 排除掉了！

所以我们必须保留 `mid`。

```
right = mid;
```

总结核心判断逻辑

整道题最重要的就是下面这张表。

| Condition                 | 代表什么          | Minimum 的可能范围 | Action           |
| ------------------------- | ----------------- | ------------------ | ---------------- |
| `nums[mid] > nums[right]` | 右半边存在下降    | `[mid + 1, right]` | `left = mid + 1` |
| `nums[mid] < nums[right]` | 右半边已经 Sorted | `[left, mid]`      | `right = mid`    |

由于题目保证所有数字都是 unique，而且在 `left < right` 时，`mid` 一定小于 `right`，所以不需要处理两个值相等的情况。

整个 Algorithm 的流程如下。

```mermaid

flowchart TD
    A["Initialize left and right"] --> B{"left < right?"}
    B -->|Yes| C["Calculate mid"]
    C --> D{"nums[mid] > nums[right]?"}
    D -->|Yes| E["Minimum is after mid"]
    D -->|No| F["Minimum is at mid or before mid"]
    E --> G["left = mid + 1"]
    F --> H["right = mid"]
    G --> B
    H --> B
    B -->|No| I["Return nums[left]"]

```

### 35.3 Solution

Java — Binary Search

```
class Solution {
    public int findMin(int[] nums) {
        int left = 0;
        int right = nums.length - 1;

        while (left < right) {
            int mid = left + (right - left) / 2;

            if (nums[mid] > nums[right]) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }

        return nums[left];
    }
}
```

代码其实非常短。

真正需要理解的是为什么每一次移动 Pointer，都不会把正确答案排除掉。

逐行解释代码

Step 1 — Initialize Search Range

```
int left = 0;
int right = nums.length - 1;
```

一开始我们完全不知道最小值在哪里。

所以整个 Array 都是可能的搜索范围。

```
[left, right]
```

这里的左右边界都是 inclusive，代表两个位置都有可能是答案。

Step 2 — 为什么使用 `left < right`？

```
while (left < right)
```

还记得你之前做 Koko Eating Bananas 的时候，问过这个问题吗？

> 如果 left 和 right 相等的时候就结束，会不会漏掉最后一个数字？

这里也是完全相同的道理。

我们整个 Algorithm 都在维持一个条件，称为 **Loop Invariant**。

> 最小值一定存在于 `[left, right]` 的范围内。

假设：

```
left = 2;
right = 5;
```

那么还有四个可能的位置。

```
[2, 3, 4, 5]
```

继续缩小范围。

```
left = 3;
right = 4;
```

还有两个可能的位置。

```
[3, 4]
```

最后：

```
left = 3;
right = 3;
```

只剩下一个可能的位置。

```
[3]
```

既然我们保证正确答案一直存在于搜索范围里面，那么最后剩下的这个位置就一定是答案。

已经不需要继续搜索了。

如果使用 `left <= right` 会怎样？

假设最后：

```
left = 3;
right = 3;
mid = 3;
```

那么：

```
nums[mid] > nums[right]
```

相当于：

```
nums[3] > nums[3]
```

结果一定是 `false`。

因此会执行：

```
right = mid;
```

结果：

```
left = 3;
right = 3;
```

完全没有改变。

下一轮又会重复相同的事情，最终造成 **Infinite Loop**。

Step 3 — Calculate Middle Index

```
int mid = left + (right - left) / 2;
```

为什么不直接写：

```
int mid = (left + right) / 2;
```

因为当 `left` 和 `right` 都很大的时候，两个数字相加可能造成 Integer Overflow。

所以通常推荐使用：

```
int mid = left + (right - left) / 2;
```

它的意思是先计算左右之间的距离，除以二，再加回起点的位置。

例如：

```
left = 4;
right = 10;

mid = 4 + (10 - 4) / 2;
mid = 4 + 3;
mid = 7;
```

Step 4 — Determine Search Direction

```
if (nums[mid] > nums[right]) {
    left = mid + 1;
} else {
    right = mid;
}
```

这里就是我们刚刚推导出来的逻辑。

- 如果 `nums[mid] > nums[right]`，最小值一定在 `mid` 后面。
- 否则，最小值可能是 `mid` 本身，也可能在它前面。

Step 5 — Return Answer

```
return nums[left];
```

当 Loop 结束时：

```
left == right
```

所以你也可以写成：

```
return nums[right];
```

两者结果完全一样。

注意题目要求返回的是最小的 **Value**，所以不能直接写：

```
return left;
```

因为 `left` 是 Index。

Dry Run — 完整模拟执行过程

我们使用题目的第二个 Example。

```
nums = [4, 5, 6, 7, 0, 1, 2]
```

Iteration 1

```
left = 0;
right = 6;
mid = 3;
```

| Index   | 0    | 1    | 2    | 3     | 4    | 5    | 6     |
| ------- | ---- | ---- | ---- | ----- | ---- | ---- | ----- |
| Value   | 4    | 5    | 6    | **7** | 0    | 1    | **2** |
| Pointer | left |      |      | mid   |      |      | right |

比较：

```
7 > 2  // true
```

所以：

```
left = mid + 1;
left = 4;
```

剩下的搜索范围：

```
[0, 1, 2]
```

Iteration 2

```
left = 4;
right = 6;
mid = 5;
```

| Index   | 0     | 1     | 2     | 3     | 4    | 5     | 6     |
| ------- | ----- | ----- | ----- | ----- | ---- | ----- | ----- |
| Value   | ~~4~~ | ~~5~~ | ~~6~~ | ~~7~~ | 0    | **1** | **2** |
| Pointer |       |       |       |       | left | mid   | right |

比较：

```
1 > 2  // false
```

所以：

```
right = mid;
right = 5;
```

剩下的搜索范围：

```
[0, 1]
```

Iteration 3

```
left = 4;
right = 5;
mid = 4;
```

注意 Java 的 Integer Division 会舍去小数部分。

```
mid = 4 + (5 - 4) / 2;
mid = 4 + 0;
mid = 4;
```

| Index   | 0     | 1     | 2     | 3     | 4         | 5     | 6     |
| ------- | ----- | ----- | ----- | ----- | --------- | ----- | ----- |
| Value   | ~~4~~ | ~~5~~ | ~~6~~ | ~~7~~ | **0**     | **1** | ~~2~~ |
| Pointer |       |       |       |       | left, mid | right |       |

比较：

```
0 > 1  // false
```

所以：

```
right = mid;
right = 4;
```

Loop Ends

```
left = 4;
right = 4;
```

| Index   | 0     | 1     | 2     | 3     | 4           | 5     | 6     |
| ------- | ----- | ----- | ----- | ----- | ----------- | ----- | ----- |
| Value   | ~~4~~ | ~~5~~ | ~~6~~ | ~~7~~ | **0**       | ~~1~~ | ~~2~~ |
| Pointer |       |       |       |       | left, right |       |       |

现在：

```
while (4 < 4) // false
```

Loop 结束。

```
return nums[4];
```

最终答案：

```
0
```

整个过程只需要进行三次比较。

如果 Array 没有发生明显的 Rotation 呢？

例如：

```
nums = [11, 13, 15, 17]
```

我们的 Algorithm 仍然成立吗？

| Iteration | left | mid  | right | Comparison | Action      |
| --------- | ---- | ---- | ----- | ---------- | ----------- |
| 1         | 0    | 1    | 3     | `13 < 17`  | `right = 1` |
| 2         | 0    | 0    | 1     | `11 < 13`  | `right = 0` |
| End       | 0    | —    | 0     | —          | Return `11` |

完全没有问题。

因为当整个 Array 已经是 Sorted 的时候，每次比较都会让 `right` 向左移动，最后自然会找到第一个 element。

即使只有一个 element：

```
nums = [5]
```

初始化时：

```
left = 0;
right = 0;
```

Loop 根本不会执行，直接返回 `5`。

所以不需要额外处理这些 Edge Cases。

为什么要与 `nums[right]` 比较，而不是 `nums[left]`？

这是一个值得深入理解的问题。

假设我们尝试比较：

```
nums[mid] > nums[left]
```

考虑以下两个 Array。

Array A

```
[4, 5, 6, 7, 0, 1, 2]
nums[mid] > nums[left]

7 > 4  // true
```

Minimum 在右边。

Array B

```
[0, 1, 2, 4, 5, 6, 7]
nums[mid] > nums[left]

4 > 0  // true
```

Minimum 却在左边。

你会发现，两个 Array 得到了完全相同的比较结果，但是答案却在不同的方向。

| Array             | `nums[mid] > nums[left]` | Minimum |
| ----------------- | ------------------------ | ------- |
| `[4,5,6,7,0,1,2]` | true                     | 右边    |
| `[0,1,2,4,5,6,7]` | true                     | 左边    |

所以如果选择 `nums[left]` 作为 Reference Point，就需要额外的判断逻辑。

而使用 `nums[right]`，我们只需要一个简单的 `if-else` 就能够覆盖所有情况。

这就是为什么这个 Solution 选择与 `nums[right]` 比较。

Time & Space Complexity

Time Complexity — O(log n)

每一次 Iteration，我们都会排除大约一半的搜索范围。

假设 Array 有 1,024 个 element。

| Iteration | Remaining Elements |
| --------- | ------------------ |
| 0         | 1,024              |
| 1         | 512                |
| 2         | 256                |
| 3         | 128                |
| 4         | 64                 |
| 5         | 32                 |
| 6         | 16                 |
| 7         | 8                  |
| 8         | 4                  |
| 9         | 2                  |
| 10        | 1                  |

只需要 10 次 Iteration。

因为：

\[ \log_2(1024)=10 \]

比较一下两种方法在较大 Input 下的差别。

| Array Size    | Brute Force O(n) | Binary Search O(log n)，最多 Iterations |
| ------------- | ---------------- | --------------------------------------- |
| 100           | 100              | 7                                       |
| 1,000         | 1,000            | 10                                      |
| 10,000        | 10,000           | 14                                      |
| 1,000,000     | 1,000,000        | 20                                      |
| 1,000,000,000 | 1,000,000,000    | 30                                      |

Space Complexity — O(1)

我们只使用了三个额外的变量。

```
int left;
int right;
int mid;
```

无论 Array 有多大，需要的额外 Memory 都是固定的。

与之前学习的 Binary Search 有什么关系？

你目前已经接触过三种不同的 Binary Search 问题。

|                            | 704. Binary Search      | 875. Koko Eating Bananas | 153. Find Minimum            |
| -------------------------- | ----------------------- | ------------------------ | ---------------------------- |
| 搜索目标                   | 指定的 Target           | 最小可行速度             | 最小值的位置                 |
| 搜索范围                   | Array Index             | Eating Speed             | Array Index                  |
| 判断依据                   | `nums[mid]` 与 `target` | `totalHours` 与 `h`      | `nums[mid]` 与 `nums[right]` |
| Loop Condition（常见写法） | `left <= right`         | `left < right`           | `left < right`               |
| 是否需要保留可能的答案     | 找到就直接返回          | 需要                     | 需要                         |

特别是 Koko Eating Bananas 和这道题。

Koko Eating Bananas

```
if (totalHours > h) {
    left = mid + 1;
} else {
    right = mid;
}
```

Find Minimum in Rotated Sorted Array

```
if (nums[mid] > nums[right]) {
    left = mid + 1;
} else {
    right = mid;
}
```

你有没有发现，它们的代码结构几乎一模一样？

因为它们都在解决同一个更抽象的问题。

**不断缩小可能包含答案的范围，直到只剩下唯一一个候选位置。**

最后，你应该真正记住什么？

以后遇到 Binary Search 的题目，不要急着背 Template。

先问自己三个问题。

Question 1 — 我正在搜索什么？

这道题搜索的是最小值所在的 Index。

Question 2 — 通过什么条件，我可以排除一半的搜索范围？

这道题通过：

```
nums[mid] > nums[right]
```

判断下降的位置是否出现在 `mid` 后面。

Question 3 — `mid` 本身还有可能是答案吗？

这是决定 Pointer 如何移动的关键。

| 情况                           | Action            |
| ------------------------------ | ----------------- |
| `mid` 不可能是答案，答案在右边 | `left = mid + 1`  |
| `mid` 不可能是答案，答案在左边 | `right = mid - 1` |
| `mid` 可能是答案，继续向左寻找 | `right = mid`     |

对于这道题，你只要真正理解下面两句话，就能够自己推导出整个 Solution。

> **如果 `nums[mid] > nums[right]`，那么右边一定发生了下降，Minimum 一定在 `mid` 后面。**
>
> **如果 `nums[mid] < nums[right]`，那么右半边已经 Sorted，Minimum 可能是 `mid` 本身，也可能在它前面。**

这就是整道题背后的核心逻辑。

---

## 36. Search in Rotated Sorted Array

### 36.1 Question

**LeetCode 33**

什么是 Rotated Sorted Array？

假设我们原本有一个按照 Ascending Order 排列的 Array。

```
Index:  0   1   2   3   4   5   6
Value:  0   1   2   4   5   6   7
```

现在，我们将它向左 Rotate 3 次。

```
Original:     [0, 1, 2, 4, 5, 6, 7]

Rotation 1:   [1, 2, 4, 5, 6, 7, 0]

Rotation 2:   [2, 4, 5, 6, 7, 0, 1]

Rotation 3:   [4, 5, 6, 7, 0, 1, 2]
```

每一次 Left Rotation，就是将最左边的元素移动到最右边。

最终我们得到：

```
[4, 5, 6, 7, 0, 1, 2]
```

这就是所谓的 **Rotated Sorted Array**。

我们不知道它被 Rotate 了多少次，也有可能完全没有被 Rotate。

另外，题目保证所有元素都是 **Distinct Values**，也就是说不会出现重复的数字。

我们需要做什么？

给定一个 `nums` 和一个 `target`，找到 `target` 在当前 Array 中的 Index。

如果找不到，就返回 `-1`。

Example 1

```
nums = [4,5,6,7,0,1,2]
target = 0
Index:  0   1   2   3   4   5   6
Value:  4   5   6   7   0   1   2
                        ↑
                      target
```

Output:

```
4
```

因为 `0` 位于 Index 4。

Example 2

```
nums = [4,5,6,7,0,1,2]
target = 3
```

Output:

```
-1
```

因为 `3` 不存在于这个 Array 中。

题目真正的难点

题目最后有一句非常重要的话：

> You must write an algorithm with O(log n) runtime complexity.

### 36.2 Idea

这道题和你之前做过的 **LeetCode 153 — Find Minimum in Rotated Sorted Array** 非常相似。

两道题都是在考察你是否真正理解了 Binary Search 的本质，以及如何在一个并非完全 Sorted 的 Array 中使用 Binary Search。

我们从最基本的原理开始，一步一步推导出解决方案。

Linear Search

如果没有这个限制，这道题其实非常简单。

```
public int search(int[] nums, int target) {
    for (int i = 0; i < nums.length; i++) {
        if (nums[i] == target) {
            return i;
        }
    }

    return -1;
}
```

这就是 Linear Search。

- Time Complexity：`O(n)`
- Space Complexity：`O(1)`

但是题目要求 `O(log n)`。

看到这个要求，再结合 Array 原本是 Sorted 的这个条件，我们自然会想到 **Binary Search**。

问题是，这个 Array 已经被 Rotate 了，我们还能使用 Binary Search 吗？

First Principle：为什么 Binary Search 可以工作？

在解决这道题之前，我们先回顾普通的 Binary Search。

假设有以下 Array。

```
[1, 2, 3, 4, 5, 6, 7]
```

我们要寻找：

```
target = 6;
```

首先找到中间的元素。

```
 1   2   3   4   5   6   7
 ↑           ↑           ↑
left        mid        right
```

我们发现：

```
nums[mid] = 4;
target = 6;
```

由于：

```
6 > 4
```

我们可以直接排除左边。

```
[1, 2, 3, 4]  [5, 6, 7]
      ❌           ✅
```

**但是，为什么我们敢直接排除左边的所有元素？**

因为 Array 是 Sorted 的。

我们可以确定：

```
nums[0] <= nums[1] <= ... <= nums[mid]
```

既然 `nums[mid]` 都比 `target` 小，那么它左边的所有元素也一定比 `target` 小。

因此我们可以安全地执行：

```
left = mid + 1;
```

这就是 Binary Search 最重要的思想。

> 每一次 Iteration，都利用已知的信息，安全地排除一半不可能包含答案的 Search Space。

找到中间的元素只是手段，**如何证明某一半不可能包含答案，才是 Binary Search 的核心。**

为什么普通的 Binary Search 在这里行不通？

现在我们换成 Rotated Sorted Array。

```
nums = [4,5,6,7,0,1,2];
target = 0;
 4   5   6   7   0   1   2
 ↑           ↑           ↑
left        mid        right
```

按照普通 Binary Search 的逻辑：

```
if (nums[mid] > target) {
    right = mid - 1;
}
```

因为：

```
7 > 0
```

所以我们会保留左边。

```
[4, 5, 6]  [7, 0, 1, 2]
    ✅           ❌
```

但是 `target = 0` 明明就在右边！

我们错误地排除了答案。

原因在于，经过 Rotation 后，整个 Array 已经不再满足全局的 Ascending Order。

即使：

```
target < nums[mid]
```

我们也无法直接确定 `target` 一定在左边。

那么，我们还能利用什么信息呢？

核心发现：至少有一半一定是 Sorted 的

这是整道题最重要的突破口。

我们重新观察这个 Array。

```
[4, 5, 6, 7, 0, 1, 2]
```

虽然整个 Array 并不是完全 Sorted 的，但是仔细观察：

```
[4, 5, 6, 7]  [0, 1, 2]
```

它其实是由两个 Sorted 的部分组成的。

如果我们将它的数值变化画出来：

```
Value

  7 |             ●
  6 |         ●
  5 |     ●
  4 | ●
  3 |
  2 |                         ●
  1 |                     ●
  0 |                 ●
    +----------------------------
      0   1   2   3   4   5   6   Index
```

你会发现只有一个地方发生了下降：

```
7 → 0
```

这是 Rotation 造成的。

我们可以把这个位置称为 Rotation Boundary。

由于原本的 Array 是 Sorted 的，无论 Rotate 多少次，整个 Array 最多只会有一个这样的下降位置。

这意味着，当我们使用 `mid` 将 Array 分成左右两部分时，下降位置不可能同时出现在两边的内部。

**因此，至少有一半一定是 Sorted 的。**

我们来看几个例子。

Case 1：Left Half 是 Sorted 的

```
 4   5   6   7   0   1   2
 ↑           ↑           ↑
left        mid        right
```

| Half                 | Elements    | Sorted? |
| -------------------- | ----------- | ------- |
| Left `[left, mid]`   | `[4,5,6,7]` | ✅       |
| Right `[mid, right]` | `[7,0,1,2]` | ❌       |

Case 2：Right Half 是 Sorted 的

```
 6   7   0   1   2   4   5
 ↑           ↑           ↑
left        mid        right
```

| Half                 | Elements    | Sorted? |
| -------------------- | ----------- | ------- |
| Left `[left, mid]`   | `[6,7,0,1]` | ❌       |
| Right `[mid, right]` | `[1,2,4,5]` | ✅       |

Case 3：两边都是 Sorted 的

假设 Array 完全没有被 Rotate。

```
 0   1   2   4   5   6   7
 ↑           ↑           ↑
left        mid        right
```

| Half                 | Elements    | Sorted? |
| -------------------- | ----------- | ------- |
| Left `[left, mid]`   | `[0,1,2,4]` | ✅       |
| Right `[mid, right]` | `[4,5,6,7]` | ✅       |

注意，这里分析左右两边是否 Sorted 时，两边都包含 `mid`。

如何判断哪一半是 Sorted 的？

既然我们知道至少有一半是 Sorted 的，那么下一步就是找出哪一半。

其实只需要比较两个元素。

```
nums[left] <= nums[mid]
```

如果 nums[left] <= nums[mid]

例如：

```
 4   5   6   7   0   1   2
 ↑           ↑           ↑
left        mid        right
nums[left] = 4;
nums[mid] = 7;
```

由于：

```
4 <= 7
```

我们可以确定 Left Half 是 Sorted 的。

```
[4, 5, 6, 7]
```

为什么只比较开头和结尾就可以确定中间也是 Sorted 的？

因为题目保证这个 Array 来自一个具有 Distinct Values 的 Sorted Array。

如果 Left Half 跨过了 Rotation Boundary，那么左端的数字一定会比右端的数字大。

例如：

```
[6, 7, 0, 1]
 ↑        ↑
left     mid
6 > 1
```

因此，利用题目的特殊结构，我们只需要比较两个端点就可以判断。

对于普通的 Unsorted Array，这种判断是不成立的。

如果 nums[left] > nums[mid]

例如：

```
 6   7   0   1   2   4   5
 ↑           ↑           ↑
left        mid        right
nums[left] = 6;
nums[mid] = 1;
```

由于：

```
6 > 1
```

说明 Left Half 包含了 Rotation Boundary。

既然整个 Array 最多只有一个 Rotation Boundary，那么 Right Half 一定是 Sorted 的。

所以我们可以写出第一部分逻辑。

```
if (nums[left] <= nums[mid]) {
    // Left half is sorted
} else {
    // Right half is sorted
}
```

现在我们已经成功解决了第一个问题。

接下来要解决第二个问题。

**知道哪一半是 Sorted 的，对寻找 target 有什么帮助？**

如何决定应该保留哪一半？

一旦我们找到 Sorted Half，就可以利用它的最小值和最大值，判断 `target` 是否落在它的数值范围内。

这就是整个 Algorithm 的核心逻辑。

Case 1：Left Half 是 Sorted 的

假设：

```
 4   5   6   7   0   1   2
 ↑           ↑           ↑
left        mid        right
```

我们已经知道：

```
Left Half = [4, 5, 6, 7]
```

因此它的数值范围是：

```
4 <= value <= 7
```

Situation A：target = 5

```
 4   5   6   7   0   1   2
 ↑   ★       ↑           ↑
left        mid        right
```

我们发现：

```
4 <= 5 && 5 < 7
```

`target` 落在 Left Half 的范围内。

如果它存在，就一定在左边。

因此保留左边。

```
[4, 5, 6]  [7, 0, 1, 2]
    ✅           ❌
right = mid - 1;
```

Situation B：target = 0

```
 4   5   6   7   0   1   2
 ↑           ↑   ★       ↑
left        mid        right
```

我们发现：

```
4 <= 0 && 0 < 7
```

结果为 `false`。

既然左边全部都是介于 `4` 到 `7` 的数字，那么 `0` 不可能出现在左边。

因此我们可以安全地排除左边。

```
[4, 5, 6, 7]  [0, 1, 2]
      ❌           ✅
left = mid + 1;
```

转换成代码

```
if (nums[left] <= nums[mid]) {

    // Left half is sorted
    if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1;
    } else {
        left = mid + 1;
    }

}
```

注意，即使 `target` 落在某个 Sorted Half 的数值范围内，也不代表它一定存在。我们只是确定，如果它存在，就应该继续在这一半寻找。

Case 2：Right Half 是 Sorted 的

假设：

```
 6   7   0   1   2   4   5
 ↑           ↑           ↑
left        mid        right
```

由于：

```
nums[left] > nums[mid]
```

我们知道 Right Half 是 Sorted 的。

```
Right Half = [1, 2, 4, 5]
```

Situation A：target = 4

```
 6   7   0   1   2   4   5
 ↑           ↑       ★   ↑
left        mid        right
```

我们发现：

```
1 < 4 && 4 <= 5
```

结果为 `true`。

因此保留右边。

```
left = mid + 1;
```

Situation B：target = 7

```
 6   7   0   1   2   4   5
 ↑   ★       ↑           ↑
left        mid        right
```

我们发现：

```
1 < 7 && 7 <= 5
```

结果为 `false`。

因此排除右边，保留左边。

```
right = mid - 1;
```

转换成代码

```
else {

    // Right half is sorted
    if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1;
    } else {
        right = mid - 1;
    }

}
```

完整的 Algorithm 思路

每一次 Iteration，我们只需要回答三个问题。

1. `mid` 是不是我们要找的 `target`？
2. 哪一半是 Sorted 的？
3. `target` 是否落在 Sorted Half 的数值范围内？

```mermaid
flowchart TD
    A["Calculate mid"] --> B{"nums[mid] == target?"}

    B -->|Yes| C["Return mid"]
    B -->|No| D{"nums[left] <= nums[mid]?"}

    D -->|Yes| E["Left Half is Sorted"]
    D -->|No| F["Right Half is Sorted"]

    E --> G{"Target within Left Half?"}
    F --> H{"Target within Right Half?"}

    G -->|Yes| I["right = mid - 1"]
    G -->|No| J["left = mid + 1"]

    H -->|Yes| J
    H -->|No| I

    I --> K{"left <= right?"}
    J --> K

    K -->|Yes| A
    K -->|No| L["Return -1"]
```

你可以将整个思路记成一句话：

> 找出 Sorted Half，判断 target 是否在它的范围内，然后排除另一半或排除它本身。

### 36.3 Solution

Java — Binary Search

```
class Solution {
    public int search(int[] nums, int target) {

        int left = 0;
        int right = nums.length - 1;

        while (left <= right) {

            int mid = left + (right - left) / 2;

            // Found the target
            if (nums[mid] == target) {
                return mid;
            }

            // Left half is sorted
            if (nums[left] <= nums[mid]) {

                if (nums[left] <= target && target < nums[mid]) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }

            }
            // Right half is sorted
            else {

                if (nums[mid] < target && target <= nums[right]) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }

            }
        }

        return -1;
    }
}
```

Dry Run：完整执行过程

我们使用题目的 Example 1。

```
nums = [4,5,6,7,0,1,2];
target = 0;
```

Iteration 1

```
Index:  0   1   2   3   4   5   6
Value:  4   5   6   7   0   1   2
        ↑           ↑           ↑
       left        mid        right
left = 0;
right = 6;
mid = 3;
```

Step 1：检查是否找到 target

```
nums[mid] == target
7 == 0  // false
```

Step 2：判断哪一半是 Sorted 的

```
nums[left] <= nums[mid]
4 <= 7  // true
```

Left Half 是 Sorted 的。

Step 3：判断 target 是否在 Left Half 的范围内

```
nums[left] <= target && target < nums[mid]

4 <= 0 && 0 < 7  // false
```

因此排除 Left Half。

```
left = mid + 1;
left = 4;
[4, 5, 6, 7]  [0, 1, 2]
      ❌           ✅
```

Iteration 2

```
Index:  0   1   2   3   4   5   6
Value:  4   5   6   7   0   1   2
                        ↑   ↑   ↑
                       left mid right
left = 4;
right = 6;
mid = 5;
```

Step 1：检查是否找到 target

```
1 == 0  // false
```

Step 2：判断哪一半是 Sorted 的

```
0 <= 1  // true
```

Left Half 是 Sorted 的。

Step 3：判断 target 是否在 Left Half 的范围内

```
0 <= 0 && 0 < 1  // true
```

因此保留 Left Half，并排除已经检查过的 `mid`。

```
right = mid - 1;
right = 4;
[4, 5, 6, 7]  [0]  [1, 2]
      ❌        ✅     ❌
```

Iteration 3

```
Index:  0   1   2   3   4   5   6
Value:  4   5   6   7   0   1   2
                        ↑
                  left = mid = right
left = 4;
right = 4;
mid = 4;
```

检查：

```
nums[mid] == target
0 == 0  // true
```

成功找到答案。

```
return 4;
```

Dry Run Summary

| Iteration | left | mid  | right | nums[mid] | Action      |
| --------- | ---- | ---- | ----- | --------- | ----------- |
| 1         | 0    | 3    | 6     | 7         | `left = 4`  |
| 2         | 4    | 5    | 6     | 1         | `right = 4` |
| 3         | 4    | 4    | 4     | 0         | `return 4`  |

几个非常重要的细节

这些是初学 Binary Search 时最容易写错的地方。

为什么使用 `left <= right`，而不是 `left < right`？

你之前在做 Koko Eating Bananas 和 Find Minimum in Rotated Sorted Array 时也遇到过类似的问题。

这道题使用：

```
while (left <= right)
```

因为我们正在寻找一个可能不存在的 `target`，而且是在 Loop 内检查答案。

当：

```
left == right
```

意味着 Search Space 还剩下一个元素。

例如刚刚的 Iteration 3：

```
[0]
 ↑
left = mid = right
```

这个元素还没有被检查。

如果我们使用：

```
while (left < right)
```

Loop 就会提前结束，直接执行：

```
return -1;
```

导致错过正确答案。

只有当：

```
left > right
```

才代表整个 Search Space 已经为空。

和之前题目的区别

|                     | LeetCode 33        | LeetCode 153       |
| ------------------- | ------------------ | ------------------ |
| Objective           | 寻找指定 target    | 寻找 Minimum       |
| 常用 Loop Condition | `left <= right`    | `left < right`     |
| 找到答案            | Loop 内直接 return | Loop 结束后 return |
| `left == right`     | 还需要检查         | 已经确定答案       |
| 答案是否保证存在    | 否                 | 是                 |

这两种写法都取决于你如何定义和维护 Search Space。

为什么是 `nums[left] <= nums[mid]`？

为什么不能写成：

```
nums[left] < nums[mid]
```

考虑一个只有两个元素的 Array。

```
nums = [3,1];
target = 1;
  3          1
  ↑          ↑
left       right
 mid
```

因为 Java Integer Division 会舍弃小数部分：

```
mid = 0 + (1 - 0) / 2;
mid = 0;
```

所以：

```
left == mid
```

如果使用 `<`：

```
nums[left] < nums[mid]

3 < 3  // false
```

Algorithm 就会错误地认为 Right Half `[3,1]` 是 Sorted 的。

接下来判断：

```
3 < 1 && 1 <= 1  // false
```

然后执行：

```
right = mid - 1;
right = -1;
```

最终返回 `-1`，错过正确答案。

但是如果使用 `<=`：

```
3 <= 3  // true
```

就能正确识别 Left Half `[3]` 是 Sorted 的。

**一个只有一个元素的 Array，本身就是 Sorted 的。**

为什么有些地方使用 `<`，有些地方使用 `<=`？

观察下面两个条件。

```
nums[left] <= target && target < nums[mid]
nums[mid] < target && target <= nums[right]
```

为什么 `left` 和 `right` 包含等号，但是 `mid` 不包含？

因为在前面我们已经检查过：

```
if (nums[mid] == target) {
    return mid;
}
```

当代码继续往下执行时，我们已经可以确定：

```
nums[mid] != target
```

所以 `mid` 不再是 Candidate。

但是 `left` 和 `right` 仍然有可能是答案。

| Position | 有可能是答案吗？ | Comparison |
| -------- | ---------------- | ---------- |
| `left`   | ✅                | `<=`       |
| `mid`    | ❌ 已检查         | `<`        |
| `right`  | ✅                | `<=`       |

这也解释了为什么我们更新 Pointer 时使用：

```
left = mid + 1;
```

或者：

```
right = mid - 1;
```

因为 `mid` 已经确定不是答案，可以直接排除。

Time & Space Complexity

Time Complexity — O(log n)

每一次 Iteration 都会排除大约一半的 Search Space。

假设有 16 个元素：

```
16 elements
     ↓
 8 elements
     ↓
 4 elements
     ↓
 2 elements
     ↓
 1 element
     ↓
 0 elements
```

每一轮只需要进行固定次数的 Comparison。

因此：

\[ T(n)=T(n/2)+O(1) \]

最终：

\[ \boxed{O(\log n)} \]

即使有 1,000,000 个元素，最多也只需要大约 20 次 Iteration。

Space Complexity — O(1)

我们只使用了三个额外的变量：

```
int left;
int right;
int mid;
```

没有创建额外的 Array，也没有使用 Recursion。

因此：

\[ \boxed{O(1)} \]

和 LeetCode 153 有什么关系？

其实你也可以利用之前学过的 LeetCode 153 来解决这道题。

还有另一种思路。

Approach 2：先寻找 Minimum，再使用普通 Binary Search

例如：

```
[4, 5, 6, 7, 0, 1, 2]
```

**Step 1：** 使用 LeetCode 153 的方法找到 Minimum 的 Index。

```
[4, 5, 6, 7, 0, 1, 2]
             ↑
          Minimum
```

**Step 2：** 将 Array 在逻辑上分成两个 Sorted Array。

```
[4, 5, 6, 7]    [0, 1, 2]
```

**Step 3：** 根据 `target` 的数值范围，选择其中一个 Sorted Array，执行普通 Binary Search。

Time Complexity 仍然是：

\[ O(\log n)+O(\log n)=O(\log n) \]

|                    | Approach 1             | Approach 2                   |
| ------------------ | ---------------------- | ---------------------------- |
| 方法               | Modified Binary Search | Find Minimum + Binary Search |
| Binary Search 次数 | 1                      | 最多 2                       |
| Time Complexity    | O(log n)               | O(log n)                     |
| Space Complexity   | O(1)                   | O(1)                         |
| 理解难度           | 较高                   | 较低                         |

我比较推荐你掌握 Approach 1，因为它能够训练你根据题目的特殊条件，自己推导 Binary Search 的排除逻辑。

总结：真正需要记住的东西

普通 Binary Search 和这道题的区别可以归纳为：

| 普通 Binary Search               | Rotated Sorted Array     |
| -------------------------------- | ------------------------ |
| 整个 Array 是 Sorted 的          | 至少一半是 Sorted 的     |
| 直接比较 `target` 和 `nums[mid]` | 先判断哪一半是 Sorted 的 |
| 根据大小关系排除一半             | 根据数值范围排除一半     |

下次再遇到 Binary Search 的题目时，建议你先问自己这三个问题：

1. **Search Space 是什么？**
2. **我可以利用什么已知条件？**
3. **如何证明某一半不可能包含答案？**

对于这道题：

- Search Space 是 `[left, right]`。
- 已知条件是至少有一半是 Sorted 的。
- 利用 Sorted Half 的数值范围，就可以安全地排除一半。

**当你能够自己推导出为什么可以排除某一半时，你就真正理解 Binary Search 了。**

---

## 37. Time Based Key-Value Store

### 37.1 Question

**LeetCode 981**

**Difficulty:** Medium
**Topics:** HashMap、ArrayList、Binary Search、Design

从普通的 HashMap 开始

假设你正在开发一个电商平台，你需要储存商品的价格。

你可能会使用 Java 的 `HashMap`。

```
Map<String, String> map = new HashMap<>();

map.put("iPhone", "RM5000");
map.put("MacBook", "RM8000");
```

此时内部的数据是这样的。

| Key     | Value  |
| ------- | ------ |
| iPhone  | RM5000 |
| MacBook | RM8000 |

现在，你想知道 iPhone 的价格。

```
map.get("iPhone");
```

返回：

```
"RM5000"
```

非常简单。

但是，假设过了几天，iPhone 降价了。

```
map.put("iPhone", "RM4500");
```

此时数据变成：

| Key     | Value  |
| ------- | ------ |
| iPhone  | RM4500 |
| MacBook | RM8000 |

这里出现了一个问题。

**之前的 RM5000 去哪里了？**

它已经被覆盖了（Overwrite）。

假设现在老板问你：

> iPhone 三天前的价格是多少？

你已经无法回答这个问题了，因为普通的 `HashMap<String, String>` 没有保留历史记录。

这就是这道 LeetCode 题目想要解决的问题。

引入 Timestamp

我们希望每次储存数据时，同时记录它是什么时候被设置的。

例如：

```
set("iPhone", "RM5000", 1);
set("iPhone", "RM4500", 4);
set("iPhone", "RM4000", 8);
set("iPhone", "RM3500", 12);
```

这里的 `timestamp` 可以暂时理解成第几天。

| Timestamp | Key    | Value  |
| --------- | ------ | ------ |
| 1         | iPhone | RM5000 |
| 4         | iPhone | RM4500 |
| 8         | iPhone | RM4000 |
| 12        | iPhone | RM3500 |

现在我们就拥有完整的价格历史记录了。

假设我们进行以下查询。

```
get("iPhone", 4);
```

答案是：

```
"RM4500"
```

因为第 4 天的时候，价格被设置为 RM4500。

但是，如果我们查询：

```
get("iPhone", 6);
```

应该返回什么？

第 6 天并没有设置任何价格。

可是，第 4 天的时候价格已经被设置为 RM4500，直到第 8 天才再次发生变化。

所以第 6 天的价格依然是：

```
"RM4500"
```

这就是整道题最重要的概念。

从时间线理解

| Day   | 当天是否调用 `set()` | 当天有效的价格 |
| ----- | -------------------- | -------------- |
| 1     | ✅ RM5000             | RM5000         |
| 2     |                      | RM5000         |
| 3     |                      | RM5000         |
| 4     | ✅ RM4500             | RM4500         |
| 5     |                      | RM4500         |
| **6** |                      | **RM4500**     |
| 7     |                      | RM4500         |
| 8     | ✅ RM4000             | RM4000         |
| 9     |                      | RM4000         |
| 10    |                      | RM4000         |
| 11    |                      | RM4000         |
| 12    | ✅ RM3500             | RM3500         |
| 13    |                      | RM3500         |

每一次调用 `set()`，这个 Value 就会持续有效，直到下一次更新。

我们只需要储存发生变化的时间点。

题目要求我们实现什么？

这道题属于 **Design Problem**。

平时的 LeetCode 通常要求你实现一个 Method。

例如：

```
public int search(int[] nums, int target) {

}
```

但是这道题要求你设计一个完整的 Class。

```
class TimeMap {

    public TimeMap() {

    }

    public void set(String key, String value, int timestamp) {

    }

    public String get(String key, int timestamp) {

    }
}
```

我们需要实现三个部分。

Constructor

```
public TimeMap()
```

初始化我们的 Data Structure。

例如：

```
TimeMap timeMap = new TimeMap();
```

set()

```
public void set(String key, String value, int timestamp)
```

储存一个 Key 在某个时间点所对应的 Value。

例如：

```
timeMap.set("foo", "bar", 1);
timeMap.set("foo", "bar2", 4);
```

内部应该保留：

| Key  | Timestamp | Value |
| ---- | --------- | ----- |
| foo  | 1         | bar   |
| foo  | 4         | bar2  |

注意，同一个 Key 可以拥有多个历史 Value。

get()

```
public String get(String key, int timestamp)
```

题目中最难理解的应该是这段英文：

> Returns a value such that set was called previously, with timestamp_prev <= timestamp. If there are multiple such values, it returns the value associated with the largest timestamp_prev.

我们拆开来看。

- `timestamp_prev` — 之前调用 `set()` 时储存的 Timestamp。
- `timestamp` — 当前调用 `get()` 时想查询的 Timestamp。

假设我们拥有以下数据。

```
set("foo", "A", 1);
set("foo", "B", 4);
set("foo", "C", 8);
set("foo", "D", 12);
```

现在查询：

```
get("foo", 10);
```

第一步：找出所有小于或等于 10 的 Timestamp

| Timestamp | Value | timestamp <= 10 |
| --------- | ----- | --------------- |
| 1         | A     | ✅               |
| 4         | B     | ✅               |
| 8         | C     | ✅               |
| 12        | D     | ❌               |

第二步：从符合条件的 Timestamp 中找到最大的

符合条件的有：

```
[1, 4, 8]
```

其中最大的是：

```
8
```

所以返回：

```
"C"
```

我们可以将整个 `get()` 的要求总结成一句话。

> **找到小于或等于 Target 的最大 Timestamp，并返回对应的 Value。**

用数学表达就是：

\[ \max\{t\mid t\leq target\} \]

这类查询也被称为 **Floor Query**。

如果没有符合条件的数据呢？

假设：

```
set("foo", "A", 3);
set("foo", "B", 6);
```

现在查询：

```
get("foo", 1);
```

第 1 天的时候，任何 Value 都还没有被设置。

所以返回：

```
""
```

如果 Key 根本不存在：

```
get("abc", 10);
```

同样返回：

```
""
```

注意这里是 Empty String `""`，不是 `null`。

理解题目给出的 Example

题目的 Input 看起来可能有点奇怪。

```
["TimeMap", "set", "get", "get", "set", "get", "get"]

[[], ["foo","bar",1], ["foo",1], ["foo",3],
 ["foo","bar2",4], ["foo",4], ["foo",5]]
```

其实第一行代表 Method Name，第二行代表对应的 Arguments。

LeetCode 会在背后执行类似这样的代码。

```
TimeMap timeMap = new TimeMap();

timeMap.set("foo", "bar", 1);

timeMap.get("foo", 1);   // "bar"

timeMap.get("foo", 3);   // "bar"

timeMap.set("foo", "bar2", 4);

timeMap.get("foo", 4);   // "bar2"

timeMap.get("foo", 5);   // "bar2"
```

所以 Output 是：

```
[null, null, "bar", "bar", null, "bar2", "bar2"]
```

| Operation             | Output | 原因                       |
| --------------------- | ------ | -------------------------- |
| `TimeMap()`           | null   | 初始化 Object              |
| `set("foo","bar",1)`  | null   | `void` Method              |
| `get("foo",1)`        | bar    | 刚好存在 Timestamp 1       |
| `get("foo",3)`        | bar    | 最近一次更新是 Timestamp 1 |
| `set("foo","bar2",4)` | null   | `void` Method              |
| `get("foo",4)`        | bar2   | 刚好存在 Timestamp 4       |
| `get("foo",5)`        | bar2   | 最近一次更新是 Timestamp 4 |

这里的 `null` 是 LeetCode 用来表示该操作没有返回结果的占位符。

### 37.2 Idea

这道题非常适合你现在的学习阶段，因为它结合了两个你已经学过的知识点。

- **HashMap** — 如何快速找到我们想要的数据？
- **Binary Search** — 如何在一组有序的数据中快速找到符合条件的数据？

而且这道题和实际的 Backend Development 也有一定的联系。

我们先不要急着看代码，从最基本的问题开始思考。

如何从 First Principle 想出解决方案？

现在我们已经理解题目了。

接下来思考一个问题。

**我们应该如何组织数据，才能方便地实现 `set()` 和 `get()`？**

第一个想法：HashMap

因为题目涉及 Key 和 Value，我们很自然会想到：

```
Map<String, String> map = new HashMap<>();
```

优点是我们可以用平均 O(1) 的时间找到对应的 Key。

但是前面已经提到，这种设计会覆盖之前的 Value。

```
map.put("foo", "bar");
map.put("foo", "bar2");
```

最终只剩下：

```
foo → bar2
```

因此，我们需要让一个 Key 可以对应多个 Value。

第二个想法：HashMap + ArrayList

既然一个 Key 需要储存多个 Value，那我们可以使用 `List`。

```
Map<String, List<String>> map = new HashMap<>();
```

现在可以储存：

| Key   | List                    |
| ----- | ----------------------- |
| foo   | ["bar", "bar2", "bar3"] |
| hello | ["world", "world2"]     |

这样就不会覆盖之前的数据了。

但是又出现了一个问题。

**我们怎么知道每一个 Value 是什么时候被设置的？**

我们还需要把 Timestamp 一起储存起来。

第三个想法：HashMap + ArrayList + Pair

我们需要一个 Object，同时储存两个数据。

- Timestamp
- Value

因此可以自己创建一个 `Pair` Class。

```
class Pair {

    int timestamp;
    String value;

    Pair(int timestamp, String value) {
        this.timestamp = timestamp;
        this.value = value;
    }
}
```

现在就可以这样创建数据。

```
Pair p1 = new Pair(1, "bar");
Pair p2 = new Pair(4, "bar2");
```

然后将 Data Structure 改成：

```
Map<String, List<Pair>> map = new HashMap<>();
```

这就是我们最终需要的 Data Structure。

假设执行：

```
set("foo", "bar", 1);
set("hello", "world", 2);
set("foo", "bar2", 4);
set("hello", "world2", 6);
set("foo", "bar3", 8);
```

内部结构如下。

```mermaid
flowchart TD
    A["HashMap"]

    A --> B["Key: foo"]
    A --> C["Key: hello"]

    B --> D["ArrayList of Pair"]
    C --> E["ArrayList of Pair"]

    D --> F["Index 0: (1, bar)"]
    D --> G["Index 1: (4, bar2)"]
    D --> H["Index 2: (8, bar3)"]

    E --> I["Index 0: (2, world)"]
    E --> J["Index 1: (6, world2)"]
```

也可以简单理解成：

| HashMap Key | ArrayList<Pair>                  |
| ----------- | -------------------------------- |
| foo         | [(1, bar), (4, bar2), (8, bar3)] |
| hello       | [(2, world), (6, world2)]        |

现在每一个 Data Structure 都有自己的职责。

| Data Structure | Responsibility                   |
| -------------- | -------------------------------- |
| HashMap        | 快速找到指定 Key                 |
| ArrayList      | 储存该 Key 的所有历史记录        |
| Pair           | 将 Timestamp 和 Value 绑定在一起 |

如何实现 set()？

假设现在调用：

```
set("foo", "bar", 1);
```

我们需要做三件事情。

1. 检查 `foo` 是否已经存在于 HashMap。
2. 如果不存在，就为它创建一个新的 ArrayList。
3. 将新的 Pair 加入 ArrayList。

代码如下。

```
public void set(String key, String value, int timestamp) {

    if (!map.containsKey(key)) {
        map.put(key, new ArrayList<>());
    }

    List<Pair> list = map.get(key);

    list.add(new Pair(timestamp, value));
}
```

第一次调用

```
set("foo", "bar", 1);
```

一开始：

```
map = {}
```

执行：

```
if (!map.containsKey(key)) {
    map.put(key, new ArrayList<>());
}
```

结果：

```
foo → []
```

接着：

```
List<Pair> list = map.get(key);
```

取得 `foo` 对应的 ArrayList。

最后：

```
list.add(new Pair(timestamp, value));
```

结果：

```
foo → [(1, bar)]
```

第二次调用

```
set("foo", "bar2", 4);
```

由于 `foo` 已经存在，所以不需要创建新的 ArrayList。

直接添加新的 Pair。

```
foo → [(1, bar), (4, bar2)]
```

为什么不需要重新 map.put()？

你可能会注意到，我们只是执行：

```
List<Pair> list = map.get(key);

list.add(new Pair(timestamp, value));
```

为什么不需要再执行：

```
map.put(key, list);
```

因为在 Java 中，`map` 里面储存的是指向 ArrayList Object 的 Reference。

当我们执行：

```
List<Pair> list = map.get(key);
```

`list` 和 HashMap 中对应的 Value 指向同一个 ArrayList Object。

```mermaid
flowchart LR
    A["HashMap 中 foo 的 Value"] --> C["同一个 ArrayList Object"]
    B["Local Variable: list"] --> C
    C --> D["(1, bar)"]
    C --> E["(4, bar2)"]
```

所以通过 `list.add()` 修改 ArrayList 后，从 HashMap 取得的也会是已经修改过的 ArrayList。

使用 computeIfAbsent() 简化代码

你之前学过的 `computeIfAbsent()` 在这里刚好可以派上用场。

原本：

```
if (!map.containsKey(key)) {
    map.put(key, new ArrayList<>());
}

List<Pair> list = map.get(key);

list.add(new Pair(timestamp, value));
```

可以简化为：

```
map.computeIfAbsent(key, k -> new ArrayList<>())
   .add(new Pair(timestamp, value));
```

`computeIfAbsent` 可以拆成三个部分理解。

- `compute` — 计算或创建一个 Value。
- `if` — 如果。
- `Absent` — 不存在。

它的行为是：

| 情况                         | 行为                                |
| ---------------------------- | ----------------------------------- |
| Key 已经存在且 Value 非 null | 返回原本的 ArrayList                |
| Key 不存在                   | 创建 ArrayList，放入 HashMap 并返回 |

然后我们直接对返回的 ArrayList 调用 `.add()`。

如何实现 get()？—— Brute Force

现在来到这道题真正的核心。

假设内部的数据如下。

```
foo → [(1,A), (4,B), (8,C), (12,D), (15,E)]
```

现在调用：

```
get("foo", 10);
```

第一步非常简单。

```
List<Pair> list = map.get("foo");
```

得到：

| Index | Timestamp | Value |
| ----- | --------- | ----- |
| 0     | 1         | A     |
| 1     | 4         | B     |
| 2     | 8         | C     |
| 3     | 12        | D     |
| 4     | 15        | E     |

接下来，我们需要找到：

> 小于或等于 10 的最大 Timestamp。

最直接的方法就是逐个检查。

```
public String get(String key, int timestamp) {

    if (!map.containsKey(key)) {
        return "";
    }

    List<Pair> list = map.get(key);

    String result = "";

    for (Pair pair : list) {

        if (pair.timestamp <= timestamp) {
            result = pair.value;
        } else {
            break;
        }
    }

    return result;
}
```

这里利用了题目保证的 Timestamp 顺序，下一节会详细解释。

Dry Run

```
get("foo", 10);
```

| Iteration | Timestamp | 判断       | result |
| --------- | --------- | ---------- | ------ |
| Initial   | —         | —          | `""`   |
| 1         | 1         | 1 <= 10 ✅  | A      |
| 2         | 4         | 4 <= 10 ✅  | B      |
| 3         | 8         | 8 <= 10 ✅  | C      |
| 4         | 12        | 12 <= 10 ❌ | break  |

最终返回：

```
"C"
```

这个方法完全正确。

但是，如果一个 Key 拥有 100,000 条历史记录呢？

最坏情况下，我们需要检查全部 100,000 条数据才能得到答案。

Time Complexity

- `set()` — 平均 Amortized O(1)
- `get()` — O(n)

我们能不能进一步优化？

为什么可以使用 Binary Search？

这里有一个非常重要的 Constraint。虽然你的截图没有截到下面的 Constraints，但原题保证：

> All the timestamps of set are strictly increasing.

所有 `set()` 的 Timestamp 都是 Strictly Increasing 的。

例如，以下调用是允许的。

```
set("foo", "A", 1);
set("foo", "B", 4);
set("foo", "C", 8);
set("foo", "D", 12);
```

但是以下情况不会发生。

```
set("foo", "A", 8);
set("foo", "B", 3);
```

因为 3 小于 8。

这意味着什么？

**每一次调用 `set()`，我们只需要将新的 Pair 添加到 ArrayList 的末尾，整个 ArrayList 就会自然保持 Sorted 状态。**

完全不需要自己调用：

```
Collections.sort(list);
```

当我们看到以下两个条件时：

- 数据已经 Sorted。
- 需要快速找到某个符合条件的元素。

就应该想到 **Binary Search**。

这道题的 Binary Search 有什么不同？

你之前已经做过几道 Binary Search 的题目。

例如：

- 1. Binary Search
- 1. Koko Eating Bananas
- 1. Find Minimum in Rotated Sorted Array
- 1. Search in Rotated Sorted Array

这道题的 Binary Search 又属于另一种变化。

普通 Binary Search

假设：

```
nums = [1, 4, 8, 12, 15]
target = 10;
```

普通 Binary Search 的目标是找到：

```
nums[mid] == target
```

由于 10 不存在，所以返回 `-1`。

这道题的 Binary Search

同样的数据：

```
nums = [1, 4, 8, 12, 15]
target = 10;
```

我们希望找到：

```
nums[mid] <= target
```

而且必须是满足条件的最大值。

| Index      | 0    | 1    | 2     | 3    | 4    |
| ---------- | ---- | ---- | ----- | ---- | ---- |
| Timestamp  | 1    | 4    | **8** | 12   | 15   |
| <= 10      | ✅    | ✅    | ✅     | ❌    | ❌    |
| 是否为答案 |      |      | ⭐     |      |      |

换一个角度来看，这个 Array 可以被分成两个区域。

| Index     | 0    | 1    | 2        | 3     | 4     |
| --------- | ---- | ---- | -------- | ----- | ----- |
| Condition | True | True | **True** | False | False |

**我们的目标就是找到最后一个 True。**

这也是 Binary Search 更本质的用途之一——寻找 Boundary。

如何设计 Binary Search 的逻辑？

假设：

```
timestamps = [1, 4, 8, 12, 15]
target = 10;
```

我们首先初始化三个 Variable。

```
int left = 0;
int right = list.size() - 1;

String result = "";
```

其中：

| Variable | 作用               |
| -------- | ------------------ |
| left     | 搜索范围的左边界   |
| right    | 搜索范围的右边界   |
| result   | 目前找到的最佳答案 |

这里的 `result` 非常重要。

因为当我们找到一个符合条件的 Timestamp 时，我们还不知道它是不是最大的。

所以需要暂时记录下来。

Case 1：mid 的 Timestamp 小于或等于 Target

假设：

```
timestamps = [1, 4, 8, 12, 15]
target = 10;
```

计算：

```
int mid = left + (right - left) / 2;
```

得到：

```
mid = 2;
```

| Index     | 0    | 1    | 2     | 3    | 4     |
| --------- | ---- | ---- | ----- | ---- | ----- |
| Timestamp | 1    | 4    | **8** | 12   | 15    |
| Pointer   | left |      | mid   |      | right |

现在：

```
8 <= 10
```

说明 8 是一个合法的答案。

所以先记录它。

```
result = list.get(mid).value;
```

但是，我们能不能直接 Return？

不能，因为右边可能还有更大的合法 Timestamp。

例如，如果数据实际上是：

```
[1, 4, 8, 9, 15]
```

那么 9 才是更好的答案。

所以我们需要继续向右搜索。

```
left = mid + 1;
```

完整逻辑：

```
if (list.get(mid).timestamp <= timestamp) {

    result = list.get(mid).value;

    left = mid + 1;
}
```

为什么可以舍弃左半边？

因为 Array 已经 Sorted。

如果 8 是合法答案，那么左边的 1 和 4 虽然也是合法答案，但是它们都比 8 小。

它们永远不可能比目前的 8 更好。

所以我们可以放心舍弃它们。

Case 2：mid 的 Timestamp 大于 Target

假设我们现在检查到：

```
timestamps[mid] = 12;
target = 10;
```

由于：

```
12 > 10
```

12 不符合条件。

而且因为 Array 已经 Sorted，12 右边的所有元素也一定大于 10。

因此整个右半边都可以舍弃。

```
right = mid - 1;
```

这里不需要更新 `result`，因为我们没有找到更好的合法答案。

总结两个 Case

| Condition                   | 意义           | 更新 result | 搜索方向          |
| --------------------------- | -------------- | ----------- | ----------------- |
| `midTimestamp <= timestamp` | 找到合法答案   | ✅           | `left = mid + 1`  |
| `midTimestamp > timestamp`  | Timestamp 太大 | ❌           | `right = mid - 1` |

完整流程：

```mermaid
flowchart TD
    A["开始 get(key, timestamp)"] --> B{"Key 存在吗？"}

    B -->|No| C["返回 Empty String"]
    B -->|Yes| D["取得 ArrayList"]

    D --> E["初始化 left、right、result"]

    E --> F{"left <= right?"}

    F -->|No| G["返回 result"]
    F -->|Yes| H["计算 mid"]

    H --> I{"midTimestamp <= timestamp?"}

    I -->|Yes| J["记录目前最佳答案 result"]
    J --> K["left = mid + 1"]

    I -->|No| L["right = mid - 1"]

    K --> F
    L --> F
```

### 37.3 Solution

Java — HashMap + ArrayList + Binary Search

这里我使用比较容易理解的写法，方便你阅读整个逻辑。

```
class TimeMap {

    private static class Pair {

        int timestamp;
        String value;

        Pair(int timestamp, String value) {
            this.timestamp = timestamp;
            this.value = value;
        }
    }

    private Map<String, List<Pair>> map;

    public TimeMap() {
        map = new HashMap<>();
    }

    public void set(String key, String value, int timestamp) {

        if (!map.containsKey(key)) {
            map.put(key, new ArrayList<>());
        }

        List<Pair> list = map.get(key);

        list.add(new Pair(timestamp, value));
    }

    public String get(String key, int timestamp) {

        if (!map.containsKey(key)) {
            return "";
        }

        List<Pair> list = map.get(key);

        int left = 0;
        int right = list.size() - 1;

        String result = "";

        while (left <= right) {

            int mid = left + (right - left) / 2;

            Pair pair = list.get(mid);

            if (pair.timestamp <= timestamp) {

                result = pair.value;

                left = mid + 1;

            } else {

                right = mid - 1;
            }
        }

        return result;
    }
}
```

完整 Dry Run

我们使用一个稍微复杂一点的例子，这样你可以更清楚地看到 `result` 是如何不断更新的。

```
TimeMap timeMap = new TimeMap();

timeMap.set("foo", "A", 1);
timeMap.set("foo", "B", 3);
timeMap.set("foo", "C", 5);
timeMap.set("foo", "D", 7);
timeMap.set("foo", "E", 9);
timeMap.set("foo", "F", 11);
timeMap.set("foo", "G", 13);

timeMap.get("foo", 10);
```

内部数据：

| Index     | 0    | 1    | 2    | 3    | 4    | 5    | 6    |
| --------- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| Timestamp | 1    | 3    | 5    | 7    | 9    | 11   | 13   |
| Value     | A    | B    | C    | D    | E    | F    | G    |

目标是找到小于或等于 10 的最大 Timestamp。

Iteration 1

```
left = 0;
right = 6;
mid = 3;
result = "";
```

| Index     | 0    | 1    | 2    | 3     | 4    | 5    | 6    |
| --------- | ---- | ---- | ---- | ----- | ---- | ---- | ---- |
| Timestamp | 1    | 3    | 5    | **7** | 9    | 11   | 13   |
| Value     | A    | B    | C    | **D** | E    | F    | G    |
| Pointer   | L    |      |      | M     |      |      | R    |

判断：

```
7 <= 10  // true
```

找到合法答案，先记录下来。

```
result = "D";

left = mid + 1;  // 4
```

接下来继续向右寻找更好的答案。

Iteration 2

```
left = 4;
right = 6;
mid = 5;
result = "D";
```

| Index     | 0     | 1     | 2     | 3     | 4    | 5      | 6    |
| --------- | ----- | ----- | ----- | ----- | ---- | ------ | ---- |
| Timestamp | ~~1~~ | ~~3~~ | ~~5~~ | ~~7~~ | 9    | **11** | 13   |
| Value     |       |       |       |       | E    | **F**  | G    |
| Pointer   |       |       |       |       | L    | M      | R    |

判断：

```
11 <= 10  // false
```

11 太大了。

所以：

```
right = mid - 1;  // 4
```

之前记录的答案保持不变。

```
result = "D";
```

Iteration 3

```
left = 4;
right = 4;
mid = 4;
result = "D";
```

| Index     | 0     | 1     | 2     | 3     | 4     | 5      | 6      |
| --------- | ----- | ----- | ----- | ----- | ----- | ------ | ------ |
| Timestamp | ~~1~~ | ~~3~~ | ~~5~~ | ~~7~~ | **9** | ~~11~~ | ~~13~~ |
| Value     |       |       |       |       | **E** |        |        |
| Pointer   |       |       |       |       | L M R |        |        |

判断：

```
9 <= 10  // true
```

找到了一个比之前的 7 更好的答案。

更新：

```
result = "E";

left = mid + 1;  // 5
```

Loop Ends

现在：

```
left = 5;
right = 4;
```

判断：

```
while (left <= right)
```

即：

```
5 <= 4  // false
```

结束 Loop。

```
return result;
```

最终返回：

```
"E"
```

整个过程总结

| Iteration | left | right | mid  | Timestamp | result | Action |
| --------- | ---- | ----- | ---- | --------- | ------ | ------ |
| 1         | 0    | 6     | 3    | 7         | D      | 向右   |
| 2         | 4    | 6     | 5    | 11        | D      | 向左   |
| 3         | 4    | 4     | 4    | 9         | E      | 向右   |
| End       | 5    | 4     | —    | —         | E      | Return |

只需要检查三个元素就能够找到答案。

为什么这里使用 left <= right，而不是 left < right？

你之前在做 **875. Koko Eating Bananas** 的时候也遇到过类似的疑问。

这里刚好可以帮助你进一步理解这两种 Binary Search 写法的区别。

在这道题中，我们使用的是：

```
while (left <= right)
```

配合：

```
left = mid + 1;
```

以及：

```
right = mid - 1;
```

因为我们的搜索范围是一个 Closed Interval：

\[ [left,right] \]

`left` 和 `right` 都是尚未检查的候选位置。

当：

```
left == right
```

意味着还有最后一个元素没有检查。

例如刚才的 Iteration 3：

```
left = 4;
right = 4;
result = "D";
```

| Index     | 4           |
| --------- | ----------- |
| Timestamp | 9           |
| Value     | E           |
| Pointer   | left、right |

如果我们使用：

```
while (left < right)
```

Loop 就会提前结束。

最终返回：

```
"D"  // Wrong
```

我们就会错过最后的 9。

所以在当前这套写法中，必须使用：

```
while (left <= right)
```

和 Koko Eating Bananas 比较

|                         | Koko Eating Bananas | Time Based Key-Value Store |
| ----------------------- | ------------------- | -------------------------- |
| 目标                    | 找到最小合法值      | 找到最大合法 Timestamp     |
| Loop                    | `left < right`      | `left <= right`            |
| 找到合法值              | `right = mid`       | `left = mid + 1`           |
| 是否保留 mid 在搜索范围 | 保留合法的 mid      | 将合法的 mid 记录在 result |
| 最终答案                | `left`              | `result`                   |
| 结束条件                | `left == right`     | `left > right`             |

这是两道题所采用的具体实现方式。两道题其实都可以用其他 Binary Search 模板实现。

**不要单独死记 `left < right` 或 `left <= right`，要理解你的答案储存在哪里，以及搜索范围中还有哪些元素需要检查。**

为什么这里不需要单独处理 ==？

普通 Binary Search 通常有三个 Case。

```
if (nums[mid] == target) {
    return mid;
} else if (nums[mid] < target) {
    left = mid + 1;
} else {
    right = mid - 1;
}
```

但是这道题只有两个 Case。

```
if (pair.timestamp <= timestamp) {
    result = pair.value;
    left = mid + 1;
} else {
    right = mid - 1;
}
```

为什么？

因为我们寻找的是：

```
最大的 timestamp <= target
```

当刚好相等时，它自然也属于合法答案。

当然，由于题目保证 Timestamp Strictly Increasing，我们也可以在相等时直接 Return。

```
if (pair.timestamp == timestamp) {
    return pair.value;
} else if (pair.timestamp < timestamp) {
    result = pair.value;
    left = mid + 1;
} else {
    right = mid - 1;
}
```

两种写法都正确。

我更推荐你先理解前面的两个 Case，因为它可以帮助你掌握寻找最后一个 True 的通用 Binary Search 思维。

Edge Cases

Case 1：Key 不存在

```
TimeMap timeMap = new TimeMap();

timeMap.get("foo", 5);
```

返回：

```
""
```

由以下代码处理：

```
if (!map.containsKey(key)) {
    return "";
}
```

Case 2：查询时间早于所有历史记录

```
set("foo", "A", 5);
set("foo", "B", 10);

get("foo", 2);
```

| Timestamp | 5    | 10   |
| --------- | ---- | ---- |
| <= 2      | ❌    | ❌    |

没有任何合法答案，因此 `result` 从头到尾都不会被更新。

```
String result = "";
```

最终自然返回 `""`。

Case 3：查询时间晚于所有历史记录

```
set("foo", "A", 5);
set("foo", "B", 10);

get("foo", 100);
```

返回：

```
"B"
```

Case 4：只有一条历史记录

```
set("foo", "A", 5);

get("foo", 5);
```

此时：

```
left = 0;
right = 0;
```

由于使用 `left <= right`，依然会正确检查这唯一的元素。

返回：

```
"A"
```

Time & Space Complexity

假设：

- `n` = 某一个 Key 拥有的历史记录数量。
- `N` = 所有 Key 的历史记录总数量。

set()

```
map.get(key);
```

HashMap Lookup 平均 O(1)。

```
list.add(new Pair(timestamp, value));
```

ArrayList 在末尾添加元素，Amortized O(1)。

因此：

\[ \boxed{O(1)\text{ average amortized}} \]

get()

首先通过 HashMap 找到对应的 ArrayList，平均 O(1)。

然后进行 Binary Search。

每一次 Iteration 都会将搜索范围缩小约一半。

\[ n\rightarrow\frac{n}{2}\rightarrow\frac{n}{4} \rightarrow\frac{n}{8}\rightarrow\cdots \]

因此对非空历史记录，通常记作：

\[ \boxed{O(\log n)} \]

Space Complexity

我们必须保留所有历史记录，所以：

\[ \boxed{O(N)} \]

单次 Binary Search 只需要几个额外的 Variable，Auxiliary Space 为 O(1)。

Brute Force vs Binary Search

| Operation   | Brute Force | Binary Search |
| ----------- | ----------- | ------------- |
| set()       | O(1)        | O(1)          |
| get()       | O(n)        | O(log n)      |
| Total Space | O(N)        | O(N)          |

以上假设 HashMap 平均操作和 ArrayList Amortized Append 为 O(1)。

实际检查元素数量的差距：

| 历史记录数量 | Linear Search 最坏情况 | Binary Search 最坏情况 |
| ------------ | ---------------------- | ---------------------- |
| 10           | 10                     | 4                      |
| 100          | 100                    | 7                      |
| 1,000        | 1,000                  | 10                     |
| 10,000       | 10,000                 | 14                     |
| 100,000      | 100,000                | 17                     |
| 1,000,000    | 1,000,000              | 20                     |

Java 还有一个更简单的做法——TreeMap

作为一个正在学习 Java Backend Development 的人，我觉得你也应该知道这个方法。

Java 已经提供了一个 Data Structure，专门支持类似的查询。

它叫做 **TreeMap**。

TreeMap 底层使用 Red-Black Tree，能够自动维持 Key 的排序。

而且它有一个非常适合这道题的 Method。

```
floorEntry(key)
```

它会找到小于或等于指定 Key 的最大 Key 所对应的 Entry。

听起来是不是非常熟悉？

这刚好就是题目的要求。

例如：

```
TreeMap<Integer, String> history = new TreeMap<>();

history.put(1, "A");
history.put(4, "B");
history.put(8, "C");
history.put(12, "D");
```

执行：

```
history.floorEntry(10);
```

得到：

```
8=C
```

TreeMap Solution

```
class TimeMap {

    private Map<String, TreeMap<Integer, String>> map;

    public TimeMap() {
        map = new HashMap<>();
    }

    public void set(String key, String value, int timestamp) {

        map.computeIfAbsent(key, k -> new TreeMap<>())
           .put(timestamp, value);
    }

    public String get(String key, int timestamp) {

        if (!map.containsKey(key)) {
            return "";
        }

        TreeMap<Integer, String> history = map.get(key);

        Map.Entry<Integer, String> entry =
            history.floorEntry(timestamp);

        return entry == null ? "" : entry.getValue();
    }
}
```

两种 Solution 比较

|                                         | HashMap + ArrayList  | HashMap + TreeMap |
| --------------------------------------- | -------------------- | ----------------- |
| set()                                   | O(1) Amortized       | O(log n)          |
| get()                                   | O(log n)             | O(log n)          |
| Space                                   | O(N)                 | O(N)              |
| 需要自己实现 Binary Search              | Yes                  | No                |
| 支持乱序插入并保持正确查询              | No，当前实现依赖顺序 | Yes               |
| 是否利用 Strictly Increasing Constraint | Yes                  | 不需要            |

如果是在 LeetCode Interview，我会优先选择 **HashMap + ArrayList + Binary Search**，因为它充分利用了题目给出的 Constraint。

如果是在实际 Backend Development 中，数据可能会乱序到达，那么 `TreeMap` 就值得考虑。

总结——这道题真正想教会你什么？

我认为这道题最值得学习的是如何从 Requirement 一步一步推导出合适的 Data Structure 和 Algorithm。

```mermaid
flowchart TD
    A["需要通过 Key 快速查找数据"]
    A --> B["HashMap"]

    B --> C["一个 Key 需要多个历史 Value"]
    C --> D["HashMap + ArrayList"]

    D --> E["每一个 Value 需要对应 Timestamp"]
    E --> F["HashMap + ArrayList + Pair"]

    F --> G["Timestamp 保证 Strictly Increasing"]
    G --> H["ArrayList 自然保持 Sorted"]

    H --> I["需要找到最大 Timestamp <= Target"]
    I --> J["Binary Search"]

    J --> K["set: O(1), get: O(log n)"]
```

另外，你现在可以开始建立自己的 Binary Search 知识体系了。

| LeetCode                                  | Binary Search 的目标           |
| ----------------------------------------- | ------------------------------ |
| 704. Binary Search                        | 找到等于 Target 的元素         |
| 875. Koko Eating Bananas                  | 找到第一个符合条件的值         |
| 153. Find Minimum in Rotated Sorted Array | 找到 Rotation 后的最小值       |
| 33. Search in Rotated Sorted Array        | 利用有序的半边缩小搜索范围     |
| **981. Time Based Key-Value Store**       | **找到最后一个符合条件的元素** |

尤其是 Koko 和这道题，你可以放在一起理解。

**Koko Eating Bananas：**

| Speed        | 1    | 2    | 3    | 4    | 5    | 6    |
| ------------ | ---- | ---- | ---- | ---- | ---- | ---- |
| 能否按时吃完 | ❌    | ❌    | ❌    | ✅    | ✅    | ✅    |
| 目标         |      |      |      | ⭐    |      |      |

寻找 **First True**。

**Time Based Key-Value Store：**

| Timestamp  | 1    | 4    | 8    | 12   | 15   | 18   |
| ---------- | ---- | ---- | ---- | ---- | ---- | ---- |
| 是否 <= 10 | ✅    | ✅    | ✅    | ❌    | ❌    | ❌    |
| 目标       |      |      | ⭐    |      |      |      |

寻找 **Last True**。

一旦你理解了这两种 Boundary Search，以后遇到很多 Binary Search 题目，就不需要依赖背诵代码模板了。

---

## 38. Invert Binary Tree

### 38.1 Question

**LeetCode 226**

**Difficulty:** Easy
**Topics:** Binary Tree, Recursion, Depth-First Search (DFS), Breadth-First Search (BFS)

题目写的是：

> Given the root of a binary tree, invert the tree, and return its root.

假设现在我们有一棵 Binary Tree。

**Before Inversion**

```
            4
          /   \
         2     7
        / \   / \
       1   3 6   9
```

题目要求我们将整棵 Binary Tree 左右翻转。

**After Inversion**

```
            4
          /   \
         7     2
        / \   / \
       9   6 3   1
```

你可以想象在原本的 Binary Tree 旁边放一面镜子，镜子里面看到的 Binary Tree，就是我们想要得到的结果。

| Before            | After             |
| ----------------- | ----------------- |
| `[4,2,7,1,3,6,9]` | `[4,7,2,9,6,3,1]` |

仔细观察，你会发现：

- `4` 的 left child 和 right child 交换了位置。
- `2` 的 left child 和 right child 交换了位置。
- `7` 的 left child 和 right child 交换了位置。
- `1、3、6、9` 没有 child，所以无需改变。

这就引出了整道题最核心的观察。

> **只要让每一个 node 的 left child 和 right child 交换位置，整棵 Binary Tree 就会完成 inversion。**

### 38.2 Idea

这道题非常适合作为学习 Binary Tree 和 Recursion 的第一批练习题。

因为它的代码非常简单，但是背后所涉及的思维方式，几乎贯穿了之后所有 Binary Tree 的题目。

我会带你从最基本的问题开始，一步一步推导出解决方案，让你理解为什么我们会想到这样写代码。

First Principle — Binary Tree 在 Java 中到底是什么？

在开始思考 algorithm 之前，我们必须先理解，Java 到底是如何表示一棵 Binary Tree 的。

LeetCode 已经为我们提供了下面这个 class。

```
public class TreeNode {

    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {}

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```

每一个 `TreeNode` object 都有三个重要的 instance variables。

| Variable | Type       | Purpose                           |
| -------- | ---------- | --------------------------------- |
| `val`    | `int`      | 储存当前 node 的数值              |
| `left`   | `TreeNode` | 储存指向 left child 的 reference  |
| `right`  | `TreeNode` | 储存指向 right child 的 reference |

假设我们想要创建下面这棵 Binary Tree。

```
        4
       / \
      2   7
```

实际上，我们可以这样写：

```
TreeNode root = new TreeNode(4);

root.left = new TreeNode(2);
root.right = new TreeNode(7);
```

在 memory 中，你可以这样理解：

```
root
  │
  ▼
┌──────────────────┐
│ TreeNode         │
│ val   = 4        │
│ left  ───────────────┐
│ right ──────────────┐│
└──────────────────┘  ││
                      ││
       ┌──────────────┘│
       │               │
       ▼               ▼
┌────────────┐  ┌────────────┐
│ val = 7    │  │ val = 2    │
│ left=null  │  │ left=null  │
│ right=null │  │ right=null │
└────────────┘  └────────────┘
```

所以当我们执行：

```
root.left
```

我们得到的是指向 `TreeNode(2)` object 的 reference。

而执行：

```
root.left.val
```

才会得到 integer `2`。

这两者有非常重要的区别。

```
root.left      // TreeNode reference
root.left.val  // int value
```

理解这一点之后，我们就可以开始解决问题了。

How to Derive the Solution?

从最简单的情况开始

假设整道题只有三个 node。

```
        4
       / \
      2   7
```

我们希望得到：

```
        4
       / \
      7   2
```

应该怎么做？

其实你在学习 Java SE 的时候，就已经学过如何解决类似的问题了。

假设我们有两个 variables。

```
int a = 2;
int b = 7;
```

如果要交换它们的值，我们会使用一个 temporary variable。

```
int temp = a;
a = b;
b = temp;
```

现在，我们只需要将同样的概念应用到 TreeNode reference 上。

```
TreeNode temp = root.left;
root.left = root.right;
root.right = temp;
```

我们来看看每一行发生了什么。

Step 1 — 暂时保存 left child

```
TreeNode temp = root.left;
          4
         / \
        2   7
        ↑
       temp
```

现在 `temp` 和 `root.left` 都指向同一个 `TreeNode(2)` object。

Step 2 — 将 right child 放到左边

```
root.left = root.right;
          4
         / \
        7   7

temp → 2
```

此时 `root.left` 和 `root.right` 都指向同一个 `TreeNode(7)` object。

这里并没有创建两个 `7`。

而原本的 `TreeNode(2)` 仍然可以通过 `temp` 访问。

Step 3 — 将原本的 left child 放到右边

```
root.right = temp;
          4
         / \
        7   2
```

完成了！

所以目前，我们已经知道如何翻转一个 node 的左右 child。

```
TreeNode temp = root.left;
root.left = root.right;
root.right = temp;
```

但是，假如 Binary Tree 有更多层呢？

What About a Larger Binary Tree?

现在回到题目提供的例子。

```
            4
          /   \
         2     7
        / \   / \
       1   3 6   9
```

假如我们只执行刚才的代码：

```
TreeNode temp = root.left;
root.left = root.right;
root.right = temp;
```

会发生什么事情？

```
            4
          /   \
         7     2
        / \   / \
       6   9 1   3
```

注意一个非常重要的细节。

**当我们交换两个 TreeNode reference 的时候，它们下面的整个 subtree 也会跟着移动。**

因为 `7` 本身仍然指向 `6` 和 `9`，而 `2` 本身仍然指向 `1` 和 `3`。

我们没有修改它们内部的 reference。

但是这个结果还不是题目所要求的答案。

```
Current Result            Expected Result

        4                        4
      /   \                    /   \
     7     2                  7     2
    / \   / \                / \   / \
   6   9 1   3              9   6 3   1
```

我们还需要翻转 `7` 和 `2` 各自的 child。

那么，我们可以继续写：

```
// Swap children of node 4
TreeNode temp = root.left;
root.left = root.right;
root.right = temp;

// Swap children of node 7
temp = root.left.left;
root.left.left = root.left.right;
root.left.right = temp;

// Swap children of node 2
temp = root.right.left;
root.right.left = root.right.right;
root.right.right = temp;
```

对于这个例子，这段代码确实可以正常工作。

但是，如果 Binary Tree 有 100 层呢？

难道我们要一直写下去？

```
root.left.left.left.left.left...
```

而且我们事先并不知道 Binary Tree 有多少层，也不知道哪些 node 存在。

这就是我们需要 Recursion 的地方。

Why Recursion?

这是整道题最值得理解的部分。

Binary Tree 本身就是一种 Recursive Structure

再次观察这棵 Binary Tree。

```
              4
            /   \
           2     7
          / \   / \
         1   3 6   9
```

如果我将它的 left subtree 单独拿出来：

```
         2
        / \
       1   3
```

它是什么？

它本身也是一棵 Binary Tree。

同样地，将 right subtree 单独拿出来：

```
         7
        / \
       6   9
```

它本身也是一棵 Binary Tree。

甚至只有一个 node：

```
         1
```

它仍然是一棵 Binary Tree。

这就是 Binary Tree 非常特别的地方。

一棵非空的 Binary Tree 可以被定义为：

- 一个 root node。
- 一个 left subtree，它本身也是一棵 Binary Tree，可以为空。
- 一个 right subtree，它本身也是一棵 Binary Tree，可以为空。

因此，当我们尝试解决一棵 Binary Tree 的问题时，我们经常可以将它拆解成两个规模更小、性质完全相同的问题。

这正是 Recursion 非常适合处理 Binary Tree 的原因。

将大问题拆解成小问题

假设现在我请你完成一个任务。

> 请帮我翻转以 `4` 为 root 的 Binary Tree。

```
            4
          /   \
         2     7
        / \   / \
       1   3 6   9
```

你可以将这个任务分成三个步骤。

**Step 1 — 交换当前 node 的两个 child。**

```
            4
          /   \
         7     2
        / \   / \
       6   9 1   3
```

**Step 2 — 翻转目前的 left subtree。**

```
            4
          /   \
         7     2
        / \   / \
       9   6 1   3
```

**Step 3 — 翻转目前的 right subtree。**

```
            4
          /   \
         7     2
        / \   / \
       9   6 3   1
```

任务完成。

现在，我们尝试将这三个步骤写成 pseudocode。

```
invertTree(root) {

    swap(root.left, root.right);

    invertTree(root.left);

    invertTree(root.right);

    return root;
}
```

你有没有发现？

我们原本想要实现一个叫作 `invertTree()` 的 method。

但是在实现这个 method 的过程中，我们又需要做两次 `invertTree()`。

唯一的区别是，每次处理的 Binary Tree 变得更小了。

这就是 Recursion。

When Should Recursion Stop?

假设我们一直往下执行。

```
            4
          /   \
         7     2
        / \   / \
       9   6 3   1
```

当我们来到 `9` 的时候：

```
          9
         / \
      null null
```

我们仍然可以交换它的 left 和 right。

```
TreeNode temp = root.left;  // null
root.left = root.right;     // null
root.right = temp;          // null
```

交换两个 `null` 不会产生任何变化。

但是接下来我们会执行：

```
invertTree(root.left);
invertTree(root.right);
```

也就是：

```
invertTree(null);
invertTree(null);
```

如果我们继续尝试访问：

```
root.left
```

由于 `root` 已经是 `null`，Java 就会抛出：

```
NullPointerException
```

所以我们需要告诉 method：

> 如果你收到的是一棵空的 Binary Tree，那么已经没有任何东西需要翻转了，直接返回 `null` 即可。

```
if (root == null) {
    return null;
}
```

这就是 Recursion 中的 **Base Case**。

任何正常结束的 Recursion，都需要考虑两个重要的问题。

| Component      | Question         | 本题的答案                             |
| -------------- | ---------------- | -------------------------------------- |
| Base Case      | 什么时候停止？   | 当 `root == null`                      |
| Recursive Case | 如何将问题变小？ | 分别处理 left subtree 和 right subtree |

### 38.3 Solution

Java — Recursive DFS

现在，我们已经拥有了解决这道题所需要的所有知识。

```
class Solution {
    public TreeNode invertTree(TreeNode root) {

        // Base case
        if (root == null) {
            return null;
        }

        // Swap left and right children
        TreeNode temp = root.left;
        root.left = root.right;
        root.right = temp;

        // Invert both subtrees
        invertTree(root.left);
        invertTree(root.right);

        // Return the root of the inverted tree
        return root;
    }
}
```

这个 solution 使用的是 **Recursive DFS (Preorder Traversal)**。

我们先处理当前 node，然后深入 left subtree，最后深入 right subtree。

Dry Run — How Does the Code Actually Execute?

理解 Recursion 最大的困难，通常是无法在脑海中想象 method 如何调用自己，以及什么时候返回。

我们现在模拟 Java 实际执行这段代码的过程。

Step 1 — `invertTree(4)`

为了方便阅读，以下使用 `invertTree(4)` 表示传入 `TreeNode(4)` 的 reference。

初始状态：

```
            4  ← root
          /   \
         2     7
        / \   / \
       1   3 6   9
```

执行：

```
TreeNode temp = root.left;
root.left = root.right;
root.right = temp;
```

得到：

```
            4
          /   \
         7     2
        / \   / \
       6   9 1   3
```

接下来执行：

```
invertTree(root.left);
```

也就是：

```
invertTree(7);
```

注意，`invertTree(4)` 目前还没有执行完毕。

它会暂停在这里，等待 `invertTree(7)` 完成。

Step 2 — `invertTree(7)`

现在进入一个新的 method call。

这里的 `root` 指向 `7`。

```
            4
          /   \
         7     2
        / \   / \
       6   9 1   3
```

当前 method 只需要关心：

```
         7  ← root
        / \
       6   9
```

执行 swap。

```
TreeNode temp = root.left;
root.left = root.right;
root.right = temp;
```

得到：

```
         7
        / \
       9   6
```

此时整棵 Binary Tree 已经变成：

```
            4
          /   \
         7     2
        / \   / \
       9   6 1   3
```

然后执行：

```
invertTree(root.left);
```

也就是：

```
invertTree(9);
```

Step 3 — `invertTree(9)`

```
          9  ← root
         / \
      null null
```

由于 `root` 指向 `9`，所以：

```
if (root == null)
```

结果是 `false`。

这里要特别注意，leaf node 仍然是一个真实存在的 object。

接下来交换两个 `null`，没有产生任何变化。

然后执行：

```
invertTree(root.left);
```

也就是：

```
invertTree(null);
```

这一次满足 Base Case。

```
if (root == null) {
    return null;
}
```

立即返回。

接下来执行：

```
invertTree(root.right);
```

同样是：

```
invertTree(null);
```

再次立即返回。

最后：

```
return root;
```

`invertTree(9)` 执行完毕，回到 `invertTree(7)`。

Step 4 — 回到 `invertTree(7)`

Java 会从刚才暂停的位置继续执行。

```
invertTree(root.left);   // Completed: 9

invertTree(root.right);  // Next: 6

return root;
```

接下来处理 `6`。

由于 `6` 也是 leaf node，它经历的过程和 `9` 完全相同。

完成之后，`invertTree(7)` 也就结束了。

```
         7
        / \
       9   6
```

整个 left subtree 已经完成 inversion。

Step 5 — 回到 `invertTree(4)`

```
invertTree(root.left);   // Completed: 7

invertTree(root.right);  // Next: 2

return root;
```

现在轮到 `2`。

```
         2
        / \
       1   3
```

交换它的 child。

```
         2
        / \
       3   1
```

然后分别处理 `3` 和 `1`。

最终得到：

```
            4
          /   \
         7     2
        / \   / \
       9   6 3   1
```

最后，最初的 `invertTree(4)` 执行：

```
return root;
```

返回完成 inversion 的 Binary Tree 的 root reference。

Understanding the Call Stack

为了让你更容易理解整个过程，我们可以将刚才的 method calls 整理在一起。

```
invertTree(4)
│
├── Swap 2 and 7
│
├── invertTree(7)
│   │
│   ├── Swap 6 and 9
│   │
│   ├── invertTree(9)
│   │   ├── invertTree(null) → return
│   │   ├── invertTree(null) → return
│   │   └── return 9
│   │
│   ├── invertTree(6)
│   │   ├── invertTree(null) → return
│   │   ├── invertTree(null) → return
│   │   └── return 6
│   │
│   └── return 7
│
├── invertTree(2)
│   │
│   ├── Swap 1 and 3
│   │
│   ├── invertTree(3)
│   │   ├── invertTree(null) → return
│   │   ├── invertTree(null) → return
│   │   └── return 3
│   │
│   ├── invertTree(1)
│   │   ├── invertTree(null) → return
│   │   ├── invertTree(null) → return
│   │   └── return 1
│   │
│   └── return 2
│
└── return 4
```

实际访问非空 node 的顺序为：

```
4 → 7 → 9 → 6 → 2 → 3 → 1
```

当程序执行到第一次 `invertTree(null)` 时，JVM 的 Call Stack 可以理解为：

```
        Call Stack

    ┌──────────────────┐
    │ invertTree(null) │ ← Executing
    ├──────────────────┤
    │ invertTree(9)    │ ← Waiting
    ├──────────────────┤
    │ invertTree(7)    │ ← Waiting
    ├──────────────────┤
    │ invertTree(4)    │ ← Waiting
    └──────────────────┘
```

每一次 method call 都有自己独立的 Stack Frame，以及自己的 local variables。

| Stack Frame        | `root` 指向 |
| ------------------ | ----------- |
| `invertTree(4)`    | Node 4      |
| `invertTree(7)`    | Node 7      |
| `invertTree(9)`    | Node 9      |
| `invertTree(null)` | `null`      |

这也解释了为什么我们明明一直使用同一个 variable name `root`，却不会互相覆盖。

每一个 method call 都有属于自己的 `root` parameter。

一个你可能会有的疑问

为什么没有接收 Recursive Call 的 return value？

观察我们的代码。

```
invertTree(root.left);
invertTree(root.right);

return root;
```

既然 `invertTree()` 会返回 `TreeNode`，为什么我们没有这样写？

```
root.left = invertTree(root.left);
root.right = invertTree(root.right);
```

这是一个非常好的 Java 基础知识问题。

因为我们的 algorithm 使用的是 **In-place Modification**。

举一个简单的例子。

```
public static void changeValue(TreeNode node) {
    node.val = 100;
}
TreeNode root = new TreeNode(4);

changeValue(root);

System.out.println(root.val);
```

输出：

```
100
```

虽然 `changeValue()` 没有返回任何东西，但是它仍然成功修改了原本的 object。

这是因为 Java 使用 **Pass-by-Value**。当我们传递一个 object reference 时，Java 会复制这个 reference 的值，两个 reference 仍然指向同一个 object。

```
root ──────────┐
               ▼
          TreeNode(4)
               ▲
node ──────────┘
```

所以当我们执行：

```
invertTree(root.left);
```

Recursive Call 内部会直接修改对应 TreeNode object 的 `left` 和 `right` fields。

而且在这道题中，每一棵 subtree 完成 inversion 后，它的 root object 都保持不变。

因此，我们不需要重新接收它返回的 reference。

最外层的 `return root` 则满足题目要求，让调用者能够取得完成 inversion 的 Binary Tree。

Another Recursive Solution — Bottom-Up Approach

刚才我们使用的是 Top-Down Approach。

先交换当前 node，然后才处理两个 subtree。

其实，我们也可以反过来思考。

> 假如我的 left subtree 和 right subtree 都已经完成 inversion，那么我还需要做什么？

答案非常简单。

只需要交换它们的位置。

假设原本是：

```
            4
          /   \
         2     7
        / \   / \
       1   3 6   9
```

先让 Recursion 完成两个 subtree 的 inversion。

```
            4
          /   \
         2     7
        / \   / \
       3   1 9   6
```

然后交换两个 subtree。

```
            4
          /   \
         7     2
        / \   / \
       9   6 3   1
```

同样得到正确答案。

```
class Solution {
    public TreeNode invertTree(TreeNode root) {

        if (root == null) {
            return null;
        }

        // Invert both subtrees first
        TreeNode left = invertTree(root.left);
        TreeNode right = invertTree(root.right);

        // Swap the inverted subtrees
        root.left = right;
        root.right = left;

        return root;
    }
}
```

这种方式称为 **Postorder Traversal**。

|                  | Top-Down             | Bottom-Up            |
| ---------------- | -------------------- | -------------------- |
| Traversal        | Preorder             | Postorder            |
| Step 1           | Swap children        | Invert left subtree  |
| Step 2           | Invert left subtree  | Invert right subtree |
| Step 3           | Invert right subtree | Swap children        |
| Time Complexity  | O(n)                 | O(n)                 |
| Space Complexity | O(h)                 | O(h)                 |

我建议你先掌握第一种写法，再理解第二种写法。之后很多 Binary Tree 题目都会需要 Bottom-Up 的思维方式。

Common Mistake

有些人在理解第二种写法之后，会尝试将代码简化成这样：

```
class Solution {
    public TreeNode invertTree(TreeNode root) {

        if (root == null) {
            return null;
        }

        root.left = invertTree(root.right);
        root.right = invertTree(root.left);

        return root;
    }
}
```

这段代码是错误的。

为什么？

假设原本：

```
        4
       / \
      2   7
```

执行第一行：

```
root.left = invertTree(root.right);
```

现在：

```
        4
       / \
      7   7
```

两个 reference 都指向同一个 `7`，原本指向 `2` 的 reference 已经被覆盖。

接下来执行：

```
root.right = invertTree(root.left);
```

此时 `root.left` 已经是 `7` 了。

所以我们实际上又对同一个 subtree 执行了一次 inversion，同时丢失了原本的 left subtree。

这就是为什么我们需要使用 temporary variable 来保存原本的 reference。

Time and Space Complexity

Time Complexity — O(n)

假设 Binary Tree 一共有 `n` 个 node。

每一个 node 都需要被访问一次。

而每次访问，我们所执行的主要操作是：

```
TreeNode temp = root.left;
root.left = root.right;
root.right = temp;
```

这三个 assignment 都是 O(1)。

即使当前 node 下面连接着 100 万个 descendants，交换两个 reference 仍然只需要 O(1)，因为我们无需复制整个 subtree。

所以：

\[ T(n)=n\times O(1)=O(n) \]

额外的 `null` calls 也只有 `n + 1` 次，不会改变整体 Time Complexity。

Space Complexity — O(h)

虽然我们没有创建新的 Binary Tree，但是 Recursion 需要使用 Call Stack。

Call Stack 的最大深度取决于 Binary Tree 的 height，记为 `h`。

Best Case — Balanced Binary Tree

```
            4
          /   \
         2     7
        / \   / \
       1   3 6   9
```

这里只有 3 层。

当 Binary Tree 保持平衡时：

\[ h=O(\log n) \]

所以 Auxiliary Space Complexity 为：

\[ O(\log n) \]

Worst Case — Skewed Binary Tree

```
        1
         \
          2
           \
            3
             \
              4
               \
                5
```

假设有 100 个 node，那么就有 100 层。

这种情况下，Recursion 可能需要同时保留 100 个非空 node 对应的 Stack Frames。

\[ h=O(n) \]

所以 Worst Case Space Complexity 为：

\[ O(n) \]

Summary

| Complexity                 | Result   |
| -------------------------- | -------- |
| Time Complexity            | O(n)     |
| Auxiliary Space Complexity | O(h)     |
| Balanced Tree Space        | O(log n) |
| Worst Case Space           | O(n)     |

最重要的是，如何培养解决 Binary Tree 的思维方式？

我希望你做完这道题之后，真正记住的是下面这套思考过程。

以后当你遇到 Binary Tree 的 Recursion 题目时，尝试问自己三个问题。

Question 1 — 如果我拿到一棵空的 Binary Tree，应该做什么？

这会帮助你找到 Base Case。

```
if (root == null) {
    return null;
}
```

Question 2 — 如果我只需要负责当前这一个 node，我应该做什么？

这道题中，当前 node 的责任就是交换自己的 left 和 right。

```
TreeNode temp = root.left;
root.left = root.right;
root.right = temp;
```

Question 3 — 剩下的工作能不能交给相同的 method？

可以，因为两个 subtree 本身也是 Binary Tree。

```
invertTree(root.left);
invertTree(root.right);
```

将这三个答案组合起来，你就自然地得到了完整的 solution。

```
class Solution {
    public TreeNode invertTree(TreeNode root) {

        if (root == null) {
            return null;
        }

        TreeNode temp = root.left;
        root.left = root.right;
        root.right = temp;

        invertTree(root.left);
        invertTree(root.right);

        return root;
    }
}
```

**学习 Recursion 有一个非常重要的思维转变。**

在理解代码如何执行的时候，你可以逐层展开 Call Stack。

但是在设计 algorithm 的时候，你应该尝试相信 Recursive Call 能够正确完成规模更小的任务，然后专注于当前 node 需要完成什么工作。

你无需在脑海中同时管理整棵 Binary Tree。

对于这道题来说，无论 Binary Tree 有 3 个 node、100 个 node，还是 100 万个 node，每一个 node 所需要承担的责任始终是一样的。

**交换自己的两个 child，然后让它们各自完成剩下的工作。**

---

## 39. Maximum Depth of Binary Tree

### 39.1 Question

**LeetCode 104**

- **Difficulty:** Easy
- **Topics:** Binary Tree, DFS, Recursion
- **Language:** Java

题目要求：

> Given the root of a binary tree, return its maximum depth.

给你一棵 Binary Tree 的 `root`，要求你找到这棵 Tree 的 Maximum Depth。

那么，什么是 Maximum Depth？

> 从 Root Node 到最远的 Leaf Node，沿途经过的 Node 数量。

什么是 Leaf Node？

Leaf Node 就是没有任何 Child Node 的 Node。

也就是满足：

```
node.left == null && node.right == null
```

以题目的例子来说：

```
          3
         / \
        9   20
           /  \
          15   7
```

| Node | Left Child | Right Child | Leaf Node? |
| ---- | ---------- | ----------- | ---------- |
| 3    | 9          | 20          | ❌          |
| 9    | null       | null        | ✅          |
| 20   | 15         | 7           | ❌          |
| 15   | null       | null        | ✅          |
| 7    | null       | null        | ✅          |

什么是 Maximum Depth？

我们可以将这棵 Tree 按照 Level 划分。

```
          3          Level 1
         / \
        9   20       Level 2
           /  \
          15   7     Level 3
```

从 Root 到 Leaf 一共有三条路径。

| Path        | Number of Nodes |
| ----------- | --------------- |
| 3 → 9       | 2               |
| 3 → 20 → 15 | 3               |
| 3 → 20 → 7  | 3               |

最长的路径经过了 3 个 Node。

因此：

```
Output: 3
```

注意，这道题计算的是 **Node 的数量**，不是 Edge 的数量，也与 Node 储存的数值大小无关。

### 39.2 Idea

这道题非常适合作为学习 **Binary Tree 和 Recursion** 的入门题，因为它能够帮助你建立解决 Tree 类问题最重要的思维方式。

理解 Binary Tree 在 Java 中的结构

在开始解决问题之前，我们需要先理解 LeetCode 提供的 `TreeNode`。

```
public class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {}

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```

其实它和你之前学习的 Linked List 非常相似。

Linked List

```
class ListNode {
    int val;
    ListNode next;
}
```

每个 Node 有一个 Reference 指向下一个 Node。

Binary Tree

```
class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;
}
```

每个 Node 有两个 Reference，分别指向 Left Child 和 Right Child。

例如，题目中的 Tree 可以通过以下方式建立。

```
TreeNode root = new TreeNode(3);

root.left = new TreeNode(9);
root.right = new TreeNode(20);

root.right.left = new TreeNode(15);
root.right.right = new TreeNode(7);
          3
         / \
        9   20
           /  \
          15   7
```

因此：

```
root.val              // 3
root.left.val         // 9
root.right.val        // 20
root.right.left.val   // 15
root.right.right.val  // 7
```

虽然题目的 Input 写成：

```
root = [3,9,20,null,null,15,7]
```

但是 LeetCode 已经帮你建立好 Tree，你实际收到的 Parameter 是一个 `TreeNode`，不是 `int[]`。

如何从 First Principles 想到解决方案？

假设现在没有人告诉你应该使用什么 Algorithm。

我们直接思考一个问题。

**如果我想知道整棵 Tree 的 Maximum Depth，我需要知道什么？**

```
              3
             / \
            /   \
           9     20
                /  \
               15   7
```

我们可以将整棵 Tree 拆成三个部分：

- Root Node
- Left Subtree
- Right Subtree

Left Subtree

```
        9
```

Maximum Depth = 1

Right Subtree

```
        20
       /  \
      15   7
```

Maximum Depth = 2

现在我们已经知道：

```
leftDepth = 1;
rightDepth = 2;
```

那么整棵 Tree 的 Maximum Depth 是多少？

因为我们要寻找最长的路径，所以选择两个 Subtree 中较深的那个。

```
Math.max(leftDepth, rightDepth);
```

结果为：

```
Math.max(1, 2) = 2
```

但是别忘了，我们还没有计算 Root Node 自己！

因此需要加上 1。

```
1 + Math.max(leftDepth, rightDepth);
```

也就是：

```
1 + Math.max(1, 2) = 3
```

这就是整道题最核心的 Formula。

\[ \boxed{Depth(root)=1+\max(Depth(left),Depth(right))} \]

为什么使用 Math.max()，而不是相加？

因为一条从 Root 到 Leaf 的路径，在每个 Node 只能选择往左或者往右走。

```
          3
         / \
        9   20
           /  \
          15   7
```

你不能同时经过 Left Subtree 和 Right Subtree 来构成一条向下的路径。

因此：

```
// ❌ Wrong
1 + leftDepth + rightDepth;

// ✅ Correct
1 + Math.max(leftDepth, rightDepth);
```

为什么可以使用 Recursion？

现在出现了一个新的问题。

我们知道：

```
return 1 + Math.max(leftDepth, rightDepth);
```

但是 `leftDepth` 和 `rightDepth` 又应该怎样计算呢？

观察一下 Right Subtree。

```
        20
       /  \
      15   7
```

你会发现，它自己也是一棵 Binary Tree！

我们可以使用完全相同的方法来计算它的 Maximum Depth。

```
depth(20) = 1 + Math.max(depth(15), depth(7));
```

而对于整棵 Tree：

```
depth(3) = 1 + Math.max(depth(9), depth(20));
```

这就是 Binary Tree 非常适合使用 Recursion 的原因。

**一棵 Binary Tree 的每一个 Subtree，本身也是一棵 Binary Tree。**

因此，我们可以将一个大问题拆成两个规模更小、解决方式完全相同的问题。

假设我们有一个 Method：

```
int maxDepth(TreeNode root)
```

它的职责是：

> 给我一个 Node，我就返回以这个 Node 为 Root 的 Tree 的 Maximum Depth。

那么我们自然就可以写出：

```
int leftDepth = maxDepth(root.left);

int rightDepth = maxDepth(root.right);

return 1 + Math.max(leftDepth, rightDepth);
```

现在只剩下最后一个问题。

**Recursion 应该在什么时候停止？**

Base Case

假设我们已经来到了 Node 9。

```
          9
         / \
      null null
```

我们继续执行：

```
int leftDepth = maxDepth(root.left);
int rightDepth = maxDepth(root.right);
```

实际上就是：

```
int leftDepth = maxDepth(null);
int rightDepth = maxDepth(null);
```

那么一棵空的 Tree 有多少层？

答案自然是 0。

所以我们的 Base Case 就是：

```
if (root == null) {
    return 0;
}
```

这样 Node 9 的 Maximum Depth 就可以计算出来了。

```
depth(9)
= 1 + Math.max(depth(null), depth(null))
= 1 + Math.max(0, 0)
= 1
```

这也符合我们的预期，因为只有一个 Node 的 Tree，Maximum Depth 就是 1。

完整的数学定义为：

\[ Depth(node)= \begin{cases} 0 & \text{if node = null}\\ 1+\max(Depth(node.left),Depth(node.right)) & \text{otherwise} \end{cases} \]

### 39.3 Solution

Java — DFS + Recursion

```
class Solution {
    public int maxDepth(TreeNode root) {

        // Base case
        if (root == null) {
            return 0;
        }

        // Calculate the maximum depth of the left subtree
        int leftDepth = maxDepth(root.left);

        // Calculate the maximum depth of the right subtree
        int rightDepth = maxDepth(root.right);

        // Include the current node
        return 1 + Math.max(leftDepth, rightDepth);
    }
}
```

Code Explanation

Step 1 — 检查当前 Node 是否存在

```
if (root == null) {
    return 0;
}
```

如果当前 Tree 是空的，它的 Maximum Depth 就是 0。

同时，这也是 Recursion 的停止条件。

Step 2 — 计算 Left Subtree

```
int leftDepth = maxDepth(root.left);
```

让同一个 Method 帮我们计算 Left Subtree 的 Maximum Depth。

Step 3 — 计算 Right Subtree

```
int rightDepth = maxDepth(root.right);
```

让同一个 Method 帮我们计算 Right Subtree 的 Maximum Depth。

Step 4 — 计算当前 Tree 的 Maximum Depth

```
return 1 + Math.max(leftDepth, rightDepth);
```

- `Math.max()` 选择较深的 Subtree。
- `+ 1` 将当前 Node 自己计算在内。

Dry Run — 一步一步理解 Recursion

这是理解这道题最重要的部分。

使用题目的 Example：

```
          3
         / \
        9   20
           /  \
          15   7
```

为了方便阅读，下面使用 `maxDepth(3)` 表示传入 `val` 为 3 的 TreeNode。

Step 1 — maxDepth(3)

```
int leftDepth = maxDepth(9);
int rightDepth = maxDepth(20);

return 1 + Math.max(leftDepth, rightDepth);
```

但是 Java 在执行第一行时，必须先等待 `maxDepth(9)` 返回结果。

所以 `maxDepth(3)` 暂时停下来。

Step 2 — maxDepth(9)

```
        9
       / \
    null null
int leftDepth = maxDepth(null);   // 0

int rightDepth = maxDepth(null);  // 0

return 1 + Math.max(0, 0);        // 1
```

因此：

```
maxDepth(9) = 1
```

返回到 `maxDepth(3)`。

Step 3 — 回到 maxDepth(3)

现在的执行状态是：

```
int leftDepth = 1;                // Completed

int rightDepth = maxDepth(20);    // Executing

return 1 + Math.max(leftDepth, rightDepth);
```

接下来进入 `maxDepth(20)`。

Step 4 — maxDepth(20)

```
        20
       /  \
      15   7
int leftDepth = maxDepth(15);

int rightDepth = maxDepth(7);

return 1 + Math.max(leftDepth, rightDepth);
```

再次暂停，先执行 `maxDepth(15)`。

Step 5 — maxDepth(15)

```
int leftDepth = maxDepth(null);   // 0

int rightDepth = maxDepth(null);  // 0

return 1 + Math.max(0, 0);        // 1
```

因此：

```
maxDepth(15) = 1
```

Step 6 — maxDepth(7)

同样的道理。

```
int leftDepth = maxDepth(null);   // 0

int rightDepth = maxDepth(null);  // 0

return 1 + Math.max(0, 0);        // 1
```

因此：

```
maxDepth(7) = 1
```

Step 7 — 回到 maxDepth(20)

现在两个 Child Node 都已经返回结果。

```
int leftDepth = 1;    // From Node 15

int rightDepth = 1;   // From Node 7

return 1 + Math.max(1, 1);  // 2
```

因此：

```
maxDepth(20) = 2
```

Step 8 — 回到 maxDepth(3)

终于，Root Node 也获得了两个 Subtree 的结果。

```
int leftDepth = 1;     // From Node 9

int rightDepth = 2;    // From Node 20

return 1 + Math.max(1, 2);  // 3
```

最终答案：

```
return 3;
```

Recursion Execution Flow

整个过程可以通过下面的 Diagram 来理解。

```mermaid

flowchart TD
    A["maxDepth(3)"] --> B["maxDepth(9)"]
    A --> C["maxDepth(20)"]

    B --> D["null → 0"]
    B --> E["null → 0"]

    C --> F["maxDepth(15)"]
    C --> G["maxDepth(7)"]

    F --> H["null → 0"]
    F --> I["null → 0"]

    G --> J["null → 0"]
    G --> K["null → 0"]

    style A fill:#dbeafe,stroke:#2563eb,color:#000
    style B fill:#dcfce7,stroke:#16a34a,color:#000
    style C fill:#dcfce7,stroke:#16a34a,color:#000
    style F fill:#fef3c7,stroke:#d97706,color:#000
    style G fill:#fef3c7,stroke:#d97706,color:#000

```

当 Recursion 到达 Base Case 后，结果就会从下往上返回。

```mermaid

flowchart BT
    A["Node 9<br/>1 + max(0,0) = 1"]
    B["Node 15<br/>1 + max(0,0) = 1"]
    C["Node 7<br/>1 + max(0,0) = 1"]
    D["Node 20<br/>1 + max(1,1) = 2"]
    E["Node 3<br/>1 + max(1,2) = 3"]

    B -->|Return 1| D
    C -->|Return 1| D
    A -->|Return 1| E
    D -->|Return 2| E

    style E fill:#dcfce7,stroke:#16a34a,color:#000
    style D fill:#dbeafe,stroke:#2563eb,color:#000

```

整个计算过程可以总结成：

| Execution Order（完成计算） | Node | Left Depth | Right Depth | Return Value |
| --------------------------- | ---- | ---------- | ----------- | ------------ |
| 1                           | 9    | 0          | 0           | 1            |
| 2                           | 15   | 0          | 0           | 1            |
| 3                           | 7    | 0          | 0           | 1            |
| 4                           | 20   | 1          | 1           | 2            |
| 5                           | 3    | 1          | 2           | **3**        |

这种先获得 Left Subtree 和 Right Subtree 的结果，再处理当前 Node 的方式，属于 **Postorder DFS（Left → Right → Root）**。

为什么不需要一个 Variable 来记录当前 Depth？

你可能会有一个疑问。

> 我们从 Root 一直往下走，为什么不需要使用一个 `depth` Variable，每经过一个 Node 就执行 `depth++`？

这是因为我们的 Solution 使用的是 **Bottom-Up Recursion**。

我们在向下执行 Recursive Call 的时候，并没有计算 Depth，而是在返回结果的时候才计算。

```
          3          Return 3
         / \
        9   20       Return 1, 2
           /  \
          15   7     Return 1, 1
```

例如 Node 15：

- 它在原本的 Tree 中位于 Level 3。
- 但是以它自己为 Root 的 Subtree，Maximum Depth 是 1。

所以：

```
maxDepth(node15) = 1;
```

而不是 3。

这是初学 Recursion 时非常容易混淆的地方。

**每一次 `maxDepth(root)` 计算的都是从当前 Node 开始往下的 Maximum Depth。**

Time & Space Complexity

Time Complexity — O(n)

假设 Tree 中有 `n` 个 Node。

每一个 Node 都会被访问一次，并且进行以下操作：

```
if (root == null)
Math.max(leftDepth, rightDepth)
1 + ...
```

这些操作都是 O(1)。

因此总共需要：

\[ \boxed{O(n)} \]

虽然每次都会产生两个 Recursive Call，但是 Left Subtree 和 Right Subtree 并没有重复计算相同的 Node。

Space Complexity — O(h)

虽然我们没有额外建立 Array、ArrayList 或 Stack，但是 Recursion 本身会使用 JVM 的 Call Stack。

其中 `h` 代表 Tree 的 Height，以 Node 数量计算。

Balanced Binary Tree

```
          1
        /   \
       2     3
      / \   / \
     4   5 6   7
```

当执行到 Node 4 时，Call Stack 中会有以下尚未完成的 Method Call（暂时忽略 `null`）。

```
┌─────────────────┐
│ maxDepth(4)     │
├─────────────────┤
│ maxDepth(2)     │
├─────────────────┤
│ maxDepth(1)     │
└─────────────────┘
```

Space Complexity：

\[ O(\log n) \]

Skewed Binary Tree — Worst Case

```
    1
     \
      2
       \
        3
         \
          4
           \
            5
```

这种情况下，Binary Tree 几乎变成了一条 Linked List。

```
┌─────────────────┐
│ maxDepth(5)     │
├─────────────────┤
│ maxDepth(4)     │
├─────────────────┤
│ maxDepth(3)     │
├─────────────────┤
│ maxDepth(2)     │
├─────────────────┤
│ maxDepth(1)     │
└─────────────────┘
```

所有 Method Call 都需要等待更深层的 Method Call 返回。

因此 Worst Case 为：

\[ O(n) \]

Complexity Summary

| Complexity          | Result   |
| ------------------- | -------- |
| Time Complexity     | O(n)     |
| Space Complexity    | O(h)     |
| Balanced Tree Space | O(log n) |
| Worst Case Space    | O(n)     |

Simplified Solution

当你完全理解前面的代码之后，就可以将它简化成下面的写法。

```
class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) {
            return 0;
        }

        return 1 + Math.max(
            maxDepth(root.left),
            maxDepth(root.right)
        );
    }
}
```

两种写法的执行逻辑完全相同。

这道题真正需要学习的思维方式

以后遇到 Binary Tree 的 Recursion 问题时，可以尝试问自己四个问题。

| Question                              | 本题的答案                               |
| ------------------------------------- | ---------------------------------------- |
| 1. Method 的职责是什么？              | 返回以当前 Node 为 Root 的 Maximum Depth |
| 2. Base Case 是什么？                 | `root == null` 时返回 0                  |
| 3. 我需要从两个 Child 获得什么？      | Left Depth 和 Right Depth                |
| 4. 如何利用它们计算当前 Node 的结果？ | `1 + Math.max(leftDepth, rightDepth)`    |

你可以逐渐建立以下 Recursive Pattern。

```
public int solve(TreeNode root) {

    // 1. Base case
    if (root == null) {
        return 0;
    }

    // 2. Solve left subtree
    int left = solve(root.left);

    // 3. Solve right subtree
    int right = solve(root.right);

    // 4. Combine results
    return ...;
}
```

很多 Binary Tree 问题都可以使用类似的思维方式解决，只是 Base Case 和 Combine Logic 会根据题目改变。

**学习 Recursion 最重要的一点，就是先明确每一次 Method Call 应该返回什么，然后相信 Recursive Call 能够正确解决规模更小的问题。**

在设计 Solution 时，你只需要专注于当前 Node 应该如何利用两个 Child 返回的结果，不需要一开始就在脑海中模拟整棵 Tree 的所有 Recursive Call。

---

## 40. Diameter of Binary Tree

### 40.1 Question

**LeetCode 543**

题目给你一个 Binary Tree 的 `root`，要求你找出整个 Tree 的 **Diameter**。

什么是 Diameter？

你应该还记得数学里面 Circle 的 Diameter，它是穿过圆心、连接圆上两个点的最长线段。

类似地，在 Tree 里面，Diameter 指的是：

**任意两个 Node 之间，最长的 Path 的长度。**

这里有三个非常重要的条件。

- 可以从任意一个 Node 开始，到任意一个 Node 结束。
- Path 不一定需要经过 Root。
- Path 的长度是根据 Edge 的数量计算，每个 Node 在同一条 Path 中只能经过一次。

什么是 Edge？

假设我们有以下三个 Node：

```
    1
   / \
  2   3
```

Node 与 Node 之间的连接线就叫作 Edge。

假设我们从 Node 2 走到 Node 3：

```
2 ─── 1 ─── 3
```

| Property    | Quantity |
| ----------- | -------- |
| Nodes       | 3        |
| Edges       | 2        |
| Path Length | 2        |

所以：

\[ \text{Path Length} = \text{Number of Nodes} - 1 \]

理解 Example

Example 1

```
Input: root = [1,2,3,4,5]
Output: 3
```

对应的 Binary Tree：

```
          1
         / \
        2   3
       / \
      4   5
```

现在假设你是一个人，可以沿着这些线行走，但是不能重复经过同一个 Node。

我们尝试不同的路线。

| Path              | Edge Count |
| ----------------- | ---------- |
| 1 → 2             | 1          |
| 1 → 2 → 4         | 2          |
| 4 → 2 → 5         | 2          |
| **4 → 2 → 1 → 3** | **3**      |
| **5 → 2 → 1 → 3** | **3**      |

最长的 Path 是：

```
         ❶
        ╱ ╲
       ❷   ❸
      ╱ \
     ❹   5
4 → 2 → 1 → 3
```

总共经过 3 个 Edge，所以答案是 `3`。

Example 2

```
Input: root = [1,2]
Output: 1
      1
     /
    2
```

最长的 Path：

```
2 → 1
```

只有一个 Edge，所以答案是 `1`。

如果只有一个 Node 呢？

```
    1
```

虽然有一个 Node，但是没有任何 Edge。

所以答案是 `0`。

### 40.2 Idea

这道题其实和你之前做过的 **LeetCode 104 — Maximum Depth of Binary Tree** 有非常密切的关系。

如果你理解了上一题的 Recursion，这道题只需要在原来的基础上，多思考一个问题。

> 当我们计算每一个 Node 的 Height 时，能不能顺便计算出经过这个 Node 的最长 Path？

我们从最基本的概念开始理解。

如何想到解决方法？

先不要想着写 Code。

假设我给你以下 Binary Tree：

```
              1
            /   \
           2     3
          / \     \
         4   5     6
        /
       7
```

现在我限制你：

**你所选择的 Path 必须经过 Node 1，那么最长的 Path 是多少？**

你会怎么做？

很自然地，你会先寻找左边能够走到最远的地方，然后寻找右边能够走到最远的地方。

Step 1 — 寻找左边最远的距离

```
              1
            /
           2
          /
         4
        /
       7
1 → 2 → 4 → 7
```

距离是 3。

Step 2 — 寻找右边最远的距离

```
              1
               \
                3
                 \
                  6
1 → 3 → 6
```

距离是 2。

Step 3 — 将两边连接起来

```
              ❶
            ╱   ╲
           ❷     ❸
          ╱ \     ╲
         ❹   5     ❻
        ╱
       ❼
7 → 4 → 2 → 1 → 3 → 6
```

因此：

\[ 3+2=5 \]

我们发现了一个非常重要的规律。

**经过某个 Node，并以它为最高点的最长 Path，等于左右两边向下延伸的最大距离之和。**

如果我们使用 Node 数量来计算 Subtree Height，就可以写成：

\[ \boxed{DiameterCandidate=LeftHeight+RightHeight} \]

这就是整道题的核心公式。

为什么不能只计算 Root 的 Diameter？

你可能会想，那不是很简单吗？

直接计算 Root 的 Left Subtree Height 和 Right Subtree Height，然后加起来就好了。

```
return maxDepth(root.left) + maxDepth(root.right);
```

但是还记得题目里面的这句话吗？

> This path may or may not pass through the root.

来看以下例子。

```
              1
             /
            2
           / \
          3   4
         /     \
        5       6
       /         \
      7           8
```

如果我们只考虑经过 Node 1 的最长 Path：

```
7 → 5 → 3 → 2 → 1
```

长度是 `4`。

但是如果我们考虑经过 Node 2 的最长 Path：

```
              1
             /
            ❷
           ╱ ╲
          ❸   ❹
         ╱     ╲
        ❺       ❻
       ╱         ╲
      ❼           ❽
7 → 5 → 3 → 2 → 4 → 6 → 8
```

长度是 `6`。

| Node | Left Height | Right Height | Diameter Candidate |
| ---- | ----------- | ------------ | ------------------ |
| 1    | 4           | 0            | 4                  |
| 2    | 3           | 3            | **6**              |
| 3    | 2           | 0            | 2                  |
| 4    | 0           | 2            | 2                  |

真正的答案是 `6`。

所以我们需要：

**把每一个 Node 都当作潜在的 Path 最高点，计算它的 Left Height + Right Height，然后保留最大的结果。**

那么，如何访问每一个 Node，同时又获得它左右两边的 Height？

这正是 DFS 和 Recursion 可以帮助我们的地方。

回顾 LeetCode 104 — Maximum Depth of Binary Tree

你之前做过的 Maximum Depth，应该还记得以下 Code：

```
class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) {
            return 0;
        }

        int left = maxDepth(root.left);
        int right = maxDepth(root.right);

        return 1 + Math.max(left, right);
    }
}
```

假设有以下 Tree：

```
          1
         / \
        2   3
       / \
      4   5
```

每一个 Node 对应的 Height（这里使用 Node 数量计算）：

```
          1 (3)
         / \
    (2) 2   3 (1)
       / \
  (1) 4   5 (1)
```

当我们执行：

```
int left = maxDepth(root.left);
int right = maxDepth(root.right);
```

其实我们已经获得了解决 Diameter 所需要的全部信息！

我们只需要在 `return` 之前增加一行：

```
diameter = Math.max(diameter, left + right);
```

就可以顺便记录最长的 Path。

### 40.3 Solution

Java — Postorder DFS

```
class Solution {

    private int diameter = 0;

    public int diameterOfBinaryTree(TreeNode root) {
        diameter = 0;
        height(root);
        return diameter;
    }

    private int height(TreeNode node) {

        if (node == null) {
            return 0;
        }

        int left = height(node.left);
        int right = height(node.right);

        diameter = Math.max(diameter, left + right);

        return 1 + Math.max(left, right);
    }
}
```

这道题使用的是 **DFS (Depth-First Search) + Postorder Traversal**。

我们接下来逐行理解。

Code Explanation

创建一个变量记录最大的 Diameter

```
private int diameter = 0;
```

我们需要一个变量来记住目前为止所发现的最长 Path。

因为每一次 Recursive Call 都有自己的 Local Variables，所以我们将 `diameter` 放在 Class Level，让所有 Recursive Call 都可以更新同一个变量。

例如：

```
Initially             diameter = 0

Visit Node 4          diameter = 0
Visit Node 5          diameter = 0
Visit Node 2          diameter = 2
Visit Node 3          diameter = 2
Visit Node 1          diameter = 3
```

它就像一个记录最高分的 Scoreboard。

Main Method

```
public int diameterOfBinaryTree(TreeNode root) {
    diameter = 0;
    height(root);
    return diameter;
}
```

首先将 `diameter` 重置为 `0`，这样即使重复使用同一个 Solution Object，也不会保留上一次的结果。

然后从 Root 开始执行 DFS。

注意这里：

```
height(root);
```

为什么没有使用它的 Return Value？

因为 `height()` 的 Return Value 是 Tree 的 Height，而我们最终需要的是遍历过程中记录下来的最大 Diameter。

Base Case

```
if (node == null) {
    return 0;
}
```

如果当前 Node 是 `null`，代表这里没有任何 Node，所以 Height 是 `0`。

例如：

```
          4
         / \
      null null
```

当我们调用：

```
height(null)
```

就会得到 `0`。

因此 Node 4 的 Height 是：

```
return 1 + Math.max(0, 0);
```

结果是 `1`。

计算 Left Height 和 Right Height

```
int left = height(node.left);
int right = height(node.right);
```

假设当前正在处理 Node 1。

```
          1
         / \
        2   3
       / \
      4   5
```

那么：

```
int left = height(node.left);   // height(2) = 2
int right = height(node.right); // height(3) = 1
```

我们获得：

```
left = 2;
right = 1;
```

更新 Diameter

```
diameter = Math.max(diameter, left + right);
```

这是整道题最关键的一行。

```
left + right
```

代表以当前 Node 为最高点的最长 Path。

```
Math.max(diameter, left + right)
```

代表比较之前发现的最长 Path 和当前发现的最长 Path，保留更大的值。

例如：

```
diameter = Math.max(2, 2 + 1);
```

结果：

```
diameter = 3;
```

这里你可能会有一个疑问。

为什么这里不需要 `+1`？

因为我们计算的 Height 使用 Node 数量，而 Diameter 使用 Edge 数量。

```
          1
         / \
        2   3
       /
      4
```

Left Subtree 有两个 Node：

```
2 → 4
```

但是从 Node 1 出发：

```
1 → 2 → 4
```

刚好也是两个 Edge。

同样地，Right Subtree 有一个 Node，从 Node 1 出发也刚好有一个 Edge。

因此：

```
Left Height  = 2
Right Height = 1

Diameter     = 2 + 1
             = 3
```

从数学上来看：

\[ \begin{aligned} \text{Total Nodes} &= Left+Right+1\\ \text{Total Edges} &= \text{Total Nodes}-1\\ &=Left+Right+1-1\\ &=Left+Right \end{aligned} \]

Return Height

```
return 1 + Math.max(left, right);
```

这里可能是整道题最容易让人混淆的地方。

**为什么刚刚计算的是 `left + right`，现在 Return 的却是 `1 + Math.max(left, right)`？**

因为这两个计算有不同的目的。

假设我们有以下 Tree：

```
              1
             /
            2
           / \
          3   4
         /     \
        5       6
```

现在我们正在处理 Node 2。

```
            2
           / \
          3   4
         /     \
        5       6
left = 2;
right = 2;
```

计算 Diameter 时，可以同时使用左右两边

```
5 → 3 → 2 → 4 → 6
left + right = 4;
```

因为我们可以从左边走上来，再从右边走下去。

Return 给 Parent 时，只能选择其中一边

假设 Node 1 想知道，通过 Node 2 最远可以走到哪里。

它可以选择：

```
1 → 2 → 3 → 5
```

或者：

```
1 → 2 → 4 → 6
```

但是它不能这样走：

```
1 → 2 → 3 → 5 → 3 → 2 → 4 → 6
```

因为这样会重复经过 Node 3 和 Node 2。

一条 Path 不能分叉。

因此，当我们向 Parent 返回 Height 时，只能选择较长的其中一边，再加上当前 Node 自己。

```
return 1 + Math.max(left, right);
```

即：

```
return 1 + Math.max(2, 2);
```

结果是 `3`。

这就是为什么我们需要两个不同的公式。

|                  | Diameter Candidate     | Height                      |
| ---------------- | ---------------------- | --------------------------- |
| Formula          | `left + right`         | `1 + Math.max(left, right)` |
| 计算目的         | 更新目前最长的 Path    | 提供给 Parent 继续计算      |
| 可以使用两边吗？ | 可以                   | 只能选择一边                |
| 单位             | Edges                  | Nodes                       |
| 如何保存？       | 更新 Instance Variable | Return Value                |

完整 Dry Run

现在我们使用题目的 Example 1，模拟整个 Recursion 的执行过程。

```
          1
         / \
        2   3
       / \
      4   5
```

初始状态：

```
diameter = 0;
```

Step 1 — 进入 Node 1

```
height(1)
```

执行：

```
int left = height(2);
```

此时 Node 1 必须等待 Node 2 的结果。

Step 2 — 进入 Node 2

```
height(2)
```

执行：

```
int left = height(4);
```

Node 2 也必须等待 Node 4 的结果。

Step 3 — 处理 Node 4

```
          4
         / \
      null null
left = 0;
right = 0;

diameter = Math.max(0, 0 + 0); // 0

return 1 + Math.max(0, 0);     // 1
```

Node 4 返回 `1` 给 Node 2。

Step 4 — 处理 Node 5

```
          5
         / \
      null null
left = 0;
right = 0;

diameter = Math.max(0, 0 + 0); // 0

return 1 + Math.max(0, 0);     // 1
```

Node 5 返回 `1` 给 Node 2。

Step 5 — 回到 Node 2

现在 Node 2 已经获得左右两边的 Height。

```
          2
         / \
        4   5
       (1) (1)
left = 1;
right = 1;

diameter = Math.max(0, 1 + 1); // 2

return 1 + Math.max(1, 1);     // 2
```

我们发现了一条长度为 `2` 的 Path。

```
4 → 2 → 5
```

目前：

```
diameter = 2;
```

Node 2 返回 Height `2` 给 Node 1。

Step 6 — 处理 Node 3

```
left = 0;
right = 0;

diameter = Math.max(2, 0 + 0); // 2

return 1 + Math.max(0, 0);     // 1
```

虽然当前 Path 长度是 `0`，但是之前已经发现了长度为 `2` 的 Path，所以 `diameter` 保持不变。

Step 7 — 回到 Node 1

```
          1
         / \
        2   3
       (2) (1)
left = 2;
right = 1;

diameter = Math.max(2, 2 + 1); // 3

return 1 + Math.max(2, 1);     // 3
```

发现了更长的 Path：

```
4 → 2 → 1 → 3
```

最终：

```
return diameter; // 3
```

整个执行过程总结

按照实际完成计算的顺序：

| Order | Node | Left | Right | Left + Right | Global Diameter | Return Height |
| ----- | ---- | ---- | ----- | ------------ | --------------- | ------------- |
| 1     | 4    | 0    | 0     | 0            | 0               | 1             |
| 2     | 5    | 0    | 0     | 0            | 0               | 1             |
| 3     | 2    | 1    | 1     | 2            | **2**           | 2             |
| 4     | 3    | 0    | 0     | 0            | 2               | 1             |
| 5     | 1    | 2    | 1     | 3            | **3**           | 3             |

注意，虽然我们从 Node 1 开始调用，但是实际完成计算的顺序是：

```
4 → 5 → 2 → 3 → 1
```

这就是 **Postorder Traversal**。

```
Left → Right → Current Node
```

因为我们必须先知道 Children 的 Height，才能计算当前 Node 的 Height 和 Diameter Candidate。

Recursion Flowchart

```mermaid

flowchart TD
    A["height(1)"] --> B["height(2)"]
    A --> C["height(3)"]

    B --> D["height(4)"]
    B --> E["height(5)"]

    D --> F["Left = 0, Right = 0<br/>Diameter = 0<br/>Return 1"]
    E --> G["Left = 0, Right = 0<br/>Diameter = 0<br/>Return 1"]

    F --> H["Node 2<br/>Left = 1, Right = 1<br/>Diameter = 2<br/>Return 2"]
    G --> H

    C --> I["Node 3<br/>Left = 0, Right = 0<br/>Diameter = 2<br/>Return 1"]

    H --> J["Node 1<br/>Left = 2, Right = 1<br/>Diameter = 3<br/>Return 3"]
    I --> J

    J --> K["Final Answer = 3"]

    style H fill:#dbeafe,stroke:#2563eb,color:#000
    style J fill:#dbeafe,stroke:#2563eb,color:#000
    style K fill:#dcfce7,stroke:#16a34a,color:#000

```

Complexity Analysis

Time Complexity — O(n)

每一个 Node 都只会被访问一次。

每一次访问只需要执行一些固定的操作：

```
diameter = Math.max(diameter, left + right);

return 1 + Math.max(left, right);
```

这些操作都是 O(1)。

因此，如果有 n 个 Node：

\[ O(n)\times O(1)=O(n) \]

我们不需要为每一个 Node 重新遍历它的整个 Subtree 来计算 Height。

Space Complexity — O(h)

这里的 `h` 代表 Tree 的 Height。

主要的额外空间来自 Recursion Call Stack。

Balanced Binary Tree

```
          1
        /   \
       2     3
      / \   / \
     4   5 6   7
```

Call Stack 最大深度约为：

\[ O(\log n) \]

Skewed Binary Tree

```
    1
     \
      2
       \
        3
         \
          4
           \
            5
```

Call Stack 最大深度为：

\[ O(n) \]

| Complexity          | Result   |
| ------------------- | -------- |
| Time Complexity     | O(n)     |
| Space Complexity    | O(h)     |
| Balanced Tree Space | O(log n) |
| Worst-case Space    | O(n)     |

最后，你真正需要理解的东西

把 LeetCode 104 和 543 放在一起看。

LeetCode 104 — Maximum Depth

```
int left = maxDepth(root.left);
int right = maxDepth(root.right);

return 1 + Math.max(left, right);
```

LeetCode 543 — Diameter of Binary Tree

```
int left = height(node.left);
int right = height(node.right);

diameter = Math.max(diameter, left + right);

return 1 + Math.max(left, right);
```

你会发现，核心逻辑其实只多了一行。

```
diameter = Math.max(diameter, left + right);
```

这道题值得学习的地方是一个非常常见的 Tree Recursion 思维方式：

**一个 Recursive Function 可以在返回信息给 Parent 的同时，利用当前获得的信息更新整道题的答案。**

以后遇到类似的 Binary Tree 题目，可以先问自己三个问题：

1. 我需要从 Left Child 和 Right Child 获得什么信息？
2. 获得这些信息后，我可以在当前 Node 计算什么？
3. 我需要 Return 什么信息给 Parent？

对于这道题：

| Question               | Answer                        |
| ---------------------- | ----------------------------- |
| Children 提供什么？    | Height                        |
| 当前 Node 计算什么？   | `left + right`，更新 Diameter |
| Return 什么给 Parent？ | `1 + Math.max(left, right)`   |

记住一句话就好：

**计算 Diameter 时，可以连接左右两边。计算 Height 时，只能选择较长的一边。**

---

## 41. Balanced Binary Tree

### 41.1 Question

**LeetCode 110**

> Given a binary tree, determine if it is height-balanced.

给你一个 Binary Tree，判断它是否是一个 **Height-Balanced Binary Tree**。

如果是，return `true`，否则 return `false`。

那么，什么叫做 Height-Balanced？

什么是 Height-Balanced？

一个 Binary Tree 被称为 Height-Balanced，需要满足以下条件：

**对于每一个 node，它的 left subtree 和 right subtree 的 height 差距不能超过 1。**

用数学表达就是：

\[ |leftHeight-rightHeight|\leq 1 \]

因此：

| Left Height | Right Height | Difference | Balanced？ |
| ----------- | ------------ | ---------- | ---------- |
| 0           | 0            | 0          | ✅          |
| 1           | 0            | 1          | ✅          |
| 1           | 1            | 0          | ✅          |
| 2           | 1            | 1          | ✅          |
| 3           | 1            | 2          | ❌          |
| 4           | 1            | 3          | ❌          |

我们这里沿用之前 Maximum Depth 那道题的计算方式。

- `null` 的 height 是 0。
- Leaf node 的 height 是 1。
- 其他 node 的 height 是 `1 + Math.max(leftHeight, rightHeight)`。

Example 1 — Balanced

我们来看题目给的例子。

```
          3
        /   \
       9     20
            /  \
           15   7
```

先看 node `3`。

它的 left subtree 是：

```
       9
```

Height = 1。

它的 right subtree 是：

```
       20
      /  \
     15   7
```

Height = 2。

因此：

\[ |1-2|=1 \]

符合要求。

但是我们还不能直接 return `true`，因为题目要求的是 **每一个 node** 都必须满足条件。

所以我们继续检查其他 node。

| Node | Left Height | Right Height | Difference | Balanced？ |
| ---- | ----------- | ------------ | ---------- | ---------- |
| 9    | 0           | 0            | 0          | ✅          |
| 15   | 0           | 0            | 0          | ✅          |
| 7    | 0           | 0            | 0          | ✅          |
| 20   | 1           | 1            | 0          | ✅          |
| 3    | 1           | 2            | 1          | ✅          |

所有 node 都满足条件。

```
return true;
```

Example 2 — Unbalanced

```
           1
         /   \
        2     2
       / \
      3   3
     / \
    4   4
```

我们来看 root node `1`。

它的 left subtree：

```
        2
       / \
      3   3
     / \
    4   4
```

Height = 3。

它的 right subtree：

```
        2
```

Height = 1。

因此：

\[ |3-1|=2 \]

超过了允许的差距 1。

所以：

```
return false;
```

一个容易犯错的地方

假设现在有这样的 Binary Tree：

```
             1
           /   \
          2     3
         /     / \
        4     6   7
       /
      5
```

如果我们只检查 root node `1`：

- Left Height = 3
- Right Height = 2
- Difference = 1

看起来是 Balanced，对吧？

但是我们再看看 node `2`。

```
          2
         /
        4
       /
      5
```

- Left Height = 2
- Right Height = 0
- Difference = 2

Node `2` 已经违反了条件。

因此整棵 Binary Tree 都是 Unbalanced。

**只要有一个 node 不满足条件，整棵 Binary Tree 就是 Unbalanced。**

这是这道题最重要的要求。

### 41.2 Idea

这道题其实是你之前学过的 **104. Maximum Depth of Binary Tree** 和 **543. Diameter of Binary Tree** 的延伸。

这三道题都有一个共同点，就是我们需要知道每一个 node 的左右 subtree 的 height，只是拿到 height 之后，所做的事情不同。

我们先从题目开始，一步一步推导出解决方案。

如何想到解决方案？

先不要急着写代码。

假设现在你是某一个 node，你需要判断自己是否 Balanced。

```
              Current
              /     \
             /       \
       Left           Right
      Subtree         Subtree
```

你需要知道什么信息？

很简单，只需要两个信息：

1. Left subtree 的 height。
2. Right subtree 的 height。

拿到这两个信息之后，就可以进行判断。

```
Math.abs(leftHeight - rightHeight) <= 1
```

其中 `Math.abs()` 是计算 absolute value。

例如：

```
Math.abs(1 - 3); // 2
Math.abs(3 - 1); // 2
```

因为我们只关心差距有多大，不关心哪一边比较高。

那么现在的问题就变成了：

**我们应该如何获得左右 subtree 的 height？**

还记得之前做过的 Maximum Depth of Binary Tree 吗？

从之前学过的 Maximum Depth 开始

之前我们写过这样的代码。

```
public int maxDepth(TreeNode root) {
    if (root == null) {
        return 0;
    }

    int left = maxDepth(root.left);
    int right = maxDepth(root.right);

    return 1 + Math.max(left, right);
}
```

这段代码做了什么？

假设有以下 Binary Tree：

```
          3
        /   \
       9     20
            /  \
           15   7
```

当 recursion 执行完成后，每一个 node 都计算出了自己的 height。

```
            3 (h=3)
           /       \
      9 (h=1)     20 (h=2)
                  /      \
            15 (h=1)    7 (h=1)
```

现在仔细观察这两行代码：

```
int left = maxDepth(root.left);
int right = maxDepth(root.right);
```

你有没有发现？

**我们在计算 Maximum Depth 的过程中，其实已经获得了判断 Balanced 所需要的所有信息。**

所以我们完全可以在计算 height 的过程中，顺便检查当前 node 是否 Balanced。

```
int left = maxDepth(root.left);
int right = maxDepth(root.right);

// 新增的判断
if (Math.abs(left - right) > 1) {
    // 发现 Unbalanced！
}

return 1 + Math.max(left, right);
```

现在只剩下最后一个问题。

当我们在某个 node 发现 Unbalanced 时，应该如何通知最上层的 caller？

### 41.3 Solution

Solution 1 — 使用一个 boolean variable

最直观的方法，就是准备一个 variable，记录整棵 Binary Tree 是否 Balanced。

一开始我们假设它是 Balanced。

```
private boolean balanced = true;
```

在计算 height 的过程中，只要发现任何一个 node 不满足要求，就把它改变成 `false`。

```
if (Math.abs(left - right) > 1) {
    balanced = false;
}
```

由于只需要一个 node 违反条件，就足以证明整棵 Binary Tree 是 Unbalanced，因此一旦变成 `false`，在这次检查中就不需要再改回 `true`。

完整 Java Code

```
class Solution {

    private boolean balanced;

    public boolean isBalanced(TreeNode root) {
        balanced = true;

        height(root);

        return balanced;
    }

    private int height(TreeNode root) {
        if (root == null) {
            return 0;
        }

        int left = height(root.left);
        int right = height(root.right);

        if (Math.abs(left - right) > 1) {
            balanced = false;
        }

        return 1 + Math.max(left, right);
    }
}
```

你会发现，这段代码和 Maximum Depth 非常相似。

我们只是多做了一次检查。

一步一步模拟代码执行过程

我们使用一个简单的 Unbalanced Binary Tree。

```
          1
         /
        2
       /
      3
```

一开始：

```
balanced = true;
```

然后调用：

```
height(1);
```

Step 1 — 访问 node 1

```
int left = height(root.left);
```

Node `1` 需要知道 node `2` 的 height。

但是目前还不知道，所以先调用 `height(2)`，等待它完成。

Step 2 — 访问 node 2

Node `2` 同样需要知道 node `3` 的 height。

所以调用：

```
height(3);
```

Step 3 — 访问 node 3

```
          3
         / \
      null null
```

由于左右都是 `null`：

```
int left = 0;
int right = 0;
```

检查是否 Balanced。

```
if (Math.abs(0 - 0) > 1) {
    balanced = false;
}
```

条件不成立。

因此：

```
balanced = true;
```

接下来计算自己的 height。

```
return 1 + Math.max(0, 0);
```

Return `1` 给 node `2`。

Step 4 — 回到 node 2

```
          2
         / \
        3  null
      (h=1)
```

现在 node `2` 已经获得了左右 height。

```
int left = 1;
int right = 0;
```

检查：

```
Math.abs(1 - 0) > 1
```

结果是 `false`，所以 node `2` 也满足条件。

接下来：

```
return 1 + Math.max(1, 0);
```

Return `2` 给 node `1`。

Step 5 — 回到 node 1

```
          1
         / \
        2  null
      (h=2)
       /
      3
```

现在：

```
int left = 2;
int right = 0;
```

检查：

```
if (Math.abs(2 - 0) > 1) {
    balanced = false;
}
```

条件成立！

因此：

```
balanced = false;
```

最后 `height(1)` return `3`。

回到：

```
public boolean isBalanced(TreeNode root) {
    balanced = true;

    height(root);

    return balanced;
}
```

最终 return `false`。

整个过程总结

| Node | Left Height | Right Height | Difference | Return Height | balanced |
| ---- | ----------- | ------------ | ---------- | ------------- | -------- |
| 3    | 0           | 0            | 0          | 1             | true     |
| 2    | 1           | 0            | 1          | 2             | true     |
| 1    | 2           | 0            | 2          | 3             | false    |

这里使用的就是 **Bottom-Up DFS（Postorder Traversal）**。

之所以使用 Postorder，是因为我们必须先获得左右 child 的结果，才能处理当前 node。

```mermaid

flowchart TD
    A["height(1)"] --> B["height(2)"]
    B --> C["height(3)"]
    C --> D["Left = 0, Right = 0"]
    D --> E["Balanced, Return 1"]
    E --> F["Node 2, Left = 1, Right = 0"]
    F --> G["Balanced, Return 2"]
    G --> H["Node 1, Left = 2, Right = 0"]
    H --> I["Unbalanced"]
    I --> J["balanced = false"]
    J --> K["Return false"]

```

Solution 2 — 使用 -1 代表 Unbalanced

上面的 Solution 已经是一个很好的解决方案了。

但是我们可以进一步思考。

假设有一棵非常大的 Binary Tree：

```
                 1
               /   \
              2     5
             /     / \
            3     ... ...
           /      10000 nodes
          4
```

当我们检查完 node `2` 的时候，已经发现它是 Unbalanced。

这个时候，我们还有必要继续检查右边的 10000 个 node 吗？

显然没有必要。

因为无论右边是否 Balanced，最终答案都已经确定是 `false`。

但是 Solution 1 仍然会继续计算右边的 height。

有没有办法让 recursion 在发现 Unbalanced 的时候，提前停止剩余的检查？

为什么使用 -1？

我们先思考一下，正常情况下 height 可能是什么值？

```
null       → 0
Leaf node  → 1
           → 2
           → 3
           → ...
```

Height 永远不会是负数。

所以我们可以利用 `-1` 这个不可能出现的 height，赋予它一个特殊的含义。

| Return Value | Meaning                    |
| ------------ | -------------------------- |
| -1           | 当前 subtree 是 Unbalanced |
| 0            | Empty subtree              |
| 1            | Balanced，height 为 1      |
| 2            | Balanced，height 为 2      |
| 3            | Balanced，height 为 3      |
| ...          | ...                        |

这种具有特殊含义的值叫做 **Sentinel Value**。

这样我们的 `height()` method 就可以同时传递两种信息：

- 这个 subtree 是否 Balanced。
- 如果 Balanced，它的 height 是多少。

完整 Java Code（推荐）

```
class Solution {

    public boolean isBalanced(TreeNode root) {
        return height(root) != -1;
    }

    private int height(TreeNode root) {
        if (root == null) {
            return 0;
        }

        int left = height(root.left);

        if (left == -1) {
            return -1;
        }

        int right = height(root.right);

        if (right == -1) {
            return -1;
        }

        if (Math.abs(left - right) > 1) {
            return -1;
        }

        return 1 + Math.max(left, right);
    }
}
```

逐段理解代码

Part 1 — Base Case

```
if (root == null) {
    return 0;
}
```

Empty subtree 的 height 是 0，同时也符合 Balanced 的要求。

Part 2 — 检查 Left Subtree

```
int left = height(root.left);

if (left == -1) {
    return -1;
}
```

先让 left subtree 检查自己。

如果它 return `-1`，说明它内部已经存在某个 Unbalanced node。

那么当前 subtree 也必然是 Unbalanced。

直接 return `-1`，连 right subtree 都不需要访问。

Part 3 — 检查 Right Subtree

```
int right = height(root.right);

if (right == -1) {
    return -1;
}
```

同样的道理，如果 right subtree 已经是 Unbalanced，就直接向上一层传递 `-1`。

Part 4 — 检查当前 Node

```
if (Math.abs(left - right) > 1) {
    return -1;
}
```

能够执行到这里，说明：

- Left subtree 是 Balanced。
- Right subtree 是 Balanced。

但是这两个 subtree 的 height 差距仍然可能超过 1。

所以还需要检查当前 node 本身。

Part 5 — Return Height

```
return 1 + Math.max(left, right);
```

如果能够执行到这里，说明当前 subtree 已经通过了所有检查。

因此正常计算 height，交给 parent node 使用。

Part 6 — 最终判断

```
return height(root) != -1;
```

例如：

```
height(root) = 3
```

代表整棵 Binary Tree 是 Balanced，并且 height 是 3。

```
3 != -1  // true
```

如果：

```
height(root) = -1
```

代表整棵 Binary Tree 是 Unbalanced。

```
-1 != -1  // false
```

为什么需要将 -1 一直往上传递？

我们再看刚才那个容易犯错的例子。

```
             1
           /   \
          2     3
         /     / \
        4     6   7
       /
      5
```

从最下面开始计算。

**Node 5**

```
left = 0;
right = 0;

return 1;
```

**Node 4**

```
left = 1;
right = 0;

return 2;
```

**Node 2**

```
left = 2;
right = 0;
```

发现：

```
Math.abs(2 - 0) > 1
```

所以：

```
return -1;
```

**Node 1**

```
int left = height(root.left);
```

接收到：

```
left = -1;
```

于是：

```
if (left == -1) {
    return -1;
}
```

直接结束。

整个过程如下：

```
              1  → return -1
            /   \
           2     3  ← 不需要访问
          /     / \
         4     6   7
        /
       5

       5 → return 1
       4 → return 2
       2 → return -1
       1 → return -1
```

这个过程叫做 **Early Termination**。

一旦确定最终答案，就可以跳过剩余不必要的计算。

Time & Space Complexity

Time Complexity — O(n)

每一个 node 最多只会被访问一次。

每次访问只需要进行简单的计算。

```
Math.abs(left - right);
Math.max(left, right);
```

这些操作都是 O(1)。

因此，Worst Case：

\[ O(n) \]

Space Complexity — O(h)

虽然我们没有使用额外的 Array 或 HashMap，但是 recursion 需要使用 Call Stack。

其中 `h` 是 Binary Tree 的 height。

| Tree Structure       | Space Complexity |
| -------------------- | ---------------- |
| Balanced Binary Tree | O(log n)         |
| Skewed Binary Tree   | O(n)             |

Worst Case 是 O(n)。

将这三道 LeetCode 串联起来

我觉得这是你目前最值得掌握的部分。

你最近做的这三道 Binary Tree 题目，其实都建立在同一个思路上。

| LeetCode                     | 获得左右 Height 后做什么？ |
| ---------------------------- | -------------------------- |
| 104. Maximum Depth           | 计算当前 height            |
| 543. Diameter of Binary Tree | 更新最大 diameter          |
| 110. Balanced Binary Tree    | 检查 height 差距           |

— Maximum Depth

```
int left = dfs(root.left);
int right = dfs(root.right);

return 1 + Math.max(left, right);
```

— Diameter of Binary Tree

```
int left = dfs(root.left);
int right = dfs(root.right);

diameter = Math.max(diameter, left + right);

return 1 + Math.max(left, right);
```

— Balanced Binary Tree

```
int left = dfs(root.left);
int right = dfs(root.right);

if (Math.abs(left - right) > 1) {
    balanced = false;
}

return 1 + Math.max(left, right);
```

有没有发现它们的结构几乎一模一样？

这就是你可以逐渐建立起来的 **Postorder DFS Pattern**。

```
private int dfs(TreeNode root) {
    if (root == null) {
        return 0;
    }

    // 1. 获取 Left Subtree 的信息
    int left = dfs(root.left);

    // 2. 获取 Right Subtree 的信息
    int right = dfs(root.right);

    // 3. 利用左右信息，解决当前 node 的问题
    // 根据题目要求编写

    // 4. 将 Parent Node 需要的信息返回
    return 1 + Math.max(left, right);
}
```

以后遇到新的 Binary Tree 题目时，可以先问自己三个问题：

1. **当前 node 需要从左右 child 获得什么信息？**
2. **获得这些信息之后，当前 node 需要做什么计算或判断？**
3. **当前 node 需要 return 什么信息给 parent node？**

当你能够回答这三个问题，很多 Bottom-Up Recursion 的题目就会自然地推导出来。

---

## 42. Same Tree

### 42.1 Question

**LeetCode 100**

题目给你两个 Binary Tree 的 root，分别是 `p` 和 `q`。

你需要判断这两个 Binary Tree 是否完全相同。

所谓的 **Same Tree**，必须同时满足两个条件：

- **Structure**：两个 Tree 的结构完全相同。
- **Value**：每个对应位置的 Node 的值完全相同。

只要其中一个条件不满足，就返回 `false`。

Example 1

```
       p                 q

       1                 1
      / \               / \
     2   3             2   3
Input:  p = [1,2,3], q = [1,2,3]
Output: true
```

结构相同，每个对应位置的 Node 的值也相同。

Example 2

```
       p                 q

       1                 1
      /                   \
     2                     2
Input:  p = [1,2], q = [1,null,2]
Output: false
```

虽然两个 Tree 都拥有 `1` 和 `2`，但是：

- `p` 的 `2` 是 Left Child。
- `q` 的 `2` 是 Right Child。

结构不同，因此返回 `false`。

Example 3

```
       p                 q

       1                 1
      / \               / \
     2   1             1   2
Input:  p = [1,2,1], q = [1,1,2]
Output: false
```

虽然结构相同，但是对应位置的 Node 的值不同，因此返回 `false`。

### 42.2 Idea

如何想到解决方法？

先不要考虑代码，想象一下如果让你自己用眼睛判断两个 Tree 是否相同，你会怎么做？

假设我们有以下两个 Tree。

```
         p                     q

         1                     1
       /   \                 /   \
      2     3               2     3
     / \   /               / \   /
    4   5 6               4   5 6
```

Step 1：比较 Root

```
        [1]                   [1]
       /   \                 /   \
      2     3               2     3
     / \   /               / \   /
    4   5 6               4   5 6
```

两个 Root 的值都是 `1`。

但是我们现在可以直接返回 `true` 吗？

还不行，因为下面的 Node 可能不同。

Step 2：比较 Left Subtree

我们暂时忽略其他部分，只关注两个 Left Subtree。

```
        2                     2
       / \                   / \
      4   5                 4   5
```

判断这两个 Left Subtree 是否相同。

Step 3：比较 Right Subtree

```
        3                     3
       /                     /
      6                     6
```

判断这两个 Right Subtree 是否相同。

如果这三个条件全部成立，那么整个 Tree 就一定相同。

```
Root Value 相同
       AND
Left Subtree 相同
       AND
Right Subtree 相同
```

现在你有没有发现一个很有意思的地方？

原本的问题是：

> 如何判断两个 Tree 是否相同？

当我们检查 Left Subtree 的时候，遇到的问题是：

> 如何判断两个比较小的 Tree 是否相同？

检查 Right Subtree 的时候也是一样。

**我们不断地遇到相同的问题，只是每次处理的 Tree 越来越小。**

这就是为什么这道题非常适合使用 **Recursion**。

设计 Recursive Function

我们先定义一个 function。

```
public boolean isSameTree(TreeNode p, TreeNode q)
```

这个 function 的职责非常简单：

> 判断以 `p` 和 `q` 为 Root 的两个 Tree 是否完全相同。

既然这个 function 可以判断两个 Tree 是否相同，那么我们自然也可以使用它判断两个 Left Subtree 是否相同。

```
isSameTree(p.left, q.left)
```

以及两个 Right Subtree 是否相同。

```
isSameTree(p.right, q.right)
```

因此，我们可以先写出核心逻辑。

```
return p.val == q.val
    && isSameTree(p.left, q.left)
    && isSameTree(p.right, q.right);
```

这个逻辑其实非常自然。

但是现在还存在一个问题。

当我们一直往下走，最终遇到 `null` 时，应该怎么办？

这就是我们需要设计的 **Base Case**。

Base Case

在比较两个 Node 时，总共会遇到四种情况。

Case 1：两个 Node 都是 null

```
       p             q

      null          null
```

假设我们比较以下两个 Leaf Node。

```
       4             4
      / \           / \
   null null     null null
```

当我们继续比较它们的 Left Child 时，两边都是 `null`。

这意味着两个 Tree 在这个位置都没有 Node，结构一致。

因此返回 `true`。

```
if (p == null && q == null) {
    return true;
}
```

这里可能有点反直觉。

为什么什么都没有，反而返回 `true`？

因为这个 function 的职责是判断两边是否相同。两个空 Tree 当然也是相同的。

Case 2：只有其中一个 Node 是 null

```
       p             q

       2            null
```

或者：

```
       p             q

      null           2
```

一边有 Node，另一边没有 Node。

这代表两个 Tree 的结构不同。

```
if (p == null || q == null) {
    return false;
}
```

你可能会问，为什么这里可以直接使用 `||`？如果两个都是 `null`，这个条件不也成立吗？

因为前面的 `if` 已经处理了两个都是 `null` 的情况，并且执行了 `return true`。

所以能够执行到这里时，最多只有一个是 `null`。

Case 3：两个 Node 都存在，但是 Value 不同

```
       p             q

       2             5
```

既然当前 Node 的值已经不同，就没有必要继续检查下面的 Subtree 了。

```
if (p.val != q.val) {
    return false;
}
```

Case 4：两个 Node 都存在，而且 Value 相同

```
       p             q

       2             2
      / \           / \
     ?   ?         ?   ?
```

当前 Node 没有问题，但是我们还不知道下面的结构和值是否相同。

所以继续进行 Recursion。

```
return isSameTree(p.left, q.left)
    && isSameTree(p.right, q.right);
```

总结这四种情况

| p      | q            | Result    | 原因                 |
| ------ | ------------ | --------- | -------------------- |
| `null` | `null`       | `true`    | 两边都为空           |
| `null` | Node         | `false`   | 结构不同             |
| Node   | `null`       | `false`   | 结构不同             |
| Node   | Node，值不同 | `false`   | Value 不同           |
| Node   | Node，值相同 | Recursion | 继续检查左右 Subtree |

### 42.3 Solution

Java — Recursive DFS

```
class Solution {
    public boolean isSameTree(TreeNode p, TreeNode q) {

        if (p == null && q == null) {
            return true;
        }

        if (p == null || q == null) {
            return false;
        }

        if (p.val != q.val) {
            return false;
        }

        return isSameTree(p.left, q.left)
            && isSameTree(p.right, q.right);
    }
}
```

整个 Algorithm 属于 **Depth-First Search（DFS）**，我们同时遍历两个 Tree，并比较对应位置的 Node。

Dry Run — 相同的 Tree

我们使用题目的 Example 1，看看 Recursion 到底是如何执行的。

```
       p                 q

       1                 1
      / \               / \
     2   3             2   3
```

为了方便阅读，下面使用 `isSameTree(1, 1)` 来表示传入两个值为 `1` 的 TreeNode。

Step 1：isSameTree(1, 1)

```
      [1]               [1]
      / \               / \
     2   3             2   3
```

- 两个 Node 都存在。
- 两个 Value 相同。

因此执行：

```
return isSameTree(2, 2) && isSameTree(3, 3);
```

Java 会先执行左边的 function call。

Step 2：isSameTree(2, 2)

```
       1                 1
      / \               / \
    [2]  3            [2]  3
```

两个 Value 相同，继续往下检查。

```
return isSameTree(null, null)
    && isSameTree(null, null);
```

Step 3：检查 Node 2 的 Children

```
        2                    2
       / \                  / \
    null null            null null
```

两次 function call 都会触发第一个 Base Case。

```
isSameTree(null, null) → true
isSameTree(null, null) → true
```

所以：

```
isSameTree(2, 2)
= true && true
= true
```

现在我们已经确认整个 Left Subtree 相同了。

回到 Root 的 function call。

```
return true && isSameTree(3, 3);
```

Step 4：isSameTree(3, 3)

```
       1                 1
      / \               / \
     2  [3]            2  [3]
```

同样的过程。

```
isSameTree(3, 3)
= isSameTree(null, null) && isSameTree(null, null)
= true && true
= true
```

Step 5：回到 Root

现在两个 Subtree 的结果都已经得到了。

```
isSameTree(1, 1)
= isSameTree(2, 2) && isSameTree(3, 3)
= true && true
= true
```

最终返回 `true`。

完整 Recursion Tree

```
                  isSameTree(1,1)
                         true
                       /      \
                      /        \
          isSameTree(2,2)    isSameTree(3,3)
                true               true
               /    \             /    \
             T       T           T      T
           null     null       null    null
```

这里每一个 `T` 都代表 `isSameTree(null, null)` 返回的 `true`。

你可以观察到，Recursion 在往下走的时候不断地拆分问题，在返回的时候不断地组合结果。

Dry Run — 不同的 Tree

这次我们稍微修改其中一个 Node。

```
         p                     q

         1                     1
       /   \                 /   \
      2     3               2     3
     / \                   / \
    4   5                 4   8
```

执行过程如下。

Step 1：比较 1 和 1

```
isSameTree(1, 1)
= isSameTree(2, 2) && isSameTree(3, 3)
```

Step 2：比较 2 和 2

```
isSameTree(2, 2)
= isSameTree(4, 4) && isSameTree(5, 8)
```

Step 3：比较 4 和 4

两个都是 Leaf Node，而且值相同。

```
isSameTree(4, 4)
= true && true
= true
```

Step 4：比较 5 和 8

```
         1                     1
       /   \                 /   \
      2     3               2     3
     / \                   / \
    4  [5]                4  [8]
```

触发以下条件：

```
if (p.val != q.val) {
    return false;
}
```

因此：

```
isSameTree(5, 8) = false
```

Step 5：结果逐层返回

```
isSameTree(2, 2)
= true && false
= false
```

然后回到 Root。

```
isSameTree(1, 1)
= false && isSameTree(3, 3)
= false
```

注意，**这里甚至不会执行 `isSameTree(3, 3)`。**

这是因为 Java 的 `&&` 具有 **Short-Circuit Evaluation** 的特性。

```
false && anything
```

无论右边的结果是什么，最终结果一定是 `false`，所以 Java 会直接跳过右边的执行。

```
                  isSameTree(1,1)
                        false
                       /     \
                      /       \
          isSameTree(2,2)    isSameTree(3,3)
                false          Not executed
               /     \
              /       \
   isSameTree(4,4)  isSameTree(5,8)
         true             false
```

这也意味着，只要发现任何一个位置不同，我们就可以停止剩余的比较。

Time Complexity & Space Complexity

Time Complexity — O(n)

假设两个 Tree 完全相同，并且各有 `n` 个 Node。

我们需要检查每一个对应位置的 Node，才能确定它们完全相同。

每次比较只需要 `O(1)`。

因此 Worst Case：

\[ O(n) \]

如果一开始 Root 的值就不同，那么 Best Case 就是 `O(1)`。

Space Complexity — O(h)

虽然我们没有创建额外的 Array、HashMap 或 Stack，但是 Recursion 本身会使用 Call Stack。

`h` 代表 Tree 的高度。

**Balanced Binary Tree**

```
          1
        /   \
       2     3
      / \   / \
     4   5 6   7
```

Call Stack 的最大深度与 Tree 的高度成正比。

\[ O(\log n) \]

**Skewed Binary Tree**

```
       1
        \
         2
          \
           3
            \
             4
              \
               5
```

最坏情况下，所有 Node 都排列在同一条路径上。

\[ O(n) \]

这道题真正值得掌握的地方

你之前已经学习过 Maximum Depth、Diameter of Binary Tree 和 Balanced Binary Tree。

其实这几道题背后都有非常相似的 Recursive Thinking。

| 题目                         | Recursive Function 的职责                   |
| ---------------------------- | ------------------------------------------- |
| 104. Maximum Depth           | 返回当前 Tree 的最大深度                    |
| 543. Diameter of Binary Tree | 返回当前 Tree 的高度，同时更新最大 Diameter |
| 110. Balanced Binary Tree    | 返回当前 Tree 的高度，失衡时返回 `-1`       |
| 100. Same Tree               | 返回当前两个 Tree 是否相同                  |

以前的题目，我们通常一次处理一个 Tree。

```
dfs(root.left);
dfs(root.right);
```

这道题则是同时处理两个 Tree。

```
isSameTree(p.left, q.left);
isSameTree(p.right, q.right);
```

但 Recursion 的思考方式依然一样。

**当你设计 Recursive Function 时，先明确这个 function 承诺返回什么，然后假设它已经能够正确解决更小的问题，再思考如何利用这些结果解决当前的问题。**

在这道题中，只要你相信：

```
isSameTree(p.left, q.left)
```

能够告诉你两个 Left Subtree 是否相同，以及：

```
isSameTree(p.right, q.right)
```

能够告诉你两个 Right Subtree 是否相同。

那么在当前这一层，你需要做的事情就非常简单了：

```
return p.val == q.val
    && isSameTree(p.left, q.left)
    && isSameTree(p.right, q.right);
```

再加上处理 `null` 的 Base Case，整道题就解决了。
