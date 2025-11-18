# Second Largest Unique Number

def secondlargest(nums):
    # remove duplicates
    nums = list(set(nums))

    # if fewer than 2 unique values, return -1
    if len(nums) < 2:
        return -1

    # sort ascending
    nums.sort()

    # return second largest
    return nums[-2]


# Sample test
if __name__ == "__main__":
    


    nums = [3, 5, 2, 5, 6, 6, 1]
    res = secondlargest(nums)
    print(res)
    print(secondlargest([7, 7, 7]))

    #if need user input
    #user_input = input("Enter numbers separated by spaces: ")
    #nums = list(map(int, user_input.split()))
    #print(secondlargest(nums))   nums = [3, 5, 2, 5, 6, 6, 1]    res = secondlargest(nums)    print(res)
