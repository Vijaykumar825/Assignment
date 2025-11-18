# Second Largest Unique Number — Python Solution

## 📌 Problem

Given an array of integers, return the second largest unique number.  
If it does not exist, return -1.

---

## 📥 Sample Input

[3, 5, 2, 5, 6, 6, 1]

## 📤 Sample Output

5

---

## 📥 Another Input

[7, 7, 7]

## 📤 Output

-1

---

## 🧠 Approach

This solution removes duplicates using a set, sorts the unique values,  
and returns the second largest element.

Steps:

1. Convert list → set → list to remove duplicates
2. If unique count < 2, return -1
3. Sort the list
4. Return the element at index `-2` (second largest)

### ⏱ Time Complexity

O(n log n) due to sorting.

### 💾 Space Complexity

O(n)

---

## 🧾 Python Code

```python
def secondlargest(nums):
    nums = list(set(nums))

    if len(nums) < 2:
        return -1

    nums.sort()
    return nums[-2]

nums = [6, 7, 7, 1, 2, 5]
print(secondlargest(nums))
```
