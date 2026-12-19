// Generated from the 13 notebook PDFs by tools/import_dsa.py.
const dsaTopics = [
  {
    "id": "arrays",
    "title": "Arrays and Strings",
    "source": "dsa-sources/01-arrays.pdf",
    "problems": [
      {
        "title": "Reverse an array",
        "page": 1,
        "id": "arrays-1",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n    def reverseArray(self, arr):\n        # code here\n        start = 0\n        end = len(arr) -1\n\n        while start <= end:\n            arr[start], arr[end] = arr[end], arr[start]\n            start += 1\n            end -= 1"
          ]
        ],
        "starter": "class Solution:\n    def reverseArray(self, arr):\n        raise NotImplementedError\n"
      },
      {
        "title": "Two Sum",
        "page": 1,
        "id": "arrays-2",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution(object):\n    def twoSum(self, nums, target):\n        mapper = {}\n\n        for i in range(0, len(nums)):\n            rem = target - nums[i]\n            if rem in mapper:\n                return mapper[rem], i\n\n            mapper[nums[i]] = i\n\n        return -1, -1"
          ]
        ],
        "starter": "class Solution:\n    def twoSum(self, nums, target):\n        raise NotImplementedError\n"
      },
      {
        "title": "Sort 0 1 2",
        "page": 1,
        "id": "arrays-3",
        "description": [
          "You have been given an integer array/list(ARR) of size 'N'. It only contains 0s, 1s and\n2s. Write a solution to sort this array/list.",
          "Note : Try to solve the problem in 'Single Scan'. ' Single Scan' refers to iterating over\nthe\narray/list just once or to put it in other words, you will be visiting each element in the\narray/list just once."
        ],
        "reference": [
          [
            "code",
            "def sort012(arr, n):\n    count = [0, 0, 0]\n\n    for i in arr:\n        count[i] += 1\n\n    index = 0\n\n    for i in range(3):\n        while count[i] > 0:\n            arr[index] = i\n            count[i] -= 1\n## Dutch National Flag Algorithm\ndef sort012(arr, n):\n    low = 0\n    mid = 0\n    high = n - 1\n\n    while mid <= high:\n        if arr[mid] == 0:\n            arr[low], arr[mid] = arr[mid], arr[low]\n            low += 1\n            mid += 1\n        elif arr[mid] == 1:\n            mid += 1\n        else:  # arr[mid] == 2\n            arr[mid], arr[high] = arr[high], arr[mid]\n            high -= 1"
          ]
        ],
        "starter": "def sort012(arr, n):\n    raise NotImplementedError\n"
      },
      {
        "title": "Find Unique",
        "page": 2,
        "id": "arrays-4",
        "description": [
          "You have been given an integer array/list(ARR) of size N. Where N is equal to [2M +\n1].",
          "Now, in the given array/list, 'M' numbers are present twice and one number is present\nonly once.\nYou need to find and return that number which is unique in the array/list.",
          "Note: Unique element is always present in the array/list according to the given\ncondition."
        ],
        "reference": [
          [
            "code",
            "def findUnique(arr, n):\n    ans = 0\n\n    for i in arr:\n        ans = ans ^ i\n\n    return ans"
          ]
        ],
        "starter": "def findUnique(arr, n):\n    raise NotImplementedError\n"
      },
      {
        "title": "Longest Consecutive Sequence",
        "page": 2,
        "id": "arrays-5",
        "description": [
          "Given an unsorted array of integers nums, return the length of the longest\nconsecutive elements sequence.",
          "Input: nums = [100,4,200,1,3,2]\nOutput: 4",
          "Explanation: The longest consecutive elements sequence is [1, 2, 3, 4]. Therefore its\nlength is 4."
        ],
        "reference": [
          [
            "code",
            "def longestConsecutive(nums):\n    nums_set = set(nums)\n    longest = 0\n    for num in nums_set:\n\n        # Start of a sequence\n        if num - 1 not in nums_set:\n\n            length = 1\n            current = num\n\n            while current + 1 in nums_set:\n                current += 1\n                length += 1\n\n            longest = max(longest, length)\n\n    return longest"
          ]
        ],
        "starter": "def longestConsecutive(nums):\n    raise NotImplementedError\n"
      },
      {
        "title": "Majority Element",
        "page": 3,
        "id": "arrays-6",
        "description": [
          "Given an array nums of size n, return the majority element.",
          "The majority element is the element that appears more than n / 2 times. You may"
        ],
        "reference": [
          [
            "code",
            "                                                  ⌊   ⌋"
          ],
          [
            "text",
            "assume that the majority element always exists in the array."
          ],
          [
            "code",
            "# Boyer-Moore Voting algo\n\ndef majorityElement(nums):\n    candidate = None\n    count = 0\n\n    for num in nums:\n        if count == 0:\n            candidate = num\n\n        if num == candidate:\n            count += 1\n        else:\n            count -= 1\n\n    return candidate"
          ]
        ],
        "starter": "def majorityElement(nums):\n    raise NotImplementedError\n"
      },
      {
        "title": "Missing Number",
        "page": 3,
        "id": "arrays-7",
        "description": [
          "Given an array nums containing n distinct numbers in the range [0, n], return the only\nnumber in the range that is missing from the array."
        ],
        "reference": [
          [
            "code",
            "# XOR all numbers from 0 to n and all elements in the array.\n# Duplicates cancel out, leaving the missing number.\n\ndef missingNumber(nums):\n    n = len(nums)\n    xor = n\n\n    for i in range(n):\n        xor ^= i\n        xor ^= nums[i]\n    return xor"
          ]
        ],
        "starter": "def missingNumber(nums):\n    raise NotImplementedError\n"
      },
      {
        "title": "Product of Array Except Self",
        "page": 4,
        "id": "arrays-8",
        "description": [
          "Given an integer array nums, return an array answer such that answer[i] is equal to\nthe product of all the elements of nums except nums[i]."
        ],
        "reference": [
          [
            "code",
            "def productExceptSelf(nums):\n    n = len(nums)\n    answer = [1] * n\n\n    # Prefix products\n    prefix = 1\n    for i in range(n):\n        answer[i] = prefix\n        prefix *= nums[i]\n\n    # Suffix products\n    suffix = 1\n    for i in range(n - 1, -1, -1):\n        answer[i] *= suffix\n        suffix *= nums[i]\n\n    return answer"
          ]
        ],
        "starter": "def productExceptSelf(nums):\n    raise NotImplementedError\n"
      },
      {
        "title": "Merge Intervals",
        "page": 4,
        "id": "arrays-9",
        "description": [
          "Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping\nintervals, and return an array of the non-overlapping intervals that cover all the\nintervals in the input.",
          "Input: intervals = [[1,3],[2,6],[8,10],[15,18]]\nOutput: [[1,6],[8,10],[15,18]]\nExplanation: Since intervals [1,3] and [2,6] overlap, merge them into [1,6]."
        ],
        "reference": [
          [
            "code",
            "class Solution(object):\n    def merge(self, intervals):\n        intervals.sort(key=lambda x: x[0])\n\n        merged = [intervals[0]]\n\n        for start, end in intervals[1:]:\n            last_end = merged[-1][1]\n\n            if start <= last_end:\n                merged[-1][1] = max(last_end, end)\n            else:\n                merged.append([start, end])\n\n        return merged"
          ]
        ],
        "starter": "class Solution:\n    def merge(self, intervals):\n        raise NotImplementedError\n"
      },
      {
        "title": "Insert Interval",
        "page": 4,
        "id": "arrays-10",
        "description": [
          "[starti, endi] represent the start and the end of the ith interval and intervals is sorted\nin ascending order by starti. You are also given an interval newInterval = [start, end]\nthat represents the start and end of another interval.",
          "Insert newInterval into intervals such that intervals is still sorted in ascending order\nby starti and intervals still does not have any overlapping intervals (merge\noverlapping intervals if necessary).",
          "Return intervals after the insertion. Note that you don't need to modify intervals in-\nplace. You can make a new array and return it.",
          "Input: intervals = [[1,3],[6,9]], newInterval = [2,5]\nOutput: [[1,5],[6,9]]"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def insert(self, intervals, newInterval):\n        result = []\n\n        for interval in intervals:\n\n            # Current interval is before newInterval\n            if interval[1] < newInterval[0]:\n                result.append(interval)\n\n            # Current interval is after newInterval\n            elif interval[0] > newInterval[1]:\n                result.append(newInterval)\n                newInterval = interval\n\n            # Overlapping intervals\n            else:\n                newInterval[0] = min(newInterval[0], interval[0])\n                newInterval[1] = max(newInterval[1], interval[1])\n\n        result.append(newInterval)\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def insert(self, intervals, newInterval):\n        raise NotImplementedError\n"
      },
      {
        "title": "Non-overlapping Intervals",
        "page": 5,
        "id": "arrays-11",
        "description": [
          "Given an array of intervals intervals where intervals[i] = [starti, endi], return the\nminimum number of intervals you need to remove to make the rest of the intervals\nnon-overlapping.",
          "Note that intervals which only touch at a point are non-overlapping. For example, [1,\n2] and [2, 3] are non-overlapping.",
          "Input: intervals = [[1,2],[2,3],[3,4],[1,3]] Output: 1 Explanation: [1,3] can be removed\nand the rest of the intervals are non-overlapping."
        ],
        "reference": [
          [
            "code",
            "\"\"\"\nThis is a greedy interval scheduling problem.\nBecause keeping the interval that ends earlier leaves\nmore room for future intervals.\n\"\"\"\nclass Solution:\n    def eraseOverlapIntervals(self, intervals):\n        intervals.sort()\n\n        count = 0\n        prev_end = intervals[0][1]\n\n        for start, end in intervals[1:]:\n\n            if start < prev_end:\n                count += 1\n\n                # Keep interval with smaller end\n                prev_end = min(prev_end, end)\n\n            else:\n                prev_end = end\n\n        return count\n\"\"\"\nMany interviewers prefer sorting by end time.\nWhy sort by end?\n\nThis becomes identical to the classic Activity Selection / Meeting Schedu\n\nKeep interval that finishes earliest.\nMaximize intervals kept.\nAnswer = Total Intervals − Kept Intervals.\n\"\"\"\n\nclass Solution:\n    def eraseOverlapIntervals(self, intervals):\n        intervals.sort(key=lambda x: x[1])\n\n        end = intervals[0][1]\n        remove = 0\n\n        for start, finish in intervals[1:]:\n\n            if start < end:\n                remove += 1\n            else:\n                end = finish\n\n        return remove"
          ]
        ],
        "starter": "class Solution:\n    def eraseOverlapIntervals(self, intervals):\n        raise NotImplementedError\n"
      },
      {
        "title": "Meeting Rooms I",
        "page": 6,
        "id": "arrays-12",
        "description": [
          "Given an array of meeting intervals [[start, end]], determine if a person can attend all\nmeetings."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def canAttendMeetings(self, intervals):\n        for i in range(1, len(intervals)):\n            if intervals[i][0] < intervals[i - 1][1]:\n                return False\n\n        return True"
          ]
        ],
        "starter": "class Solution:\n    def canAttendMeetings(self, intervals):\n        raise NotImplementedError\n"
      },
      {
        "title": "Meeting Rooms II",
        "page": 7,
        "id": "arrays-13",
        "description": [
          "Given meeting intervals [[start, end]], find the minimum number of conference rooms\nrequired.",
          "Input: [[0,30],[5,10],[15,20]]\nOutput: 2"
        ],
        "reference": [
          [
            "code",
            "\"\"\"\n1. Sort meetings by start time.\n2. Use a min heap to track the earliest ending meeting.\n3. For each meeting:\n  - If the earliest room is free (start >= heap[0]), reuse it.\n  - Otherwise, allocate a new room.\n4. Heap size = number of rooms currently in use.\n5. Maximum heap size = answer.\n\n\"\"\"\nimport heapq\n\nclass Solution:\n    def minMeetingRooms(self, intervals):\n        if not intervals:\n            return 0\n\n        intervals.sort(key=lambda x: x[0])\n\n        rooms = [intervals[0][1]]\n\n        for start, end in intervals[1:]:\n\n            if start >= rooms[0]:\n                heapq.heappop(rooms)\n\n            heapq.heappush(rooms, end)\n\n        return len(rooms)"
          ]
        ],
        "starter": "class Solution:\n    def minMeetingRooms(self, intervals):\n        raise NotImplementedError\n"
      },
      {
        "title": "Intersection Of Two Sorted Arrays",
        "page": 7,
        "id": "arrays-14",
        "description": [
          "You are given two arrays 'A' and 'B' of size 'N' and 'M' respectively. Both these arrays\nare sorted in non-decreasing order.\nYou have to find the intersection of these two arrays."
        ],
        "reference": [
          [
            "code",
            "def findArrayIntersection(arr: list, n: int, brr: list, m: int):\n    ans = []\n    i, j = 0, 0\n        if arr[i] == brr[j]:\n            ans.append(arr[i])\n            i += 1\n            j += 1\n        elif arr[i] < brr[j]:\n            i += 1\n        else:\n            j += 1\n\n    return ans"
          ]
        ],
        "starter": "def findArrayIntersection(arr: list, n: int, brr: list, m: int):\n    raise NotImplementedError\n"
      },
      {
        "title": "Pair Sum",
        "page": 8,
        "id": "arrays-15",
        "description": [
          "You are given an integer array 'ARR' of size 'N' and an integer 'S'.\nYour task is to return the list of all pairs of elements such that each sum of elements\nof each pair equals 'S'"
        ],
        "reference": [
          [
            "code",
            "# O(n^2) approach\ndef pairSum(arr, s):\n    res = []\n    n = len(arr)\n\n    for i in range(n):\n        for j in range(i + 1, n):\n            if arr[i] + arr[j] == s:\n                res.append((min(arr[i], arr[j]), max(arr[i], arr[j])))\n    return sorted(res)\n\ndef pairSum(arr, s):\n    from collections import defaultdict\n\n    freq = defaultdict(int)\n    res = []\n\n    for x in arr:\n        rem = s - x\n        if freq[rem] > 0:\n            for _ in range(freq[rem]):\n                res.append((min(x, rem), max(x, rem)))\n        freq[x] += 1\n\n    return sorted(res)"
          ]
        ],
        "starter": "def pairSum(arr, s):\n    raise NotImplementedError\n"
      },
      {
        "title": "First Missing Positive",
        "page": 8,
        "id": "arrays-16",
        "description": [
          "Given an unsorted integer array, find the smallest missing positive integer."
        ],
        "reference": [
          [
            "code",
            "# Cyclic Sort\n\nclass Solution:\n    def firstMissingPositive(self, nums):\n        n = len(nums)\n        i = 0\n\n        while i < n:\n            if (1 <= nums[i] <= n and nums[i] != nums[correct]):\n                nums[i], nums[correct] = nums[correct], nums[i]\n            else:\n                i += 1\n\n        for i in range(n):\n            if nums[i] != i + 1:\n                return i + 1\n\n        return n + 1"
          ]
        ],
        "starter": "class Solution:\n    def firstMissingPositive(self, nums):\n        raise NotImplementedError\n"
      },
      {
        "title": "3 Sum",
        "page": 9,
        "id": "arrays-17",
        "description": [],
        "reference": [
          [
            "code",
            "def threeSum(arr, K):\n    arr.sort()\n    n = len(arr)\n    res = []\n\n    for i in range(n - 2):\n\n        # Skip duplicate fixed elements\n        if i > 0 and arr[i] == arr[i - 1]:\n            continue\n\n        left = i + 1\n        right = n - 1\n\n        while left < right:\n            total = arr[i] + arr[left] + arr[right]\n\n            if total == K:\n                res.append([arr[i], arr[left], arr[right]])\n\n                left += 1\n                right -= 1\n\n                # Skip duplicates for left & right\n                while left < right and arr[left] == arr[left - 1]:\n                    left += 1\n                while left < right and arr[right] == arr[right + 1]:\n                    right -= 1\n\n            elif total < K:\n                left += 1\n            else:\n                right -= 1\n\n    return res"
          ]
        ],
        "starter": "def threeSum(arr, K):\n    raise NotImplementedError\n"
      },
      {
        "title": "Unique Number of Occurrences",
        "page": 9,
        "id": "arrays-18",
        "description": [
          "Given an array of integers arr, return true if the number of occurrences of each value\nin the array is unique or false otherwise."
        ],
        "reference": [
          [
            "code",
            "def uniqueOccurrences(arr):\n    freq = {}\n\n    for x in arr:\n        freq[x] = freq.get(x, 0) + 1\n\n    counts = freq.values()\n    return len(counts) == len(set(counts))"
          ]
        ],
        "starter": "def uniqueOccurrences(arr):\n    raise NotImplementedError\n"
      },
      {
        "title": "Find duplicates in an array",
        "page": 10,
        "id": "arrays-19",
        "description": [],
        "reference": [
          [
            "code",
            "def findDuplicates(nums):\n    freq = {}\n    ans = []\n\n    for x in nums:\n        freq[x] = freq.get(x, 0) + 1\n        if freq[x] == 2:\n            ans.append(x)\n\n    return ans\n\ndef findDuplicates(nums):\n    res = []\n\n    for i in range(len(nums)):\n        idx = abs(nums[i]) - 1\n\n        if nums[idx] < 0:\n            res.append(idx + 1)\n        else:\n            nums[idx] = -nums[idx]\n\n    return res"
          ]
        ],
        "starter": "def findDuplicates(nums):\n    raise NotImplementedError\n"
      },
      {
        "title": "Maximum Subarray Sum | Kanade Algorithm",
        "page": 10,
        "id": "arrays-20",
        "description": [
          "Given an integer array nums, find the subarray with the largest sum, and return its\nsum.",
          "Input: nums = [-2,1,-3,4,-1,2,1,-5,4]\nOutput: 6\nExplanation: The subarray [4,-1,2,1] has the largest sum 6."
        ],
        "reference": [
          [
            "code",
            "def maxSubArray(nums):\n    current_sum = nums[0]\n    max_sum = nums[0]\n\n    for i in range(1, len(nums)):\n        current_sum = max(nums[i], current_sum + nums[i])\n        max_sum = max(max_sum, current_sum)\n\n    return max_sum"
          ]
        ],
        "starter": "def maxSubArray(nums):\n    raise NotImplementedError\n"
      },
      {
        "title": "Subarray Sum Equals K",
        "page": 10,
        "id": "arrays-21",
        "description": [
          "subarrays whose sum equals to k.",
          "A subarray is a contiguous non-empty sequence of elements within an array."
        ],
        "reference": [
          [
            "code",
            "\"\"\"\nWhy Sliding Window Doesn't Work. The array can contain negative numbers.\n\nExample:\n\nnums = [1, -1, 1]\nk = 1\n\nWhen negatives exist, expanding the window doesn't always increase\nthe sum, so the sliding-window technique fails.\nKey Insight: Prefix Sum\n\"\"\"\n\ndef subarraySum(nums, k):\n    count = 0\n    prefix_sum = 0\n\n    freq = {0: 1}  # prefix sum -> frequency\n\n    for num in nums:\n        prefix_sum += num\n\n        count += freq.get(prefix_sum - k, 0)\n\n        freq[prefix_sum] = freq.get(prefix_sum, 0) + 1\n\n    return count"
          ]
        ],
        "starter": "def subarraySum(nums, k):\n    raise NotImplementedError\n"
      },
      {
        "title": "Continuous Subarray Sum",
        "page": 11,
        "id": "arrays-22",
        "description": [
          "Given an integer array nums and an integer k, return true if nums has a good\nsubarray or false otherwise.",
          "A good subarray is a subarray where:",
          "its length is at least two, and\nthe sum of the elements of the subarray is a multiple of k.",
          "Note that:",
          "A subarray is a contiguous part of the array.\nAn integer x is a multiple of k if there exists an integer n such that x = n * k. 0 is\nalways a multiple of k."
        ],
        "reference": [
          [
            "code",
            "def checkSubarraySum(nums, k):\n    remainder_index = {0: -1}\n\n    prefix_sum = 0\n\n    for i, num in enumerate(nums):\n        remainder = prefix_sum % k\n\n        if remainder in remainder_index:\n            if i - remainder_index[remainder] >= 2:\n                return True\n        else:\n            # Store earliest occurrence only\n            remainder_index[remainder] = i\n\n    return False"
          ]
        ],
        "starter": "def checkSubarraySum(nums, k):\n    raise NotImplementedError\n"
      },
      {
        "title": "Maximum Product Subarray",
        "page": 12,
        "id": "arrays-23",
        "description": [
          "Given an integer array nums, find a subarray that has the largest product, and return\nthe product.",
          "Note that the product of an array with a single element is the value of that element.",
          "Input: nums = [2,3,-2,4]\nOutput: 6\nExplanation: [2,3] has the largest product 6."
        ],
        "reference": [
          [
            "code",
            "\"\"\"\nUnlike Maximum Sum Subarray (Kadane), this problem\nis tricky because of negative numbers.\nAt each index, we need to track:\n\nmax_prod = maximum product ending here\nmin_prod = minimum product ending here\n\nBecause: negative × negative = positive\n\nA very small (negative) product can suddenly\nbecome the largest positive product\nwhen multiplied by another negative number.\n\"\"\"\ndef maxProduct(nums):\n    max_prod = nums[0]\n    min_prod = nums[0]\n    result = nums[0]\n\n    for num in nums[1:]:\n\n        if num < 0:\n            max_prod, min_prod = min_prod, max_prod\n\n        max_prod = max(num, max_prod * num)\n        min_prod = min(num, min_prod * num)\n\n        result = max(result, max_prod)\n\n    return result"
          ]
        ],
        "starter": "def maxProduct(nums):\n    raise NotImplementedError\n"
      },
      {
        "title": "Maximum Circular Subarray",
        "page": 12,
        "id": "arrays-24",
        "description": [
          "a non-empty subarray of nums.",
          "A circular array means the end of the array connects to the beginning of the array.\nFormally, the next element of nums[i] is nums[(i + 1) % n] and the previous element\nof nums[i] is nums[(i - 1 + n) % n].",
          "A subarray may only include each element of the fixed buffer nums at most once.\nFormally, for a subarray nums[i], nums[i + 1], ..., nums[j], there does not exist i <= k1,\nk2 <= j with k1 % n == k2 % n.",
          "Input: nums = [1,-2,3,-2]\nOutput: 3\nExplanation: Subarray [3] has maximum sum 3."
        ],
        "reference": [
          [
            "code",
            "\"\"\"\nmax circular sum = total sum - minimum subarray sum\n\nImportant Edge Case: When all numbers are negative: [-3, -2, -5]\n\nKadane max: -2 | Min subarray: -10\nThen: total - min_subarray = 0\nwhich is invalid because the subarray must be non-empty.\n\nSo:\nif max_sum < 0:\n    return max_sum\n\"\"\"\n\ndef maxSubarraySumCircular(nums):\n    total = sum(nums)\n\n    max_ending = max_sum = nums[0]\n    min_ending = min_sum = nums[0]\n\n    for num in nums[1:]:\n        max_ending = max(num, max_ending + num)\n        max_sum = max(max_sum, max_ending)\n\n        min_ending = min(num, min_ending + num)\n        min_sum = min(min_sum, min_ending)\n\n    # all negative numbers\n    if max_sum < 0:\n        return max_sum\n\n    return max(max_sum, total - min_sum)"
          ]
        ],
        "starter": "def maxSubarraySumCircular(nums):\n    raise NotImplementedError\n"
      },
      {
        "title": "Remove Duplicates from Sorted Array",
        "page": 13,
        "id": "arrays-25",
        "description": [
          "Given an integer array nums sorted in non-decreasing order, remove the duplicates\nin-place such that\neach unique element appears only once. The relative order of the elements should be\nkept the same.\nreturn the number of unique elements k.",
          "The first k elements of nums should contain the unique numbers in sorted order.\nThe remaining elements beyond index k - 1 can be ignored."
        ],
        "reference": [
          [
            "code",
            "\"\"\"\nTwo Pointers Approach\ni → position where the next unique element should be placed.\nj → scans the array.\n\"\"\"\n\ndef removeDuplicates(nums):\n    if not nums:\n        return 0\n\n    i = 1\n\n    for j in range(1, len(nums)):\n        if nums[j] != nums[j - 1]:\n            nums[i] = nums[j]\n            i += 1\n\n    return i"
          ]
        ],
        "starter": "def removeDuplicates(nums):\n    raise NotImplementedError\n"
      },
      {
        "title": "Contains Duplicate",
        "page": 14,
        "id": "arrays-26",
        "description": [
          "Given an integer array nums, return true if any value appears at least twice in the\narray, and return false if every element is distinct."
        ],
        "reference": [
          [
            "code",
            "def containsDuplicate(nums):\n    seen = set()\n\n    for num in nums:\n        if num in seen:\n            return True\n        seen.add(num)\n\n    return False\n\ndef containsDuplicate(nums):\n    return len(nums) != len(set(nums))"
          ]
        ],
        "starter": "def containsDuplicate(nums):\n    raise NotImplementedError\n"
      },
      {
        "title": "Reverse The Array",
        "page": 14,
        "id": "arrays-27",
        "description": [
          "Given an array/list 'ARR' of integers and a position ‘Mʼ. You have to reverse the array\nafter that position.",
          "Example: We have an array ARR = {1, 2, 3, 4, 5, 6} and M = 3 , considering 0 based\nindexing so the subarray {5, 6}\nwill be reversed and our output array will be {1, 2, 3, 4, 6, 5}."
        ],
        "reference": [
          [
            "code",
            "def reverseArray(arr, m):\n    arr = list(arr)\n    return arr"
          ]
        ],
        "starter": "def reverseArray(arr, m):\n    raise NotImplementedError\n"
      },
      {
        "title": "Merge Sorted Array",
        "page": 15,
        "id": "arrays-28",
        "description": [
          "You are given two integer arrays nums1 and nums2, sorted in non-decreasing order,\nand two integers m and n, representing the number of elements in nums1 and nums2\nrespectively."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def merge(self, nums1, m, nums2, n) -> None:\n        last_index= m + n - 1\n        i = m -1\n        j = n - 1\n        while(j >= 0):\n            if (i >= 0 and nums1[i] > nums2[j]):\n                nums1[last_index] = nums1[i]\n                i = i - 1\n            else:\n                nums1[last_index] = nums2[j]\n                j = j - 1\n            last_index = last_index - 1"
          ]
        ],
        "starter": "class Solution:\n    def merge(self, nums1, m, nums2, n):\n        raise NotImplementedError\n"
      },
      {
        "title": "Move Zeroes",
        "page": 15,
        "id": "arrays-29",
        "description": [
          "Given an integer array nums, move all 0's to the end of it while maintaining the\nrelative order of the non-zero elements. Note that you must do this in-place without\nmaking a copy of the array."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def moveZeroes(self, nums) -> None:\n        index = 0\n        n = len(nums)\n\n        for i in range(0, n):\n            if nums[i] != 0:\n                nums[index] = nums[i]\n                index += 1\n\n        for i in range(index, n):\n            nums[i] = 0"
          ]
        ],
        "starter": "class Solution:\n    def moveZeroes(self, nums):\n        raise NotImplementedError\n"
      },
      {
        "title": "Rotate Array",
        "page": 15,
        "id": "arrays-30",
        "description": [
          "Given an integer array nums, rotate the array to the right by k steps, where k is non-\nnegative."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def rotate(self, nums, k):\n        k = k % len(nums)\n\n        nums.reverse()\n        nums[k:] = nums[k:][::-1]"
          ]
        ],
        "starter": "class Solution:\n    def rotate(self, nums, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Check if Array Is Sorted and Rotated",
        "page": 16,
        "id": "arrays-31",
        "description": [
          "Given an array nums, return true if the array was originally sorted in non-decreasing\norder, then rotated some number of positions (including zero). Otherwise, return\nfalse. There may be duplicates in the original array.",
          "Note: An array A rotated by x positions results in an array B of the same length such\nthat B[i] == A[(i+x) % A.length] for every valid index i.",
          "Example:",
          "Input: nums = [3,4,5,1,2]\nOutput: true\nExplanation: [1,2,3,4,5] is the original sorted array.\nYou can rotate the array by x = 2 positions to begin on the element of value 3:\n[3,4,5,1,2]."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def check(self, nums) -> bool:\n        n = len(nums)\n\n        count = 0\n\n        for i in range(n-1):\n            if nums[i] > nums[i+1]:\n                count += 1\n\n            if count >= 1:\n                return False\n\n        return True"
          ]
        ],
        "starter": "class Solution:\n    def check(self, nums):\n        raise NotImplementedError\n"
      },
      {
        "title": "Sum Of Two Arrays",
        "page": 16,
        "id": "arrays-32",
        "description": [
          "You are given two numbers 'A' and 'B' in the form of two arrays (A[] and B[]) of\nlengths 'N' and 'M' respectively, where each array element represents a digit. You\nneed to find the sum of these two numbers and return this sum in the form of an\narray."
        ],
        "reference": [
          [
            "code",
            "def findArraySum(a, n, b, m):\n    a = a[::-1]\n    b = b[::-1]\n\n    ans = []\n    carry = 0\n    i = 0\n    j = 0\n\n    while i < n or j < m:\n        first = a[i] if i < n else 0\n        sum1 = first + second + carry\n        digit = sum1 % 10\n        carry = sum1 // 10\n        i += 1\n        j += 1\n        ans.append(digit)\n\n    while carry > 0:\n        ans.append(carry % 10)\n        carry = carry // 10\n\n    ans = ans[::-1]\n    return ans"
          ]
        ],
        "starter": "def findArraySum(a, n, b, m):\n    raise NotImplementedError\n"
      },
      {
        "title": "Valid Palindrome",
        "page": 17,
        "id": "arrays-33",
        "description": [],
        "reference": [
          [
            "code",
            "def isPalindrome(s):\n    left, right = 0, len(s) - 1\n\n    while left < right:\n\n        while left < right and not s[left].isalnum():\n            left += 1\n\n        while left < right and not s[right].isalnum():\n            right -= 1\n\n        if s[left].lower() != s[right].lower():\n            return False\n\n        left += 1\n        right -= 1\n\n    return True"
          ]
        ],
        "starter": "def isPalindrome(s):\n    raise NotImplementedError\n"
      },
      {
        "title": "Most Frequent Character",
        "page": 17,
        "id": "arrays-34",
        "description": [
          "Given a string s of lowercase alphabets. The task is to find the maximum occurring\ncharacter in the string s. If more than one character occurs the maximum number of\ntimes then print the lexicographically smaller character."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def getMaxOccurringChar(self, s):\n        count = [0] * 26\n\n        for i in s:\n            count[ord(i) - ord(\"a\")] += 1\n\n        maxi = 0\n        ans = 0\n\n        for i in range(26):\n            if count[i] > maxi:\n                ans = i\n                maxi = count[i]\n        return chr(ord('a') + ans)"
          ]
        ],
        "starter": "class Solution:\n    def getMaxOccurringChar(self, s):\n        raise NotImplementedError\n"
      },
      {
        "title": "Top K Frequent Elements",
        "page": 18,
        "id": "arrays-35",
        "description": [
          "Given an integer array nums and an integer k, return the k most frequent elements.\nYou may return the answer in any order."
        ],
        "reference": [
          [
            "code",
            "\"\"\"Optimal: Bucket Sort\n\nSince an element can appear at most n times, frequencies range from 1 to\n\nAlgorithm\n1. Count frequencies.\n2. Create buckets where bucket[i] contains numbers appearing i times.\n3. Traverse buckets from highest frequency to lowest.\n4. Collect first k elements.\"\"\"\n\nfrom collections import defaultdict\n\ndef topKFrequent(nums, k):\n    freq = {}\n\n    # Count frequencies\n    for num in nums:\n        freq[num] = freq.get(num, 0) + 1\n\n    # bucket[i] = numbers with frequency i\n    bucket = [[] for _ in range(len(nums) + 1)]\n\n    for num, count in freq.items():\n        bucket[count].append(num)\n\n    result = []\n\n    for i in range(len(bucket) - 1, 0, -1):\n        for num in bucket[i]:\n            result.append(num)\n\n            if len(result) == k:\n                return result"
          ]
        ],
        "starter": "def topKFrequent(nums, k):\n    raise NotImplementedError\n"
      },
      {
        "title": "Container With Most Water",
        "page": 18,
        "id": "arrays-36",
        "description": [
          "You are given an integer array height of length n. There are n vertical lines drawn\nsuch that the two endpoints of the ith line are (i, 0) and (i, height[i]).",
          "Find two lines that together with the x-axis form a container, such that the container\ncontains the most water.",
          "Return the maximum amount of water a container can store."
        ],
        "reference": [
          [
            "code",
            "# Two Pointers\n\ndef maxArea(height):\n    left = 0\n    max_area = 0\n\n    while left < right:\n        width = right - left\n        h = min(height[left], height[right])\n\n        max_area = max(max_area, width * h)\n\n        if height[left] < height[right]:\n            left += 1\n        else:\n            right -= 1\n\n    return max_area"
          ]
        ],
        "starter": "def maxArea(height):\n    raise NotImplementedError\n"
      },
      {
        "title": "Remove All Occurrences of a Substring",
        "page": 19,
        "id": "arrays-37",
        "description": [
          "Given two strings s and part, perform the following operation on s until all\noccurrences of the substring part are removed:",
          "Find the leftmost occurrence of the substring part and remove it from s. Return s\nafter removing all occurrences of part.",
          "Example 1: Input: s = \"daabcbaabcbc\", part = \"abc\" Output: \"dab\"",
          "Explanation: The following operations are done: s = \"daabcbaabcbc\", remove \"abc\"\nstarting at index 2, so s = \"dabaabcbc\"."
        ],
        "reference": [
          [
            "code",
            "def removeOccurrences(s, part):\n    stack = []\n    k = len(part)\n\n    for ch in s:\n        stack.append(ch)\n\n        if len(stack) >= k and \"\".join(stack[-k:]) == part:\n            del stack[-k:]\n\n    return \"\".join(stack)\n\ndef removeOccurrences(s, part):\n    while part in s:\n        s = s.replace(part, \"\")\n    return s"
          ]
        ],
        "starter": "def removeOccurrences(s, part):\n    raise NotImplementedError\n"
      },
      {
        "title": "String Compression",
        "page": 19,
        "id": "arrays-38",
        "description": [
          "Given an array of characters chars, compress it using the following algorithm:",
          "Begin with an empty string s. For each group of consecutive repeating characters in\nchars:\nfollowed by the group's length. The compressed string s should not be returned\nseparately, but instead, be stored in the input character array chars. Note that group\nlengths that are 10 or longer will be split into multiple characters in chars.",
          "After you are done modifying the input array, return the new length of the array. You\nmust write an algorithm that uses only constant extra space.",
          "Note: The characters in the array beyond the returned length do not matter and\nshould be ignored."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def compress(self, chars):\n        n = len(chars)\n        write = 0   # position to write compressed output\n        read = 0    # position to read characters\n\n        while read < n:\n            char = chars[read]\n            count = 0\n\n            # count consecutive characters\n            while read < n and chars[read] == char:\n                read += 1\n                count += 1\n\n            # write character\n            chars[write] = char\n            write += 1\n\n            # write count if > 1\n            if count > 1:\n                for digit in str(count):\n                    chars[write] = digit\n                    write += 1\n\n        return write"
          ]
        ],
        "starter": "class Solution:\n    def compress(self, chars):\n        raise NotImplementedError\n"
      },
      {
        "title": "Permutation in String",
        "page": 20,
        "id": "arrays-39",
        "description": [
          "Given two strings s1 and s2, return true if s2 contains a permutation of s1, or false\notherwise.",
          "In other words, return true if one of s1's permutations is the substring of s2."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def checkInclusion(self, s1: str, s2: str) -> bool:\n        if len(s1) > len(s2):\n            return False\n\n        freq1 = [0] * 26\n        freq2 = [0] * 26\n\n        # frequency of s1\n        for ch in s1:\n        k = len(s1)\n\n        # first window\n        for i in range(k):\n            freq2[ord(s2[i]) - ord('a')] += 1\n\n        if freq1 == freq2:\n            return True\n\n        # sliding window\n        for i in range(k, len(s2)):\n            freq2[ord(s2[i]) - ord('a')] += 1          # add new char\n            freq2[ord(s2[i - k]) - ord('a')] -= 1      # remove old char\n\n            if freq1 == freq2:\n                return True\n\n        return False"
          ]
        ],
        "starter": "class Solution:\n    def checkInclusion(self, s1: str, s2: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "Remove All Adjacent Duplicates In String",
        "page": 21,
        "id": "arrays-40",
        "description": [
          "You are given a string s consisting of lowercase English letters. A duplicate removal\nconsists of choosing two adjacent and equal letters and removing them.",
          "We repeatedly make duplicate removals on s until we no longer can.",
          "Return the final string after all such duplicate removals have been made. It can be\nproven that the answer is unique."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def removeDuplicates(self, s: str) -> str:\n        stack = []\n\n        for ch in s:\n            if stack and stack[-1] == ch:\n                stack.pop()\n            else:\n                stack.append(ch)\n\n        return \"\".join(stack)"
          ]
        ],
        "starter": "class Solution:\n    def removeDuplicates(self, s: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "Print Like A Wave",
        "page": 21,
        "id": "arrays-41",
        "description": [
          "For a given two-dimensional integer array/list ‘ARRʼ of size (N x M), print the ‘ARRʼ in\na sine wave order, i.e., print the first column top to bottom, next column bottom to\ntop, and so on.",
          "For eg:-",
          "The sine wave for the matrix:-",
          "1 2\n3 4"
        ],
        "reference": [
          [
            "code",
            "def sineWave(arr):\n    n = len(arr)\n    m = len(arr[0])\n    result = []\n\n    for col in range(m):\n        if col % 2 == 0:\n            # Top to bottom\n            for row in range(n):\n                result.append(arr[row][col])\n        else:\n            # Bottom to top\n            for row in range(n - 1, -1, -1):\n                result.append(arr[row][col])\n\n    return result"
          ]
        ],
        "starter": "def sineWave(arr):\n    raise NotImplementedError\n"
      },
      {
        "title": "Spiral Matrix",
        "page": 22,
        "id": "arrays-42",
        "description": [
          "Given an m x n matrix, return all elements of the matrix in spiral order."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def spiralOrder(self, matrix):\n        if not matrix:\n            return []\n\n        res = []\n        top, bottom = 0, len(matrix) - 1\n        left, right = 0, len(matrix[0]) - 1\n\n        while top <= bottom and left <= right:\n            # 1. Left → Right\n            for col in range(left, right + 1):\n                res.append(matrix[top][col])\n            top += 1\n\n            # 2. Top → Bottom\n            for row in range(top, bottom + 1):\n                res.append(matrix[row][right])\n            right -= 1\n\n            if top <= bottom:\n                # 3. Right → Left\n                for col in range(right, left - 1, -1):\n                    res.append(matrix[bottom][col])\n                bottom -= 1\n\n            if left <= right:\n                # 4. Bottom → Top\n                for row in range(bottom, top - 1, -1):\n                    res.append(matrix[row][left])\n                left += 1\n\n        return res"
          ]
        ],
        "starter": "class Solution:\n    def spiralOrder(self, matrix):\n        raise NotImplementedError\n"
      },
      {
        "title": "Rotate Image",
        "page": 23,
        "id": "arrays-43",
        "description": [
          "You are given an n x n 2D matrix representing an image, rotate the image by 90\ndegrees (clockwise).",
          "You have to rotate the image in-place, which means you have to modify the input 2D\nmatrix directly. DO NOT allocate another 2D matrix and do the rotation."
        ],
        "reference": [
          [
            "code",
            "from typing import List\n\nclass Solution:\n    def rotate(self, matrix: List[List[int]]) -> None:\n        m = len(matrix)\n\n        for i in range(0, m):\n            for j in range(0, i + 1):\n                matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]\n\n        for i in range(0, m):\n            matrix[i] = list(reversed(matrix[i]))"
          ]
        ],
        "starter": "class Solution:\n    def rotate(self, matrix: List[List[int]]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Search a 2D Matrix",
        "page": 23,
        "id": "arrays-44",
        "description": [
          "You are given an m x n integer matrix matrix with the following two properties:",
          "Each row is sorted in non-decreasing order. The first integer of each row is greater\nthan the last integer of the previous row. Given an integer target, return true if target\nis in matrix or false otherwise.",
          "You must write a solution in O(log(m * n)) time complexity."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def searchMatrix(self, matrix, target):\n        if not matrix or not matrix[0]:\n            return False\n\n        m, n = len(matrix), len(matrix[0])\n        low, high = 0, m * n - 1\n\n        while low <= high:\n            mid = (low + high) // 2\n            row = mid // n\n            col = mid % n\n\n            if matrix[row][col] == target:\n                return True\n            elif matrix[row][col] < target:\n                low = mid + 1\n            else:\n                high = mid - 1\n\n        return False"
          ]
        ],
        "starter": "class Solution:\n    def searchMatrix(self, matrix, target):\n        raise NotImplementedError\n"
      },
      {
        "title": "Search a 2D Matrix II",
        "page": 23,
        "id": "arrays-45",
        "description": [
          "matrix. This matrix has the following properties:",
          "Integers in each row are sorted in ascending from left to right.\nIntegers in each column are sorted in ascending from top to bottom."
        ],
        "reference": [
          [
            "code",
            "'''\nYou cannot flatten the matrix and do binary search. Instead, use Staircas\nStart from top-right corner\nAt each step:\n  1. If current value == target → found\n  2. If current value > target → move left\n  3. If current value < target → move down\n'''\n\nclass Solution:\n    def searchMatrix(self, matrix, target):\n        if not matrix or not matrix[0]:\n            return False\n\n        m, n = len(matrix), len(matrix[0])\n        row, col = 0, n - 1\n\n        while row < m and col >= 0:\n            if matrix[row][col] == target:\n                return True\n            elif matrix[row][col] > target:\n                col -= 1\n            else:\n                row += 1\n\n        return False"
          ]
        ],
        "starter": "class Solution:\n    def searchMatrix(self, matrix, target):\n        raise NotImplementedError\n"
      },
      {
        "title": "LRU Cache",
        "page": 24,
        "id": "arrays-46",
        "description": [
          "Implement:",
          "get(key) put(key, value)",
          "Both operations must be: O(1)"
        ],
        "reference": [
          [
            "code",
            "\"\"\"\nUse:\n1. HashMap (Dictionary) → O(1) lookup\n2. Doubly Linked List → O(1) insert/remove\n\nThe linked list maintains usage order:\n\nLeast Recently Used                    Most Recently Used\n\nHEAD <-> 1 <-> 2 <-> 3 <-> TAIL\n\nWhenever a key is accessed: get(key)\nMove it to the end (MRU position).\n\nWhen capacity is exceeded: Remove from the front (LRU position).\nWhy not only HashMap? cache[key] is O(1), but:\nWhich key is least recently used? is O(n).\n\nWhy not only Linked List?\nFinding a node by key becomes: O(n)\n\n\"\"\"\nclass Node:\n    def __init__(self, key, value):\n        self.key = key\n        self.value = value\n        self.prev = None\n        self.next = None\n\nclass LRUCache:\n\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.cache = {}\n\n        self.left = Node(0, 0)   # LRU\n        self.right = Node(0, 0)  # MRU\n\n        self.left.next = self.right\n        self.right.prev = self.left\n\n    def remove(self, node):\n        prev = node.prev\n        nxt = node.next\n\n        prev.next = nxt\n        nxt.prev = prev\n\n    def insert(self, node):\n        prev = self.right.prev\n\n        prev.next = node\n        node.prev = prev\n\n        node.next = self.right\n        self.right.prev = node\n\n    def get(self, key):\n\n        if key not in self.cache:\n            return -1\n\n        node = self.cache[key]\n\n        self.remove(node)\n        self.insert(node)\n\n        return node.value\n\n    def put(self, key, value):\n\n        if key in self.cache:\n            self.remove(self.cache[key])\n        node = Node(key, value)\n        self.cache[key] = node\n\n        self.insert(node)\n\n        if len(self.cache) > self.capacity:\n\n            lru = self.left.next\n\n            self.remove(lru)\n            del self.cache[lru.key]"
          ]
        ],
        "starter": "class Node:\n    def __init__(self, key, value):\n        raise NotImplementedError\n\nclass LRUCache:\n    def __init__(self, capacity):\n        raise NotImplementedError\n\n    def remove(self, node):\n        raise NotImplementedError\n\n    def insert(self, node):\n        raise NotImplementedError\n\n    def get(self, key):\n        raise NotImplementedError\n\n    def put(self, key, value):\n        raise NotImplementedError\n"
      },
      {
        "title": "LFU Cache Design",
        "page": 26,
        "id": "arrays-47",
        "description": [
          "get(key) -> O(1) put(key, value) -> O(1)",
          "LFU Rule:",
          "Evict the key with:",
          "1. Lowest frequency\n2. If tie → Least Recently Used (LRU)"
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict, OrderedDict\n\nclass LFUCache:\n\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.size = 0\n\n        self.key_to_val = {}\n        self.key_to_freq = {}\n\n        self.freq_to_keys = defaultdict(OrderedDict)\n\n        self.min_freq = 0\n\n    def get(self, key):\n\n        if key not in self.key_to_val:\n            return -1\n\n        freq = self.key_to_freq[key]\n\n        # remove from current frequency bucket\n        del self.freq_to_keys[freq][key]\n\n        if not self.freq_to_keys[freq]:\n            del self.freq_to_keys[freq]\n\n            if self.min_freq == freq:\n                self.min_freq += 1\n\n        # move to next frequency bucket\n        self.key_to_freq[key] = freq + 1\n        self.freq_to_keys[freq + 1][key] = None\n        return self.key_to_val[key]\n\n    def put(self, key, value):\n\n        if self.capacity == 0:\n            return\n\n        # update existing key\n        if key in self.key_to_val:\n            self.key_to_val[key] = value\n            self.get(key)\n            return\n\n        # cache full\n        if self.size == self.capacity:\n\n            evict_key, _ = self.freq_to_keys[\n                self.min_freq\n            ].popitem(last=False)\n\n            del self.key_to_val[evict_key]\n            del self.key_to_freq[evict_key]\n\n            self.size -= 1\n\n        # insert new key\n        self.key_to_val[key] = value\n        self.key_to_freq[key] = 1\n\n        self.freq_to_keys[1][key] = None\n\n        self.min_freq = 1\n        self.size += 1"
          ]
        ],
        "starter": "class LFUCache:\n    def __init__(self, capacity):\n        raise NotImplementedError\n\n    def get(self, key):\n        raise NotImplementedError\n\n    def put(self, key, value):\n        raise NotImplementedError\n"
      },
      {
        "title": "Majority Element",
        "page": 27,
        "id": "arrays-48",
        "description": [
          "Given an array nums of size n, return the majority element.",
          "The majority element is the element that appears more than n / 2 times. You may"
        ],
        "reference": [
          [
            "code",
            "                                                  ⌊   ⌋"
          ],
          [
            "text",
            "assume that the majority element always exists in the array."
          ],
          [
            "code",
            "# Boyer-Moore Voting Algorithm\nclass Solution:\n    def majorityElement(self, nums: List[int]) -> int:\n        count = 0\n        candidate = None\n\n        for num in nums:\n            if num == candidate:\n                count += 1\n\n            elif count == 0:\n                candidate = num\n                count = 1\n\n            else:\n        return candidate"
          ]
        ],
        "starter": "class Solution:\n    def majorityElement(self, nums: List[int]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Subarray Sums Divisible by K",
        "page": 28,
        "id": "arrays-49",
        "description": [
          "Given an integer array nums and an integer k, return the number of non-empty\nsubarrays that have a sum divisible by k.",
          "A subarray is a contiguous part of an array."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def subarraysDivByK(self, nums: List[int], k: int) -> int:\n        count = 0\n        prefix_sum = 0\n\n        # remainder -> frequency\n        freq = {0: 1}   # important: handles subarrays starting at index\n\n        for num in nums:\n            prefix_sum += num\n            rem = prefix_sum % k\n\n            # handle negative remainder\n            if rem < 0:\n                rem += k\n\n            if rem in freq:\n                count += freq[rem]\n                freq[rem] += 1\n            else:\n                freq[rem] = 1\n\n        return count"
          ]
        ],
        "starter": "class Solution:\n    def subarraysDivByK(self, nums: List[int], k: int):\n        raise NotImplementedError\n"
      },
      {
        "title": "Trapping Rain Water",
        "page": 28,
        "id": "arrays-50",
        "description": [
          "Given n non-negative integers representing an elevation map where the width of\neach bar is 1, compute how much water it can trap after raining.",
          "Water trapped at index i is:\nwater[i]=min(maxLeft,maxRight)−height[i]",
          "Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]\nOutput: 6\nExplanation: The above elevation map (black section) is represented by array\n[0,1,0,2,1,0,1,3,2,1,2,1]. In this case, 6 units of rain water (blue section) are being\ntrapped."
        ],
        "reference": [
          [
            "code",
            "def trap(height):\n    left = 0\n    right = len(height) - 1\n\n    left_max = 0\n    water = 0\n\n    while left < right:\n\n        if height[left] < height[right]:\n\n            if height[left] >= left_max:\n                left_max = height[left]\n            else:\n                water += left_max - height[left]\n\n            left += 1\n\n        else:\n\n            if height[right] >= right_max:\n                right_max = height[right]\n            else:\n                water += right_max - height[right]\n\n            right -= 1\n\n    return water"
          ]
        ],
        "starter": "def trap(height):\n    raise NotImplementedError\n"
      },
      {
        "title": "Top K Frequent Elements",
        "page": 29,
        "id": "arrays-51",
        "description": [
          "Given an integer array and an integer k, return the k most frequent elements."
        ],
        "reference": [
          [
            "code",
            "# Counter + Bucket Sort\n\nfrom collections import Counter\n\nclass Solution:\n    def topKFrequent(self, nums, k):\n\n        count = Counter(nums)\n\n        bucket = [[] for _ in range(len(nums) + 1)]\n\n        for num, freq in count.items():\n            bucket[freq].append(num)\n\n        result = []\n\n        for freq in range(len(bucket) - 1, 0, -1):\n\n            for num in bucket[freq]:\n                result.append(num)\n\n                if len(result) == k:\n                    return result"
          ]
        ],
        "starter": "class Solution:\n    def topKFrequent(self, nums, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Kth Largest Element in an Array",
        "page": 29,
        "id": "arrays-52",
        "description": [
          "Given an array, return the kth largest element."
        ],
        "reference": [
          [
            "code",
            "\"\"\""
          ],
          [
            "text",
            "⭐"
          ],
          [
            "code",
            "Solution 1: Min Heap    (Most Common)\n\nKeep only k largest elements in a min heap.\nWhen heap size exceeds k: pop smallest\n\nAt the end: heap[0] is the kth largest.\nHeap: O(n log k)\n\"\"\"\nimport heapq\n\nclass Solution:\n    def findKthLargest(self, nums, k):\n\n        heap = []\n\n        for num in nums:\n\n            heapq.heappush(heap, num)\n\n            if len(heap) > k:\n                heapq.heappop(heap)\n\n        return heap[0]\n\n\"\"\"\nSolution 3: Quick Select | optimal solution.\n\nSame concept as QuickSort. Pick a pivot.\n\nAfter partition:\n    left  < pivot\n    right > pivot\n\nIf pivot lands at the target index: Return it immediately.\n\nAverage: O(n) Worst: O(n²)\n\"\"\"\nclass Solution:\n    def findKthLargest(self, nums, k):\n\n        k = len(nums) - k\n\n        def quickselect(left, right):\n\n            pivot = nums[right]\n            p = left\n\n            for i in range(left, right):\n                if nums[i] <= pivot:\n                    nums[p], nums[i] = nums[i], nums[p]\n                    p += 1\n\n            nums[p], nums[right] = nums[right], nums[p]\n\n            if p == k:\n                return nums[p]\n\n            if p < k:\n            return quickselect(left, p - 1)\n\n        return quickselect(0, len(nums) - 1)"
          ]
        ],
        "starter": "class Solution:\n    def findKthLargest(self, nums, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Find All Numbers Disappeared in an Array",
        "page": 31,
        "id": "arrays-53",
        "description": [
          "nums = [4,3,2,7,8,2,3,1]\nwhere:",
          "1 <= nums[i] <= n n = len(nums)",
          "Find all numbers in the range [1, n] that do not appear in the array."
        ],
        "reference": [
          [
            "code",
            "\"\"\"\nSince every number is between 1 and n, we can use the array itself to mar\n\nFor each number x:\n1. Go to index abs(x) - 1\n2. Make the value at that index negative (if it's not already)\n\nAfter marking:\n1. If nums[i] is positive, then number i + 1 never appeared.\n\"\"\"\nclass Solution:\n    def findDisappearedNumbers(self, nums: List[int]) -> List[int]:\n        for num in nums:\n            idx = abs(num) - 1\n            nums[idx] = -abs(nums[idx])\n\n        result = []\n        for i in range(len(nums)):\n            if nums[i] > 0:\n                result.append(i + 1)\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def findDisappearedNumbers(self, nums: List[int]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Subarray Sums Divisible by K",
        "page": 31,
        "id": "arrays-54",
        "description": [
          "Given an integer array nums and an integer k, return the number of non-empty\nsubarrays whose sum is divisible by k."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def subarraysDivByK(self, nums, k):\n        remainder_count = {0: 1}\n\n        prefix_sum = 0\n        result = 0\n\n        for num in nums:\n            prefix_sum += num\n            rem = prefix_sum % k\n            result += remainder_count.get(rem, 0)\n            remainder_count[rem] = remainder_count.get(rem, 0) + 1\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def subarraysDivByK(self, nums, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Shortest Unsorted Continuous Subarray",
        "page": 32,
        "id": "arrays-55",
        "description": [
          "Given an integer array nums, return the length of the shortest continuous subarray\nsuch that if you sort only that subarray, the entire array becomes sorted."
        ],
        "reference": [
          [
            "code",
            "# Brute Force (O(n log n))\n# Create a sorted copy and compare:\n\ndef findUnsortedSubarray(nums):\n    sorted_nums = sorted(nums)\n\n    left = 0\n    while left < len(nums) and nums[left] == sorted_nums[left]:\n        left += 1\n\n    right = len(nums) - 1\n    while right >= 0 and nums[right] == sorted_nums[right]:\n        right -= 1\n\n    return 0 if left > right else right - left + 1\n\n\"\"\"\nOptimal Approach (O(n), O(1))\n\n- The first place where ascending order breaks from the left.\n- The first place where ascending order breaks from the right.\n- Find the minimum and maximum values in this unsorted region.\n- Expand boundaries if needed.\n\"\"\"\nclass Solution:\n    def findUnsortedSubarray(self, nums):\n        n = len(nums)\n\n        left = 0\n        while left < n - 1 and nums[left] <= nums[left + 1]:\n            left += 1\n\n        if left == n - 1:\n            return 0\n\n        right = n - 1\n        while right > 0 and nums[right] >= nums[right - 1]:\n            right -= 1\n\n        window_min = min(nums[left:right + 1])\n        window_max = max(nums[left:right + 1])\n\n        while left > 0 and nums[left - 1] > window_min:\n            left -= 1\n\n        while right < n - 1 and nums[right + 1] < window_max:\n            right += 1\n\n        return right - left + 1"
          ]
        ],
        "starter": "def findUnsortedSubarray(nums):\n    raise NotImplementedError\n\nclass Solution:\n    def findUnsortedSubarray(self, nums):\n        raise NotImplementedError\n"
      }
    ]
  },
  {
    "id": "sliding-window",
    "title": "Sliding Window",
    "source": "dsa-sources/02-sliding-window.pdf",
    "problems": [
      {
        "title": "Max Sum Subarray of size K",
        "page": 1,
        "id": "sliding-window-1",
        "description": [
          "Given an array of integers arr[] and a number k. Return the maximum sum of a\nsubarray of size k.",
          "Note: A subarray is a contiguous part of any given array."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def maxSubarraySum(self, arr, k):\n        sum1 = 0\n        max_sum = 0\n\n        i, j = 0, 0\n\n        while j < len(arr):\n            sum1 += arr[j]\n            if j >= k:\n                sum1 -= arr[i]\n                i += 1\n\n            max_sum = max(sum1, max_sum)\n            j += 1\n\n        return max_sum"
          ]
        ],
        "starter": "class Solution:\n    def maxSubarraySum(self, arr, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Maximum Average Subarray I",
        "page": 1,
        "id": "sliding-window-2",
        "description": [
          "You are given an integer array nums consisting of n elements, and an integer k.",
          "Find a contiguous subarray whose length is equal to k that has the maximum average\nvalue and return this value. Any answer with a calculation error less than 10-5 will be\naccepted."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def findMaxAverage(self, nums, k):\n        window_sum = sum(nums[:k])\n        max_sum = window_sum\n\n        for i in range(k, len(nums)):\n            window_sum += nums[i] - nums[i - k]\n            max_sum = max(max_sum, window_sum)\n\n        return max_sum / float(k)"
          ]
        ],
        "starter": "class Solution:\n    def findMaxAverage(self, nums, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "First negative in every window of size k",
        "page": 1,
        "id": "sliding-window-3",
        "description": [
          "Given an array arr[] and a positive integer k, find the first negative integer for each\nand every window(contiguous subarray) of size k.",
          "Note: If a window does not contain a negative integer, then return 0 for that window."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass Solution:\n    def firstNegInt(self, arr, k):\n\n        n = len(arr)\n        q = deque()\n        result = []\n\n        for i in range(n):\n            # Add index of negative element\n            if arr[i] < 0:\n                q.append(i)\n\n            # Remove out-of-window indices\n            if q and q[0] <= i - k:\n                q.popleft()\n\n            # Window formed\n            if i >= k - 1:\n                if q:\n                    result.append(arr[q[0]])\n                else:\n                    result.append(0)\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def firstNegInt(self, arr, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Longest Repeating Character Replacement",
        "page": 2,
        "id": "sliding-window-4",
        "description": [
          "You are given a string s and an integer k. You can choose any character of the string\nand change it to any other uppercase English character. You can perform this\noperation at most k times.",
          "Return the length of the longest substring containing the same letter you can get\nafter performing the above operations.",
          "Input: s = \"ABAB\", k = 2\nOutput: 4\nExplanation: Replace the two 'A's with two 'B's or vice versa."
        ],
        "reference": [
          [
            "code",
            "\"\"\"\nTo make the entire window contain the same character:\n\n1. Keep the most frequent character.\n2. Replace all other characters.\n\nNumber of replacements needed: window_length - max_frequency\n\"\"\"\n\nclass Solution:\n    def characterReplacement(self, s, k):\n        count = {}\n        left = 0\n        max_freq = 0\n        result = 0\n            count[s[right]] = count.get(s[right], 0) + 1\n\n            max_freq = max(max_freq, count[s[right]])\n\n            while (right - left + 1) - max_freq > k:\n                count[s[left]] -= 1\n                left += 1\n\n            result = max(result, right - left + 1)\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def characterReplacement(self, s, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Count Occurrences of Anagrams",
        "page": 3,
        "id": "sliding-window-5",
        "description": [
          "Given a text string txt and a pattern pat, count how many substrings of txt are\nanagrams of pat."
        ],
        "reference": [
          [
            "code",
            "from collections import Counter\n\nclass Solution:\n    def search(self, pat, txt):\n        k = len(pat)\n        n = len(txt)\n\n        if k > n:\n            return 0\n\n        pat_count = Counter(pat)\n        window_count = Counter()\n\n        ans = 0\n\n        for i in range(n):\n            # add current character to window\n            window_count[txt[i]] += 1\n\n            # remove character leaving the window\n            if i >= k:\n                if window_count[txt[i - k]] == 1:\n                    del window_count[txt[i - k]]\n                else:\n                    window_count[txt[i - k]] -= 1\n\n            # check anagram\n            if i >= k - 1 and window_count == pat_count:\n                ans += 1\n\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def search(self, pat, txt):\n        raise NotImplementedError\n"
      },
      {
        "title": "Maximum of All Subarrays of Size K",
        "page": 3,
        "id": "sliding-window-6",
        "description": [],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass Solution:\n    def max_of_subarrays(self, arr, n, k):\n        dq = deque()\n        for i in range(n):\n            # Remove elements out of this window\n            while dq and dq[0] <= i - k:\n                dq.popleft()\n\n            # Remove smaller elements (they are useless)\n            while dq and arr[dq[-1]] < arr[i]:\n                dq.pop()\n\n            # Add current element index\n            dq.append(i)\n\n            # Window formed\n            if i >= k - 1:\n                result.append(arr[dq[0]])\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def max_of_subarrays(self, arr, n, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Longest subarray of sum k",
        "page": 4,
        "id": "sliding-window-7",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n    def lenOfLongSubarr(self, arr, n, k):\n        left = 0\n        curr_sum = 0\n        max_len = 0\n\n        for right in range(n):\n            curr_sum += arr[right]\n\n            while curr_sum > k and left <= right:\n                curr_sum -= arr[left]\n                left += 1\n\n            if curr_sum == k:\n                max_len = max(max_len, right - left + 1)\n\n        return max_len"
          ]
        ],
        "starter": "class Solution:\n    def lenOfLongSubarr(self, arr, n, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Longest Subarray with Sum K with neg Integers",
        "page": 4,
        "id": "sliding-window-8",
        "description": [
          "Given an array arr[] containing integers and an integer k, your task is to find the\nlength of the longest subarray where the sum of its elements is equal to the given\nvalue k. If there is no subarray with sum equal to k, return 0."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def longestSubarrayWithNegIntegers(self, arr,k):\n        n = len(arr)\n        prefix_index = {}\n        curr_sum = 0\n        max_len = 0\n\n        for i in range(n):\n            curr_sum += arr[i]\n\n            # Case 1: subarray from 0 to i\n                max_len = i + 1\n\n            # Case 2: subarray ending at i\n            if curr_sum - k in prefix_index:\n                max_len = max(max_len, i - prefix_index[curr_sum - k])\n\n            # Store first occurrence only\n            if curr_sum not in prefix_index:\n                prefix_index[curr_sum] = i\n\n        return max_len"
          ]
        ],
        "starter": "class Solution:\n    def longestSubarrayWithNegIntegers(self, arr, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Longest Substring with K Unique Characters",
        "page": 5,
        "id": "sliding-window-9",
        "description": [
          "Given a string s and an integer k, find the length of the longest substring that\ncontains exactly k distinct (unique) characters."
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict\n\nclass Solution:\n    def longestKSubstr(self, s, k):\n        freq = defaultdict(int)\n        left = 0\n        max_len = -1\n\n        for right in range(len(s)):\n            freq[s[right]] += 1\n\n            # shrink window if unique chars exceed k\n            while len(freq) > k:\n                freq[s[left]] -= 1\n                if freq[s[left]] == 0:\n                    del freq[s[left]]\n                left += 1\n\n            # update answer when exactly k unique chars\n            if len(freq) == k:\n                max_len = max(max_len, right - left + 1)\n\n        return max_len"
          ]
        ],
        "starter": "class Solution:\n    def longestKSubstr(self, s, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Longest Substring Without Repeating Characters",
        "page": 5,
        "id": "sliding-window-10",
        "description": [
          "Given a string s, find the length of the longest substring without any repeating\ncharacters."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        last_seen = {}\n        left = 0\n        max_len = 0\n\n        for right in range(len(s)):\n            ch = s[right]\n            if ch in last_seen and last_seen[ch] >= left:\n                left = last_seen[ch] + 1\n\n            last_seen[ch] = right\n            max_len = max(max_len, right - left + 1)\n\n        return max_len"
          ]
        ],
        "starter": "class Solution:\n    def lengthOfLongestSubstring(self, s: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "Pick Toys Problem",
        "page": 6,
        "id": "sliding-window-11",
        "description": [
          "You are given a string s where each character represents a type of toy. You can pick\ntoys from a contiguous segment, but you are allowed to pick at most 2 different\ntypes of toys.",
          "Find the maximum number of toys you can pick."
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict\n\nclass Solution:\n    def pickToys(self, s):\n        freq = defaultdict(int)\n        left = 0\n        max_len = 0\n\n        for right in range(len(s)):\n            freq[s[right]] += 1\n\n            # shrink window if more than 2 toy types\n            while len(freq) > 2:\n                freq[s[left]] -= 1\n                if freq[s[left]] == 0:\n                    del freq[s[left]]\n                left += 1\n\n            max_len = max(max_len, right - left + 1)\n\n        return max_len"
          ]
        ],
        "starter": "class Solution:\n    def pickToys(self, s):\n        raise NotImplementedError\n"
      },
      {
        "title": "Minimum Window Substring",
        "page": 6,
        "id": "sliding-window-12",
        "description": [
          "Given two strings s and t, find the smallest substring of s that contains all characters\nof t (including duplicates). If no such substring exists, return \"\"."
        ],
        "reference": [
          [
            "code",
            "from collections import Counter, defaultdict\n\nclass Solution:\n    def minWindow(self, s: str, t: str) -> str:\n        if not s or not t:\n            return \"\"\n\n        need = Counter(t)\n        window = defaultdict(int)\n\n        required = len(need)\n        formed = 0\n        left = 0\n        min_len = float('inf')\n        min_start = 0\n\n        for right, ch in enumerate(s):\n            window[ch] += 1\n\n            # If this char completes the requirement\n            if ch in need and window[ch] == need[ch]:\n                formed += 1\n\n            # Try to shrink the window\n            while formed == required:\n                if right - left + 1 < min_len:\n                    min_len = right - left + 1\n                    min_start = left\n\n                # Remove left char and move left\n                left_ch = s[left]\n                window[left_ch] -= 1\n                if left_ch in need and window[left_ch] < need[left_ch]:\n                    formed -= 1\n                left += 1\n\n        return \"\" if min_len == float('inf') else s[min_start:min_start +"
          ]
        ],
        "starter": "class Solution:\n    def minWindow(self, s: str, t: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "Permutation in String",
        "page": 7,
        "id": "sliding-window-13",
        "description": [
          "Given two strings s1 and s2, return true if s2 contains a permutation of s1, or false\notherwise.",
          "In other words, return true if one of s1's permutations is the substring of s2."
        ],
        "reference": [
          [
            "code",
            "\"\"\"\nStep 1: Store frequency of s1. need = Counter(s1)\nStep 2: Maintain a window of size: len(s1) inside s2.\nStep 3 Compare window frequencies with target frequencies.\n\"\"\"\n\nfrom collections import Counter\n\nclass Solution:\n    def checkInclusion(self, s1, s2):\n        n1, n2 = len(s1), len(s2)\n\n        if n1 > n2:\n            return False\n\n        need = Counter(s1)\n        window = Counter(s2[:n1])\n\n        if need == window:\n            return True\n\n        for i in range(n1, n2):\n            window[s2[i]] += 1\n            window[left_char] -= 1\n\n            if window[left_char] == 0:\n                del window[left_char]\n\n            if window == need:\n                return True\n\n        return False\n\n# Optimal:\n#Instead of comparing dictionaries every time, maintain two arrays of siz\n\nclass Solution:\n    def checkInclusion(self, s1, s2):\n\n        if len(s1) > len(s2):\n            return False\n\n        s1_count = [0] * 26\n        s2_count = [0] * 26\n\n        for i in range(len(s1)):\n            s1_count[ord(s1[i]) - ord('a')] += 1\n            s2_count[ord(s2[i]) - ord('a')] += 1\n\n        matches = 0\n        for i in range(26):\n            if s1_count[i] == s2_count[i]:\n                matches += 1\n\n        left = 0\n\n        for right in range(len(s1), len(s2)):\n\n            if matches == 26:\n                return True\n\n            idx = ord(s2[right]) - ord('a')\n            s2_count[idx] += 1\n\n            if s2_count[idx] == s1_count[idx]:\n                matches += 1\n            elif s2_count[idx] == s1_count[idx] + 1:\n                matches -= 1\n\n            idx = ord(s2[left]) - ord('a')\n            s2_count[idx] -= 1\n\n            if s2_count[idx] == s1_count[idx]:\n                matches += 1\n            elif s2_count[idx] == s1_count[idx] - 1:\n                matches -= 1\n\n            left += 1\n\n        return matches == 26"
          ]
        ],
        "starter": "class Solution:\n    def checkInclusion(self, s1, s2):\n        raise NotImplementedError\n"
      },
      {
        "title": "Fruit Into Baskets",
        "page": 9,
        "id": "sliding-window-14",
        "description": [
          "You are visiting a farm that has a single row of fruit trees arranged from left to right.\nThe trees are represented by an integer array fruits where fruits[i] is the type of fruit\nthe ith tree produces.",
          "You want to collect as much fruit as possible. However, the owner has some strict\nrules that you must follow:",
          "You only have two baskets, and each basket can only hold a single type of fruit.\nThere is no limit on the amount of fruit each basket can hold. Starting from any tree\nof your choice, you must pick exactly one fruit from every tree (including the start\ntree) while moving to the right. The picked fruits must fit in one of your baskets. Once\nyou reach a tree with fruit that cannot fit in your baskets, you must stop. Given the\ninteger array fruits, return the maximum number of fruits you can pick.",
          "Input: fruits = [1,2,1]\nOutput: 3\nExplanation: We can pick from all 3 trees."
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict\n\nclass Solution:\n    def totalFruit(self, fruits):\n        count = defaultdict(int)\n\n        left = 0\n        ans = 0\n\n        for right in range(len(fruits)):\n            count[fruits[right]] += 1\n\n            while len(count) > 2:\n                count[fruits[left]] -= 1\n\n                if count[fruits[left]] == 0:\n                    del count[fruits[left]]\n\n                left += 1\n\n            ans = max(ans, right - left + 1)\n\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def totalFruit(self, fruits):\n        raise NotImplementedError\n"
      },
      {
        "title": "Max Consecutive Ones III",
        "page": 9,
        "id": "sliding-window-15",
        "description": [
          "Given a binary array nums and an integer k, return the maximum number of\nconsecutive 1s if you can flip at most k zeros."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def longestOnes(self, nums, k):\n        left = 0\n        zero_count = 0\n        for right in range(len(nums)):\n\n            if nums[right] == 0:\n                zero_count += 1\n\n            while zero_count > k:\n\n                if nums[left] == 0:\n                    zero_count -= 1\n\n                left += 1\n\n            ans = max(ans, right - left + 1)\n\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def longestOnes(self, nums, k):\n        raise NotImplementedError\n"
      }
    ]
  },
  {
    "id": "search-sort",
    "title": "Searching and Sorting",
    "source": "dsa-sources/03-search-sort.pdf",
    "problems": [
      {
        "title": "Binary Search",
        "page": 1,
        "id": "search-sort-1",
        "description": [
          "Given a sorted array arr[] and an integer k, find the position(0-based indexing) at\nwhich k is present in the array using binary search. If k doesn't exist in arr[] return -1.",
          "Note: If multiple occurrences are there, please return the smallest index."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def binarysearch(self, arr, k):\n        # Code Here\n        start = 0\n        end = len(arr) - 1\n\n        while start <= end:\n            mid = start + (end - start) // 2\n\n            if arr[mid] == k:\n                return mid\n\n            elif arr[mid] < k:\n                start = mid + 1\n\n            else:\n                end = mid - 1\n\n        return -1\n\n# GFG: There may be cases with repeated elements\nclass Solution:\n    def binarysearch(self, arr, k):\n        # Code Here\n        start = 0\n        end = len(arr) - 1\n        ans = -1\n\n        while start <= end:\n            mid = start + (end - start) // 2\n\n            if arr[mid] == k:\n                ans = mid\n                end = mid -1\n\n            elif arr[mid] < k:\n                start = mid + 1\n\n            else:\n                end = mid - 1\n\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def binarysearch(self, arr, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "First and Last Position of an Element In Sorted Array",
        "page": 1,
        "id": "search-sort-2",
        "description": [
          "given an integer ‘kʼ. Now, your task is to find the first and last occurrence of ‘kʼ in\n'arr'.",
          "Note :",
          "1. If ‘kʼ is not present in the array, then the first and the last occurrence will be -1.\n2. 'arr' may contain duplicate elements."
        ],
        "reference": [
          [
            "code",
            "def findFirst(arr, k):\n    start = 0\n    end = len(arr) - 1\n    ans = -1\n\n    while start <= end:\n        mid = start + (end - start) // 2\n\n        if arr[mid] == k:\n            ans = mid\n            end = mid - 1\n\n        elif arr[mid] < k:\n            start = mid + 1\n\n        else:\n            end = mid - 1\n\n    return ans\n\ndef findLast(arr, k):\n    start = 0\n    end = len(arr) - 1\n    ans = -1\n\n    while start <= end:\n        mid = start + (end - start) // 2\n\n        if arr[mid] == k:\n            ans = mid\n            start = mid + 1\n\n        elif arr[mid] < k:\n            start = mid + 1\n\n        else:\n            end = mid - 1\n\n    return ans\n\ndef firstAndLastPosition(arr, n, k):\n    start = 0\n    end = len(arr) - 1\n    ans = -1\n\n    a = findFirst(arr, k)\n    b = findLast(arr, k)\n\n    return a, b"
          ]
        ],
        "starter": "def findFirst(arr, k):\n    raise NotImplementedError\n\ndef findLast(arr, k):\n    raise NotImplementedError\n\ndef firstAndLastPosition(arr, n, k):\n    raise NotImplementedError\n"
      },
      {
        "title": "Search Insert Position",
        "page": 3,
        "id": "search-sort-3",
        "description": [
          "Given a sorted array of distinct integers and a target value, return the index if the\ntarget is found. If not, return the index where it would be if it were inserted in order.",
          "You must write an algorithm with O(log n) runtime complexity."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def searchInsert(self, nums, target):\n\n        left = 0\n        right = len(nums) - 1\n\n        while left <= right:\n\n            mid = left + (right - left) // 2\n\n            if nums[mid] == target:\n                return mid\n\n            elif nums[mid] < target:\n                left = mid + 1\n\n            else:\n                right = mid - 1\n\n        return left"
          ]
        ],
        "starter": "class Solution:\n    def searchInsert(self, nums, target):\n        raise NotImplementedError\n"
      },
      {
        "title": "Find Minimum in Rotated Sorted Array",
        "page": 4,
        "id": "search-sort-4",
        "description": [
          "Suppose an array of length n sorted in ascending order is rotated between 1 and n\ntimes. For example, the array nums = [0,1,2,4,5,6,7] might become:",
          "[4,5,6,7,0,1,2] if it was rotated 4 times.\n[0,1,2,4,5,6,7] if it was rotated 7 times.",
          "Notice that rotating an array [a[0], a[1], a[2], ..., a[n-1]] 1 time results in the array\n[a[n-1], a[0], a[1], a[2], ..., a[n-2]].\nGiven the sorted rotated array nums of unique elements, return the minimum element\nof this array.",
          "You must write an algorithm that runs in O(log n) time.",
          "Input: nums = [3,4,5,1,2]\nOutput: 1\nExplanation: The original array was [1,2,3,4,5] rotated 3 times."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def findMin(self, nums):\n        left = 0\n        right = len(nums) - 1\n\n        while left < right:\n\n            if nums[left] < nums[right]:\n                return nums[left]\n\n            mid = (left + right) // 2\n\n            if nums[mid] > nums[right]:\n                left = mid + 1\n            else:\n        return nums[left]"
          ]
        ],
        "starter": "class Solution:\n    def findMin(self, nums):\n        raise NotImplementedError\n"
      },
      {
        "title": "Find First and Last Position of Element in Sorted Array",
        "page": 5,
        "id": "search-sort-5",
        "description": [
          "Given an array of integers nums sorted in non-decreasing order, find the starting and\nending position of a given target value.",
          "If target is not found in the array, return [-1, -1]."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def searchRange(self, nums, target):\n\n        def findFirst():\n            left, right = 0, len(nums) - 1\n            ans = -1\n\n            while left <= right:\n                mid = (left + right) // 2\n\n                if nums[mid] == target:\n                    ans = mid\n                    right = mid - 1\n\n                elif nums[mid] < target:\n                    left = mid + 1\n\n                else:\n                    right = mid - 1\n\n            return ans\n\n        def findLast():\n            left, right = 0, len(nums) - 1\n            ans = -1\n\n            while left <= right:\n                mid = (left + right) // 2\n\n                if nums[mid] == target:\n                    ans = mid\n                    left = mid + 1\n\n                elif nums[mid] < target:\n                    left = mid + 1\n\n                else:\n                    right = mid - 1\n\n            return ans\n\n        return [findFirst(), findLast()]"
          ]
        ],
        "starter": "class Solution:\n    def searchRange(self, nums, target):\n        raise NotImplementedError\n"
      },
      {
        "title": "Median of Two Sorted Arrays",
        "page": 5,
        "id": "search-sort-6",
        "description": [
          "median of the two sorted arrays.",
          "The overall run time complexity should be O(log (m+n))."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def findMedianSortedArrays(self, nums1, nums2):\n\n        # Always binary search on the smaller array\n        if len(nums1) > len(nums2):\n            nums1, nums2 = nums2, nums1\n\n        m, n = len(nums1), len(nums2)\n        total_length = m + n\n        half_length = total_length // 2\n\n        left, right = 0, m\n\n        while left <= right:\n\n            partition1 = (left + right) // 2\n            partition2 = half_length - partition1\n\n            max_left_1 = (\n                nums1[partition1 - 1]\n                if partition1 > 0\n                else float(\"-inf\")\n            )\n\n            min_right_1 = (\n                nums1[partition1]\n                if partition1 < m\n                else float(\"inf\")\n            )\n\n            max_left_2 = (\n                nums2[partition2 - 1]\n                if partition2 > 0\n                else float(\"-inf\")\n            )\n\n            min_right_2 = (\n                nums2[partition2]\n                if partition2 < n\n                else float(\"inf\")\n            )\n\n            # Correct partition found\n            if (\n                max_left_1 <= min_right_2\n                and max_left_2 <= min_right_1\n            ):\n\n                # Odd total length\n                if total_length % 2:\n                    return min(min_right_1, min_right_2)\n\n                # Even total length\n                left_max = max(max_left_1, max_left_2)\n                return (left_max + right_min) / 2\n\n            # Move partition1 left\n            elif max_left_1 > min_right_2:\n                right = partition1 - 1\n\n            # Move partition1 right\n            else:\n                left = partition1 + 1"
          ]
        ],
        "starter": "class Solution:\n    def findMedianSortedArrays(self, nums1, nums2):\n        raise NotImplementedError\n"
      },
      {
        "title": "Koko Eating Bananas",
        "page": 7,
        "id": "search-sort-7",
        "description": [
          "Koko loves to eat bananas. There are n piles of bananas, the ith pile has piles[i]\nbananas. The guards have gone and will come back in h hours.",
          "Koko can decide her bananas-per-hour eating speed of k. Each hour, she chooses\nsome pile of bananas and eats k bananas from that pile. If the pile has less than k\nbananas, she eats all of them instead and will not eat any more bananas during this\nhour.",
          "Koko likes to eat slowly but still wants to finish eating all the bananas before the\nguards return.",
          "Return the minimum integer k such that she can eat all the bananas within h hours.",
          "Input: piles = [3,6,7,11], h = 8 Output: 4"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def minEatingSpeed(self, piles, h):\n\n        left = 1\n        right = max(piles)\n\n        while left < right:\n\n            speed = (left + right) // 2\n\n            hours_needed = 0\n\n            for pile in piles:\n                hours_needed += (pile + speed - 1) // speed\n\n            if hours_needed <= h:\n                right = speed\n            else:\n                left = speed + 1\n\n        return left"
          ]
        ],
        "starter": "class Solution:\n    def minEatingSpeed(self, piles, h):\n        raise NotImplementedError\n"
      },
      {
        "title": "Capacity To Ship Packages Within D Days",
        "page": 7,
        "id": "search-sort-8",
        "description": [
          "A conveyor belt has packages that must be shipped from one port to another within\ndays days.\nthe ship with packages on the conveyor belt (in the order given by weights). We may\nnot load more weight than the maximum weight capacity of the ship.",
          "Return the least weight capacity of the ship that will result in all the packages on the\nconveyor belt being shipped within days days."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def shipWithinDays(self, weights, days):\n\n        def can_ship(capacity):\n\n            required_days = 1\n            current_load = 0\n\n            for weight in weights:\n\n                if current_load + weight > capacity:\n                    required_days += 1\n                    current_load = 0\n\n                current_load += weight\n\n            return required_days <= days\n\n        left = max(weights)\n        right = sum(weights)\n\n        while left < right:\n\n            mid = (left + right) // 2\n\n            if can_ship(mid):\n                right = mid\n            else:\n                left = mid + 1\n\n        return left"
          ]
        ],
        "starter": "class Solution:\n    def shipWithinDays(self, weights, days):\n        raise NotImplementedError\n"
      },
      {
        "title": "Peak Index in a Mountain Array",
        "page": 8,
        "id": "search-sort-9",
        "description": [
          "You are given an integer mountain array arr of length n where the values increase to a\npeak element and then decrease. Return the index of the peak element.",
          "Your task is to solve it in O(log(n)) time complexity."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def peakIndexInMountainArray(self, arr) -> int:\n        s = 0\n        e = len(arr) - 1\n\n        while (s < e):\n            mid = s + (e-s)//2\n\n            if arr[mid] < arr[mid + 1]:\n                s = mid + 1\n                e = mid\n\n        return s"
          ]
        ],
        "starter": "class Solution:\n    def peakIndexInMountainArray(self, arr):\n        raise NotImplementedError\n"
      },
      {
        "title": "Time Based Key-Value Store",
        "page": 9,
        "id": "search-sort-10",
        "description": [
          "Design a time-based key-value data structure that can store multiple values for the\nsame key at different time stamps and retrieve the key's value at a certain timestamp.",
          "Implement the TimeMap class:",
          "TimeMap() Initializes the object of the data structure.\nvoid set(String key, String value, int timestamp) Stores the key key with the value\nvalue at the given time timestamp.\nString get(String key, int timestamp) Returns a value such that set was called\npreviously, with timestamp_prev <= timestamp. If there are multiple such values, it\nreturns the value associated with the largest timestamp_prev. If there are no values,\nit returns \"\".",
          "Input [\"TimeMap\", \"set\", \"get\", \"get\", \"set\", \"get\", \"get\"]\n[[], [\"foo\", \"bar\", 1], [\"foo\", 1], [\"foo\", 3], [\"foo\", \"bar2\", 4], [\"foo\", 4], [\"foo\", 5]]\nOutput [null, null, \"bar\", \"bar\", null, \"bar2\", \"bar2\"]"
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict\n\nclass TimeMap:\n\n    def __init__(self):\n        self.store = defaultdict(list)\n\n    def set(self, key: str, value: str, timestamp: int) -> None:\n        self.store[key].append((timestamp, value))\n\n    def get(self, key: str, timestamp: int) -> str:\n\n        if key not in self.store:\n            return \"\"\n\n        arr = self.store[key]\n\n        left = 0\n        right = len(arr) - 1\n\n        ans = \"\"\n\n        while left <= right:\n\n            mid = (left + right) // 2\n\n            if arr[mid][0] <= timestamp:\n                ans = arr[mid][1]\n                left = mid + 1\n            else:\n                right = mid - 1\n        return ans"
          ]
        ],
        "starter": "class TimeMap:\n    def __init__(self):\n        raise NotImplementedError\n\n    def set(self, key: str, value: str, timestamp: int):\n        raise NotImplementedError\n\n    def get(self, key: str, timestamp: int):\n        raise NotImplementedError\n"
      },
      {
        "title": "Search in Rotated Sorted Array",
        "page": 10,
        "id": "search-sort-11",
        "description": [
          "There is an integer array nums sorted in ascending order (with distinct values).",
          "Prior to being passed to your function, nums is possibly left rotated at an unknown\nindex k (1 <= k < nums.length) such that the resulting array is [nums[k], nums[k+1],\n..., nums[n-1], nums[0], nums[1], ..., nums[k-1]] (0-indexed). For example,\n[0,1,2,4,5,6,7] might be left rotated by 3 indices and become [4,5,6,7,0,1,2].",
          "Given the array nums after the possible rotation and an integer target, return the\nindex of target if it is in nums, or -1 if it is not in nums. You must write an algorithm\nwith O(log n) runtime complexity."
        ],
        "reference": [
          [
            "code",
            "from typing import List\nclass Solution:\n    def get_pivot(self, arr):\n        s = 0\n        e = len(arr) - 1\n        mid = s + (e-s)//2\n\n        while s < e:\n            if arr[mid] >= arr[0]:\n                s = mid + 1\n            else:\n                e = mid\n\n            mid = s + (e-s)//2\n\n        return s\n\n    def binary_search(self, arr, start, end, k):\n        s = start\n        e = end\n\n        while s <= e:\n            mid = s + (e-s)//2\n\n            if arr[mid] == k:\n                return mid\n            elif k > arr[mid]:\n                s = mid + 1\n            else:\n                e = mid - 1\n\n        return -1\n\n    def search(self, nums: List[int], target: int) -> int:\n        n = len(nums)\n        if n == 0:\n            return -1\n\n        pivot = self.get_pivot(nums)\n\n        # search in right sorted part\n            return self.binary_search(nums, pivot, n - 1, target)\n        else:\n            return self.binary_search(nums, 0, pivot - 1, target)"
          ]
        ],
        "starter": "class Solution:\n    def get_pivot(self, arr):\n        raise NotImplementedError\n\n    def binary_search(self, arr, start, end, k):\n        raise NotImplementedError\n\n    def search(self, nums: List[int], target: int):\n        raise NotImplementedError\n"
      },
      {
        "title": "Sqrt(x)",
        "page": 11,
        "id": "search-sort-12",
        "description": [
          "Given a non-negative integer x, return the square root of x rounded down to the\nnearest integer. The returned integer should be non-negative as well.",
          "You must not use any built-in exponent function or operator."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def binary_search(self, x):\n        s = 0\n        e = x\n\n        while (s <= e):\n            mid = s + (e-s) // 2\n            square = mid * mid\n\n            if square == x:\n                return mid\n            elif square < x:\n                ans = mid\n                s = mid + 1\n            else:\n                e = mid - 1\n\n        return ans\n\n    def mySqrt(self, x: int) -> int:\n        return self.binary_search(x)"
          ]
        ],
        "starter": "class Solution:\n    def binary_search(self, x):\n        raise NotImplementedError\n\n    def mySqrt(self, x: int):\n        raise NotImplementedError\n"
      },
      {
        "title": "Bubble Sort",
        "page": 11,
        "id": "search-sort-13",
        "description": [
          "Advantages of Bubble Sort:",
          "Bubble sort is easy to understand and implement.\nIt does not require any additional memory space.\nIt is a stable sorting algorithm, meaning that elements with the same value\nmaintain their relative order in the sorted output.",
          "Disadvantages of Bubble Sort:",
          "Bubble sort has a time complexity of O(n2) which makes it very slow for large\ndata sets.\nBubble sort has almost no or limited real world applications. It is mostly used in\nacademics to teach different ways of sorting."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def bubbleSort(self,arr):\n\n        n = len(arr)\n        for i in range(n):\n            swapped = False\n\n            for j in range(0, n-1-i):\n                if arr[j] >= arr[j+1]:\n                    arr[j], arr[j+1] = arr[j+1], arr[j]\n                    swapped = True\n\n            if not swapped:\n                break"
          ]
        ],
        "starter": "class Solution:\n    def bubbleSort(self, arr):\n        raise NotImplementedError\n"
      },
      {
        "title": "Selection Sort",
        "page": 12,
        "id": "search-sort-14",
        "description": [
          "Time Complexity: O(n2) ,as there are two nested loops:",
          "One loop to select an element of Array one by one = O(n)\nAnother loop to compare that element with every other Array element = O(n)\nTherefore overall complexity = O(n) * O(n) = O(n*n) = O(n2)",
          "Auxiliary Space: O(1) as the only extra memory used is for temporary variables.",
          "Advantages of Selection Sort",
          "Easy to understand and implement, making it ideal for teaching basic sorting\nconcepts.\nIt requires less number of swaps (or memory writes) compared to many other\nstandard algorithms. Only cycle sort beats it in terms of memory writes.\nTherefore it can be simple algorithm choice when memory writes are costly.\nBest used for small datasets, educational purposes, or when memory usage\nneeds to be minimal.",
          "Disadvantages of the Selection Sort",
          "Selection sort has a time complexity of O(n^2) makes it slower compared to\nalgorithms like Quick Sort or Merge Sort.\nDoes not maintain the relative order of equal elements which means it is not\nstable.",
          "Heap Sort algorithm is based on Selection Sort."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def selectionSort(self, arr):\n        n = len(arr)\n\n        for i in range(n-1):\n            min_index = i\n\n            for j in range(i+1, n):\n                if arr[j] < arr[min_index]:\n                    min_index = j\n\n            arr[i], arr[min_index] = arr[min_index], arr[i]"
          ]
        ],
        "starter": "class Solution:\n    def selectionSort(self, arr):\n        raise NotImplementedError\n"
      },
      {
        "title": "Insertion Sort",
        "page": 13,
        "id": "search-sort-15",
        "description": [
          "Time Complexity",
          "Best case: O(n), If the list is already sorted, where n is the number of elements in\nthe list.\nAverage case: O(n2), If the list is randomly ordered\nWorst case: O(n2), If the list is in reverse order",
          "Space Complexity",
          "Auxiliary Space: O(1), Insertion sort requires O(1) additional space, making it a space-\nefficient sorting algorithm.",
          "Advantages",
          "Stable sorting algorithm.\nEfficient for small lists and nearly sorted lists.\nAdoptive. the number of inversions is directly proportional to number of swaps.\nFor example, no swapping happens for a sorted array and it takes O(n) time only.",
          "Disadvantages",
          "Inefficient for large lists.\nNot as efficient as other sorting algorithms (e.g., merge sort, quick sort) for most\ncases.",
          "Applications: Insertion sort is commonly used in situations where:",
          "The list is small or nearly sorted.\nSimplicity and stability are important.\nUsed as a subroutine in Bucket Sort\nCan be useful when array is already almost sorted (very few inversions)"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def insertionSort(self, arr):\n\n        n = len(arr)\n\n        for i in range(1, n):\n            key = arr[i]\n\n            j = i - 1\n            while j >= 0 and arr[j] > key:\n                arr[j+1] = arr[j]\n                j -= 1\n\n            arr[j+1] = key"
          ]
        ],
        "starter": "class Solution:\n    def insertionSort(self, arr):\n        raise NotImplementedError\n"
      },
      {
        "title": "Merge Sort",
        "page": 13,
        "id": "search-sort-16",
        "description": [
          "Time Complexity:\nAverage Case: O(n log n), When the array is randomly ordered.\nWorst Case: O(n log n), When the array is sorted in reverse order.",
          "Auxiliary Space: O(n), Additional space is required for the temporary array used\nduring merging.",
          "Advantages",
          "Stability : Merge sort is a stable sorting algorithm, which means it maintains the\nrelative order of equal elements in the input array.\nGuaranteed worst-case performance: Merge sort has a worst-case time\ncomplexity of O(N logN) , which means it performs well even on large datasets.\nSimple to implement: The divide-and-conquer approach is straightforward.\nNaturally Parallel : We independently merge subarrays that makes it suitable for\nparallel processing.",
          "Disadvantages",
          "Space complexity: Merge sort requires additional memory to store the merged\nsub-arrays during the sorting process.\nNot in-place: Merge sort is not an in-place sorting algorithm, which means it\nrequires additional memory to store the sorted data. This can be a disadvantage\nin applications where memory usage is a concern.\nMerge Sort is Slower than QuickSort in general as QuickSort is more cache\nfriendly because it works in-place."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def merge(self, arr, l, mid, r):\n        left = arr[l:mid + 1]\n        right = arr[mid + 1:r + 1]\n\n        i = j = 0\n        k = l\n\n        while i < len(left) and j < len(right):\n            if left[i] <= right[j]:\n                arr[k] = left[i]\n                i += 1\n            else:\n                arr[k] = right[j]\n                j += 1\n            k += 1\n\n        while i < len(left):\n            arr[k] = left[i]\n            i += 1\n            k += 1\n\n        while j < len(right):\n            arr[k] = right[j]\n            j += 1\n    def mergeSort(self, arr, l, r):\n        if l >= r:\n            return\n\n        mid = (l + r) // 2\n        self.mergeSort(arr, l, mid)\n        self.mergeSort(arr, mid + 1, r)\n        self.merge(arr, l, mid, r)"
          ]
        ],
        "starter": "class Solution:\n    def merge(self, arr, l, mid, r):\n        raise NotImplementedError\n\n    def mergeSort(self, arr, l, r):\n        raise NotImplementedError\n"
      },
      {
        "title": "Quick Sort",
        "page": 15,
        "id": "search-sort-17",
        "description": [
          "Time Complexity:",
          "Best Case: (Ω(n log n)), Occurs when the pivot element divides the array into two\nequal halves.\nAverage Case (θ(n log n)), On average, the pivot divides the array into two parts,\nbut not necessarily equal.\nWorst Case: (O(n²)), Occurs when the smallest or largest element is always\nchosen as the pivot (e.g., sorted arrays).",
          "Advantages of Quick Sort",
          "It is a divide-and-conquer algorithm that makes it easier to solve problems.\nIt is efficient on large data sets.\nIt has a low overhead, as it only requires a small amount of memory to function.\nIt is Cache Friendly as we work on the same array to sort and do not copy data to\nany auxiliary array.\nFastest general purpose algorithm for large data when stability is not required.\nIt is tail recursive and hence all the tail call optimization can be done.",
          "Disadvantages of Quick Sort",
          "It has a worst-case time complexity of O(n2), which occurs when the pivot is\nalways max or min element\nIt is not a good choice for small data sets.\nIt is not a stable sort, meaning that if two elements have the same key, their\nrelative order will not be preserved in the sorted output in case of quick sort,\nbecause here we are swapping elements according to the pivot's position\n(without considering their original positions)."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def partition(self, arr, low, high):\n        pivot = arr[high]\n        idx = low - 1\n\n        for j in range(low, high):\n            if arr[j] <= pivot:\n                idx += 1\n        arr[idx + 1], arr[high] = arr[high], arr[idx + 1]\n        return idx + 1\n\n    def quickSort(self, arr, low, high):\n        if low < high:\n            pi = self.partition(arr, low, high)\n            self.quickSort(arr, low, pi - 1)\n            self.quickSort(arr, pi + 1, high)"
          ]
        ],
        "starter": "class Solution:\n    def partition(self, arr, low, high):\n        raise NotImplementedError\n\n    def quickSort(self, arr, low, high):\n        raise NotImplementedError\n"
      },
      {
        "title": "Book Allocation Problem",
        "page": 16,
        "id": "search-sort-18",
        "description": [
          "You are given an array arr[] where arr[i] is the number of pages in the i-th book.\nThere are m students. Allocate contiguous books to students such that:",
          "Each student gets at least one book\nA book is allocated to only one student\nThe maximum pages assigned to any student is minimized",
          "Return that minimum possible maximum."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def isPossible(self, arr, n, m, maxPages):\n        students = 1\n        pages = 0\n\n        for i in range(n):\n            if pages + arr[i] <= maxPages:\n                pages += arr[i]\n            else:\n                students += 1\n                pages = arr[i]\n                if students > m:\n                    return False\n\n        return True\n\n    def findPages(self, arr, n, m):\n        # Edge case: not enough books\n        if m > n:\n            return -1\n\n        low = max(arr)\n        high = sum(arr)\n        ans = -1\n\n        while low <= high:\n            mid = (low + high) // 2\n\n            if self.isPossible(arr, n, m, mid):\n                ans = mid\n                high = mid - 1   # try to minimize\n            else:\n                low = mid + 1\n\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def isPossible(self, arr, n, m, maxPages):\n        raise NotImplementedError\n\n    def findPages(self, arr, n, m):\n        raise NotImplementedError\n"
      },
      {
        "title": "Aggressive Cows",
        "page": 17,
        "id": "search-sort-19",
        "description": [
          "You are given positions of stalls (array stalls[]) and an integer k (number of cows).\nPlace the cows in stalls such that the minimum distance between any two cows is\nmaximized.",
          "Return that maximum possible minimum distance."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def canPlace(self, stalls, k, dist):\n        count = 1              # first cow placed\n        last_pos = stalls[0]\n\n        for i in range(1, len(stalls)):\n            if stalls[i] - last_pos >= dist:\n                count += 1\n                last_pos = stalls[i]\n                if count == k:\n                    return True\n\n        return False\n\n    def aggressiveCows(self, stalls, k):\n        stalls.sort()\n\n        low = 1\n        high = stalls[-1] - stalls[0]\n        ans = 0\n\n        while low <= high:\n            mid = (low + high) // 2\n\n            if self.canPlace(stalls, k, mid):\n                ans = mid           # feasible, try bigger distance\n                low = mid + 1\n            else:\n                high = mid - 1      # not feasible, reduce distance\n\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def canPlace(self, stalls, k, dist):\n        raise NotImplementedError\n\n    def aggressiveCows(self, stalls, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Painterʼs Partition Problem",
        "page": 17,
        "id": "search-sort-20",
        "description": [
          "You are given n boards, where arr[i] is the length of the i-th board, and k painters.\nEach painter paints contiguous boards, each board is painted by only one painter,\nand all painters paint at the same rate (1 unit length per unit time).",
          "Find the minimum time required to paint all boards."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def isPossible(self, arr, n, k, maxTime):\n        painters = 1\n        curr_time = 0\n\n        for length in arr:\n            if curr_time + length <= maxTime:\n            else:\n                painters += 1\n                curr_time = length\n                if painters > k:\n                    return False\n\n        return True\n\n    def minTime(self, arr, n, k):\n        # Edge case: more painters than boards\n        if k > n:\n            return max(arr)\n\n        low = max(arr)\n        high = sum(arr)\n        ans = high\n\n        while low <= high:\n            mid = (low + high) // 2\n\n            if self.isPossible(arr, n, k, mid):\n                ans = mid\n                high = mid - 1   # try smaller max time\n            else:\n                low = mid + 1\n\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def isPossible(self, arr, n, k, maxTime):\n        raise NotImplementedError\n\n    def minTime(self, arr, n, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Search a 2D Matrix",
        "page": 18,
        "id": "search-sort-21",
        "description": [
          "You are given an m x n integer matrix matrix with the following two properties:",
          "Each row is sorted in non-decreasing order.\nThe first integer of each row is greater than the last integer of the previous row.\nGiven an integer target, return true if target is in matrix or false otherwise.",
          "You must write a solution in O(log(m * n)) time complexity."
        ],
        "reference": [
          [
            "code",
            "\"\"\"\nTreat 2D matrix as a 1D sorted array\" problem.\n\nSo instead of doing binary search on rows and then columns, we can perfor\n\"\"\"\nclass Solution:\n    def searchMatrix(self, matrix, target):\n\n        rows = len(matrix)\n        cols = len(matrix[0])\n\n        left = 0\n        right = rows * cols - 1\n\n        while left <= right:\n\n            mid = (left + right) // 2\n\n            row = mid // cols\n            value = matrix[row][col]\n\n            if value == target:\n                return True\n\n            elif value < target:\n                left = mid + 1\n\n            else:\n                right = mid - 1\n\n        return False"
          ]
        ],
        "starter": "class Solution:\n    def searchMatrix(self, matrix, target):\n        raise NotImplementedError\n"
      },
      {
        "title": "Split Array Largest Sum",
        "page": 19,
        "id": "search-sort-22",
        "description": [
          "Given an integer array nums and an integer k, split nums into k non-empty subarrays\nsuch that the largest sum of any subarray is minimized.",
          "Return the minimized largest sum of the split. A subarray is a contiguous part of the\narray.",
          "Input: nums = [7,2,5,10,8], k = 2\nOutput: 18\nExplanation: There are four ways to split nums into two subarrays.\nThe best way is to split it into [7,2,5] and [10,8], where the largest sum among the\ntwo subarrays is only 18."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def splitArray(self, nums, k):\n\n        def canSplit(max_sum):\n\n            count = 1\n            current = 0\n\n            for num in nums:\n\n                if current + num > max_sum:\n                    count += 1\n                    current = num\n                else:\n                    current += num\n\n            return count <= k\n\n        left = max(nums)\n        right = sum(nums)\n\n        while left < right:\n\n            mid = (left + right) // 2\n\n            if canSplit(mid):\n            else:\n                left = mid + 1\n\n        return left"
          ]
        ],
        "starter": "class Solution:\n    def splitArray(self, nums, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Minimum Number of Days to Make m Bouquets",
        "page": 20,
        "id": "search-sort-23",
        "description": [
          "You are given an integer array bloomDay, an integer m and an integer k. You want to\nmake m bouquets. To make a bouquet, you need to use k adjacent flowers from the\ngarden.",
          "The garden consists of n flowers, the ith flower will bloom in the bloomDay[i] and\nthen can be used in exactly one bouquet.",
          "Return the minimum number of days you need to wait to be able to make m bouquets\nfrom the garden. If it is impossible to make m bouquets return -1."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def minDays(self, bloomDay, m, k):\n\n        n = len(bloomDay)\n\n        if m * k > n:\n            return -1\n\n        def canMake(day):\n\n            bouquets = 0\n            flowers = 0\n\n            for bloom in bloomDay:\n\n                if bloom <= day:\n\n                    flowers += 1\n\n                    if flowers == k:\n                        bouquets += 1\n                        flowers = 0\n\n                else:\n                    flowers = 0\n\n            return bouquets >= m\n\n        left = min(bloomDay)\n        right = max(bloomDay)\n\n        while left < right:\n\n            mid = (left + right) // 2\n\n            if canMake(mid):\n                right = mid\n            else:\n        return left"
          ]
        ],
        "starter": "class Solution:\n    def minDays(self, bloomDay, m, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Random Pick with Weight",
        "page": 21,
        "id": "search-sort-24",
        "description": [
          "You are given a 0-indexed array of positive integers w where w[i] describes the\nweight of the ith index.",
          "You need to implement the function pickIndex(), which randomly picks an index in the\nrange [0, w.length - 1] (inclusive) and returns it. The probability of picking an index i\nis w[i] / sum(w).",
          "For example, if w = [1, 3], the probability of picking index 0 is 1 / (1 + 3) = 0.25 (i.e.,\n25%), and the probability of picking index 1 is 3 / (1 + 3) = 0.75 (i.e., 75%).",
          "Input: [\"Solution\",\"pickIndex\"] [[[1]],[]] Output: [null,0]"
        ],
        "reference": [
          [
            "code",
            "import random\n\nclass Solution:\n\n    def __init__(self, w):\n\n        self.prefix = []\n\n        running = 0\n\n        for weight in w:\n            running += weight\n            self.prefix.append(running)\n\n        self.total = running\n\n    def pickIndex(self):\n\n        target = random.randint(1, self.total)\n\n        left = 0\n        right = len(self.prefix) - 1\n\n        while left < right:\n\n            mid = (left + right) // 2\n\n            if self.prefix[mid] >= target:\n                right = mid\n            else:\n                left = mid + 1\n\n        return left\n\n## Cleaner version\n\nimport random\nimport bisect\n    def __init__(self, w):\n\n        self.prefix = []\n\n        running = 0\n\n        for x in w:\n            running += x\n            self.prefix.append(running)\n\n        self.total = running\n\n    def pickIndex(self):\n\n        target = random.randint(1, self.total)\n\n        return bisect.bisect_left(\n            self.prefix,\n            target\n        )"
          ]
        ],
        "starter": "class Solution:\n    def __init__(self, w):\n        raise NotImplementedError\n\n    def pickIndex(self):\n        raise NotImplementedError\n"
      },
      {
        "title": "Find Peak Element",
        "page": 22,
        "id": "search-sort-25",
        "description": [
          "A peak element is an element that is strictly greater than its neighbors.",
          "Given a 0-indexed integer array nums, find a peak element, and return its index. If the\narray contains multiple peaks, return the index to any of the peaks.",
          "You may imagine that nums[-1] = nums[n] = -∞. In other words, an element is always\nconsidered to be strictly greater than a neighbor that is outside the array.",
          "You must write an algorithm that runs in O(log n) time."
        ],
        "reference": [
          [
            "code",
            "\"\"\"\nThis is one of the most elegant binary search problems because the array\nyet we can still use binary search.\n\nWhy It Works:\n\nAt every step we eliminate half the array.\n\nThe key theorem:\nIf nums[mid] < nums[mid+1], there is guaranteed to be a peak on the right\nand\nIf nums[mid] > nums[mid+1], there is guaranteed to be a peak on the left\n\nThat's why binary search is valid even though the array isn't sorted.\n\"\"\"\n\nclass Solution:\n    def findPeakElement(self, nums):\n\n        left = 0\n        right = len(nums) - 1\n            mid = (left + right) // 2\n\n            if nums[mid] < nums[mid + 1]:\n                left = mid + 1\n            else:\n                right = mid\n\n        return left"
          ]
        ],
        "starter": "class Solution:\n    def findPeakElement(self, nums):\n        raise NotImplementedError\n"
      }
    ]
  },
  {
    "id": "stacks-queues",
    "title": "Stacks and Queues",
    "source": "dsa-sources/04-stacks-queues.pdf",
    "problems": [
      {
        "title": "Insert and Pop in stack",
        "page": 1,
        "id": "stacks-queues-1",
        "description": [],
        "reference": [
          [
            "code",
            "from collections import deque\nstack = deque()\n\nstack.append('a')\nstack.append('b')\nstack.append('c')\n\nprint('Initial stack:', stack)\n\nprint('\\nElements popped from stack:')\nprint(stack.pop())\nprint(stack.pop())\nprint(stack.pop())\n\nprint('\\nStack after elements are popped:', stack)\n\nInitial stack: deque(['a', 'b', 'c'])\n\nElements popped from stack:\nc\nb\na\n\nStack after elements are popped: deque([])"
          ]
        ],
        "starter": "def solve(*args):\n    raise NotImplementedError\n"
      },
      {
        "title": "Stack Implementation",
        "page": 1,
        "id": "stacks-queues-2",
        "description": [],
        "reference": [
          [
            "code",
            "class Stack:\n  def __init__(self):\n    self.stack = []\n\n  def push(self, element):\n    self.stack.append(element)\n\n  def pop(self):\n    if self.isEmpty():\n      return \"Stack is empty\"\n    return self.stack.pop()\n\n  def peek(self):\n    if self.isEmpty():\n      return \"Stack is empty\"\n    return self.stack[-1]\n\n  def isEmpty(self):\n    return len(self.stack) == 0\n\n  def size(self):\n    return len(self.stack)\n\nmyStack = Stack()\n\nmyStack.push('A')\nmyStack.push('B')\nmyStack.push('C')\nprint(\"Stack: \", myStack.stack)\nprint(\"Pop: \", myStack.pop())\nprint(\"Stack after Pop: \", myStack.stack)\nprint(\"Peek: \", myStack.peek())\nprint(\"isEmpty: \", myStack.isEmpty())\nprint(\"Size: \", myStack.size())\n\nStack:  ['A', 'B', 'C']\nPop:  C\nStack after Pop:  ['A', 'B']\nPeek:  B\nisEmpty:  False\nSize:  2"
          ]
        ],
        "starter": "class Stack:\n  def __init__(self):\n      raise NotImplementedError\n\n  def push(self, element):\n      raise NotImplementedError\n\n  def pop(self):\n      raise NotImplementedError\n\n  def peek(self):\n      raise NotImplementedError\n\n  def isEmpty(self):\n      raise NotImplementedError\n\n  def size(self):\n      raise NotImplementedError\n"
      },
      {
        "title": "Two Stacks",
        "page": 2,
        "id": "stacks-queues-3",
        "description": [
          "Design a data structure, which represents two stacks using only one array common\nfor both stacks. The data structure should support the following operations:",
          "push1(NUM) - Push ‘NUMʼ into stack1.\npush2(NUM) - Push ‘NUMʼ into stack2.\npop1() - Pop out a top element from stack1 and return popped element, in case\nof underflow return -1.\npop2() - Pop out a top element from stack2 and return popped element, in case\nof underflow return -1.",
          "There are 2 types of queries in the input"
        ],
        "reference": [
          [
            "code",
            "from os import *\nfrom sys import *\nfrom collections import *\nfrom math import *\n\nclass TwoStack:\n    def __init__(self, n):\n        self.n = n\n        self.arr = [0] * n\n        self.top1 = -1\n        self.top2 = n\n\n    def push1(self, num):\n        if self.top1 + 1 < self.top2:\n            self.top1 += 1\n            self.arr[self.top1] = num\n\n    def push2(self, num):\n        if self.top1 + 1 < self.top2:\n            self.top2 -= 1\n            self.arr[self.top2] = num\n\n    def pop1(self):\n        if self.top1 == -1:\n            return -1\n        val = self.arr[self.top1]\n        self.top1 -= 1\n        return val\n    def pop2(self):\n        if self.top2 == self.n:\n            return -1\n        val = self.arr[self.top2]\n        self.top2 += 1\n        return val"
          ]
        ],
        "starter": "class TwoStack:\n    def __init__(self, n):\n        raise NotImplementedError\n\n    def push1(self, num):\n        raise NotImplementedError\n\n    def push2(self, num):\n        raise NotImplementedError\n\n    def pop1(self):\n        raise NotImplementedError\n\n    def pop2(self):\n        raise NotImplementedError\n"
      },
      {
        "title": "Reverse an array using stack",
        "page": 3,
        "id": "stacks-queues-4",
        "description": [],
        "reference": [
          [
            "code",
            "def reverse(arr):\n    stack = Stack()\n    ans = []\n\n    for i in arr:\n        stack.push(i)\n\n    while stack.size() > 0:\n        top = stack.peek()\n        stack.pop()\n        ans.append(top)\n\n    return ans\n\narr = [1, 2, 3, 4]\nans = reverse(arr)\nprint(ans)\n\n[4, 3, 2, 1]"
          ]
        ],
        "starter": "def reverse(arr):\n    raise NotImplementedError\n"
      },
      {
        "title": "Delete middle element from stack",
        "page": 3,
        "id": "stacks-queues-5",
        "description": [],
        "reference": [
          [
            "code",
            "def solve(inputStack, count, size):\n    if size // 2 == count:\n        inputStack.pop()\n        return\n\n    num = inputStack.pop()\n    solve(inputStack, count+1, size)\n    inputStack.append(num)\n\ndef deleteMiddle(inputStack, N):\n    count = 0\n    solve(inputStack, count, N)"
          ]
        ],
        "starter": "def solve(inputStack, count, size):\n    raise NotImplementedError\n\ndef deleteMiddle(inputStack, N):\n    raise NotImplementedError\n"
      },
      {
        "title": "Valid Parenthesis",
        "page": 3,
        "id": "stacks-queues-6",
        "description": [],
        "reference": [
          [
            "code",
            "from collections import deque\n\ndef isValidParenthesis(s: str) -> bool:\n    stack = deque()\n\n    mapping = {\n        ')': '(',\n        '}': '{',\n        ']': '['\n    }\n    for ch in s:\n        if ch in \"({[\":\n            stack.append(ch)\n        else:\n            if not stack or stack[-1] != mapping[ch]:\n                return False\n            stack.pop()\n\n    return not stack"
          ]
        ],
        "starter": "def isValidParenthesis(s: str):\n    raise NotImplementedError\n"
      },
      {
        "title": "Insert An Element At Its Bottom In A Given Stack",
        "page": 4,
        "id": "stacks-queues-7",
        "description": [],
        "reference": [
          [
            "code",
            "from collections import *\n\ndef pushAtBottom(myStack: deque, x: int):\n        if not myStack:\n                myStack.append(x)\n                return\n\n        top = myStack.pop()\n        pushAtBottom(myStack, x)\n\n        myStack.append(top)\n        return myStack"
          ]
        ],
        "starter": "def pushAtBottom(myStack: deque, x: int):\n    raise NotImplementedError\n"
      },
      {
        "title": "Reverse a stack using recursion",
        "page": 4,
        "id": "stacks-queues-8",
        "description": [],
        "reference": [
          [
            "code",
            "from typing import List\nfrom collections import deque\n\ndef insertAtBottom(stack, x):\n    if not stack:\n        stack.append(x)\n        return\n\n    top = stack.pop()\n    insertAtBottom(stack, x)\n    stack.append(top)\n\ndef reverseStack(stack: List[int]) -> None:\n    if not stack:\n        return\n\n    # Step 1: pop top\n    top = stack.pop()\n\n    # Step 2: reverse remaining stack\n    reverseStack(stack)\n\n    # Step 3: insert popped element at bottom\n    insertAtBottom(stack, top)"
          ]
        ],
        "starter": "def insertAtBottom(stack, x):\n    raise NotImplementedError\n\ndef reverseStack(stack: List[int]):\n    raise NotImplementedError\n"
      },
      {
        "title": "Min Stack",
        "page": 4,
        "id": "stacks-queues-9",
        "description": [
          "constant time.",
          "Implement the MinStack class:",
          "MinStack() initializes the stack object.",
          "void push(int value) pushes the element value onto the stack.\nvoid pop() removes the element on the top of the stack.\nint top() gets the top element of the stack.\nint getMin() retrieves the minimum element in the stack.",
          "You must implement a solution with O(1) time complexity for each function."
        ],
        "reference": [
          [
            "code",
            "class MinStack:\n\n    def __init__(self):\n        self.stack = []\n        self.minStack = []\n\n    def push(self, val: int) -> None:\n\n        self.stack.append(val)\n\n        if not self.minStack:\n            self.minStack.append(val)\n        else:\n            self.minStack.append(\n                min(val, self.minStack[-1])\n            )\n\n    def pop(self) -> None:\n        self.stack.pop()\n        self.minStack.pop()\n\n    def top(self) -> int:\n        return self.stack[-1]\n\n    def getMin(self) -> int:\n        return self.minStack[-1]"
          ]
        ],
        "starter": "class MinStack:\n    def __init__(self):\n        raise NotImplementedError\n\n    def push(self, val: int):\n        raise NotImplementedError\n\n    def pop(self):\n        raise NotImplementedError\n\n    def top(self):\n        raise NotImplementedError\n\n    def getMin(self):\n        raise NotImplementedError\n"
      },
      {
        "title": "Sort a Stack",
        "page": 5,
        "id": "stacks-queues-10",
        "description": [
          "Youʼre given a stack consisting of 'N' integers. Your task is to sort this stack in\ndescending order using recursion."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\ndef insertSorted(stack, x):\n    # Base case:\n    # If stack is empty OR top element is >= x (descending order)\n    if not stack or stack[-1] >= x:\n        stack.append(x)\n        return\n\n    # Pop top and recurse\n    insertSorted(stack, x)\n\n    # Push back\n    stack.append(top)\n\ndef sortStack(stack):\n    # Base case\n    if not stack:\n        return\n\n    # Pop top\n    top = stack.pop()\n\n    # Sort remaining stack\n    sortStack(stack)\n\n    # Insert popped element in sorted order\n    insertSorted(stack, top)"
          ]
        ],
        "starter": "def insertSorted(stack, x):\n    raise NotImplementedError\n\ndef sortStack(stack):\n    raise NotImplementedError\n"
      },
      {
        "title": "Redundant Brackets",
        "page": 6,
        "id": "stacks-queues-11",
        "description": [
          "Given valid mathematical expressions in the form of a string. You are supposed to\nreturn true if the given expression contains a pair of redundant brackets, else return\nfalse. The given string only contains ‘(‘, ʼ)ʼ, ‘+ʼ, ‘-ʼ, ‘*ʼ, ‘/ʼ and lowercase English letters."
        ],
        "reference": [
          [
            "code",
            "def findRedundantBrackets(s: str) -> bool:\n    stack = []\n\n    for ch in s:\n        if ch != ')':\n            stack.append(ch)\n        else:\n            has_operator = False\n\n            while stack and stack[-1] != '(':\n                if stack[-1] in '+-*/':\n                    has_operator = True\n                stack.pop()\n\n            stack.pop()\n\n            if not has_operator:\n                return True\n\n    return False"
          ]
        ],
        "starter": "def findRedundantBrackets(s: str):\n    raise NotImplementedError\n"
      },
      {
        "title": "Daily Temperatures (LeetCode 739)",
        "page": 6,
        "id": "stacks-queues-12",
        "description": [
          "Difficulty: Medium",
          "Given an array temperatures, return an array answer such that:\nanswer[i] = number of days you have to wait after day i to get a warmer temperature.",
          "If no warmer day exists, answer[i] = 0."
        ],
        "reference": [
          [
            "code",
            "# O(N^2)\ndef dailyTemperatures(temperatures):\n    n = len(temperatures)\n    ans = [0] * n\n\n    for i in range(n):\n        for j in range(i + 1, n):\n            if temperatures[j] > temperatures[i]:\n                ans[i] = j - i\n                break\n\n    return ans\n\n# O(n)\nclass Solution:\n    def dailyTemperatures(self, temperatures):\n        n = len(temperatures)\n        ans = [0] * n\n        stack = []\n\n        for i, temp in enumerate(temperatures):\n\n            while stack and temp > temperatures[stack[-1]]:\n                idx = stack.pop()\n                ans[idx] = i - idx\n\n            stack.append(i)\n\n        return ans"
          ]
        ],
        "starter": "def dailyTemperatures(temperatures):\n    raise NotImplementedError\n\nclass Solution:\n    def dailyTemperatures(self, temperatures):\n        raise NotImplementedError\n"
      },
      {
        "title": "Minimum Cost To Make String Valid",
        "page": 7,
        "id": "stacks-queues-13",
        "description": [
          "Ninja has been given a string ‘STRʼ containing either ‘{ʼ or ‘}ʼ. 'STRʼ is called valid if all\nthe brackets are balanced. Formally for each opening bracket, there must be a\nclosing bracket right to it.",
          "For Example: “{}{}”, “{{}}”, “{{}{}}” are valid strings while “}{}”, “{}}{{}”, “{{}}}{“ are not\nvalid strings. Ninja wants to make ‘STRʼ valid by performing some operations on it. In\none operation, he can convert ‘{ʼ into ‘}ʼ or vice versa, and the cost of one such\noperation is 1.",
          "Your task is to help Ninja determine the minimum cost to make ‘STRʼ valid."
        ],
        "reference": [
          [
            "code",
            "def minimumCostToMakeStringValid(str):\n    n = len(str)\n\n    if n % 2 != 0:\n        return -1\n\n    open_brackets = 0\n    close_brackets = 0\n\n    for ch in str:\n        if ch == '{':\n        else:  # ch == '}'\n            if open_brackets > 0:\n                open_brackets -= 1\n            else:\n                close_brackets += 1\n\n    # Each two unmatched brackets need one flip\n    cost = (open_brackets + 1) // 2 + (close_brackets + 1) // 2\n    return cost"
          ]
        ],
        "starter": "def minimumCostToMakeStringValid(str):\n    raise NotImplementedError\n"
      },
      {
        "title": "Next Smaller Element",
        "page": 8,
        "id": "stacks-queues-14",
        "description": [
          "You are given an array 'ARR' of integers of length N. Your task is to find the next\nsmaller element for each of the array elements. Next Smaller Element for an array\nelement is the first element to the right of that element which has a value strictly\nsmaller than that element.",
          "If for any array element the next smaller element does not exist, you should print -1\nfor that array element.",
          "If the given array is [ 2, 3, 1], we need to return [1, 1, -1]. Because for 2, 1 is the Next\nSmaller element. For 3, 1 is the Next Smaller element and for 1, there is no next\nsmaller element hence the answer for this element is -1."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\ndef nextSmallerElement(arr,n):\n    s = deque()\n    ans = [0]* n\n    s.append(-1)\n\n    for i in range(n-1, -1, -1):\n        curr = arr[i]\n\n        while(s[-1] != -1 and s[-1] >= curr):\n            s.pop()\n\n        ans[i] = s[-1]\n        s.append(arr[i])\n\n    return ans"
          ]
        ],
        "starter": "def nextSmallerElement(arr, n):\n    raise NotImplementedError\n"
      },
      {
        "title": "Next Greater Element",
        "page": 8,
        "id": "stacks-queues-15",
        "description": [
          "Given an array, for every element find the first greater element on its right."
        ],
        "reference": [
          [
            "code",
            "def nextGreaterElement(nums):\n    n = len(nums)\n    ans = [-1] * n\n\n    for i in range(n):\n        for j in range(i + 1, n):\n            if nums[j] > nums[i]:\n                ans[i] = nums[j]\n    return ans"
          ]
        ],
        "starter": "def nextGreaterElement(nums):\n    raise NotImplementedError\n"
      },
      {
        "title": "Largest Rectangle in Histogram",
        "page": 9,
        "id": "stacks-queues-16",
        "description": [
          "Given an array of integers heights representing the histogram's bar height where the\nwidth of each bar is 1, return the area of the largest rectangle in the histogram."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def nextSmallerElement(self, arr, n):\n        s = deque()\n        ans = [0]* n\n\n        for i in range(n-1, -1, -1):\n            curr = arr[i]\n\n            while s and arr[s[-1]] >= curr:\n                s.pop()\n\n            ans[i] = s[-1] if s else n\n            s.append(i)\n\n        return ans\n\n    def prevSmallerElement(self, arr, n):\n        s = deque()\n        ans = [0]* n\n\n        for i in range(n):\n            curr = arr[i]\n            while s and arr[s[-1]] >= curr:\n                s.pop()\n\n            ans[i] = s[-1] if s else -1\n            s.append(i)\n\n        return ans\n\n    def largestRectangleArea(self, heights: List[int]) -> int:\n        n = len(heights)\n\n        prev1 = self.prevSmallerElement(heights, n)\n        next1 = self.nextSmallerElement(heights, n)\n        max_area = 0\n        for i in range(n):\n            length = next1[i] - prev1[i] - 1\n            max_area = max(length * heights[i], max_area)\n\n        return max_area"
          ]
        ],
        "starter": "class Solution:\n    def nextSmallerElement(self, arr, n):\n        raise NotImplementedError\n\n    def prevSmallerElement(self, arr, n):\n        raise NotImplementedError\n\n    def largestRectangleArea(self, heights: List[int]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Decode String (LeetCode 394)",
        "page": 9,
        "id": "stacks-queues-17",
        "description": [
          "Given an encoded string, return its decoded string.",
          "Encoding rule: k[encoded_string] where the encoded_string inside the brackets is\nrepeated exactly k times."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def decodeString(self, s: str) -> str:\n\n        stack = []\n        curr_num = 0\n        curr_str = \"\"\n\n        for ch in s:\n\n            if ch.isdigit():\n                curr_num = curr_num * 10 + int(ch)\n\n            elif ch == '[':\n                stack.append((curr_str, curr_num))\n                curr_str = \"\"\n                curr_num = 0\n\n            elif ch == ']':\n                prev_str, repeat = stack.pop()\n                curr_str = prev_str + curr_str * repeat\n\n            else:\n                curr_str += ch\n\n        return curr_str"
          ]
        ],
        "starter": "class Solution:\n    def decodeString(self, s: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "Basic Calculator",
        "page": 10,
        "id": "stacks-queues-18",
        "description": [
          "Given a string s representing a valid expression, implement a basic calculator to\nevaluate it, and return the result of the evaluation.",
          "Note: You are not allowed to use any built-in function which evaluates strings as\nmathematical expressions, such as eval().",
          "Input: s = \"1 + 1\"\nOutput: 2\nExample 2:",
          "Input: s = \" 2-1 + 2 \"\nOutput: 3",
          "Input: s = \"(1+(4+5+2)-3)+(6+8)\"\nOutput: 23"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def calculate(self, s: str) -> int:\n\n        stack = []\n\n        result = 0\n        number = 0\n        sign = 1\n            if ch.isdigit():\n                number = number * 10 + int(ch)\n\n            elif ch == '+':\n                result += sign * number\n                number = 0\n                sign = 1\n\n            elif ch == '-':\n                result += sign * number\n                number = 0\n                sign = -1\n\n            elif ch == '(':\n                stack.append(result)\n                stack.append(sign)\n\n                result = 0\n                sign = 1\n\n            elif ch == ')':\n                result += sign * number\n                number = 0\n\n                result *= stack.pop()   # sign\n                result += stack.pop()   # previous result\n\n        return result + sign * number"
          ]
        ],
        "starter": "class Solution:\n    def calculate(self, s: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "Basic Calculator II",
        "page": 11,
        "id": "stacks-queues-19",
        "description": [
          "Given a string s which represents an expression, evaluate this expression and return\nits value.",
          "The integer division should truncate toward zero.\nYou may assume that the given expression is always valid. All intermediate results will\nbe in the range of [-231, 231 - 1].",
          "Note: You are not allowed to use any built-in function which evaluates strings as\nmathematical expressions, such as eval().",
          "Input: s = \"3+2*2\"\nOutput: 7"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def calculate(self, s: str) -> int:\n\n        stack = []\n        num = 0\n        sign = \"+\"\n\n        for i, ch in enumerate(s):\n\n            if ch.isdigit():\n            if ch in \"+-*/\" or i == len(s) - 1:\n\n                if sign == \"+\":\n                    stack.append(num)\n\n                elif sign == \"-\":\n                    stack.append(-num)\n\n                elif sign == \"*\":\n                    stack.append(stack.pop() * num)\n\n                elif sign == \"/\":\n                    stack.append(int(stack.pop() / num))\n\n                sign = ch\n                num = 0\n\n        return sum(stack)"
          ]
        ],
        "starter": "class Solution:\n    def calculate(self, s: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "The Celebrity Problem",
        "page": 12,
        "id": "stacks-queues-20",
        "description": [
          "A celebrity is a person who is known to all but does not know anyone at a party. A\nparty is being organized by some people. A square matrix mat[][] of size n*n is used\nto represent people at the party such that if an element of row i and column j is set to\n1 it means ith person knows jth person. You need to return the index of the celebrity\nin the party, if the celebrity does not exist, return -1."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass Solution:\n    def celebrity(self, mat):\n        n = len(mat)\n        s = deque()\n\n        # Push all people into stack\n        for i in range(n):\n            s.append(i)\n\n        # Eliminate non-celebrities\n        while len(s) > 1:\n            a = s.pop()\n            b = s.pop()\n\n            if mat[a][b] == 1:  # a knows b → a can't be celebrity\n                s.append(b)\n            else:\n                s.append(a)\n\n        candidate = s.pop()\n\n        # Check row: candidate should know nobody\n        for i in range(n):\n            if i != candidate and mat[candidate][i] == 1:\n                return -1\n        for i in range(n):\n            if i != candidate and mat[i][candidate] == 0:\n                return -1\n\n        return candidate"
          ]
        ],
        "starter": "class Solution:\n    def celebrity(self, mat):\n        raise NotImplementedError\n"
      },
      {
        "title": "Max rectangle",
        "page": 13,
        "id": "stacks-queues-21",
        "description": [
          "You are given a 2D binary matrix mat[ ][ ], where each cell contains either 0 or 1. Your\ntask is to find the maximum area of a rectangle that can be formed using only 1's\nwithin the matrix."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\nfrom typing import List\n\nclass Solution:\n    def nextSmallerElement(self, arr, n):\n        s = deque()\n        ans = [0]* n\n\n        for i in range(n-1, -1, -1):\n            curr = arr[i]\n\n            while s and arr[s[-1]] >= curr:\n                s.pop()\n\n            ans[i] = s[-1] if s else n\n            s.append(i)\n\n        return ans\n\n    def prevSmallerElement(self, arr, n):\n        s = deque()\n        ans = [0]* n\n\n        for i in range(n):\n            curr = arr[i]\n            while s and arr[s[-1]] >= curr:\n                s.pop()\n\n            ans[i] = s[-1] if s else -1\n            s.append(i)\n\n        return ans\n\n    def largestRectangleArea(self, heights: List[int]) -> int:\n        n = len(heights)\n\n        prev1 = self.prevSmallerElement(heights, n)\n        next1 = self.nextSmallerElement(heights, n)\n        max_area = 0\n        for i in range(n):\n            length = next1[i] - prev1[i] - 1\n            max_area = max(length * heights[i], max_area)\n\n        return max_area\n    def largestRectangleArea(self, heights):\n        stack = []\n        max_area = 0\n        n = len(heights)\n\n        for i in range(n + 1):\n            curr = heights[i] if i < n else 0\n\n            while stack and heights[stack[-1]] > curr:\n                h = heights[stack.pop()]\n                width = i if not stack else i - stack[-1] - 1\n                max_area = max(max_area, h * width)\n\n            stack.append(i)\n\n        return max_area\n\n    def maxArea(self, mat):\n        n = len(mat)\n        m = len(mat[0])\n        area = self.largestRectangleArea(mat[0])\n\n        for i in range(1, n):\n            for j in range(m):\n                if mat[i][j] != 0:\n                    mat[i][j] += mat[i-1][j]\n                else:\n                    mat[i][j] = 0\n            new_area = self.largestRectangleArea(mat[i])\n            area = max(new_area, area)\n        return area"
          ]
        ],
        "starter": "class Solution:\n    def nextSmallerElement(self, arr, n):\n        raise NotImplementedError\n\n    def prevSmallerElement(self, arr, n):\n        raise NotImplementedError\n\n    def largestRectangleArea(self, heights: List[int]):\n        raise NotImplementedError\n\n    def maxArea(self, mat):\n        raise NotImplementedError\n"
      },
      {
        "title": "N Stacks In An Array",
        "page": 14,
        "id": "stacks-queues-22",
        "description": [
          "Design a data structure to implement ‘Nʼ stacks using a single array of size ‘Sʼ. It\nshould support the following operations: push(X, M): Pushes an element X into the\nMth stack. Returns true if the element is pushed into the stack, otherwise false.\npop(M): Pops the top element from Mth Stack. Returns -1 if the stack is empty,\notherwise, returns the popped element. Two types of queries denote these\noperations :",
          "Type 1: for push(X, M) operation. Type 2: for pop(M) operation."
        ],
        "reference": [
          [
            "code",
            "class NStacks:\n    def __init__(self, N, S):\n        self.N = N          # number of stacks\n        self.S = S          # size of array\n\n        self.arr = [0] * S\n        self.top = [-1] * N\n        self.next = list(range(1, S)) + [-1]\n        self.free = 0\n\n    def push(self, x, stack_no):\n        # stack_no is 0-based index\n            return False   # Stack Overflow\n\n        i = self.free            # get free index\n        self.free = self.next[i]  # update free pointer\n\n        self.arr[i] = x\n        self.next[i] = self.top[stack_no]\n        self.top[stack_no] = i\n\n        return True\n\n    def pop(self, stack_no):\n        if self.top[stack_no] == -1:\n            return -1      # Stack Underflow\n\n        i = self.top[stack_no]\n        self.top[stack_no] = self.next[i]\n\n        self.next[i] = self.free\n        self.free = i\n\n        return self.arr[i]\n\nstacks = NStacks(3, 10)\n\nstacks.push(10, 0)\nstacks.push(20, 0)\nstacks.push(30, 1)\nstacks.push(40, 2)\n\nprint(stacks.pop(0))  # 20\nprint(stacks.pop(1))  # 30\nprint(stacks.pop(2))  # 40\n\n20\n30\n40"
          ]
        ],
        "starter": "class NStacks:\n    def __init__(self, N, S):\n        raise NotImplementedError\n\n    def push(self, x, stack_no):\n        raise NotImplementedError\n\n    def pop(self, stack_no):\n        raise NotImplementedError\n"
      },
      {
        "title": "Design a stack that supports getMin() in O(1) time and O(1) extra space",
        "page": 15,
        "id": "stacks-queues-23",
        "description": [
          "Create a stack data structure that allows operations such as push (adding an\nelement), pop (removing the top element), top (retrieving the top element), and also\nprovides a way to retrieve the minimum element in constant time.",
          "Implement the following public functions :",
          "1. push(data) : This function should take one argument of type integer. It pushes\nthe element into the stack and returns nothing.",
          "2. pop() : It pops the element from the top of the stack and returns nothing.",
          "3. top() : It returns the element being kept at the top of the stack.\nPerformed on the Stack: Query-1(Denoted by an integer 1): Pushes integer data\nto the stack. (push function)",
          "Query-2(Denoted by an integer 2): Pops the data kept at the top of the stack. (pop\nfunction)",
          "Query-3(Denoted by an integer 3): Fetches and returns the data being kept at the\ntop of the stack. (top function)",
          "Query-4(Denoted by an integer 4): Returns the smallest element present in the\nstack. (getMin() function) Detailed explanation ( Input/output format, Notes, Images )\nSample Input 1: 6 1 13 1 47 3 1 8 2 4 Sample Output 1:",
          "Explanation of Input 1: Here we have six queries in total.",
          "Query 1: Integer 1 represents the push function. Hence we push element ‘13ʼ onto the\nstack. Query 2: Integer 1 represents the push function. Hence we push element ‘47ʼ\nonto the stack. Query 3: Integer 3 reresents the top function. Hence we print the top\nelement in stack i.e. '47'.",
          "Query 4: Integer 1 represents the push function. Hence we push element ‘8ʼ onto the\nstack."
        ],
        "reference": [
          [
            "code",
            "class MinStack:\n    def __init__(self):\n        self.stack = []\n        self.minEle = None\n\n    def push(self, x):\n        if not self.stack:\n            self.stack.append(x)\n            self.minEle = x\n        else:\n            if x >= self.minEle:\n                self.stack.append(x)\n            else:\n                # encode\n                self.stack.append(2*x - self.minEle)\n                self.minEle = x\n\n    def pop(self):\n        if not self.stack:\n            return -1\n\n        top = self.stack.pop()\n\n        if top >= self.minEle:\n            return top\n        else:\n            # encoded value\n            original = self.minEle\n            self.minEle = 2*self.minEle - top\n            return original\n        if not self.stack:\n            return -1\n\n        top = self.stack[-1]\n\n        if top >= self.minEle:\n            return top\n        else:\n            return self.minEle\n\n    def getMin(self):\n        if not self.stack:\n            return -1\n        return self.minEle"
          ]
        ],
        "starter": "class MinStack:\n    def __init__(self):\n        raise NotImplementedError\n\n    def push(self, x):\n        raise NotImplementedError\n\n    def pop(self):\n        raise NotImplementedError\n\n    def getMin(self):\n        raise NotImplementedError\n"
      },
      {
        "title": "Implement a Queue",
        "page": 17,
        "id": "stacks-queues-24",
        "description": [
          "Implement a Queue Data Structure specifically to store integer data using a Singly\nLinked List or an array.",
          "You need to implement the following public functions :",
          "1. Constructor: It initializes the data members as required.\n2. enqueue(data): This function should take one argument of type integer. It\nenqueues the element into the queue.\n3. dequeue(): It dequeues/removes the element from the front of the queue and in\nturn, returns the element being dequeued or removed. In case the queue is\nempty, it returns -1.\n4. front(): It returns the element being kept at the front of the queue. In case the\nqueue is empty, it returns -1.\n5. isEmpty(): It returns a boolean value indicating whether the queue is empty or\nnot."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass Queue:\n    def __init__(self):\n        self.q = deque()\n\n    def isEmpty(self):\n        return len(self.q) == 0\n\n    def enqueue(self, data):\n        self.q.append(data)\n\n    def dequeue(self):\n        if self.isEmpty():\n            return -1\n        return self.q.popleft()\n\n    def front(self):\n        if self.isEmpty():\n            return -1\n        return self.q[0]"
          ]
        ],
        "starter": "class Queue:\n    def __init__(self):\n        raise NotImplementedError\n\n    def isEmpty(self):\n        raise NotImplementedError\n\n    def enqueue(self, data):\n        raise NotImplementedError\n\n    def dequeue(self):\n        raise NotImplementedError\n\n    def front(self):\n        raise NotImplementedError\n"
      },
      {
        "title": "Circular Queue",
        "page": 18,
        "id": "stacks-queues-25",
        "description": [
          "You will be given ‘Qʼ queries. You need to implement a circular queue according to\nthose queries. Each query will belong to one of these two types:",
          "1. ‘Xʼ: Enqueue element ‘Xʼ into the end of the nth queue. Returns true if the\nelement is enqueued, otherwise false.\n2. Dequeue the element at the front of the nth queue. Returns -1 if the queue is\nempty, otherwise, returns the dequeued element.",
          "Note: Enqueue means adding an element to the end of the queue, while Dequeue\nmeans removing the element from the front of the queue."
        ],
        "reference": [
          [
            "code",
            "from collections import *\n\nclass CircularQueue:\n    def __init__(self, n):\n        self.size = n\n        self.arr = [0] * self.size\n        self.front = 0\n        self.rear = -1\n        self.count = 0\n\n    def isEmpty(self):\n        return self.count == 0\n\n    def isFull(self):\n        return self.count == self.size\n\n    # Enqueues 'X' into the queue. Returns true if it gets pushed into th\n    def enqueue(self, value):\n        if self.isFull():\n            return False\n        self.arr[self.rear] = value\n        self.count += 1\n        return True\n\n    # Dequeues pop element from queue. Returns -1 if the queue is empty,\n    def dequeue(self):\n        if self.isEmpty():\n            return -1\n\n        data = self.arr[self.front]\n        self.front = (self.front + 1) % self.size\n        self.count -= 1\n        return data"
          ]
        ],
        "starter": "class CircularQueue:\n    def __init__(self, n):\n        raise NotImplementedError\n\n    def isEmpty(self):\n        raise NotImplementedError\n\n    def isFull(self):\n        raise NotImplementedError\n\n    def enqueue(self, value):\n        raise NotImplementedError\n\n    def dequeue(self):\n        raise NotImplementedError\n"
      },
      {
        "title": "Implement Deque",
        "page": 19,
        "id": "stacks-queues-26",
        "description": [
          "Design a data structure to implement deque of size ‘Nʼ. It should support the\nfollowing operations:",
          "pushFront(X): Inserts an element X in the front of the deque. Returns true if the\nelement is inserted, otherwise false.\npushRear(X): Inserts an element X in the back of the deque. Returns true if the\nelement is inserted, otherwise false.\npopFront(): Pops an element from the front of the deque. Returns -1 if the deque\nis empty, otherwise returns the popped element.\npopRear(): Pops an element from the back of the deque. Returns -1 if the deque\nis empty, otherwise returns the popped element.\ngetFront(): Returns the first element of the deque. If the deque is empty, it\nreturns -1.\ngetRear(): Returns the last element of the deque. If the deque is empty, it returns\n-1.\nisEmpty(): Returns true if the deque is empty, otherwise false.\nisFull(): Returns true if the deque is full, otherwise false."
        ],
        "reference": [
          [
            "code",
            "class Deque:\n\n    def __init__(self, n):\n        self.capacity = n\n        self.arr = [0] * n\n        self.front = -1\n        self.rear = -1\n        self.size = 0\n\n    def isEmpty(self):\n        return self.size == 0\n\n    def isFull(self):\n        return self.size == self.capacity\n\n    def pushFront(self, x):\n        if self.isFull():\n            return False\n            self.front = self.rear = 0\n        else:\n            self.front = (self.front - 1 + self.capacity) % self.capacity\n\n        self.arr[self.front] = x\n        self.size += 1\n        return True\n\n    def pushRear(self, x):\n        if self.isFull():\n            return False\n\n        if self.isEmpty():\n            self.front = self.rear = 0\n        else:\n            self.rear = (self.rear + 1) % self.capacity\n\n        self.arr[self.rear] = x\n        self.size += 1\n        return True\n\n    def popFront(self):\n        if self.isEmpty():\n            return -1\n\n        val = self.arr[self.front]\n\n        if self.size == 1:\n            self.front = self.rear = -1\n        else:\n            self.front = (self.front + 1) % self.capacity\n\n        self.size -= 1\n        return val\n\n    def popRear(self):\n        if self.isEmpty():\n            return -1\n\n        val = self.arr[self.rear]\n\n        if self.size == 1:\n            self.front = self.rear = -1\n        else:\n            self.rear = (self.rear - 1 + self.capacity) % self.capacity\n\n        self.size -= 1\n        return val\n\n    def getFront(self):\n        if self.isEmpty():\n            return -1\n        return self.arr[self.front]\n\n    def getRear(self):\n        if self.isEmpty():\n            return -1\n        return self.arr[self.rear]"
          ]
        ],
        "starter": "class Deque:\n    def __init__(self, n):\n        raise NotImplementedError\n\n    def isEmpty(self):\n        raise NotImplementedError\n\n    def isFull(self):\n        raise NotImplementedError\n\n    def pushFront(self, x):\n        raise NotImplementedError\n\n    def pushRear(self, x):\n        raise NotImplementedError\n\n    def popFront(self):\n        raise NotImplementedError\n\n    def popRear(self):\n        raise NotImplementedError\n\n    def getFront(self):\n        raise NotImplementedError\n\n    def getRear(self):\n        raise NotImplementedError\n"
      },
      {
        "title": "Reverse a queue",
        "page": 21,
        "id": "stacks-queues-27",
        "description": [],
        "reference": [
          [
            "code",
            "# Approach 2: Reverse using a stack\ndef reverseQueue(q):\n    stack = []\n\n    while q:\n        stack.append(q.popleft())\n\n    while stack:\n        q.append(stack.pop())\n\n    return q\n\n# Approach 2: Recursion approcah\ndef reverseQueue(q):\n    if not q:\n        return\n\n    x = q.popleft()\n    reverseQueue(q)\n    q.append(x)"
          ]
        ],
        "starter": "def reverseQueue(q):\n    raise NotImplementedError\n"
      },
      {
        "title": "First negative in every window of size k",
        "page": 21,
        "id": "stacks-queues-28",
        "description": [
          "Given an array arr[] and a positive integer k, find the first negative integer for each\nand every window(contiguous subarray) of size k.",
          "Note: If a window does not contain a negative integer, then return 0 for that window."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\ndef firstNegInt(arr, k):\n    n = len(arr)\n    q = deque()\n    result = []\n\n    for i in range(n):\n        # Add index of negative element\n        if arr[i] < 0:\n            q.append(i)\n\n        # Remove out-of-window indices\n        if q and q[0] <= i - k:\n            q.popleft()\n\n        # Window formed\n        if i >= k - 1:\n            if q:\n                result.append(arr[q[0]])\n            else:\n                result.append(0)\n\n    return result"
          ]
        ],
        "starter": "def firstNegInt(arr, k):\n    raise NotImplementedError\n"
      },
      {
        "title": "Reverse first K of a Queue",
        "page": 21,
        "id": "stacks-queues-29",
        "description": [
          "elements of the queue, leaving the other elements in the same relative order."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass Solution:\n    def reverseFirstK(self, q, k):\n        if k > len(q) or k <= 0:\n            return q\n\n        stack = []\n\n        # Step 1: Push first k elements into stack\n        for _ in range(k):\n            stack.append(q.popleft())\n\n        # Step 2: Push back stack elements into queue\n        while stack:\n            q.append(stack.pop())\n\n        # Step 3: Move remaining elements to back\n        size = len(q)\n        for _ in range(size - k):\n            q.append(q.popleft())\n\n        return q"
          ]
        ],
        "starter": "class Solution:\n    def reverseFirstK(self, q, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Stream First Non-repeating",
        "page": 22,
        "id": "stacks-queues-30",
        "description": [
          "Given a string s consisting of only lowercase alphabets, for each index i in the string\n(0 ≤ i < n), find the first non-repeating character in the prefix s[0..i]. If no such\ncharacter exists, use '#'."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\ndef firstNonRepeating(s):\n    freq = [0] * 26\n    q = deque()\n    ans = []\n\n    for ch in s:\n        idx = ord(ch) - ord('a')\n        freq[idx] += 1\n        q.append(ch)\n\n        # Remove repeating characters from front\n        while q and freq[ord(q[0]) - ord('a')] > 1:\n            q.popleft()\n\n        if q:\n            ans.append(q[0])\n        else:\n            ans.append('#')\n\n    return \"\".join(ans)"
          ]
        ],
        "starter": "def firstNonRepeating(s):\n    raise NotImplementedError\n"
      },
      {
        "title": "Gas Station",
        "page": 23,
        "id": "stacks-queues-31",
        "description": [
          "There are n gas stations along a circular tour. You are given two integer arrays gas[]\nand cost[], where gas[i] is the amount of gas available at station i and cost[i] is the\ngas needed to travel from station i to station (i+1). You have a car with an unlimited\ngas tank and start with an empty tank at some station. Your task is to return the index\nof the starting station if it is possible to travel once around the circular route in a\nclockwise direction without running out of gas at any station; otherwise, return -1."
        ],
        "reference": [
          [
            "code",
            "def canCompleteCircuit(gas, cost):\n    totalGas = sum(gas)\n    totalCost = sum(cost)\n\n    if totalGas < totalCost:\n        return -1\n\n    tank = 0\n    start = 0\n\n    for i in range(len(gas)):\n        tank += gas[i] - cost[i]\n\n        if tank < 0:\n            tank = 0\n            start = i + 1\n\n    return start"
          ]
        ],
        "starter": "def canCompleteCircuit(gas, cost):\n    raise NotImplementedError\n"
      },
      {
        "id": "stacks-queues-k-queues",
        "title": "Implement K Queues in One Array",
        "page": 23,
        "description": [],
        "reference": [
          [
            "code",
            "class KQueues:\n    def __init__(self, n, k):\n        self.n = n\n        self.k = k\n\n        self.arr = [0] * n\n        self.front = [-1] * k\n        self.rear = [-1] * k\n        self.next = list(range(1, n)) + [-1]\n        self.free = 0\n\n    def isFull(self):\n        return self.free == -1\n\n    def isEmpty(self, qn):\n        return self.front[qn] == -1\n\n    def enqueue(self, x, qn):\n        if self.isFull():\n            print(\"Queue Overflow\")\n            return False\n\n        i = self.free\n        self.free = self.next[i]\n\n        if self.front[qn] == -1:\n            self.front[qn] = i\n        else:\n        self.next[i] = -1\n        self.rear[qn] = i\n        self.arr[i] = x\n        return True\n\n    def dequeue(self, qn):\n        if self.isEmpty(qn):\n            return -1\n\n        i = self.front[qn]\n        self.front[qn] = self.next[i]\n\n        self.next[i] = self.free\n        self.free = i\n\n        return self.arr[i]"
          ]
        ],
        "starter": "class KQueues:\n    def __init__(self, n, k):\n        raise NotImplementedError\n\n    def isFull(self):\n        raise NotImplementedError\n\n    def isEmpty(self, qn):\n        raise NotImplementedError\n\n    def enqueue(self, x, qn):\n        raise NotImplementedError\n\n    def dequeue(self, qn):\n        raise NotImplementedError\n"
      },
      {
        "title": "Sum of min and max of all subarrays of size k.",
        "page": 24,
        "id": "stacks-queues-32",
        "description": [
          "Given an array of both positive and negative integers, the task is to compute sum of\nminimum and maximum elements of all sub-array of size k."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\ndef sumOfMinAndMax(arr, k):\n    n = len(arr)\n    maxDeque = deque()\n    minDeque = deque()\n    total_sum = 0\n\n    for i in range(n):\n        # Remove elements out of window\n        if maxDeque and maxDeque[0] <= i - k:\n            maxDeque.popleft()\n        if minDeque and minDeque[0] <= i - k:\n            minDeque.popleft()\n\n        # Maintain decreasing order for maxDeque\n        while maxDeque and arr[maxDeque[-1]] <= arr[i]:\n            maxDeque.pop()\n\n        # Maintain increasing order for minDeque\n        while minDeque and arr[minDeque[-1]] >= arr[i]:\n            minDeque.pop()\n\n        maxDeque.append(i)\n        minDeque.append(i)\n\n        # Window formed\n        if i >= k - 1:\n            total_sum += arr[maxDeque[0]] + arr[minDeque[0]]\n\n    return total_sum"
          ]
        ],
        "starter": "def sumOfMinAndMax(arr, k):\n    raise NotImplementedError\n"
      },
      {
        "title": "Implement Queue using Stacks",
        "page": 24,
        "id": "stacks-queues-33",
        "description": [],
        "reference": [
          [
            "code",
            "class MyQueue:\n\n    def __init__(self):\n        self.in_stack = []\n        self.out_stack = []\n\n    def push(self, x: int) -> None:\n        self.in_stack.append(x)\n\n    def pop(self) -> int:\n\n        self.peek()\n\n        return self.out_stack.pop()\n\n    def peek(self) -> int:\n\n        if not self.out_stack:\n\n            while self.in_stack:\n                self.out_stack.append(\n                    self.in_stack.pop()\n                )\n\n        return self.out_stack[-1]\n\n    def empty(self) -> bool:\n        return (\n            len(self.in_stack) == 0 and\n            len(self.out_stack) == 0\n        )"
          ]
        ],
        "starter": "class MyQueue:\n    def __init__(self):\n        raise NotImplementedError\n\n    def push(self, x: int):\n        raise NotImplementedError\n\n    def pop(self):\n        raise NotImplementedError\n\n    def peek(self):\n        raise NotImplementedError\n\n    def empty(self):\n        raise NotImplementedError\n"
      },
      {
        "title": "Implement Stack using Queues",
        "page": 25,
        "id": "stacks-queues-34",
        "description": [],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass MyStack:\n\n    def __init__(self):\n        self.q = deque()\n\n    def push(self, x: int) -> None:\n\n        self.q.append(x)\n\n        for _ in range(len(self.q) - 1):\n            self.q.append(self.q.popleft())\n\n    def pop(self) -> int:\n        return self.q.popleft()\n\n    def top(self) -> int:\n        return self.q[0]\n\n    def empty(self) -> bool:\n        return len(self.q) == 0"
          ]
        ],
        "starter": "class MyStack:\n    def __init__(self):\n        raise NotImplementedError\n\n    def push(self, x: int):\n        raise NotImplementedError\n\n    def pop(self):\n        raise NotImplementedError\n\n    def top(self):\n        raise NotImplementedError\n\n    def empty(self):\n        raise NotImplementedError\n"
      },
      {
        "title": "Design Circular Queue",
        "page": 26,
        "id": "stacks-queues-35",
        "description": [
          "A Circular Queue connects the end back to the beginning.",
          "Instead of shifting elements after a dequeue, we use:",
          "front\nrear\ncapacity = k",
          "and move them using modulo arithmetic."
        ],
        "reference": [
          [
            "code",
            "class MyCircularQueue:\n\n    def __init__(self, k: int):\n        self.q = [0] * k\n        self.capacity = k\n\n        self.front = 0\n        self.rear = -1\n        self.size = 0\n\n    def enQueue(self, value: int) -> bool:\n\n        if self.isFull():\n            return False\n\n        self.rear = (self.rear + 1) % self.capacity\n        self.q[self.rear] = value\n        self.size += 1\n\n        return True\n\n    def deQueue(self) -> bool:\n\n        if self.isEmpty():\n            return False\n\n        self.front = (self.front + 1) % self.capacity\n        self.size -= 1\n\n        return True\n\n    def Front(self) -> int:\n\n        if self.isEmpty():\n            return -1\n\n        return self.q[self.front]\n\n    def Rear(self) -> int:\n\n        if self.isEmpty():\n            return -1\n\n        return self.q[self.rear]\n        return self.size == 0\n\n    def isFull(self) -> bool:\n        return self.size == self.capacity"
          ]
        ],
        "starter": "class MyCircularQueue:\n    def __init__(self, k: int):\n        raise NotImplementedError\n\n    def enQueue(self, value: int):\n        raise NotImplementedError\n\n    def deQueue(self):\n        raise NotImplementedError\n\n    def Front(self):\n        raise NotImplementedError\n\n    def Rear(self):\n        raise NotImplementedError\n\n    def isFull(self):\n        raise NotImplementedError\n"
      },
      {
        "title": "First Non-Repeating Character in a Stream",
        "page": 27,
        "id": "stacks-queues-36",
        "description": [
          "Given a stream of characters arriving one by one, after each character, return the\nfirst non-repeating character seen so far.",
          "Example:",
          "Input: a a b c\nOutput: a # b b",
          "Explanation:",
          "Stream: a -> first non-repeating = a\nStream: aa -> none => #\nStream: aab -> b\nStream: aabc -> b"
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\ndef FirstNonRepeating(stream):\n\n    freq = {}\n    q = deque()\n\n    ans = []\n\n    for ch in stream:\n\n        freq[ch] = freq.get(ch, 0) + 1\n        q.append(ch)\n\n        while q and freq[q[0]] > 1:\n            q.popleft()\n\n        if q:\n            ans.append(q[0])\n        else:\n            ans.append('#')\n\n    return \"\".join(ans)"
          ]
        ],
        "starter": "def FirstNonRepeating(stream):\n    raise NotImplementedError\n"
      },
      {
        "title": "Rotting Oranges",
        "page": 27,
        "id": "stacks-queues-37",
        "description": [
          "You are given an m x n grid where each cell can have one of three values:",
          "0 representing an empty cell,\n1 representing a fresh orange, or\n2 representing a rotten orange.\nbecomes rotten.",
          "Return the minimum number of minutes that must elapse until no cell has a fresh\norange. If this is impossible, return -1.",
          "Input: grid = [[2,1,1],[1,1,0],[0,1,1]]\nOutput: 4",
          "Input: grid = [[2,1,1],[0,1,1],[1,0,1]]\nOutput: -1\nExplanation: The orange in the bottom left corner (row 2, column 0) is never rotten,\nbecause rotting only happens 4-directionally."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass Solution:\n    def orangesRotting(self, grid):\n\n        rows = len(grid)\n        cols = len(grid[0])\n\n        q = deque()\n        fresh = 0\n\n        # Collect all rotten oranges\n        for r in range(rows):\n            for c in range(cols):\n\n                if grid[r][c] == 2:\n                    q.append((r, c))\n\n                elif grid[r][c] == 1:\n                    fresh += 1\n\n        minutes = 0\n\n        directions = [\n            (1, 0),\n            (-1, 0),\n            (0, 1),\n            (0, -1)\n        ]\n\n        while q and fresh > 0:\n\n            for _ in range(len(q)):\n\n                r, c = q.popleft()\n\n                for dr, dc in directions:\n\n                    nr = r + dr\n                    nc = c + dc\n\n                    if (\n                        0 <= nr < rows and\n                        grid[nr][nc] == 1\n                    ):\n\n                        grid[nr][nc] = 2\n                        fresh -= 1\n\n                        q.append((nr, nc))\n\n            minutes += 1\n\n        return minutes if fresh == 0 else -1"
          ]
        ],
        "starter": "class Solution:\n    def orangesRotting(self, grid):\n        raise NotImplementedError\n"
      },
      {
        "title": "Evaluate Reverse Polish Notation",
        "page": 29,
        "id": "stacks-queues-38",
        "description": [
          "You are given an array of strings tokens that represents an arithmetic expression in a\nReverse Polish Notation.",
          "Evaluate the expression. Return an integer that represents the value of the\nexpression.",
          "Note that:",
          "The valid operators are '+', '-', '*', and '/'. \\\nEach operand may be an integer or another expression. \\\nThe division between two integers always truncates toward zero. \\\nThere will not be any division by zero. \\\nThe input represents a valid arithmetic expression in a reverse polish notation. \\\nThe answer and all the intermediate calculations can be represented in a 32-bit\ninteger.",
          "Input: tokens = [\"2\",\"1\",\"+\",\"3\",\"*\"]\nOutput: 9\nExplanation: ((2 + 1) * 3) = 9"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def evalRPN(self, tokens):\n\n        stack = []\n\n        for token in tokens:\n\n            if token == \"+\":\n                b = stack.pop()\n                a = stack.pop()\n                stack.append(a + b)\n\n            elif token == \"-\":\n                b = stack.pop()\n                a = stack.pop()\n                stack.append(a - b)\n\n            elif token == \"*\":\n                b = stack.pop()\n                a = stack.pop()\n            elif token == \"/\":\n                b = stack.pop()\n                a = stack.pop()\n                stack.append(int(a / b))\n\n            else:\n                stack.append(int(token))\n\n        return stack[-1]"
          ]
        ],
        "starter": "class Solution:\n    def evalRPN(self, tokens):\n        raise NotImplementedError\n"
      },
      {
        "title": "Simplify Path",
        "page": 30,
        "id": "stacks-queues-39",
        "description": [
          "You are given an absolute path for a Unix-style file system, which always begins with\na slash '/'. Your task is to transform this absolute path into its simplified canonical\npath.",
          "The rules of a Unix-style file system are as follows:",
          "A single period '.' represents the current directory.\nA double period '..' represents the previous/parent directory.\nMultiple consecutive slashes such as '//' and '///' are treated as a single slash '/'.\nAny sequence of periods that does not match the rules above should be treated\nas a valid directory or file name. For example, '...' and '....' are valid directory or\nfile names.",
          "The simplified canonical path should follow these rules:",
          "The path must start with a single slash '/'.\nDirectories within the path must be separated by exactly one slash '/'.\nThe path must not end with a slash '/', unless it is the root directory.\nThe path must not have any single or double periods ('.' and '..') used to denote\ncurrent or parent directories.",
          "Return the simplified canonical path.",
          "Input: path = \"/home/\"\nOutput: \"/home\"\nExplanation: The trailing slash should be removed."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def simplifyPath(self, path: str) -> str:\n\n        stack = []\n\n        for part in path.split(\"/\"):\n\n            if part == \"\" or part == \".\":\n                continue\n\n            elif part == \"..\":\n                    stack.pop()\n\n            else:\n                stack.append(part)\n\n        return \"/\" + \"/\".join(stack)"
          ]
        ],
        "starter": "class Solution:\n    def simplifyPath(self, path: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "Remove K Digits",
        "page": 31,
        "id": "stacks-queues-40",
        "description": [
          "Given string num representing a non-negative integer num, and an integer k, return\nthe smallest possible integer after removing k digits from num.",
          "Input: num = \"1432219\", k = 3\nOutput: \"1219\"\nExplanation: Remove the three digits 4, 3, and 2 to form the new number 1219 which\nis the smallest."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def removeKdigits(self, num: str, k: int) -> str:\n\n        stack = []\n\n        for digit in num:\n\n            while (\n                stack and\n                k > 0 and\n                stack[-1] > digit\n            ):\n                stack.pop()\n                k -= 1\n\n            stack.append(digit)\n\n        # remove remaining digits from end\n        while k > 0:\n            stack.pop()\n            k -= 1\n\n        result = \"\".join(stack).lstrip(\"0\")\n\n        return result if result else \"0\""
          ]
        ],
        "starter": "class Solution:\n    def removeKdigits(self, num: str, k: int):\n        raise NotImplementedError\n"
      },
      {
        "title": "Asteroid Collision",
        "page": 31,
        "id": "stacks-queues-41",
        "description": [
          "We are given an array asteroids of integers representing asteroids in a row. The\nindices of the asteroid in the array represent their relative position in space.",
          "For each asteroid, the absolute value represents its size, and the sign represents its\ndirection (positive meaning right, negative meaning left). Each asteroid moves at the\nsame speed.\nsmaller one will explode. If both are the same size, both will explode. Two asteroids\nmoving in the same direction will never meet.",
          "Input: asteroids = [5,10,-5]\nOutput: [5,10]\nExplanation: The 10 and -5 collide resulting in 10. The 5 and 10 never collide."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def asteroidCollision(self, asteroids):\n\n        stack = []\n\n        for asteroid in asteroids:\n\n            alive = True\n\n            while (\n                alive and\n                asteroid < 0 and\n                stack and\n                stack[-1] > 0\n            ):\n\n                if stack[-1] < -asteroid:\n                    stack.pop()\n\n                elif stack[-1] == -asteroid:\n                    stack.pop()\n                    alive = False\n\n                else:\n                    alive = False\n\n            if alive:\n                stack.append(asteroid)\n\n        return stack"
          ]
        ],
        "starter": "class Solution:\n    def asteroidCollision(self, asteroids):\n        raise NotImplementedError\n"
      },
      {
        "title": "Online Stock Span",
        "page": 32,
        "id": "stacks-queues-42",
        "description": [
          "Design an algorithm that collects daily price quotes for some stock and returns the\nspan of that stock's price for the current day.",
          "The span of the stock's price in one day is the maximum number of consecutive days\n(starting from that day and going backward) for which the stock price was less than\nor equal to the price of that day.",
          "For example, if the prices of the stock in the last four days is [7,2,1,2] and the\nprice of the stock today is 2, then the span of today is 4 because starting from\ntoday, the price of the stock was less than or equal 2 for 4 consecutive days.\nAlso, if the prices of the stock in the last four days is [7,34,1,2] and the price of\nthe stock today is 8, then the span of today is 3 because starting from today, the\nStockSpanner class:",
          "StockSpanner() Initializes the object of the class. int next(int price) Returns the span\nof the stock's price given that today's price is price.",
          "Input:\n[\"StockSpanner\", \"next\", \"next\", \"next\", \"next\", \"next\", \"next\", \"next\"]\n[[], [100], [80], [60], [70], [60], [75], [85]]\nOutput: [null, 1, 1, 1, 2, 1, 4, 6]"
        ],
        "reference": [
          [
            "code",
            "class StockSpanner:\n\n    def __init__(self):\n        self.stack = []  # (price, span)\n\n    def next(self, price: int) -> int:\n\n        span = 1\n\n        while self.stack and self.stack[-1][0] <= price:\n            span += self.stack.pop()[1]\n\n        self.stack.append((price, span))\n\n        return span"
          ]
        ],
        "starter": "class StockSpanner:\n    def __init__(self):\n        raise NotImplementedError\n\n    def next(self, price: int):\n        raise NotImplementedError\n"
      }
    ]
  },
  {
    "id": "lists",
    "title": "Linked Lists",
    "source": "dsa-sources/05-lists.pdf",
    "problems": [
      {
        "title": "Implement a Linked List",
        "page": 1,
        "id": "lists-1",
        "description": [],
        "reference": [
          [
            "code",
            "class Node:\n    def __init__(self,data):\n        self.data = data\n        self.next = None\n\nclass LinkedList:\n    def insert_node(self, head, data):\n        node = Node(data)\n        if not head:\n            head = node\n            return head\n\n        current = head\n        while current.next != None:\n            current = current.next\n\n        current.next = node\n        return head\n\n    def print_list(self, head):\n        if not head:\n            print(\"List is empty\")\n        current = head\n        while current != None:\n            print(current.data, end = \" \")\n            current = current.next\n\nhead = None\nll = LinkedList()\nhead = ll.insert_node(head, 1)\nhead = ll.insert_node(head, 2)\nhead = ll.insert_node(head, 3)\nll.print_list(head)\n\n1 2 3"
          ]
        ],
        "starter": "class Node:\n    def __init__(self, data):\n        raise NotImplementedError\n\nclass LinkedList:\n    def insert_node(self, head, data):\n        raise NotImplementedError\n\n    def print_list(self, head):\n        raise NotImplementedError\n"
      },
      {
        "title": "Insert at end of Linked List",
        "page": 1,
        "id": "lists-2",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n    def insertAtEnd(self, head, x):\n        node = Node(x)\n        if not head:\n            head = node\n            return head\n\n        current = head\n        while current.next != None:\n            current = current.next\n        current.next = node\n\n        return head"
          ]
        ],
        "starter": "class Solution:\n    def insertAtEnd(self, head, x):\n        raise NotImplementedError\n"
      },
      {
        "title": "Insert at front of Linked List",
        "page": 2,
        "id": "lists-3",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n    def insertAtFront(self, head, x):\n        node = Node(x)\n        if not head:\n            head = node\n            return head\n\n        node.next = head\n        head = node\n\n        return head"
          ]
        ],
        "starter": "class Solution:\n    def insertAtFront(self, head, x):\n        raise NotImplementedError\n"
      },
      {
        "title": "Insert in the middle of Linked List",
        "page": 2,
        "id": "lists-4",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n    def insertInMiddle(self, head, x):\n        node = Node(x)\n\n        if not head:\n            head = node\n            return head\n\n        current = head\n\n        count = 0\n        while current.next != None:\n            current = current.next\n            count += 1\n\n        mid = count//2\n\n        current = head\n        for i in range(mid):\n            current = current.next\n\n        node.next = current.next\n        current.next = node\n        return head"
          ]
        ],
        "starter": "class Solution:\n    def insertInMiddle(self, head, x):\n        raise NotImplementedError\n"
      },
      {
        "title": "Delete in a Singly Linked List",
        "page": 2,
        "id": "lists-5",
        "description": [
          "You are given the head of a singly linked list and an integer x. Delete the xth node (1-\nbased indexing) from the singly linked list"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def deleteNode(self, head, x):\n\n        if not head:\n            return\n\n        curr = head\n        if x == 1:\n            curr = curr.next\n            return head\n\n        for i in range(x-2):\n            curr = curr.next\n\n        curr.next = curr.next.next\n        return head"
          ]
        ],
        "starter": "class Solution:\n    def deleteNode(self, head, x):\n        raise NotImplementedError\n"
      },
      {
        "title": "Remove Nth Node From End of List",
        "page": 3,
        "id": "lists-6",
        "description": [
          "Move fast pointer n steps ahead. Move both fast and slow together until fast reaches\nthe end. slow will then be just before the node that needs to be removed. Remove the\ntarget node by adjusting pointers.",
          "Using a dummy node helps handle edge cases (e.g., removing the head)."
        ],
        "reference": [
          [
            "code",
            "from typing import Optional\n\nclass Solution:\n    def removeNthFromEnd(self, head: Optional[Node], n: int) -> Optional[\n        dummy = Node(0, head)\n        fast = slow = dummy\n\n        # Move fast n steps ahead\n        for _ in range(n):\n            fast = fast.next\n\n        # Move both pointers\n        while fast.next:\n            fast = fast.next\n            slow = slow.next\n\n        # Remove the nth node from the end\n        slow.next = slow.next.next\n\n        return dummy.next"
          ]
        ],
        "starter": "class Solution:\n    pass\n"
      },
      {
        "title": "Copy List with Random Pointer",
        "page": 4,
        "id": "lists-7",
        "description": [
          "A linked list of length n is given such that each node contains an additional random\npointer, which could point to any node in the list, or null.",
          "Construct a deep copy of the list. The deep copy should consist of exactly n brand\nnew nodes, where each new node has its value set to the value of its corresponding\noriginal node. Both the next and random pointer of the new nodes should point to\nnew nodes in the copied list such that the pointers in the original list and copied list\nrepresent the same list state. None of the pointers in the new list should point to\nnodes in the original list.",
          "For example, if there are two nodes X and Y in the original list, where X.random --> Y,\nthen for the corresponding two nodes x and y in the copied list, x.random --> y.",
          "Return the head of the copied linked list."
        ],
        "reference": [
          [
            "code",
            "# Using Hashmap\n\nclass Solution:\n    def copyRandomList(self, head: 'Optional[Node]') -> 'Optional[Node]':\n\n        if not head:\n            return None\n\n        old_to_new = {}\n\n        curr = head\n\n        # Create all nodes\n        while curr:\n            old_to_new[curr] = Node(curr.val)\n            curr = curr.next\n\n        curr = head\n\n        # Connect next and random\n        while curr:\n            copy = old_to_new[curr]\n\n            copy.next = old_to_new.get(curr.next)\n            copy.random = old_to_new.get(curr.random)\n\n            curr = curr.next\n\n        return old_to_new[head]\n\nclass Solution:\n    def copyRandomList(self, head: 'Optional[Node]') -> 'Optional[Node]':\n\n        if not head:\n            return None\n\n        # Step 1: Create copies and insert\n        while curr:\n            copy = Node(curr.val)\n\n            copy.next = curr.next\n            curr.next = copy\n\n            curr = copy.next\n\n        # Step 2: Assign random pointers\n        curr = head\n\n        while curr:\n            if curr.random:\n                curr.next.random = curr.random.next\n\n            curr = curr.next.next\n\n        # Step 3: Separate lists\n        curr = head\n        copy_head = head.next\n\n        while curr:\n            copy = curr.next\n\n            curr.next = copy.next\n\n            if copy.next:\n                copy.next = copy.next.next\n\n            curr = curr.next\n\n        return copy_head"
          ]
        ],
        "starter": "class Solution:\n    def copyRandomList(self, head: 'Optional[Node]'):\n        raise NotImplementedError\n"
      },
      {
        "title": "Doubley Linked List",
        "page": 5,
        "id": "lists-8",
        "description": [],
        "reference": [
          [
            "code",
            "class Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\n        self.prev = None\n\ndef insert_at_front(head, data):\n    node = Node(data)\n\n    if not head:\n        head = node\n        return head\n\n    node.next = head\n    node.prev = None\n    head = node\n\n    return head\n\ndef insert_at_tail(head, data):\n    node = Node(data)\n    if not head:\n        head = node\n        return head\n\n    curr = head\n    while curr.next != None:\n        curr = curr.next\n\n    curr.next = node\n    node.prev = curr\n    return head\n\ndef print_list(head):\n    curr = head\n    while curr is not None:\n        print(curr.data, end=\" \")\n        curr = curr.next\n\nif __name__ == \"__main__\":\n    head = Node(2)\n    head.next = Node(3)\n    head.next.prev = head\n    head.next.next = Node(4)\n    head.next.next.prev = head.next\n\n    head = insert_at_front(head, 1)\n    head = insert_at_tail(head, 5)\n\n    print_list(head)\n\n1 2 3 4 5"
          ]
        ],
        "starter": "class Node:\n    def __init__(self, data):\n        raise NotImplementedError\n\ndef insert_at_front(head, data):\n    raise NotImplementedError\n\ndef insert_at_tail(head, data):\n    raise NotImplementedError\n\ndef print_list(head):\n    raise NotImplementedError\n"
      },
      {
        "title": "Insertion at doubly linked list",
        "page": 6,
        "id": "lists-9",
        "description": [
          "Given the head of a doubly-linked list, a position p, and an integer x. Add a new node\nwith value x at the position just after pth node in the doubly linked list and return the\nhead of the updated list.",
          "Note: p starts from 0"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def insertAtPos(self, head, p, x):\n        node = Node(x)\n\n        if not head:\n            head = node\n            return head\n\n        curr = head\n\n        for i in range(p):\n            curr = curr.next\n\n        if curr.next:\n            curr.next.prev = node\n            node.next = curr.next\n        node.prev = curr\n        curr.next = node\n\n        return head"
          ]
        ],
        "starter": "class Solution:\n    def insertAtPos(self, head, p, x):\n        raise NotImplementedError\n"
      },
      {
        "title": "Delete in a Doubly Linked List",
        "page": 7,
        "id": "lists-10",
        "description": [
          "You are given a Doubly Linked List and an integer x. Remove the node at position x\n(positions are 1-indexed) from the list, and return the head of the updated list."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def delPos(self, head, x):\n        # code here\n        if not head:\n            return\n\n        curr = head\n\n        if x == 1:\n            curr = curr.next\n            curr.prev = None\n            head = curr\n            return head\n\n        for i in range(x-2):\n            curr = curr.next\n\n        if curr.next.next == None:\n            curr.next = None\n            return head\n\n        curr.next.next.prev = curr\n        curr.next = curr.next.next\n\n        return head"
          ]
        ],
        "starter": "class Solution:\n    def delPos(self, head, x):\n        raise NotImplementedError\n"
      },
      {
        "title": "Print Circular Linked List",
        "page": 7,
        "id": "lists-11",
        "description": [],
        "reference": [
          [
            "code",
            "def print_list(last):\n    if last is None:\n        return\n\n    head = last.next\n    while True:\n        print(head.data, end=\" \")\n        head = head.next\n        if head == last.next:\n            break"
          ]
        ],
        "starter": "def print_list(last):\n    raise NotImplementedError\n"
      },
      {
        "title": "Insertion in circular linked list",
        "page": 7,
        "id": "lists-12",
        "description": [],
        "reference": [
          [
            "code",
            "def insertAtPosition(last, data, pos):\n    node = Node(data)\n\n    if last is None:\n        last.next = last\n        return last\n\n    head = last.next\n    curr = head\n\n    if pos == 1:                   # Insert at the beginning\n        node.next = curr\n        last.next = node\n        return last\n\n    for i in range(1, pos - 1):\n        curr = curr.next\n\n    node.next = curr.next\n    curr.next = node\n\n    if curr == last:\n        last = node\n\n    return last"
          ]
        ],
        "starter": "def insertAtPosition(last, data, pos):\n    raise NotImplementedError\n"
      },
      {
        "title": "Deletion in Circular Linked List",
        "page": 8,
        "id": "lists-13",
        "description": [
          "You are given a Circular Linked List and an integer key representing a node. Delete\nthe first occurrence of given key node in circular linked list and return the head of the\nmodified linked list. Note:",
          "You don't have to print anything, just return the head of the modified list in each\nfunction.\nNodes are unique.",
          "The key may or may not be present."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def deleteNode(self, head, key):\n        #code here\n        if head == None:\n            return None\n\n        curr = head\n        while curr.next != head:\n            curr = curr.next\n        last = curr\n\n        curr = head\n        if head.data == key:\n            curr = curr.next\n            last.next = curr\n            head = curr\n            return head\n\n        while curr.next.data != key:\n            curr = curr.next\n            if curr == head:\n                return head\n        if curr.next == last:\n            curr.next = head\n            return head\n\n        curr.next = curr.next.next\n        return head"
          ]
        ],
        "starter": "class Solution:\n    def deleteNode(self, head, key):\n        raise NotImplementedError\n"
      },
      {
        "title": "Reverse a linked list",
        "page": 9,
        "id": "lists-14",
        "description": [],
        "reference": [
          [
            "code",
            "def reverseLinkedList(head):\n\n    curr = head\n    prev = None\n\n    while curr:\n        next_node = curr.next\n        curr.next = prev\n        prev = curr\n        curr = next_node\n\n    return prev"
          ]
        ],
        "starter": "def reverseLinkedList(head):\n    raise NotImplementedError\n"
      },
      {
        "title": "Middle Of Linked List",
        "page": 9,
        "id": "lists-15",
        "description": [
          "Given a singly linked list of 'N' nodes. The objective is to determine the middle node\nof a singly linked list. However, if the list has an even number of nodes, we return the\nsecond middle node.",
          "Note:",
          "1. If the list is empty, the function immediately returns None because there is no\nmiddle node to find.\n2. If the list has only one node, then the only node in the list is trivially the middle\nnode, and the function returns that node."
        ],
        "reference": [
          [
            "code",
            "def findMiddle(head):\n    slow = head\n    fast = head\n\n    while fast and fast.next:\n        fast = fast.next.next\n        slow = slow.next\n\n    return slow"
          ]
        ],
        "starter": "def findMiddle(head):\n    raise NotImplementedError\n"
      },
      {
        "title": "Circularly Linked",
        "page": 9,
        "id": "lists-16",
        "description": [
          "You are given the head of a linked list containing integers, you need to find out\nwhether the given linked list is circular or not."
        ],
        "reference": [
          [
            "code",
            "def isCircular(head):\n    slow = head\n    fast = head\n    while fast and fast.next:\n        fast = fast.next.next\n        slow = slow.next\n\n        if slow == fast:\n            return True\n\n    return False"
          ]
        ],
        "starter": "def isCircular(head):\n    raise NotImplementedError\n"
      },
      {
        "title": "Reverse List In K Groups",
        "page": 10,
        "id": "lists-17",
        "description": [
          "You are given a linked list of 'n' nodes and an integer 'k', where 'k' is less than or\nequal to 'n'. Your task is to reverse the order of each group of 'k' consecutive nodes,\nif 'n' is not divisible by 'k', then the last group of nodes should remain unchanged.",
          "For example, if the linked list is 1->2->3->4->5, and 'k' is 3, we have to reverse the\nfirst three elements, and leave the last two elements unchanged. Thus, the final\nlinked list being 3->2->1->4->5.",
          "Implement a function that performs this reversal, and returns the head of the\nmodified linked list."
        ],
        "reference": [
          [
            "code",
            "def kReverse(head, k):\n    if head is None:\n        return None\n\n    # Step 1: Check if at least k nodes exist\n    curr = head\n    count = 0\n    while curr and count < k:\n        curr = curr.next\n        count += 1\n\n    if count < k:\n        return head\n\n    # Step 2: Reverse k nodes\n    curr = head\n    prev = None\n    next_node = None\n    count = 0\n\n    while curr and count < k:\n        next_node = curr.next\n        curr.next = prev\n        prev = curr\n        curr = next_node\n        count += 1\n\n    # Step 3: Recursive call\n    head.next = kReverse(curr, k)\n\n    return prev"
          ]
        ],
        "starter": "def kReverse(head, k):\n    raise NotImplementedError\n"
      },
      {
        "title": "Detect and Remove Loop",
        "page": 10,
        "id": "lists-18",
        "description": [
          "linked list, if present. You have to make changes in the given linked list itself and\nreturn the updated linked list.",
          "Expected Complexity: Try doing it in O(n) time complexity and O(1) space complexity.\nHere, n is the number of nodes in the linked list."
        ],
        "reference": [
          [
            "code",
            "def isCircular(head):\n    if not head:\n        return False\n\n    curr = head\n    visited = {}\n\n    while curr:\n        if visited[curr]:\n            return True\n\n        visited[curr] = True\n        curr = curr.next\n\n    return False\n\ndef detectLoop(head):\n    if not head:\n        return False\n\n    slow = fast = head\n\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n\n        if slow == fast:\n            return True\n\n    return False\n\ndef detectAndRemoveLoop(head):\n    if not head:\n        return head\n\n    if not detectLoop(head):\n        return head\n\n    fast = slow = head\n\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n\n        if slow == fast:\n            break\n\n    slow = head\n        while fast.next != slow:\n            fast = fast.next\n    else:\n        while slow.next != fast.next:\n            slow = slow.next\n            fast = fast.next\n\n    # Step 3: Remove loop\n    fast.next = None\n\n    return head"
          ]
        ],
        "starter": "def isCircular(head):\n    raise NotImplementedError\n\ndef detectLoop(head):\n    raise NotImplementedError\n\ndef detectAndRemoveLoop(head):\n    raise NotImplementedError\n"
      },
      {
        "title": "Remove duplicates from a sorted Doubly Linked List",
        "page": 12,
        "id": "lists-19",
        "description": [
          "A doubly-linked list is a data structure that consists of sequentially linked nodes, and\nthe nodes have reference to both the previous and the next nodes in the sequence of\nnodes.",
          "You are given a sorted doubly linked list of size 'n'.",
          "Remove all the duplicate nodes present in the linked list."
        ],
        "reference": [
          [
            "code",
            "def removeDuplicates(head: Node) -> Node:\n    if not head:\n        return head\n\n    curr = head\n\n    while curr:\n        if curr.next != None and curr.data == curr.next.data:\n            curr.next = curr.next.next\n        else:\n            curr = curr.next\n\n    return head"
          ]
        ],
        "starter": "def removeDuplicates(head: Node):\n    raise NotImplementedError\n"
      },
      {
        "title": "Remove Duplicates From an Unsorted Linked List",
        "page": 12,
        "id": "lists-20",
        "description": [
          "You are given a linked list of N nodes. Your task is to remove the duplicate nodes\nfrom the linked list such that every element in the linked list occurs only once i.e. in\ncase an element occurs more than once, only keep its first occurrence in the list."
        ],
        "reference": [
          [
            "code",
            "def removeDuplicates(head):\n    if not head:\n        return head\n\n    visited = set()\n    curr = head\n    prev = None\n\n    while curr:\n        if curr.data in visited:\n            # remove current node\n            prev.next = curr.next\n        else:\n            visited.add(curr.data)\n            prev = curr\n            curr = curr.next\n\n    return head"
          ]
        ],
        "starter": "def removeDuplicates(head):\n    raise NotImplementedError\n"
      },
      {
        "title": "Sort linked list of 0s 1s 2s",
        "page": 13,
        "id": "lists-21",
        "description": [
          "Given a linked list of 'N' nodes, where each node has an integer value that can be 0,\n1, or 2. You need to sort the linked list in non-decreasing order and the return the\nhead of the sorted list."
        ],
        "reference": [
          [
            "code",
            "## Approach 1: Dutch National Flag algorithm.\ndef sortList(head):\n    if not head:\n        return head\n\n    count = [0, 0, 0]\n    curr = head\n\n    while curr:\n        count[curr.data] += 1\n        curr = curr.next\n\n    curr = head\n    for i in range(3):\n        while count[i] > 0:\n            curr.data = i\n            curr = curr.next\n            count[i] -= 1\n\n    return head\n\n## Approach 2: Change links, not data (BEST for interviews)\nclass Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\n\ndef sortList(head):\n    if head is None or head.next is None:\n        return head\n\n    zeroD = Node(0)\n    oneD = Node(0)\n    twoD = Node(0)\n\n    zero = zeroD\n    one = oneD\n    two = twoD\n\n    curr = head\n\n    while curr:\n            zero.next = curr\n            zero = zero.next\n        elif curr.data == 1:\n            one.next = curr\n            one = one.next\n        else:\n            two.next = curr\n            two = two.next\n\n        curr = curr.next\n\n    # Connect the lists\n    zero.next = oneD.next if oneD.next else twoD.next\n    one.next = twoD.next\n    two.next = None\n\n    return zeroD.next"
          ]
        ],
        "starter": "def sortList(head):\n    raise NotImplementedError\n\nclass Node:\n    def __init__(self, data):\n        raise NotImplementedError\n"
      },
      {
        "title": "Palindrome Linked List",
        "page": 14,
        "id": "lists-22",
        "description": [
          "You are given the head of a singly linked list of positive integers. You have to check if\nthe given linked list is palindrome or not."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def reverse(self, head):\n        if not head:\n            return head\n\n        prev = None\n        curr = head\n\n        while curr:\n            next_node = curr.next\n            curr.next = prev\n            prev = curr\n            curr = next_node\n\n        return prev\n\n    def isPalindrome(self, head):\n        if not head or head.next == None:\n            return True\n\n        slow = head\n        fast = head\n\n        while fast.next and fast.next.next:\n            fast = fast.next.next\n            slow = slow.next\n\n        mid = slow\n        mid.next = self.reverse(mid.next)\n\n        curr1 = head\n        curr2 = mid.next\n\n        is_pal = True\n            if curr1.data != curr2.data:\n                is_pal = False\n            curr1 = curr1.next\n            curr2 = curr2.next\n\n        mid.next = self.reverse(mid.next)\n        return is_pal"
          ]
        ],
        "starter": "class Solution:\n    def reverse(self, head):\n        raise NotImplementedError\n\n    def isPalindrome(self, head):\n        raise NotImplementedError\n"
      },
      {
        "title": "Add Number Linked Lists",
        "page": 15,
        "id": "lists-23",
        "description": [
          "You are given the head of two singly linked lists head1 and head2 representing two\nnon-negative integers. You have to return the head of the linked list representing the\nsum of these two numbers.",
          "Note: There can be leading zeros in the input lists, but there should not be any\nleading zeros in the output list."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def reverse(self, head):\n        prev = None\n        curr = head\n\n        while curr:\n            next_node = curr.next\n            curr.next = prev\n            prev = curr\n            curr = next_node\n\n        return prev\n\n    def addTwoLists(self, head1, head2):\n        head1 = self.reverse(head1)\n        head2 = self.reverse(head2)\n        curr1 = head1\n        curr2 = head2\n\n        ans = Node(0)\n        curr3 = ans\n\n        carry = 0\n\n        while curr1 or curr2 or carry:\n            val1 = curr1.data if curr1 else 0\n            val2 = curr2.data if curr2 else 0\n\n            total = val1 + val2 + carry\n            carry = total // 10\n\n            curr3.next = Node(total % 10)\n            curr3 = curr3.next\n\n            if curr1:\n                curr1 = curr1.next\n            if curr2:\n                curr2 = curr2.next\n        ans = self.reverse(ans.next)\n\n        while ans.data == 0:\n            ans = ans.next\n\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def reverse(self, head):\n        raise NotImplementedError\n\n    def addTwoLists(self, head1, head2):\n        raise NotImplementedError\n"
      },
      {
        "title": "Merge Two Sorted Linked Lists",
        "page": 16,
        "id": "lists-24",
        "description": [
          "You are given two sorted linked lists. You have to merge them to produce a combined\nsorted linked list. You need to return the head of the final linked list.",
          "Note: The given linked lists may or may not be null.",
          "For example: If the first list is: 1 -> 4 -> 5 -> NULL and the second list is: 2 -> 3 -> 5 -\n> NULL, The final list would be: 1 -> 2 -> 3 -> 4 -> 5 -> 5 -> NULL"
        ],
        "reference": [
          [
            "code",
            "def sortTwoLists(first, second):\n    if not first:\n        return second\n    if not second:\n        return first\n\n    if first.data <= second.data:\n        head = first\n        first = first.next\n    else:\n        head = second\n        second = second.next\n\n    tail = head\n\n    while first and second:\n        if first.data <= second.data:\n            tail.next = first\n            first = first.next\n        else:\n            tail.next = second\n            second = second.next\n        tail = tail.next\n\n    tail.next = first if first else second\n    return head"
          ]
        ],
        "starter": "def sortTwoLists(first, second):\n    raise NotImplementedError\n"
      },
      {
        "title": "MergeSort Linked List",
        "page": 16,
        "id": "lists-25",
        "description": [
          "For a given Singly Linked List of integers, sort the list using the 'Merge Sort'\nalgorithm."
        ],
        "reference": [
          [
            "code",
            "def merge(l1, l2):\n    dummy = Node(0)\n    tail = dummy\n\n    while l1 and l2:\n        if l1.data <= l2.data:\n            l1 = l1.next\n        else:\n            tail.next = l2\n            l2 = l2.next\n        tail = tail.next\n\n    tail.next = l1 if l1 else l2\n    return dummy.next\n\ndef getMiddle(head):\n    slow = head\n    fast = head.next\n\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n\n    return slow\n\ndef mergeSort(head):\n    if head is None or head.next is None:\n        return head\n\n    mid = getMiddle(head)\n    right = mid.next\n    mid.next = None\n\n    left = mergeSort(head)\n    right = mergeSort(right)\n\n    return merge(left, right)"
          ]
        ],
        "starter": "def merge(l1, l2):\n    raise NotImplementedError\n\ndef getMiddle(head):\n    raise NotImplementedError\n\ndef mergeSort(head):\n    raise NotImplementedError\n"
      },
      {
        "title": "Flatten A Linked List",
        "page": 17,
        "id": "lists-26",
        "description": [
          "You are given a linked list containing 'n' 'head' nodes, where every node in the linked\nlist contains two pointers:",
          "1. ‘nextʼ which points to the next node in the list\n2. ‘childʼ pointer to a linked list where the current node is the head.",
          "Each of these child linked lists is in sorted order and connected by 'child' pointer.",
          "Your task is to flatten this linked such that all nodes appear in a single layer or level in\na 'sorted order'."
        ],
        "reference": [
          [
            "code",
            "def merge(a, b):\n    if not a:\n        return b\n    if not b:\n        return a\n\n    if a.data < b.data:\n        result = a\n        result.child = merge(a.child, b)\n    else:\n        result = b\n    result.next = None\n    return result\n\ndef flattenLinkedList(head):\n    if head is None or head.next is None:\n        return head\n\n    head.next = flattenLinkedList(head.next)\n\n    # Merge current list with flattened next list\n    head = merge(head, head.next)\n    return head"
          ]
        ],
        "starter": "def merge(a, b):\n    raise NotImplementedError\n\ndef flattenLinkedList(head):\n    raise NotImplementedError\n"
      },
      {
        "title": "Clone List with Next and Random",
        "page": 18,
        "id": "lists-27",
        "description": [
          "You are given a special linked list with n nodes where each node has two pointers a\nnext pointer that points to the next node of the singly linked list, and a random\npointer that points to the random node of the linked list.",
          "Construct a copy of this linked list. The copy should consist of the same number of\nnew nodes, where each new node has the value corresponding to its original node.\nBoth the next and random pointer of the new nodes should point to new nodes in the\ncopied list, such that it also represent the same list state. None of the pointers in the\nnew list should point to nodes in the original list.",
          "Return the head of the copied linked list."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def cloneLinkedList(self, head):\n        if not head:\n            return None\n\n        # Step 1: clone nodes and next pointers\n        mapper = {}\n\n        curr = head\n        new_head = Node(curr.data)\n        mapper[curr] = new_head\n\n        new_curr = new_head\n        curr = curr.next\n\n        while curr:\n            new_node = Node(curr.data)\n            mapper[curr] = new_node\n            new_curr.next = new_node\n\n            new_curr = new_curr.next\n            curr = curr.next\n\n        # Step 2: assign random pointers\n        curr = head\n        while curr:\n            if curr.random:\n                new_curr.random = mapper[curr.random]\n            else:\n                new_curr.random = None\n\n            curr = curr.next\n            new_curr = new_curr.next\n\n        return new_head"
          ]
        ],
        "starter": "class Solution:\n    def cloneLinkedList(self, head):\n        raise NotImplementedError\n"
      },
      {
        "title": "Reorder List",
        "page": 19,
        "id": "lists-28",
        "description": [
          "You are given the head of a singly linked-list. The list can be represented as:",
          "L0 → L1 → … → Ln - 1 → Ln Reorder the list to be on the following form:",
          "L0 → Ln → L1 → Ln - 1 → L2 → Ln - 2 → … You may not modify the values in the list's\nnodes. Only nodes themselves may be changed.",
          "Input: head = [1,2,3,4]\nOutput: [1,4,2,3]"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def reorderList(self, head: Optional[Node]) -> None:\n\n        if not head or not head.next:\n            return\n\n        # Find middle\n        slow = fast = head\n\n        while fast and fast.next:\n            slow = slow.next\n            fast = fast.next.next\n\n        # Reverse second half\n        second = slow.next\n        slow.next = None\n\n        prev = None\n\n        while second:\n            nxt = second.next\n            second.next = prev\n            prev = second\n            second = nxt\n\n        second = prev\n\n        # Merge\n        first = head\n\n        while second:\n            t1 = first.next\n            first.next = second\n            second.next = t1\n\n            first = t1\n            second = t2"
          ]
        ],
        "starter": "class Solution:\n    def reorderList(self, head: Optional[Node]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Linked List Cycle II",
        "page": 20,
        "id": "lists-29",
        "description": [
          "Given the head of a linked list, return the node where the cycle begins. If there is no\ncycle, return null.",
          "There is a cycle in a linked list if there is some node in the list that can be reached\nagain by continuously following the next pointer. Internally, pos is used to denote the\nindex of the node that tail's next pointer is connected to (0-indexed). It is -1 if there is\nno cycle. Note that pos is not passed as a parameter.",
          "Do not modify the linked list",
          "Input: head = [3,2,0,-4], pos = 1\nOutput: tail connects to node index 1\nExplanation: There is a cycle in the linked list, where tail connects to the second\nnode."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def detectCycle(self, head: Optional[Node]) -> Optional[Node]:\n\n        slow = fast = head\n\n        # Detect cycle\n        while fast and fast.next:\n            slow = slow.next\n            fast = fast.next.next\n\n            if slow == fast:\n\n                # Find cycle start\n                slow = head\n\n                while slow != fast:\n                    slow = slow.next\n                    fast = fast.next\n\n                return slow\n\n        return None"
          ]
        ],
        "starter": "class Solution:\n    def detectCycle(self, head: Optional[Node]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Intersection of Two Linked Lists",
        "page": 20,
        "id": "lists-30",
        "description": [
          "Given the heads of two singly linked-lists headA and headB, return the node at which\nthe two lists intersect. If the two linked lists have no intersection at all, return null.",
          "For example, the following two linked lists begin to intersect at node c1:\nlinked structure.",
          "Note that the linked lists must retain their original structure after the function returns.",
          "Custom Judge:",
          "The inputs to the judge are given as follows (your program is not given these inputs):",
          "intersectVal - The value of the node where the intersection occurs. This is 0 if there\nis no intersected node. listA - The first linked list. listB - The second linked list. skipA\n- The number of nodes to skip ahead in listA (starting from the head) to get to the\nintersected node. skipB - The number of nodes to skip ahead in listB (starting from\nthe head) to get to the intersected node.",
          "The judge will then create the linked structure based on these inputs and pass the\ntwo heads, headA and headB to your program. If you correctly return the intersected\nnode, then your solution will be accepted."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def getIntersectionNode(\n        self,\n        headA: Node,\n        headB: Node\n    ) -> Node:\n\n        pA = headA\n        pB = headB\n\n        while pA != pB:\n            pA = pA.next if pA else headB\n            pB = pB.next if pB else headA\n\n        return pA"
          ]
        ],
        "starter": "class Solution:\n    def getIntersectionNode(self, headA: Node, headB: Node):\n        raise NotImplementedError\n"
      },
      {
        "title": "LRU Cache Implementation using Doubly Linked List",
        "page": 21,
        "id": "lists-31",
        "description": [
          "Design a data structure that works like a LRU(Least Recently Used) Cache. The\nLRUCache class has two methods get() and put() which are defined as follows.",
          "LRUCache (Capacity c): Initialize LRU cache with positive size capacity c. get(key):\nreturns the value of the key if it already exists in the cache otherwise returns -1.\nput(key, value): if the key is already present, update its value. If not present, add the\nkey-value pair to the cache. If the cache reaches its capacity it should remove the\nkey-value pair with the lowest priority."
        ],
        "reference": [
          [
            "code",
            "class Node:\n    def __init__(self, key, value):\n        self.key = key\n        self.val = value\n        self.prev = None\n        self.next = None\nclass LRUCache:\n\n    def __init__(self, capacity: int):\n        self.cap = capacity\n        self.cache = {}\n\n        self.head = Node(0, 0)\n        self.tail = Node(0, 0)\n\n        self.head.next = self.tail\n        self.tail.prev = self.head\n\n    def remove(self, node):\n        prev = node.prev\n        nxt = node.next\n\n        prev.next = nxt\n        nxt.prev = prev\n\n    def insert(self, node):\n        node.next = self.head.next\n        node.prev = self.head\n\n        self.head.next.prev = node\n        self.head.next = node\n\n    def get(self, key: int) -> int:\n\n        if key not in self.cache:\n            return -1\n\n        node = self.cache[key]\n\n        self.remove(node)\n        self.insert(node)\n\n        return node.val\n\n    def put(self, key: int, value: int) -> None:\n\n        if key in self.cache:\n            self.remove(self.cache[key])\n\n        node = Node(key, value)\n\n        self.cache[key] = node\n        self.insert(node)\n\n        if len(self.cache) > self.cap:\n\n            lru = self.tail.prev\n\n            self.remove(lru)\n            del self.cache[lru.key]"
          ]
        ],
        "starter": "class Node:\n    def __init__(self, key, value):\n        raise NotImplementedError\n\nclass LRUCache:\n    def __init__(self, capacity: int):\n        raise NotImplementedError\n\n    def remove(self, node):\n        raise NotImplementedError\n\n    def insert(self, node):\n        raise NotImplementedError\n\n    def get(self, key: int):\n        raise NotImplementedError\n\n    def put(self, key: int, value: int):\n        raise NotImplementedError\n"
      }
    ]
  },
  {
    "id": "math",
    "title": "Maths for DSA",
    "source": "dsa-sources/06-math.pdf",
    "problems": [
      {
        "title": "Factors of a number",
        "page": 1,
        "id": "math-1",
        "description": [],
        "reference": [
          [
            "code",
            "def factors_of_nums(num):\n    res = []\n\n    for i in range(1, num):\n        if num % i == 0:\n            res.append(i)\n    return res\n\nprint(factors_of_nums(20))\n\n[1, 2, 4, 5, 10]"
          ]
        ],
        "starter": "def factors_of_nums(num):\n    raise NotImplementedError\n"
      },
      {
        "title": "GCD of two numbers",
        "page": 1,
        "id": "math-2",
        "description": [
          "Given two positive integers a and b, find GCD of a and b."
        ],
        "reference": [
          [
            "code",
            "def gcd(a, b):\n    if b == 0:\n        return a\n    print(a, b)\n    return gcd(b, a % b)"
          ]
        ],
        "starter": "def gcd(a, b):\n    raise NotImplementedError\n"
      },
      {
        "title": "LCM",
        "page": 1,
        "id": "math-3",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n    def gcd(self, a, b):\n        if b == 0:\n            return a\n\n        return self.gcd(b, a%b)\n\n    def lcm(self, a, b):\n        return a*b//self.gcd(a, b)"
          ]
        ],
        "starter": "class Solution:\n    def gcd(self, a, b):\n        raise NotImplementedError\n\n    def lcm(self, a, b):\n        raise NotImplementedError\n"
      },
      {
        "title": "Check if number is prime",
        "page": 1,
        "id": "math-4",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n    def isPrime(self, n):\n\n        if n == 1:\n            return False\n\n        i = 2\n\n        while (i*i <= n):\n            if n % i == 0:\n                return False\n            i+= 1\n        return True"
          ]
        ],
        "starter": "class Solution:\n    def isPrime(self, n):\n        raise NotImplementedError\n"
      },
      {
        "title": "Sqrt of a number",
        "page": 2,
        "id": "math-5",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def binary_search(self, x):\n        s = 0\n        e = x\n\n        while (s <= e):\n            mid = s + (e-s) // 2\n            square = mid * mid\n\n            if square == x:\n                return mid\n            elif square < x:\n                ans = mid\n                s = mid + 1\n            else:\n                e = mid - 1\n\n        return ans\n\n    def mySqrt(self, x: int) -> int:\n        return self.binary_search(x)"
          ]
        ],
        "starter": "class Solution:\n    def binary_search(self, x):\n        raise NotImplementedError\n\n    def mySqrt(self, x: int):\n        raise NotImplementedError\n"
      },
      {
        "title": "Modular Exponentiation",
        "page": 2,
        "id": "math-6",
        "description": [
          "You are given a three integers 'X', 'N', and 'M'. Your task is to find ('X' ^ 'N') % 'M'. A\n^ B is defined as A raised to power B and A % C is the remainder when A is divided\nby C."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def modularExponentiation(self, X, N, M):\n        result = 1\n        X = X % M\n\n        while N > 0:\n            if N & 1:                 # if N is odd\n                result = (result * X) % M\n            X = (X * X) % M\n            N >>= 1                   # N = N // 2\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def modularExponentiation(self, X, N, M):\n        raise NotImplementedError\n"
      },
      {
        "title": "Count Primes",
        "page": 2,
        "id": "math-7",
        "description": [
          "Given an integer n, return the number of prime numbers that are strictly less than n."
        ],
        "reference": [
          [
            "code",
            "# Approach: Don't use two functions, as this causes TLE\n\nclass Solution:\n    def countPrimes(self, n: int) -> int:\n            return 0\n\n        isPrime = [True] * n\n        isPrime[0] = isPrime[1] = False\n\n        i = 2\n        while i * i < n:\n            if isPrime[i]:\n                for j in range(i * i, n, i):\n                    isPrime[j] = False\n            i += 1\n\n        return sum(isPrime)"
          ]
        ],
        "starter": "class Solution:\n    def countPrimes(self, n: int):\n        raise NotImplementedError\n"
      }
    ]
  },
  {
    "id": "trees",
    "title": "Binary Trees and BSTs",
    "source": "dsa-sources/07-trees.pdf",
    "problems": [
      {
        "title": "Insert data into a binary tree",
        "page": 1,
        "id": "trees-1",
        "description": [],
        "reference": [
          [
            "code",
            "class Node:\n    def __init__(self, data):\n        self.data = data\n        self.left = None\n        self.right = None\n\nclass BinaryTree:\n    def __init__(self):\n        self.root = None\n\n    def build_tree(self):\n        data = int(input(\"Enter the data: \"))\n\n        if data == -1:\n            return None\n\n        root = Node(data)\n\n        print(f\"Enter data for inserting in left of {data}\")\n        root.left = self.build_tree()\n\n        print(f\"Enter data for inserting in right of {data}\")\n        root.right = self.build_tree()\n\n        return root\n\n# bt1 = BinaryTree()\n# bt1.root = bt1.build_tree()"
          ]
        ],
        "starter": "class Node:\n    def __init__(self, data):\n        raise NotImplementedError\n\nclass BinaryTree:\n    def __init__(self):\n        raise NotImplementedError\n\n    def build_tree(self):\n        raise NotImplementedError\n"
      },
      {
        "title": "Insert using level order (like a complete binary tree)",
        "page": 1,
        "id": "trees-2",
        "description": [],
        "reference": [
          [
            "code",
            "class Node:\n    def __init__(self, data):\n        self.data = data\n        self.left = None\n        self.right = None\n\nclass BinaryTree:\n    def __init__(self):\n        self.root = None\n\n    def insert(self, data):\n        new_node = Node(data)\n\n        if not self.root:\n            self.root = new_node\n            return\n\n        q = [self.root]\n\n        while q:\n            temp = q.pop(0)\n            if not temp.left:\n                temp.left = new_node\n                return\n            else:\n                q.append(temp.left)\n\n            if not temp.right:\n                temp.right = new_node\n                return\n            else:\n                q.append(temp.right)\n\nbt = BinaryTree()\nbt.insert(10)\nbt.insert(20)\nbt.insert(30)\nbt.insert(40)\nbt.insert(50)"
          ]
        ],
        "starter": "class Node:\n    def __init__(self, data):\n        raise NotImplementedError\n\nclass BinaryTree:\n    def __init__(self):\n        raise NotImplementedError\n\n    def insert(self, data):\n        raise NotImplementedError\n"
      },
      {
        "id": "trees-inorder",
        "title": "Inorder Traversal",
        "page": 2,
        "description": [],
        "reference": [
          [
            "code",
            "def inorder(root):\n    if not root:\n        return\n    inorder(root.left)\n    print(root.data, end=\" \")\n    inorder(root.right)\n\nprint(\"Inorder Traversal:\")\ninorder(bt1.root)"
          ]
        ],
        "starter": "def inorder(root):\n    raise NotImplementedError\n"
      },
      {
        "id": "trees-preorder",
        "title": "Preorder Traversal",
        "page": 2,
        "description": [],
        "reference": [
          [
            "code",
            "def preorder(root):\n    if not root:\n        return\n    print(root.data, end=\" \")\n    preorder(root.left)\n    preorder(root.right)\n\nprint(\"Preorder Traversal:\")\npreorder(bt1.root)"
          ]
        ],
        "starter": "def preorder(root):\n    raise NotImplementedError\n"
      },
      {
        "id": "trees-postorder",
        "title": "Postorder Traversal",
        "page": 2,
        "description": [],
        "reference": [
          [
            "code",
            "def postorder(root):\n    if not root:\n        return\n    postorder(root.left)\n    postorder(root.right)\n    print(root.data, end=\" \")\n\nprint(\"Postorder Traversal:\")\npostorder(bt1.root)"
          ]
        ],
        "starter": "def postorder(root):\n    raise NotImplementedError\n"
      },
      {
        "title": "Binary Tree Level Order Traversal",
        "page": 2,
        "id": "trees-3",
        "description": [],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass Solution:\n    def levelOrder(self, root):\n\n        if not root:\n        q = deque([root])\n        ans = []\n\n        while q:\n\n            level = []\n            size = len(q)\n\n            for _ in range(size):\n                node = q.popleft()\n                level.append(node.val)\n\n                if node.left:\n                    q.append(node.left)\n                if node.right:\n                    q.append(node.right)\n\n            ans.append(level)\n\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def levelOrder(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Count Leaf Nodes",
        "page": 3,
        "id": "trees-4",
        "description": [
          "You are given a Binary tree. You have to count and return the number of leaf nodes\npresent in it."
        ],
        "reference": [
          [
            "code",
            "def inorder(root):\n    if not root:\n        return 0\n\n    left = inorder(root.left)\n\n    if not root.left and not root.right:\n        return 1\n\n    right = inorder(root.right)\n    return left + right\n\ndef noOfLeafNodes(root):\n    return inorder(root)"
          ]
        ],
        "starter": "def inorder(root):\n    raise NotImplementedError\n\ndef noOfLeafNodes(root):\n    raise NotImplementedError\n"
      },
      {
        "title": "Path Sum I",
        "page": 3,
        "id": "trees-5",
        "description": [
          "Given the root of a binary tree and an integer targetSum, return true if the tree has a\nroot-to-leaf path such that adding up all the values along the path equals targetSum.",
          "A leaf is a node with no children.",
          "Input: root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22\nOutput: true\nExplanation: The root-to-leaf path with the target sum is shown."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def hasPathSum(self, root, targetSum):\n\n        if not root:\n            return False\n\n        # Leaf node\n        if not root.left and not root.right:\n            return targetSum == root.val\n\n        targetSum -= root.val\n\n        return (\n            self.hasPathSum(root.left, targetSum) or\n            self.hasPathSum(root.right, targetSum)\n        )"
          ]
        ],
        "starter": "class Solution:\n    def hasPathSum(self, root, targetSum):\n        raise NotImplementedError\n"
      },
      {
        "title": "Path Sum II",
        "page": 4,
        "id": "trees-6",
        "description": [
          "Given the root of a binary tree and an integer targetSum, return all root-to-leaf paths\nwhere the sum of the node values in the path equals targetSum. Each path should be\nreturned as a list of the node values, not node references.",
          "A root-to-leaf path is a path starting from the root and ending at any leaf node. A leaf\nis a node with no children.",
          "Input: root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22\nOutput: [[5,4,11,2],[5,8,4,5]]\nExplanation: There are two paths whose sum equals targetSum: 5 + 4 + 11 + 2 = 22 5\n+ 8 + 4 + 5 = 22"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def pathSum(self, root, targetSum):\n\n        result = []\n\n        def dfs(node, curr_sum, path):\n\n            if not node:\n                return\n\n            curr_sum += node.val\n            path.append(node.val)\n\n            if (\n                not node.left and\n                not node.right and\n                curr_sum == targetSum\n            ):\n                result.append(path[:])\n\n            dfs(node.left, curr_sum, path)\n            dfs(node.right, curr_sum, path)\n\n            path.pop()\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def pathSum(self, root, targetSum):\n        raise NotImplementedError\n"
      },
      {
        "title": "Symmetric Tree",
        "page": 5,
        "id": "trees-7",
        "description": [
          "Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric\naround its center).",
          "Input: root = [1,2,2,3,4,4,3] Output: true"
        ],
        "reference": [
          [
            "code",
            "# Recursive\nclass Solution(object):\n    def isSymmetric(self, root):\n        def isMirror(left, right):\n            if not left and not right:\n                return True\n\n            if not left or not right:\n                return False\n\n            return (\n                left.val == right.val and\n                isMirror(left.left, right.right) and\n                isMirror(left.right, right.left)\n            )\n\n        return isMirror(root.left, root.right)\n\n# Iterative\n\nfrom collections import deque\n\nclass Solution(object):\n    def isSymmetric(self, root):\n        q = deque([(root.left, root.right)])\n\n        while q:\n            left, right = q.popleft()\n\n            if not left and not right:\n                continue\n\n            if not left or not right:\n                return False\n\n            if left.val != right.val:\n                return False\n\n            q.append((left.left, right.right))\n            q.append((left.right, right.left))\n\n        return True"
          ]
        ],
        "starter": "class Solution:\n    def isSymmetric(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Subtree of Another Tree",
        "page": 5,
        "id": "trees-8",
        "description": [
          "of root with the same structure and node values of subRoot and false otherwise.",
          "A subtree of a binary tree tree is a tree that consists of a node in tree and all of this\nnode's descendants. The tree tree could also be considered as a subtree of itself.",
          "Input: root = [3,4,5,1,2], subRoot = [4,1,2]\nOutput: true"
        ],
        "reference": [
          [
            "code",
            "class Solution(object):\n    def isSubtree(self, root, subRoot):\n\n        def isSameTree(p, q):\n            if not p and not q:\n                return True\n\n            if not p or not q:\n                return False\n\n            return (\n                p.val == q.val and\n                isSameTree(p.left, q.left) and\n                isSameTree(p.right, q.right)\n            )\n\n        if not root:\n            return False\n\n        if isSameTree(root, subRoot):\n            return True\n\n        return (\n            self.isSubtree(root.left, subRoot) or\n            self.isSubtree(root.right, subRoot)\n        )"
          ]
        ],
        "starter": "class Solution:\n    def isSubtree(self, root, subRoot):\n        raise NotImplementedError\n"
      },
      {
        "title": "Count Good Nodes in Binary Tree",
        "page": 6,
        "id": "trees-9",
        "description": [
          "Given a binary tree root, a node X in the tree is named good if in the path from root to\nX there are no nodes with a value greater than X.",
          "Return the number of good nodes in the binary tree.",
          "Input: root = [3,1,4,3,null,1,5]\nOutput: 4\nExplanation: Nodes in blue are good.\\ Root Node (3) is always a good node.\nNode 4 -> (3,4) is the maximum value in the path starting from the root.\nNode 5 -> (3,4,5) is the maximum value in the path\nNode 3 -> (3,1,3) is the maximum value in the path."
        ],
        "reference": [
          [
            "code",
            "class Solution(object):\n    def goodNodes(self, root):\n\n        def dfs(node, max_so_far):\n                return 0\n\n            count = 0\n\n            if node.val >= max_so_far:\n                count = 1\n\n            max_so_far = max(max_so_far, node.val)\n\n            count += dfs(node.left, max_so_far)\n            count += dfs(node.right, max_so_far)\n\n            return count\n\n        return dfs(root, root.val)"
          ]
        ],
        "starter": "class Solution:\n    def goodNodes(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Height of Binary Tree",
        "page": 7,
        "id": "trees-10",
        "description": [
          "Given the root of a binary tree, your task is to find the maximum depth of the tree.",
          "Note: The maximum depth or height of the tree is the number of edges in the tree\nfrom the root to the deepest node"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def height(self, root):\n        if not root:\n            return -1\n\n        left = self.height(root.left)\n        right = self.height(root.right)\n\n        return 1 + max(left, right)"
          ]
        ],
        "starter": "class Solution:\n    def height(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Diameter of a Binary Tree",
        "page": 7,
        "id": "trees-11",
        "description": [
          "Given the root of a binary tree, your task is to find the diameter of the binary tree.",
          "The diameter (also called the width) of a binary tree is defined as the number of\nedges on the longest path between any two leaf nodes. Note that this path may or\nmay not pass through the root of the tree."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def __init__(self):\n        self.dia = 0\n\n    def height(self, root):\n        if not root:\n            return -1\n\n        left = self.height(root.left)\n        right = self.height(root.right)\n        self.dia = max(self.dia, left + right + 2)\n\n        return 1 + max(left, right)\n        self.height(root)\n        return self.dia"
          ]
        ],
        "starter": "class Solution:\n    def __init__(self):\n        raise NotImplementedError\n\n    def height(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Balanced Tree Check",
        "page": 8,
        "id": "trees-12",
        "description": [
          "Given the root of a binary tree, determine if it is height-balanced or not.",
          "Note: A binary tree is considered height-balanced if the absolute difference in\nheights of the left and right subtrees is at most 1 for every node in the tree."
        ],
        "reference": [
          [
            "code",
            "# O(n^2) solution\nclass Solution:\n    def height(self, root):\n        if not root:\n            return -1\n\n        left = self.height(root.left)\n        right = self.height(root.right)\n\n        return 1 + max(left, right)\n\n    def isBalanced(self, root):\n        if not root:\n            return True\n\n        left = self.height(root.left)\n        right = self.height(root.right)\n\n        if abs(left - right) > 1:\n            return False\n\n        return self.isBalanced(root.left) and self.isBalanced(root.right)\n\n# O(n) solution\nclass Solution:\n    def height(self, root):\n        if not root:\n            return -1\n\n        left = self.height(root.left)\n        if left == -2:\n            return -2\n\n        right = self.height(root.right)\n        if right == -2:\n            return -2\n\n        if abs(left - right) > 1:\n            return -2\n\n        return 1 + max(left, right)\n\n    def isBalanced(self, root):\n        return self.height(root) != -2"
          ]
        ],
        "starter": "class Solution:\n    def height(self, root):\n        raise NotImplementedError\n\n    def isBalanced(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Identical Trees",
        "page": 9,
        "id": "trees-13",
        "description": [
          "Given two binary trees with their root nodes r1 and r2, return true if both of them are\nidentical, otherwise return false. Note: Two trees are identical when they have the\nsame data and the arrangement of the data is also same."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def isIdentical(self, r1, r2):\n        if not r1 and not r2:\n            return True\n\n        if not r1 or not r2:\n            return False\n\n        if r1.data != r2.data:\n            return False\n\n        return self.isIdentical(r1.left, r2.left) and self.isIdentical(r1"
          ]
        ],
        "starter": "class Solution:\n    def isIdentical(self, r1, r2):\n        raise NotImplementedError\n"
      },
      {
        "title": "Binary Tree Maximum Path Sum",
        "page": 9,
        "id": "trees-14",
        "description": [
          "A path in a binary tree is a sequence of nodes where each pair of adjacent nodes in\nthe sequence has an edge connecting them. A node can only appear in the sequence\nat most once. Note that the path does not need to pass through the root.",
          "The path sum of a path is the sum of the node's values in the path.",
          "Given the root of a binary tree, return the maximum path sum of any non-empty path.",
          "Input: root = [1,2,3]\nOutput: 6\nExplanation: The optimal path is 2 -> 1 -> 3 with a path sum of 2 + 1 + 3 = 6."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def maxPathSum(self, root):\n\n        self.ans = float(\"-inf\")\n\n        def dfs(node):\n\n            if not node:\n                return 0\n\n            left = max(dfs(node.left), 0)\n            right = max(dfs(node.right), 0)\n\n            # Path passing through current node\n            self.ans = max(\n                self.ans,\n                node.val + left + right\n            )\n\n            # Return gain to parent\n        dfs(root)\n\n        return self.ans"
          ]
        ],
        "starter": "class Solution:\n    def maxPathSum(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Sum Tree",
        "page": 10,
        "id": "trees-15",
        "description": [
          "Given a Binary Tree. Check for the Sum Tree for every node except the leaf node.\nReturn true if it is a Sum Tree otherwise, return false.",
          "A SumTree is a Binary Tree where the value of a node is equal to the sum of the\nnodes present in its left subtree and right subtree. An empty tree is also a Sum Tree\nas the sum of an empty tree can be considered to be 0. A leaf node is also\nconsidered a Sum Tree."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def check_sum(self, node):\n        if not node:\n            return 0, True\n\n        if not node.left and not node.right:\n            return node.data, True\n\n        left_sum, is_left_sum_tree = self.check_sum(node.left)\n        right_sum, is_right_sum_tree = self.check_sum(node.right)\n\n        if is_left_sum_tree and is_right_sum_tree and (left_sum + right_s\n            return left_sum + right_sum + node.data, True\n\n        return 0, False\n\n    def is_sum_tree(self, node):\n        _, is_sum = self.check_sum(node)\n        return is_sum"
          ]
        ],
        "starter": "class Solution:\n    def check_sum(self, node):\n        raise NotImplementedError\n\n    def is_sum_tree(self, node):\n        raise NotImplementedError\n"
      },
      {
        "title": "ZigZag Tree Traversal",
        "page": 10,
        "id": "trees-16",
        "description": [
          "Given the root of a binary tree. You have to find the zig-zag level order traversal of\nthe binary tree. Note: In zig zag traversal we traverse the nodes from left to right for\nodd-numbered levels, and from right to left for even-numbered levels."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass Solution:\n    def zigZagTraversal(self, root):\n        if not root:\n            return []\n\n        result = []\n        q = deque([root])\n        left_to_right = True\n\n        while q:\n            level = []\n\n            for _ in range(level_size):\n                node = q.popleft()\n                level.append(node.data)\n\n                if node.left:\n                    q.append(node.left)\n                if node.right:\n                    q.append(node.right)\n\n            if not left_to_right:\n                level.reverse()\n\n            result.extend(level)\n            left_to_right = not left_to_right\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def zigZagTraversal(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Tree Boundary Traversal",
        "page": 11,
        "id": "trees-17",
        "description": [
          "Given a root of a Binary Tree, return its boundary traversal in the following order:",
          "Left Boundary: Nodes from the root to the leftmost non-leaf node, preferring the\nleft child over the right and excluding leaves.\nLeaf Nodes: All leaf nodes from left to right, covering every leaf in the tree.\nReverse Right Boundary: Nodes from the root to the rightmost non-leaf node,\npreferring the right child over the left, excluding leaves, and added in reverse\norder."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def isLeaf(self, node):\n        return not node.left and not node.right\n\n    def boundaryTraversal(self, root):\n        if not root:\n            return []\n\n        if self.isLeaf(root):\n            return [root.data]\n\n        result = [root.data]\n\n        self.addLeft(root.left, result)\n        self.addLeaves(root, result)\n\n        right = []\n        self.addRight(root.right, right)\n        right.reverse()\n        result.extend(right)\n\n        return result\n\n    def addLeaves(self, node, result):\n        if not node:\n            return\n        if self.isLeaf(node):\n            result.append(node.data)\n\n        self.addLeaves(node.left, result)\n        self.addLeaves(node.right, result)\n\n    def addLeft(self, node, result):\n        if not node:\n            return\n\n        if not self.isLeaf(node):\n            result.append(node.data)\n\n        if node.left:\n            node = node.left\n        else:\n            node = node.right\n\n        self.addLeft(node, result)\n\n    def addRight(self, node, right):\n        if not node:\n            return\n\n        if not self.isLeaf(node):\n            right.append(node.data)\n\n        if node.right:\n            node = node.right\n        else:\n            node = node.left\n\n        self.addRight(node, right)"
          ]
        ],
        "starter": "class Solution:\n    def isLeaf(self, node):\n        raise NotImplementedError\n\n    def boundaryTraversal(self, root):\n        raise NotImplementedError\n\n    def addLeaves(self, node, result):\n        raise NotImplementedError\n\n    def addLeft(self, node, result):\n        raise NotImplementedError\n\n    def addRight(self, node, right):\n        raise NotImplementedError\n"
      },
      {
        "title": "Vertical Tree Traversal",
        "page": 12,
        "id": "trees-18",
        "description": [
          "Given the root of a Binary Tree, find the vertical traversal of the tree starting from the\nleftmost level to the rightmost level.",
          "Note: If there are multiple nodes passing through a vertical line, then they should be\nprinted as they appear in level order traversal of the tree."
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict, deque\n\nclass Solution:\n    def verticalOrder(self, root):\n        if not root:\n            return []\n\n        vertical_map = defaultdict(list)\n        queue = deque([(root, 0)])\n\n        min_hd = 0\n        max_hd = 0\n\n        while queue:\n            node, hd = queue.popleft()\n            min_hd = min(min_hd, hd)\n            max_hd = max(max_hd, hd)\n\n            if node.left:\n                queue.append((node.left, hd - 1))\n            if node.right:\n                queue.append((node.right, hd + 1))\n\n        result = []\n        for hd in range(min_hd, max_hd + 1):\n            result.extend([vertical_map[hd]])\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def verticalOrder(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Serialize and Deserialize Binary Tree",
        "page": 13,
        "id": "trees-19",
        "description": [
          "Serialization is the process of converting a data structure or object into a sequence\nof bits so that it can be stored in a file or memory buffer, or transmitted across a\nnetwork connection link to be reconstructed later in the same or another computer\nenvironment.",
          "Design an algorithm to serialize and deserialize a binary tree. There is no restriction\non how your serialization/deserialization algorithm should work. You just need to\nensure that a binary tree can be serialized to a string and this string can be\ndeserialized to the original tree structure.",
          "Clarification: The input/output format is the same as how LeetCode serializes a binary\ntree. You do not necessarily need to follow this format, so please be creative and\ncome up with different approaches yourself.",
          "Input: root = [1,2,3,null,null,4,5]\nOutput: [1,2,3,null,null,4,5]"
        ],
        "reference": [
          [
            "code",
            "class Codec:\n\n    def serialize(self, root):\n\n        vals = []\n\n        def dfs(node):\n\n            if not node:\n                vals.append(\"N\")\n                return\n\n            vals.append(str(node.val))\n\n            dfs(node.left)\n            dfs(node.right)\n\n        dfs(root)\n\n        return \",\".join(vals)\n    def deserialize(self, data):\n\n        vals = data.split(\",\")\n        self.i = 0\n\n        def dfs():\n\n            if vals[self.i] == \"N\":\n                self.i += 1\n                return None\n\n            node = TreeNode(int(vals[self.i]))\n            self.i += 1\n\n            node.left = dfs()\n            node.right = dfs()\n\n            return node\n\n        return dfs()"
          ]
        ],
        "starter": "class Codec:\n    def serialize(self, root):\n        raise NotImplementedError\n\n    def deserialize(self, data):\n        raise NotImplementedError\n"
      },
      {
        "title": "Top View of Binary Tree",
        "page": 14,
        "id": "trees-20",
        "description": [
          "You are given the root of a binary tree, and your task is to return its top view. The top\nview of a binary tree is the set of nodes visible when the tree is viewed from the top.",
          "Note: Return the nodes from the leftmost node to the rightmost node. If multiple\nnodes overlap at the same horizontal position, only the topmost (closest to the root)\nnode is included in the view."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass Solution:\n    def topView(self, root):\n        if not root:\n            return []\n\n        hd_map = {}\n\n        queue = deque([(root, 0)])\n\n        min_hd = 0\n        max_hd = 0\n\n        while queue:\n            node, hd = queue.popleft()\n\n            if hd not in hd_map:\n                hd_map[hd] = node.data\n\n            min_hd = min(min_hd, hd)\n            max_hd = max(max_hd, hd)\n\n            if node.left:\n                queue.append((node.left, hd - 1))\n            if node.right:\n        result = []\n        for hd in range(min_hd, max_hd + 1):\n            result.append(hd_map[hd])\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def topView(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Bottom View of Binary Tree",
        "page": 15,
        "id": "trees-21",
        "description": [
          "You are given the root of a binary tree, and your task is to return its bottom view. The\nbottom view of a binary tree is the set of nodes visible when the tree is viewed from\nthe bottom.",
          "Note: If there are multiple bottom-most nodes for a horizontal distance from the root,\nthen the latter one in the level order traversal is considered."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass Solution:\n    def bottomView(self, root):\n        if not root:\n            return []\n\n        hd_map = {}   # horizontal distance -> bottommost node value\n        queue = deque([(root, 0)])\n\n        min_hd = 0\n        max_hd = 0\n\n        while queue:\n            node, hd = queue.popleft()\n\n            # overwrite so last node at this HD remains\n            hd_map[hd] = node.data\n\n            min_hd = min(min_hd, hd)\n            max_hd = max(max_hd, hd)\n\n            if node.left:\n                queue.append((node.left, hd - 1))\n            if node.right:\n                queue.append((node.right, hd + 1))\n\n        result = []\n        for hd in range(min_hd, max_hd + 1):\n            result.append(hd_map[hd])\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def bottomView(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Right View of Binary Tree",
        "page": 15,
        "id": "trees-22",
        "description": [
          "Given the root of a binary Tree. Your task is to return the right view of the binary tree.\nThe right view of a Binary Tree is the set of nodes visible when the tree is viewed\nfrom the right side."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\n# Use level order traversal.\nclass Solution:\n    def rightView(self, root):\n        if not root:\n            return []\n\n        result = []\n        queue = deque([root])\n\n        while queue:\n            level_size = len(queue)\n\n            for i in range(level_size):\n                node = queue.popleft()\n\n                # last node of each level\n                if i == level_size - 1:\n                    result.append(node.data)\n\n                if node.left:\n                    queue.append(node.left)\n                if node.right:\n                    queue.append(node.right)\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def rightView(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Left View of Binary Tree",
        "page": 16,
        "id": "trees-23",
        "description": [
          "Given the root of a binary tree. Your task is to return the left view of the binary tree.\nThe left view of a binary tree is the set of nodes visible when the tree is viewed from\nthe left side"
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass Solution:\n    def leftView(self, root):\n        if not root:\n            return []\n\n        result = []\n        queue = deque([root])\n\n        while queue:\n            level_size = len(queue)\n\n            for i in range(level_size):\n                node = queue.popleft()\n\n                # first node of each level\n                if i == 0:\n                    result.append(node.data)\n\n                if node.left:\n                    queue.append(node.left)\n                if node.right:\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def leftView(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Diagonal Tree Traversal",
        "page": 17,
        "id": "trees-24",
        "description": [
          "Given a Binary Tree, return the diagonal traversal of the binary tree.",
          "Consider lines of slope -1 passing between nodes. Given a Binary Tree, return a\nsingle list containing all diagonal elements in a binary tree belonging to same line. If\nthe diagonal element are present in two different subtrees then left subtree diagonal\nelement should be taken first and then right subtree."
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict, deque\n\nclass Solution:\n    def diagonalTraversal(self, root):\n        if not root:\n            return []\n\n        diagonal_map = defaultdict(list)\n        queue = deque([(root, 0)])\n\n        min_diag = 0\n        max_diag = 0\n\n        while queue:\n            node, diag = queue.popleft()\n            diagonal_map[diag].append(node.data)\n\n            min_diag = min(min_diag, diag)\n            max_diag = max(max_diag, diag)\n\n            if node.left:\n                queue.append((node.left, diag + 1))\n            if node.right:\n                queue.append((node.right, diag))\n\n        result = []\n        for d in range(min_diag, max_diag + 1):\n            result.extend(diagonal_map[d])\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def diagonalTraversal(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Sum of nodes on the longest path",
        "page": 17,
        "id": "trees-25",
        "description": [
          "Given a binary tree root[], you need to find the sum of the nodes on the longest path\nfrom the root to any leaf node. If two or more paths have the same length, the path\nwith the maximum sum of node values should be considered."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def dfs(self, node):\n        if not node:\n            return 0, 0\n        right_len, right_sum = self.dfs(node.right)\n\n        if left_len > right_len:\n            return left_len + 1, left_sum + node.data\n        if right_len > left_len:\n            return right_len + 1, right_sum + node.data\n        else:\n            return left_len + 1, max(left_sum + node.data, right_sum + no\n\n    def sumOfLongRootToLeafPath(self, root):\n        if not root:\n            return 0\n        _, max_sum = self.dfs(root)\n        return max_sum"
          ]
        ],
        "starter": "class Solution:\n    def dfs(self, node):\n        raise NotImplementedError\n\n    def sumOfLongRootToLeafPath(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "LCA in Binary Tree",
        "page": 18,
        "id": "trees-26",
        "description": [
          "Given the root of a binary tree with all unique values and two nodes value, n1 and n2.\nYour task is to find the lowest common ancestor of the given two nodes. Both node\nvalues are always present in the Binary Tree.",
          "Note: LCA is the first common ancestor of both the nodes n1 and n2 from bottom of\ntree."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def lca(self, root, n1, n2):\n        if not root:\n            return\n\n        if root.data == n1 or root.data == n2:\n            return root\n\n        left_lca = self.lca(root.left, n1, n2)\n        right_lca = self.lca(root.right, n1, n2)\n\n        if left_lca and right_lca:\n            return root\n\n        return left_lca or right_lca"
          ]
        ],
        "starter": "class Solution:\n    def lca(self, root, n1, n2):\n        raise NotImplementedError\n"
      },
      {
        "title": "K Sum Paths",
        "page": 18,
        "id": "trees-27",
        "description": [
          "Given the root of a binary tree and an integer k, determine the number of downward-\nonly paths where the sum of the node values in the path equals k.",
          "Note: A path can start and end at any node within the tree but must always move\ndownward (from parent to child)."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def solve(self, root, k, count, path):\n        if not root:\n            return\n        self.solve(root.left, k, count, path)\n        self.solve(root.right, k, count, path)\n\n        size = len(path)\n        sum1 = 0\n        for i in range(size-1, -1, -1):\n            sum1 += path[i]\n            if sum1 == k:\n                count[0] += 1\n        path.pop()\n\n    def countAllPaths(self, root, k):\n        count = [0]\n        path = []\n        self.solve(root, k, count, path)\n        return count[0]\n\nclass Solution:\n    def solve(self, root, k, curr_sum, prefix_map, count):\n        if not root:\n            return\n\n        curr_sum += root.data\n\n        if (curr_sum - k) in prefix_map:\n            count[0] += prefix_map[curr_sum - k]\n\n        prefix_map[curr_sum] = prefix_map.get(curr_sum, 0) + 1\n\n        self.solve(root.left, k, curr_sum, prefix_map, count)\n        self.solve(root.right, k, curr_sum, prefix_map, count)\n\n        prefix_map[curr_sum] -= 1\n        if prefix_map[curr_sum] == 0:\n            del prefix_map[curr_sum]\n\n    def countAllPaths(self, root, k):\n        prefix_map = {0: 1}   # base case: empty path sum\n        count = [0]\n        self.solve(root, k, 0, prefix_map, count)\n        return count[0]"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, root, k, count, path):\n        raise NotImplementedError\n\n    def countAllPaths(self, root, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Kth Ancestor in a Tree",
        "page": 19,
        "id": "trees-28",
        "description": [
          "Given a binary tree of size n, a node, and a positive integer k., Your task is to\ncomplete the function kthAncestor(), the function should return the kth ancestor of\nthe given node in the binary tree. If there does not exist any such ancestor then\nreturn -1. Note:",
          "1. It is guaranteed that the node exists in the tree.\n2. All the nodes of the tree have distinct values."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def __init__(self):\n        self.ans = -1\n\n    def solve(self, root, k, node):\n        if not root:\n            return -1\n\n        if root.data == node:\n            return 0\n\n        left_count = self.solve(root.left, k, node)\n        if left_count != -1:\n            if left_count + 1 == k:\n                self.ans = root.data\n            return left_count + 1\n\n        right_count = self.solve(root.right, k, node)\n        if right_count != -1:\n            if right_count + 1 == k:\n                self.ans = root.data\n            return right_count + 1\n\n        return -1\n\n    def kthAncestor(self, root, k, node):\n        # Code here\n        self.solve(root, k, node)\n        return self.ans"
          ]
        ],
        "starter": "class Solution:\n    def __init__(self):\n        raise NotImplementedError\n\n    def solve(self, root, k, node):\n        raise NotImplementedError\n\n    def kthAncestor(self, root, k, node):\n        raise NotImplementedError\n"
      },
      {
        "title": "Maximum Non-Adjacent Nodes Sum",
        "page": 20,
        "id": "trees-29",
        "description": [
          "Given the root of a binary tree with integer values. Your task is to select a subset of\nnodes such that the sum of their values is maximized, with the condition that no two\nselected nodes are directly connected that is, if a node is included in the subset,\nneither its parent nor its children can be included."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def solve(self, root):\n        if not root:\n            return (0, 0)  # (include, exclude)\n\n        left_include, left_exclude = self.solve(root.left)\n        right_include, right_exclude = self.solve(root.right)\n\n        # If current node is included, children must be excluded\n        include = root.data + left_exclude + right_exclude\n\n        # If current node is excluded, children can be either included or\n        exclude = max(left_include, left_exclude) + max(right_include, ri\n\n        return (include, exclude)\n\n    def getMaxSum(self, root):\n        include, exclude = self.solve(root)\n        return max(include, exclude)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, root):\n        raise NotImplementedError\n\n    def getMaxSum(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Construct Tree from Inorder & Preorder",
        "page": 21,
        "id": "trees-30",
        "description": [
          "Given two arrays representing the inorder and preorder traversals of a binary tree,\nyour task is to construct the binary tree and return its root.",
          "Note: The inorder and preorder traversals contain unique values, and every value\npresent in the preorder traversal is also found in the inorder traversal."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def __init__(self):\n        self.pre_idx = 0\n\n    def solve(self, inorder, preorder, index_map, start, end):\n        if start > end:\n            return\n\n        root_val = preorder[self.pre_idx]\n        self.pre_idx += 1\n\n        root = Node(root_val)\n        mid = index_map[root_val]\n\n        root.left = self.solve(inorder, preorder, index_map, start, mid-1\n        root.right = self.solve(inorder, preorder, index_map, mid+1, end)\n\n        return root\n\n    def buildTree(self, inorder, preorder):\n        index_map = {value: i for i, value in enumerate(inorder)}\n        self.pre_idx = 0\n        return self.solve(inorder, preorder, index_map, 0, len(inorder)-1"
          ]
        ],
        "starter": "class Solution:\n    def __init__(self):\n        raise NotImplementedError\n\n    def solve(self, inorder, preorder, index_map, start, end):\n        raise NotImplementedError\n\n    def buildTree(self, inorder, preorder):\n        raise NotImplementedError\n"
      },
      {
        "title": "Binary Tree from Inorder and Postorder",
        "page": 21,
        "id": "trees-31",
        "description": [
          "Given two arrays representing the inorder and postorder traversals of a binary tree,\nyour task is to construct the binary tree and return its root.",
          "Note: The inorder and postorder traversals contain unique values, and every value\npresent in the postorder traversal is also found in the inorder traversal."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def __init__(self):\n        self.post_idx = 0\n\n    def solve(self, inorder, postorder, index_map, start, end):\n        if start > end:\n            return\n\n        root_val = postorder[self.post_idx]\n        self.post_idx -= 1\n\n        root = Node(root_val)\n        mid = index_map[root_val]\n        root.right = self.solve(inorder, postorder, index_map, mid+1, end\n        root.left = self.solve(inorder, postorder, index_map, start, mid-\n\n        return root\n\n    def buildTree(self, inorder, postorder):\n        #code here\n        index_map = {value: i for i, value in enumerate(inorder)}\n        self.post_idx = len(postorder) - 1\n        return self.solve(inorder, postorder, index_map, 0, len(inorder)-"
          ]
        ],
        "starter": "class Solution:\n    def __init__(self):\n        raise NotImplementedError\n\n    def solve(self, inorder, postorder, index_map, start, end):\n        raise NotImplementedError\n\n    def buildTree(self, inorder, postorder):\n        raise NotImplementedError\n"
      },
      {
        "title": "Burning Tree",
        "page": 22,
        "id": "trees-32",
        "description": [
          "Given the root of a binary tree and a target node, determine the minimum time\nrequired to burn the entire tree if the target node is set on fire. In one second, the fire\nspreads from a node to its left child, right child, and parent."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass Solution:\n    def minTime(self, root, target):\n        if not root:\n            return 0\n\n        parent = {}\n        targetNode = None\n\n        # Step 1: BFS to map parents and find target node\n        q = deque([root])\n        while q:\n            node = q.popleft()\n            if node.data == target:\n                targetNode = node\n\n            if node.left:\n                parent[node.left] = node\n                q.append(node.left)\n\n            if node.right:\n                parent[node.right] = node\n                q.append(node.right)\n\n        # Step 2: BFS to simulate burning\n        visited = set()\n        q = deque([targetNode])\n        visited.add(targetNode)\n        time = 0\n\n        while q:\n            size = len(q)\n            burned = False\n\n            for _ in range(size):\n                node = q.popleft()\n\n                for nei in (node.left, node.right, parent.get(node)):\n                    if nei and nei not in visited:\n                        q.append(nei)\n                        burned = True\n\n            if burned:\n                time += 1\n\n        return time"
          ]
        ],
        "starter": "class Solution:\n    def minTime(self, root, target):\n        raise NotImplementedError\n"
      },
      {
        "title": "Binary Search Tree",
        "page": 23,
        "id": "trees-33",
        "description": [],
        "reference": [
          [
            "code",
            "class Node:\n    def __init__(self, data):\n        self.data = data\n        self.right = None\n        self.left = None\n\nclass BinarySearchTree():\n    def insert_notes_into_bst(self, root, data):\n        if not root:\n            root = Node(data)\n            return root\n\n        if data < root.data:\n            root.left = self.insert_notes_into_bst(root.left, data)\n        if data > root.data:\n            root.right = self.insert_notes_into_bst(root.right, data)\n\n        return root\n\n    def take_input(self):\n        data = int(input(\"Enter the value: \"))\n\n        root = Node(data)\n        while(data != -1):\n            root = self.insert_notes_into_bst(root, data)\n            data  = int(input(\"Enter the node value: \"))\n\n        return root\n\nbin_tree = BinarySearchTree()\nroot1 = bin_tree.take_input()\n\ninorder(root1)"
          ]
        ],
        "starter": "class Node:\n    def __init__(self, data):\n        raise NotImplementedError\n\nclass BinarySearchTree:\n    def insert_notes_into_bst(self, root, data):\n        raise NotImplementedError\n\n    def take_input(self):\n        raise NotImplementedError\n"
      },
      {
        "title": "Find min and max element in binary tree",
        "page": 23,
        "id": "trees-34",
        "description": [],
        "reference": [
          [
            "code",
            "def findMaxElement(root):\n    while root.right != None:\n        root = root.right\n    print(root.data)\n\ndef findMinElement(root):\n    while root.left != None:\n        root = root.left\n    print(root.data)\nfindMaxElement(root1)\nfindMinElement(root1)"
          ]
        ],
        "starter": "def findMaxElement(root):\n    raise NotImplementedError\n\ndef findMinElement(root):\n    raise NotImplementedError\n"
      },
      {
        "title": "Search In BST",
        "page": 24,
        "id": "trees-35",
        "description": [
          "There is a Binary Search Tree (BST) consisting of ‘Nʼ nodes. Each node of this BST\nhas some integer data.",
          "You are given the root node of this BST, and an integer ‘Xʼ. Return true if there is a\nnode in BST having data equal to ‘Xʼ, otherwise return false."
        ],
        "reference": [
          [
            "code",
            "from typing import List\n\n# Approach 1\ndef searchInBST(root, x):\n    if not root:\n        return False\n\n    if root.data == x:\n        return True\n\n    if x < root.data:\n        return searchInBST(root.left, x)\n    else:\n        return searchInBST(root.right, x)\n\n    return False\n\n# Approach 2\ndef searchInBST(root, x):\n    while root != None:\n        if root.data == x:\n            return True\n\n        if x < root.data:\n            root = root.left\n        else:\n            root = root.right\n\n    return False"
          ]
        ],
        "starter": "def searchInBST(root, x):\n    raise NotImplementedError\n"
      },
      {
        "title": "Delete a node from a binary tree",
        "page": 24,
        "id": "trees-36",
        "description": [],
        "reference": [
          [
            "code",
            "def find_min(node):\n    while node.left:\n        node = node.left\n    return node\n\ndef delete_node_from_bst(root, data):\n    if not root:\n        return None\n\n    if data < root.data:\n        root.left = delete_node_from_bst(root.left, data)\n    elif data > root.data:\n        root.right = delete_node_from_bst(root.right, data)\n\n    else:\n        # Case 1: No child\n        if root.left is None and root.right is None:\n            return None\n\n        # Case 2: One child\n        if root.left is None:\n            return root.right\n        if root.right is None:\n            return root.left\n\n        # Case 3: Two children\n        mini = find_min(root.right)\n        root.data = successor.data\n        root.right = delete_node_from_bst(root.right, successor.data)\n\n    return root\n\n# Approach 1\ndef inorder(root, arr):\n    if not root:\n        return\n    inorder(root.left, arr)\n    arr.append(root.data)\n    inorder(root.right, arr)\n\ndef validateBST(root):\n    arr = []\n    inorder(root, arr)\n    for i in range(1, len(arr)):\n        if arr[i] <= arr[i - 1]:\n            return False\n    return True\n\n# Approach 2\ndef inorder(root, prev):\n    if not root:\n        return True\n\n    if not inorder(root.left, prev):\n        return False\n\n    if root.data <= prev[0]:\n        return False\n\n    prev[0] = root.data\n    return inorder(root.right, prev)\n\ndef validateBST(root):\n    prev = [-sys.maxsize]\n    return inorder(root, prev)"
          ]
        ],
        "starter": "def find_min(node):\n    raise NotImplementedError\n\ndef delete_node_from_bst(root, data):\n    raise NotImplementedError\n\ndef inorder(root, arr):\n    raise NotImplementedError\n\ndef validateBST(root):\n    raise NotImplementedError\n"
      },
      {
        "title": "Validate Binary Search Tree",
        "page": 25,
        "id": "trees-37",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n    def isValidBST(self, root):\n\n        def dfs(node, low, high):\n\n            if not node:\n                return True\n\n            if node.val <= low or node.val >= high:\n                return False\n\n            return (\n                dfs(node.left, low, node.val) and\n                dfs(node.right, node.val, high)\n            )\n\n        return dfs(root, float('-inf'), float('inf'))"
          ]
        ],
        "starter": "class Solution:\n    def isValidBST(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Binary Search Tree Iterator",
        "page": 26,
        "id": "trees-38",
        "description": [
          "Implement the BSTIterator class that represents an iterator over the in-order\ntraversal of a binary search tree (BST):",
          "BSTIterator(TreeNode root) Initializes an object of the BSTIterator class. The root\nof the BST is given as part of the constructor. The pointer should be initialized to\na non-existent number smaller than any element in the BST.\nboolean hasNext() Returns true if there exists a number in the traversal to the\nright of the pointer, otherwise returns false.\nint next() Moves the pointer to the right, then returns the number at the pointer.\nNotice that by initializing the pointer to a non-existent smallest number, the first\ncall to next() will return the smallest element in the BST.",
          "You may assume that next() calls will always be valid. That is, there will be at least a\nnext number in the in-order traversal when next() is called.",
          "Input\n[\"BSTIterator\", \"next\", \"next\", \"hasNext\", \"next\", \"hasNext\", \"next\", \"hasNext\", \"next\",\n\"hasNext\"]\n[[[7, 3, 15, null, null, 9, 20]], [], [], [], [], [], [], [], [], []]\nOutput\n[null, 3, 7, true, 9, true, 15, true, 20, false]"
        ],
        "reference": [
          [
            "code",
            "class BSTIterator:\n\n    def __init__(self, root):\n        self.stack = []\n        self.pushLeft(root)\n\n    def pushLeft(self, node):\n\n        while node:\n            self.stack.append(node)\n            node = node.left\n    def next(self) -> int:\n\n        node = self.stack.pop()\n\n        if node.right:\n            self.pushLeft(node.right)\n\n        return node.val\n\n    def hasNext(self) -> bool:\n        return len(self.stack) > 0"
          ]
        ],
        "starter": "class BSTIterator:\n    def __init__(self, root):\n        raise NotImplementedError\n\n    def pushLeft(self, node):\n        raise NotImplementedError\n\n    def next(self):\n        raise NotImplementedError\n\n    def hasNext(self):\n        raise NotImplementedError\n"
      },
      {
        "title": "Find K-th smallest Element in BST",
        "page": 27,
        "id": "trees-39",
        "description": [
          "Given a binary search tree and an integer ‘Kʼ. Your task is to find the ‘K-thʼ smallest\nelement in the given BST( binary search tree).",
          "If all the smallest nodes on the left side and all the greater nodes on the right side of\nthe node current node."
        ],
        "reference": [
          [
            "code",
            "def inorder(root, k , i):\n  if not root:\n    return -1\n\n  left = inorder(root.left, k, i)\n  if left != -1:\n    return left\n\n  i[0] += 1\n  if i[0] == k:\n    return root.data\n\n  return inorder(root.right, k, i)\n\ndef kthSmallest(root, k):\n  i = [0]\n  return inorder(root, k, i)"
          ]
        ],
        "starter": "def inorder(root, k, i):\n    raise NotImplementedError\n\ndef kthSmallest(root, k):\n    raise NotImplementedError\n"
      },
      {
        "title": "Morris traversal",
        "page": 27,
        "id": "trees-40",
        "description": [],
        "reference": [
          [
            "code",
            "def morris_inorder(root):\n    curr = root\n    result = []\n\n    while curr:\n        if curr.left is None:\n            result.append(curr.data)\n            curr = curr.right\n        else:\n            # Find inorder predecessor\n            pred = curr.left\n            while pred.right and pred.right != curr:\n                pred = pred.right\n\n            if pred.right is None:\n                pred.right = curr\n                curr = curr.left\n            else:\n                # Remove thread\n                pred.right = None\n                result.append(curr.data)\n                curr = curr.right\n\n    return result"
          ]
        ],
        "starter": "def morris_inorder(root):\n    raise NotImplementedError\n"
      },
      {
        "title": "Flatten binary tree to linked list",
        "page": 28,
        "id": "trees-41",
        "description": [
          "Given the root of a binary tree, flatten the tree into a \"Linked list\":"
        ],
        "reference": [
          [
            "code",
            "# Approach 1\nclass Solution:\n    def solve(self, root, next_right):\n        if not root:\n            return\n\n        self.solve(root.right, self.next_right)\n        self.solve(root.left, self.next_right)\n\n        root.left = None\n        root.right = self.next_right\n\n        self.next_right = root\n\n    def flatten(self, root):\n        self.next_right = None\n        self.solve(root, self.next_right)\n\n# Approach 2: Using Morris traversal\nclass Solution:\n    def flatten(self, root):\n        curr = root\n\n        while curr:\n            if curr.left:\n                prev = curr.left\n                while prev.right:\n                    prev = prev.right\n\n                prev.right = curr.right\n                curr.right = curr.left\n                curr.left = None\n\n            curr = curr.right"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, root, next_right):\n        raise NotImplementedError\n\n    def flatten(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Predecessor And Successor In BST",
        "page": 28,
        "id": "trees-42",
        "description": [
          "You have been given a binary search tree of integers with ‘Nʼ nodes. You are also\ngiven 'KEY' which represents data of a node of this tree."
        ],
        "reference": [
          [
            "code",
            "def predecessorSuccessor(root, key):\n    predecessor = None\n    successor = None\n    curr = root\n\n    while curr:\n        if curr.data == key:\n            # Predecessor = max in left subtree\n            if curr.left:\n                temp = curr.left\n                while temp.right:\n                    temp = temp.right\n                predecessor = temp.data\n\n            # Successor = min in right subtree\n            if curr.right:\n                temp = curr.right\n                while temp.left:\n                    temp = temp.left\n                successor = temp.data\n            break\n\n        elif key < curr.data:\n            successor = curr.data\n            curr = curr.left\n\n        else:\n            predecessor = curr.data\n            curr = curr.right\n\n    return predecessor, successor"
          ]
        ],
        "starter": "def predecessorSuccessor(root, key):\n    raise NotImplementedError\n"
      },
      {
        "title": "LCA of Two Nodes In A BST",
        "page": 29,
        "id": "trees-43",
        "description": [
          "You are given a binary search tree of integers with N nodes. You are also given\nreferences to two nodes 'P' and 'Q' from this BST.",
          "Your task is to find the lowest common ancestor(LCA) of these two given nodes. The\nlowest common ancestor for two nodes P and Q is defined as the lowest node that\nhas both P and Q as descendants (where we allow a node to be a descendant of\nitself)"
        ],
        "reference": [
          [
            "code",
            "def LCA(root, P, Q):\n    p = P.data\n    q = Q.data\n\n    curr = root\n    while curr:\n        if p < curr.data and q < curr.data:\n            curr = curr.left\n        elif p > curr.data and q > curr.data:\n            curr = curr.right\n        else:\n            return curr   # LCA found\n\n    return None"
          ]
        ],
        "starter": "def LCA(root, P, Q):\n    raise NotImplementedError\n"
      },
      {
        "title": "Normal BST To Balanced BST",
        "page": 30,
        "id": "trees-44",
        "description": [
          "You have been given a binary search tree of integers with ‘Nʼ nodes. Your task is to\nconvert it into a balanced BST with the minimum height possible.",
          "Balanced BST is defined as a BST, in which the height of two subtrees of every node\ndiffers no more than 1."
        ],
        "reference": [
          [
            "code",
            "def inorder(root, arr):\n    if not root:\n        return\n    inorder(root.left, arr)\n    arr.append(root.data)\n    inorder(root.right, arr)\n\ndef inorder_to_bst(s, e, arr):\n    if s > e:\n        return None\n\n    mid = (s + e)//2\n    root = TreeNode(arr[mid])\n    root.left = inorder_to_bst(s, mid-1, arr)\n    root.right = inorder_to_bst(mid+1, e, arr)\n    return root\n\ndef balancedBst(root):\n    if not root:\n        return None\n\n    arr = []\n    inorder(root, arr)\n    return inorder_to_bst(0, len(arr)-1, arr)"
          ]
        ],
        "starter": "def inorder(root, arr):\n    raise NotImplementedError\n\ndef inorder_to_bst(s, e, arr):\n    raise NotImplementedError\n\ndef balancedBst(root):\n    raise NotImplementedError\n"
      },
      {
        "title": "Two Sum IV - Input is a BST",
        "page": 30,
        "id": "trees-45",
        "description": [
          "You have been given a Binary Search Tree and a target value. You need to find out\nwhether there exists a pair of node values in the BST, such that their sum is equal to\nthe target value."
        ],
        "reference": [
          [
            "code",
            "def inorder(root, arr):\n    if not root:\n        return\n    inorder(root.left, arr)\n    arr.append(root.data)\n    inorder(root.right, arr)\n\ndef twoSumInBST(root, target):\n    arr = []\n    inorder(root, arr)\n\n    i = 0\n    j = len(arr) - 1\n\n    while i < j:\n        if arr[i] + arr[j] == target:\n        elif arr[i] + arr[j] > target:\n            j -= 1\n        else:\n            i += 1\n    return False"
          ]
        ],
        "starter": "def inorder(root, arr):\n    raise NotImplementedError\n\ndef twoSumInBST(root, target):\n    raise NotImplementedError\n"
      },
      {
        "title": "Flatten BST To A Sorted List",
        "page": 31,
        "id": "trees-46",
        "description": [
          "You have been given a Binary Search Tree (BST). Your task is to flatten the given BST\nto a sorted list. More formally, you have to make a right-skewed BST from the given\nBST, i.e., the left child of all the nodes must be NULL, and the value at the right child\nmust be greater than the current node.",
          "A binary search tree (BST), also called an ordered or sorted binary tree, is a rooted\nbinary tree whose internal nodes each store a value greater than all the values in the\nnode's left subtree and less than those in its right subtree."
        ],
        "reference": [
          [
            "code",
            "def inorder(root, arr):\n    if not root:\n        return\n    inorder(root.left, arr)\n    arr.append(root.data)\n    inorder(root.right, arr)\n\ndef flatten(root):\n    if not root:\n        return None\n\n    arr = []\n    inorder(root, arr)\n\n    root1 = TreeNode(arr[0])\n    curr = root1\n\n    for i in range(1, len(arr)):\n       curr.right = TreeNode(arr[i])\n       curr.left = None\n       curr = curr.right\n\n    curr.left = None\n\n    return root1"
          ]
        ],
        "starter": "def inorder(root, arr):\n    raise NotImplementedError\n\ndef flatten(root):\n    raise NotImplementedError\n"
      },
      {
        "title": "Preorder traversal of a BST",
        "page": 31,
        "id": "trees-47",
        "description": [
          "You have been given an array/list 'PREORDER' representing the preorder traversal of\na BST with 'N' nodes. All the elements in the given array have distinct values.",
          "Your task is to construct a binary search tree that matches the given preorder\ntraversal."
        ],
        "reference": [
          [
            "code",
            "def solve(preorder, mini, maxi, i):\n    if i[0] >= len(preorder):\n    val = preorder[i[0]]\n    if val < mini or val > maxi:\n        return None\n\n    root = TreeNode(val)\n    i[0] += 1\n\n    root.left = solve(preorder, mini, val, i)\n    root.right = solve(preorder, val, maxi, i)\n\n    return root\n\ndef preorderToBST(preorder):\n    mini = -maxsize\n    maxi = maxsize\n    i = [0]\n\n    root = solve(preorder, mini, maxi, i)\n    return root"
          ]
        ],
        "starter": "def solve(preorder, mini, maxi, i):\n    raise NotImplementedError\n\ndef preorderToBST(preorder):\n    raise NotImplementedError\n"
      },
      {
        "title": "Size of Largest BST in Binary Tree",
        "page": 32,
        "id": "trees-48",
        "description": [
          "You have been given a Binary Tree of 'N' nodes, where the nodes have integer values.\nYour task is to return the size of the largest subtree of the binary tree which is also a\nBST."
        ],
        "reference": [
          [
            "code",
            "import sys\n\nclass Info:\n    def __init__(self):\n        self.size = 0\n        self.mini = sys.maxsize\n        self.maxi = -sys.maxsize\n        self.isValid = True\n\ndef solve(root, maxBST):\n    if not root:\n        return Info()\n\n    left = solve(root.left, maxBST)\n    right = solve(root.right, maxBST)\n\n    currInfo = Info()\n\n    currInfo.size = left.size + right.size + 1\n\n    currInfo.isValid = (\n        left.isValid and right.isValid and root.data > left.maxi and root\n    )\n\n    currInfo.maxi = max(root.data, left.maxi, right.maxi)\n    currInfo.mini = min(root.data, left.mini, right.mini)\n\n    if currInfo.isValid:\n        maxBST[0] = max(currInfo.size, maxBST[0])\n    return currInfo\n\ndef largestBST(root):\n    maxBST = [0]\n    solve(root, maxBST)\n    return maxBST[0]"
          ]
        ],
        "starter": "class Info:\n    def __init__(self):\n        raise NotImplementedError\n\ndef solve(root, maxBST):\n    raise NotImplementedError\n\ndef largestBST(root):\n    raise NotImplementedError\n"
      },
      {
        "title": "Merge Two BSTs",
        "page": 33,
        "id": "trees-49",
        "description": [
          "You are given two binary search trees of integers having ‘Nʼ and ‘Mʼ nodes. Return an\narray that contains elements of both BST in sorted order."
        ],
        "reference": [
          [
            "code",
            "def inorder(root, arr):\n    if not root:\n        return\n    inorder(root.left, arr)\n    arr.append(root.data)\n    inorder(root.right, arr)\n\ndef inorder_to_bst(s, e, arr):\n    if s > e:\n        return None\n\n    mid = (s + e)//2\n    root = TreeNode(arr[mid])\n    root.left = inorder_to_bst(s, mid-1, arr)\n    root.right = inorder_to_bst(mid+1, e, arr)\n    return root\n\ndef mergeBST(root1, root2):\n    arr1 = []\n    arr2 = []\n    inorder(root1, arr1)\n    inorder(root2, arr2)\n\n    i = 0\n    j = 0\n    arr = []\n    while (i < len(arr1) and j < len(arr2)):\n        if arr1[i] < arr2[j]:\n            arr.append(arr1[i])\n            i += 1\n        else:\n            arr.append(arr2[j])\n            j += 1\n\n    while (i < len(arr1)):\n        arr.append(arr1[i])\n        i += 1\n    while (j < len(arr2)):\n        arr.append(arr2[j])\n        j+= 1\n\n    root = inorder_to_bst(0, len(arr)-1, arr)\n    return root"
          ]
        ],
        "starter": "def inorder(root, arr):\n    raise NotImplementedError\n\ndef inorder_to_bst(s, e, arr):\n    raise NotImplementedError\n\ndef mergeBST(root1, root2):\n    raise NotImplementedError\n"
      },
      {
        "title": "Lowest Common Ancestor of a Binary Search Tree",
        "page": 34,
        "id": "trees-50",
        "description": [
          "Given a binary search tree (BST), find the lowest common ancestor (LCA) node of\ntwo given nodes in the BST.",
          "According to the definition of LCA on Wikipedia: “The lowest common ancestor is\ndefined between two nodes p and q as the lowest node in T that has both p and q as\ndescendants (where we allow a node to be a descendant of itself).”",
          "Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8\nOutput: 6"
        ],
        "reference": [
          [
            "code",
            "class Solution(object):\n    def lowestCommonAncestor(self, root, p, q):\n\n        while root:\n\n            if p.val < root.val and q.val < root.val:\n                root = root.left\n\n            elif p.val > root.val and q.val > root.val:\n                root = root.right\n\n            else:\n                return root"
          ]
        ],
        "starter": "class Solution:\n    def lowestCommonAncestor(self, root, p, q):\n        raise NotImplementedError\n"
      },
      {
        "title": "Recover Binary Search Tree",
        "page": 35,
        "id": "trees-51",
        "description": [
          "You are given the root of a binary search tree (BST), where the values of exactly two\nnodes of the tree were swapped by mistake. Recover the tree without changing its\nstructure.",
          "Input: root = [1,3,null,null,2]\nOutput: [3,1,null,null,2]\nExplanation: 3 cannot be a left child of 1 because 3 > 1. Swapping 1 and 3 makes the\nBST valid."
        ],
        "reference": [
          [
            "code",
            "class Solution(object):\n\n    def recoverTree(self, root):\n\n        self.first = None\n        self.second = None\n        self.prev = TreeNode(float('-inf'))\n\n        def inorder(node):\n            if not node:\n                return\n\n            inorder(node.left)\n\n            if self.prev.val > node.val:\n\n                if not self.first:\n                    self.first = self.prev\n\n                self.second = node\n\n            self.prev = node\n\n            inorder(node.right)\n\n        inorder(root)\n\n        self.first.val, self.second.val = (\n            self.second.val,\n        )"
          ]
        ],
        "starter": "class Solution:\n    def recoverTree(self, root):\n        raise NotImplementedError\n"
      },
      {
        "title": "Convert BST to Greater Tree",
        "page": 36,
        "id": "trees-52",
        "description": [
          "Given the root of a Binary Search Tree (BST), convert it to a Greater Tree such that\nevery key of the original BST is changed to the original key plus the sum of all keys\ngreater than the original key in BST.",
          "As a reminder, a binary search tree is a tree that satisfies these constraints:",
          "The left subtree of a node contains only nodes with keys less than the node's\nkey.\nThe right subtree of a node contains only nodes with keys greater than the\nnode's key.\nBoth the left and right subtrees must also be binary search trees.",
          "Input: root = [4,1,6,0,2,5,7,null,null,null,3,null,null,null,8]\nOutput: [30,36,21,36,35,26,15,null,null,null,33,null,null,null,8]"
        ],
        "reference": [
          [
            "code",
            "class Solution(object):\n\n    def convertBST(self, root):\n        self.total = 0\n\n        def reverse_inorder(node):\n            if not node:\n                return\n\n            reverse_inorder(node.right)\n\n            self.total += node.val\n            node.val = self.total\n\n            reverse_inorder(node.left)\n\n        reverse_inorder(root)\n        return root"
          ]
        ],
        "starter": "class Solution:\n    def convertBST(self, root):\n        raise NotImplementedError\n"
      }
    ]
  },
  {
    "id": "heaps",
    "title": "Heaps",
    "source": "dsa-sources/08-heaps.pdf",
    "problems": [
      {
        "title": "Find Median from Data Stream",
        "page": 1,
        "id": "heaps-1",
        "description": [
          "The median is the middle value in an ordered integer list. If the size of the list is even,\nthere is no middle value, and the median is the mean of the two middle values.",
          "For example, for arr = [2,3,4], the median is 3.\nFor example, for arr = [2,3], the median is (2 + 3) / 2 = 2.5.",
          "Implement the MedianFinder class:",
          "MedianFinder() initializes the MedianFinder object.\nvoid addNum(int num) adds the integer num from the data stream to the data\nstructure.\ndouble findMedian() returns the median of all elements so far. Answers within\n10-5 of the actual answer will be accepted.",
          "Input\n[\"MedianFinder\", \"addNum\", \"addNum\", \"findMedian\", \"addNum\", \"findMedian\"]\n[[], [1], [2], [], [3], []]\nOutput\n[null, null, null, 1.5, null, 2.0]"
        ],
        "reference": [
          [
            "code",
            "import heapq\n\nclass MedianFinder:\n\n    def __init__(self):\n        self.small = []  # max heap\n        self.large = []  # min heap\n\n    def addNum(self, num):\n\n        heapq.heappush(self.small, -num)\n\n        heapq.heappush(\n            self.large,\n            -heapq.heappop(self.small)\n        )\n\n        if len(self.large) > len(self.small):\n            heapq.heappush(\n                self.small,\n                -heapq.heappop(self.large)\n            )\n\n    def findMedian(self):\n\n        if len(self.small) > len(self.large):\n            return -self.small[0]\n            -self.small[0] + self.large[0]\n        ) / 2.0"
          ]
        ],
        "starter": "class MedianFinder:\n    def __init__(self):\n        raise NotImplementedError\n\n    def addNum(self, num):\n        raise NotImplementedError\n\n    def findMedian(self):\n        raise NotImplementedError\n"
      },
      {
        "title": "Sliding Window Median",
        "page": 2,
        "id": "heaps-2",
        "description": [
          "The median is the middle value in an ordered integer list. If the size of the list is even,\nthere is no middle value. So the median is the mean of the two middle values.",
          "For examples, if arr = [2,3,4], the median is 3.\nFor examples, if arr = [1,2,3,4], the median is (2 + 3) / 2 = 2.5.",
          "You are given an integer array nums and an integer k. There is a sliding window of\nsize k which is moving from the very left of the array to the very right. You can only\nsee the k numbers in the window. Each time the sliding window moves right by one\nposition.",
          "Return the median array for each window in the original array. Answers within 10-5 of\nthe actual value will be accepted.",
          "Input: nums = [1,3,-1,-3,5,3,6,7], k = 3\nOutput: [1.00000,-1.00000,-1.00000,3.00000,5.00000,6.00000]"
        ],
        "reference": [
          [
            "code",
            "import heapq\nfrom collections import defaultdict\n\nclass DualHeap:\n\n    def __init__(self, k):\n        self.small = []      # max heap\n        self.large = []      # min heap\n\n        self.delayed = defaultdict(int)\n\n        self.smallSize = 0\n        self.largeSize = 0\n\n        self.k = k\n\n    def prune(self, heap):\n\n        while heap:\n\n            num = -heap[0] if heap == self.small else heap[0]\n\n            if self.delayed[num]:\n\n                self.delayed[num] -= 1\n\n                if self.delayed[num] == 0:\n                    del self.delayed[num]\n\n                heapq.heappop(heap)\n\n            else:\n    def balance(self):\n\n        if self.smallSize > self.largeSize + 1:\n\n            heapq.heappush(\n                self.large,\n                -heapq.heappop(self.small)\n            )\n\n            self.smallSize -= 1\n            self.largeSize += 1\n\n            self.prune(self.small)\n\n        elif self.smallSize < self.largeSize:\n\n            heapq.heappush(\n                self.small,\n                -heapq.heappop(self.large)\n            )\n\n            self.smallSize += 1\n            self.largeSize -= 1\n\n            self.prune(self.large)\n\n    def insert(self, num):\n\n        if not self.small or num <= -self.small[0]:\n\n            heapq.heappush(self.small, -num)\n            self.smallSize += 1\n\n        else:\n\n            heapq.heappush(self.large, num)\n            self.largeSize += 1\n\n        self.balance()\n\n    def erase(self, num):\n\n        self.delayed[num] += 1\n\n        if num <= -self.small[0]:\n            self.smallSize -= 1\n            if num == -self.small[0]:\n                self.prune(self.small)\n        else:\n            self.largeSize -= 1\n            if self.large and num == self.large[0]:\n                self.prune(self.large)\n\n        self.balance()\n\n    def median(self):\n\n        if self.k % 2:\n        return (\n            -self.small[0] +\n            self.large[0]\n        ) / 2.0\n\nclass Solution:\n\n    def medianSlidingWindow(self, nums, k):\n\n        dh = DualHeap(k)\n\n        for i in range(k):\n            dh.insert(nums[i])\n\n        ans = [dh.median()]\n\n        for i in range(k, len(nums)):\n\n            dh.insert(nums[i])\n            dh.erase(nums[i-k])\n\n            ans.append(dh.median())\n\n        return ans"
          ]
        ],
        "starter": "class DualHeap:\n    def __init__(self, k):\n        raise NotImplementedError\n\n    def prune(self, heap):\n        raise NotImplementedError\n\n    def balance(self):\n        raise NotImplementedError\n\n    def insert(self, num):\n        raise NotImplementedError\n\n    def erase(self, num):\n        raise NotImplementedError\n\n    def median(self):\n        raise NotImplementedError\n\nclass Solution:\n    def medianSlidingWindow(self, nums, k):\n        raise NotImplementedError\n"
      }
    ]
  },
  {
    "id": "graphs",
    "title": "Graphs",
    "source": "dsa-sources/09-graphs.pdf",
    "problems": [
      {
        "title": "Creating a graph",
        "page": 1,
        "id": "graphs-1",
        "description": [],
        "reference": [
          [
            "code",
            "edges = [(0,1), (0,3), (0,4), (1,2), (1,5), (2,4), (3, 4)]\n\nv = len(edges) - 1\nadjList = [[] for _ in range(v)]\n\nfor x, y in edges:\n    adjList[x].append(y)\n    adjList[y].append(x)\n\nfor i in range(v):\n    print(i, \"->\", adjList[i])\n\n0 -> [1, 3, 4]\n1 -> [0, 2, 5]\n2 -> [1, 4]\n3 -> [0, 4]\n4 -> [0, 2, 3]\n5 -> [1]"
          ]
        ],
        "starter": "def solve(*args):\n    raise NotImplementedError\n"
      },
      {
        "title": "BFS",
        "page": 1,
        "id": "graphs-2",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n    def bfs(self, adj, vertices):\n        src = 0\n        visited = [False] * vertices\n        q = deque()\n        res = []\n\n        visited[src] = True\n        q.append(src)\n\n        while q:\n            curr = q.popleft()\n            res.append(curr)\n\n            for x in adj[curr]:\n                if not visited[x]:\n                    visited[x] = True\n                    q.append(x)\n\n        return res"
          ]
        ],
        "starter": "class Solution:\n    def bfs(self, adj, vertices):\n        raise NotImplementedError\n"
      },
      {
        "title": "DFS",
        "page": 1,
        "id": "graphs-3",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def dfsRec(self, adj, visited, res, node):\n        res.append(node)\n        visited[node] = True\n\n        for x in adj[node]:\n            if not visited[x]:\n                self.dfsRec(adj, visited, res, x)\n    def dfs(self, adj):\n        v = len(adj)\n        visited = [False] * n\n        res = []\n\n        for node in range(n):\n            if not visited[node]:\n                self.dfsRec(adj, visited, res, node)\n\n        return res"
          ]
        ],
        "starter": "class Solution:\n    def dfsRec(self, adj, visited, res, node):\n        raise NotImplementedError\n\n    def dfs(self, adj):\n        raise NotImplementedError\n"
      },
      {
        "title": "Cycle Detection in Undirected Graph",
        "page": 2,
        "id": "graphs-4",
        "description": [],
        "reference": [
          [
            "code",
            "from collections import deque\n\ndef makeadjList(edges, adj):\n    for x, y in edges:\n        adj[x].append(y)\n        adj[y].append(x)\n\ndef cycleDetection(edges, n, m):\n    adj = [[] for _ in range(n + 1)]\n    makeadjList(edges, adj)\n\n    for src in range(1, n + 1):\n        q = deque()\n        visited = [False] * (n+1)\n        parent = {}\n\n        visited[src] = True\n        q.append(src)\n        parent[src] = -1\n\n        while q:\n            curr = q.popleft()\n\n            for x in adj[curr]:\n                if visited[x] and x != parent[curr]:\n                    return \"Yes\"\n                if not visited[x]:\n                    visited[x] = True\n                    q.append(x)\n                    parent[x] = curr\n\n    return \"No\""
          ]
        ],
        "starter": "def makeadjList(edges, adj):\n    raise NotImplementedError\n\ndef cycleDetection(edges, n, m):\n    raise NotImplementedError\n"
      },
      {
        "title": "Cycle detection in directed graph",
        "page": 2,
        "id": "graphs-5",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def dfs(self, adj, visited, dfsVisited, node):\n        visited[node] = True\n        dfsVisited[node] = True\n\n        for x in adj[node]:\n                if self.dfs(adj, visited, dfsVisited, x):\n                    return True\n            elif dfsVisited[x]:\n                return True\n\n        dfsVisited[node] = False\n        return False\n\n    def isCyclic(self, V, edges):\n        adj = [[] for _ in range(V)]\n\n        for u, v in edges:\n            adj[u].append(v)\n\n        visited = [False] * V\n        dfsVisited = [False] * V\n\n        for node in range(V):\n            if not visited[node]:\n                if self.dfs(adj, visited, dfsVisited, node):\n                    return True\n\n        return False"
          ]
        ],
        "starter": "class Solution:\n    def dfs(self, adj, visited, dfsVisited, node):\n        raise NotImplementedError\n\n    def isCyclic(self, V, edges):\n        raise NotImplementedError\n"
      },
      {
        "title": "Topological Sort using DFS",
        "page": 3,
        "id": "graphs-6",
        "description": [
          "For every element in list, u should be directed to v in graph,(u -> v)"
        ],
        "reference": [
          [
            "code",
            "from os import *\nfrom sys import *\nfrom collections import *\nfrom math import *\n\ndef dfs(adjList, node, visited, s):\n    visited[node] = True\n    for x in adjList[node]:\n        if not visited[x]:\n            dfs(adjList, x, visited, s)\n\n    s.append(node)\n\ndef topologicalSort(adj, v, e):\n    adjList = [[] for _ in range(v)]\n    for x, y in adj:\n        adjList[x].append(y)\n\n    visited = [False] * (v+1)\n    s = []\n\n    for node in range(v):\n        if not visited[node]:\n            dfs(adjList, node, visited, s)\n\n    return s[::-1]"
          ]
        ],
        "starter": "def dfs(adjList, node, visited, s):\n    raise NotImplementedError\n\ndef topologicalSort(adj, v, e):\n    raise NotImplementedError\n"
      },
      {
        "title": "Topological Sort using Kahn's algorithm",
        "page": 3,
        "id": "graphs-7",
        "description": [],
        "reference": [
          [
            "code",
            "from os import *\nfrom sys import *\nfrom collections import *\nfrom math import *\n\ndef topologicalSort(adj, v, e):\n    adjList = [[] for _ in range(v)]\n\n    for x, y in adj:\n        adjList[x].append(y)\n\n    indegree = [0] * v\n    for nodes in adjList:\n        for x in nodes:\n            indegree[x] += 1\n\n    q = deque()\n    ans = []\n\n    for i in range(v):\n        if indegree[i] == 0:\n            q.append(i)\n\n    while q:\n        front_node = q.popleft()\n        ans.append(front_node)\n\n        for x in adjList[front_node]:\n            indegree[x] -= 1\n            if indegree[x] == 0:\n                q.append(x)\n\n    return ans"
          ]
        ],
        "starter": "def topologicalSort(adj, v, e):\n    raise NotImplementedError\n"
      },
      {
        "title": "Cycle detection using BFS",
        "page": 4,
        "id": "graphs-8",
        "description": [],
        "reference": [
          [
            "code",
            "from typing import List\nfrom collections import deque\n\ndef detectCycleInDirectedGraph(n, edges):\n    adj = [[] for _ in range(n + 1)]\n    for x, y in edges:\n        adj[x].append(y)\n\n    indegree = [0] * (n+1)\n    for nodes in adj:\n        for x in nodes:\n            indegree[x] += 1\n\n    q = deque()\n    for i in range(1, n + 1):\n        if indegree[i] == 0:\n            q.append(i)\n\n    count = 0\n    while q:\n        front_node = q.popleft()\n        count += 1\n        for x in adj[front_node]:\n            indegree[x] -= 1\n            if indegree[x] == 0:\n                q.append(x)\n\n    if count == n:\n        return False\n\n    return True"
          ]
        ],
        "starter": "def detectCycleInDirectedGraph(n, edges):\n    raise NotImplementedError\n"
      },
      {
        "title": "Shortest path in Undirected Graph",
        "page": 5,
        "id": "graphs-9",
        "description": [],
        "reference": [
          [
            "code",
            "from collections import deque\n\ndef shortestPath(edges, n, m, s, t):\n\n    adjList = [[] for _ in range(n+1)]\n    for x, y in edges:\n        if x != None or y != None:\n            adjList[x].append(y)\n            adjList[y].append(x)\n\n    q = deque()\n    visited = [False] * (n+1)\n    parent = [-1] * (n+1)\n\n    front_node = s\n\n    parent[s] = -1\n    visited[s] = True\n    q.append(s)\n\n    while q:\n        front_node = q.popleft()\n\n        for x in adjList[front_node]:\n            if not visited[x]:\n                q.append(x)\n                parent[x] = front_node\n                visited[x] = True\n\n    ans = []\n    ans.append(t)\n\n    current_node = t\n    while (current_node != s):\n        current_node = parent[current_node]\n        ans.append(current_node)\n\n    return ans[::-1]"
          ]
        ],
        "starter": "def shortestPath(edges, n, m, s, t):\n    raise NotImplementedError\n"
      },
      {
        "title": "Find Shortest Path In DAG",
        "page": 5,
        "id": "graphs-10",
        "description": [],
        "reference": [
          [
            "code",
            "from collections import deque\nimport sys\n    visited[node] = True\n    for x in adjList[node]:\n        if not visited[x[0]]:\n            dfs(adjList, x[0], visited, s)\n\n    s.append(node)\n\ndef topologicalSort(adjList):\n    visited = [False] * (v + 1)\n    s = []\n\n    for node in range(v):\n        if not visited[node]:\n            dfs(adjList, node, visited, s)\n\n    return s[::-1]\n\ndef findShortestPathInDAG(edges, src, v):\n    INF = sys.maxsize\n    distances = [INF] * (v + 1)\n\n    adjList = [[] for _ in range(v + 1)]\n\n    for x, y, z in edges:\n        adjList[x].append((y, z))\n\n    topSortOrdering = topologicalSort(adjList)\n    distances[src] = 0\n\n    for u in topSortOrdering:\n        if distances[u] != INF:\n            for v, w in adjList[u]:\n                if distances[v] > distances[u] + w:\n                    distances[v] = distances[u] + w\n\n    for i in distances:\n        if i != INF:\n            print(i, end=\" \")\n\nedges = [[1, 3, 6], [1, 2, 2], [0, 1, 5], [0, 2, 3], [3, 4, -1], [2, 4, 4\nsrc = 1\nv = 8\nfindShortestPathInDAG(edges, src, v)\n\n0 2 6 5 3"
          ]
        ],
        "starter": "def topologicalSort(adjList):\n    raise NotImplementedError\n\ndef findShortestPathInDAG(edges, src, v):\n    raise NotImplementedError\n"
      },
      {
        "title": "Dijkstra algorithm",
        "page": 6,
        "id": "graphs-11",
        "description": [
          "Works only for positive edge weights"
        ],
        "reference": [
          [
            "code",
            "from os import *\nimport sys\nfrom collections import *\nfrom math import *\nimport heapq\n    INT_MAX = sys.maxsize\n    adj = [[] for _ in range(vertices)]\n    for u, v, w in vec:\n        adj[u].append((v, w))\n        adj[v].append((u, w))\n\n    dist = [INT_MAX] * vertices\n    dist[0] = 0\n    pq = [(0, 0)]\n\n    while pq:\n        curr_dist, node = heapq.heappop(pq)\n\n        if curr_dist > dist[node]:\n            continue\n\n        for neighbor, weight in adj[node]:\n            new_dist = curr_dist + weight\n            if new_dist < dist[neighbor]:\n                dist[neighbor] = new_dist\n                heapq.heappush(pq, (new_dist, neighbor))\n\n    return dist"
          ]
        ],
        "starter": "def solve(*args):\n    raise NotImplementedError\n"
      },
      {
        "title": "Bellman Ford Algorithm",
        "page": 7,
        "id": "graphs-12",
        "description": [],
        "reference": [
          [
            "code",
            "import sys\n\ndef bellmanFord(vec, vertices, edges, source):\n    INT_MAX = sys.maxsize\n    dist = [INT_MAX] * vertices\n    dist[source] = 0\n\n    # Relax all edges (V - 1) times\n    for _ in range(vertices - 1):\n        updated = False\n        for u, v, w in vec:\n            if dist[u] != INT_MAX and dist[u] + w < dist[v]:\n                dist[v] = dist[u] + w\n                updated = True\n\n        if not updated:\n            break\n\n    for u, v, w in vec:\n        if dist[u] != INT_MAX and dist[u] + w < dist[v]:\n            print(\"Negative weight cycle detected\")\n            return None\n\n    return dist\n\nvec = [\n    (0, 1, 4),\n    (0, 2, 5),\n    (1, 2, -3),\n    (2, 3, 4)\n]\nedges = len(vec)\nsource = 0\n\nprint(bellmanFord(vec, vertices, edges, source))\n\n[0, 4, 1, 5]"
          ]
        ],
        "starter": "def bellmanFord(vec, vertices, edges, source):\n    raise NotImplementedError\n"
      },
      {
        "title": "Kruskal Algorithm",
        "page": 8,
        "id": "graphs-13",
        "description": [],
        "reference": [
          [
            "code",
            "def find(x, parent):\n    if parent[x] != x:\n        parent[x] = find(parent[x], parent)\n    return parent[x]\n\ndef union(x, y, parent, rank):\n    px = find(x, parent)\n    py = find(y, parent)\n\n    if px == py:\n        return False\n\n    if rank[px] < rank[py]:\n        parent[px] = py\n    elif rank[px] > rank[py]:\n        parent[py] = px\n    else:\n        parent[py] = px\n        rank[px] += 1\n\n    return True\n\ndef kruskal(vec, vertices, edges):\n    parent = [i for i in range(vertices)]\n    rank = [0] * vertices\n\n    vec.sort(key=lambda x: x[2])\n\n    mst_weight = 0\n    mst_edges = []\n\n    for u, v, w in vec:\n        if union(u, v, parent, rank):\n            mst_weight += w\n            mst_edges.append((u, v, w))\n\n    return mst_weight, mst_edges\n\nvec = [\n    (0, 1, 10),\n    (0, 2, 6),\n    (0, 3, 5),\n    (1, 3, 15),\n    (2, 3, 4)\n]\n\nvertices = 4\nweight, mst = kruskal(vec, vertices, edges)\nprint(\"MST Weight:\", weight)\nprint(\"MST Edges:\", mst)\n\nMST Weight: 19\nMST Edges: [(2, 3, 4), (0, 3, 5), (0, 1, 10)]"
          ]
        ],
        "starter": "def find(x, parent):\n    raise NotImplementedError\n\ndef union(x, y, parent, rank):\n    raise NotImplementedError\n\ndef kruskal(vec, vertices, edges):\n    raise NotImplementedError\n"
      },
      {
        "title": "Prims alogrithm",
        "page": 9,
        "id": "graphs-14",
        "description": [],
        "reference": [
          [
            "code",
            "import sys\nimport heapq\n\ndef prims(vec, vertices, edges, source):\n    INT_MAX = sys.maxsize\n\n    adj = [[] for _ in range(vertices)]\n    for u, v, w in vec:\n        adj[u].append((v, w))\n        adj[v].append((u, w))\n\n    # Step 2: Initialize arrays\n    key = [INT_MAX] * vertices\n    parent = [-1] * vertices\n    inMST = [False] * vertices\n\n    pq = []\n    key[source] = 0\n    heapq.heappush(pq, (0, source))\n\n    # Step 3: Process nodes\n    while pq:\n        curr_key, u = heapq.heappop(pq)\n\n        if inMST[u]:\n            continue\n\n        inMST[u] = True\n\n        for v, weight in adj[u]:\n            if not inMST[v] and weight < key[v]:\n                key[v] = weight\n                parent[v] = u\n                heapq.heappush(pq, (key[v], v))\n\n    # Step 4: Build MST result\n    mst_weight = sum(key)\n    mst_edges = []\n\n    for v in range(vertices):\n        if parent[v] != -1:\n            mst_edges.append((parent[v], v, key[v]))\n\n    return mst_weight, mst_edges\n\nvec = [\n    (0, 1, 10),\n    (0, 2, 6),\n    (1, 3, 15),\n    (2, 3, 4)\n]\n\nvertices = 4\nedges = len(vec)\nsource = 0\n\nweight, mst = prims(vec, vertices, edges, source)\nprint(\"MST Weight:\", weight)\nprint(\"MST Edges:\", mst)\n\nMST Weight: 19\nMST Edges: [(0, 1, 10), (3, 2, 4), (0, 3, 5)]"
          ]
        ],
        "starter": "def prims(vec, vertices, edges, source):\n    raise NotImplementedError\n"
      },
      {
        "title": "Bridges in a graph",
        "page": 10,
        "id": "graphs-15",
        "description": [],
        "reference": [
          [
            "code",
            "def bridgesInGraph(n, edges):\n    from collections import defaultdict\n\n    adj = defaultdict(list)\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n\n    disc = [-1] * n\n    low = [-1] * n\n    visited = [False] * n\n    timer = 0\n    bridges = []\n\n    def dfs(u, parent):\n        nonlocal timer\n        visited[u] = True\n        disc[u] = low[u] = timer\n        timer += 1\n\n        for v in adj[u]:\n            if v == parent:\n                continue\n\n            if not visited[v]:\n                dfs(v, u)\n                low[u] = min(low[u], low[v])\n\n                # Bridge condition\n                if low[v] > disc[u]:\n                    bridges.append((u, v))\n            else:\n                low[u] = min(low[u], disc[v])\n\n    for i in range(n):\n        if not visited[i]:\n            dfs(i, -1)\n\n    return bridges\n\nn = 5\n    (0, 1),\n    (1, 2),\n    (2, 0),\n    (1, 3),\n    (3, 4)\n]\n\nprint(bridgesInGraph(n, edges))\n\n[(3, 4), (1, 3)]"
          ]
        ],
        "starter": "def bridgesInGraph(n, edges):\n    raise NotImplementedError\n"
      },
      {
        "title": "Articulation Points in a graph",
        "page": 11,
        "id": "graphs-16",
        "description": [],
        "reference": [
          [
            "code",
            "from collections import defaultdict\n\ndef dfs(u, adj, visited, disc, low, parent, isAP, timer):\n    visited[u] = True\n    disc[u] = low[u] = timer[0]\n    timer[0] += 1\n    children = 0\n\n    for v in adj[u]:\n        if not visited[v]:\n            parent[v] = u\n            children += 1\n            dfs(v, adj, visited, disc, low, parent, isAP, timer)\n\n            low[u] = min(low[u], low[v])\n\n            # Case 1: Non-root\n            if parent[u] != -1 and low[v] >= disc[u]:\n                isAP[u] = True\n\n            # Case 2: Root\n            if parent[u] == -1 and children > 1:\n                isAP[u] = True\n\n        elif v != parent[u]:\n            low[u] = min(low[u], disc[v])\n\ndef articulationPoints(n, edges):\n    adj = defaultdict(list)\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n\n    disc = [-1] * n\n    low = [-1] * n\n    parent = [-1] * n\n    visited = [False] * n\n    isAP = [False] * n\n    timer = [0]\n\n    for i in range(n):\n        if not visited[i]:\n            dfs(i, adj, visited, disc, low, parent, isAP, timer)\nn = 5\nedges = [\n    (0, 1),\n    (1, 2),\n    (2, 0),\n    (1, 3),\n    (3, 4)\n]\n\nprint(articulationPoints(n, edges))\n\n[1, 3]"
          ]
        ],
        "starter": "def dfs(u, adj, visited, disc, low, parent, isAP, timer):\n    raise NotImplementedError\n\ndef articulationPoints(n, edges):\n    raise NotImplementedError\n"
      },
      {
        "title": "Kosaraju Algorithm for strongly connected components",
        "page": 12,
        "id": "graphs-17",
        "description": [],
        "reference": [
          [
            "code",
            "from collections import defaultdict\n\ndef dfs1(u, adj, visited, stack):\n    visited[u] = True\n    for v in adj[u]:\n        if not visited[v]:\n            dfs1(v, adj, visited, stack)\n    stack.append(u)   # finish time\n\ndef dfs2(u, revAdj, visited, component):\n    visited[u] = True\n    component.append(u)\n    for v in revAdj[u]:\n        if not visited[v]:\n            dfs2(v, revAdj, visited, component)\n\ndef kosaraju(n, edges):\n    # Step 1: Build graph\n    adj = defaultdict(list)\n    for u, v in edges:\n        adj[u].append(v)\n\n    visited = [False] * n\n    stack = []\n\n    for i in range(n):\n        if not visited[i]:\n            dfs1(i, adj, visited, stack)\n\n    # Step 2: Reverse graph\n    revAdj = defaultdict(list)\n    for u, v in edges:\n        revAdj[v].append(u)\n\n    # Step 3: DFS on reversed graph\n    visited = [False] * n\n    sccs = []\n\n    while stack:\n        if not visited[node]:\n            component = []\n            dfs2(node, revAdj, visited, component)\n            sccs.append(component)\n\n    return sccs\n\nn = 5\nedges = [\n    (1, 0),\n    (0, 2),\n    (2, 1),\n    (0, 3),\n    (3, 4)\n]\n\nprint(kosaraju(n, edges))\n\n[[0, 1, 2], [3], [4]]"
          ]
        ],
        "starter": "def dfs1(u, adj, visited, stack):\n    raise NotImplementedError\n\ndef dfs2(u, revAdj, visited, component):\n    raise NotImplementedError\n\ndef kosaraju(n, edges):\n    raise NotImplementedError\n"
      },
      {
        "title": "Floodfill Algo",
        "page": 13,
        "id": "graphs-18",
        "description": [],
        "reference": [
          [
            "code",
            "def dfsFloodFill(r, c, image, rows, cols, oldColor, newColor):\n    if r < 0 or r >= rows or c < 0 or c >= cols:\n        return\n    if image[r][c] != oldColor:\n        return\n\n    image[r][c] = newColor\n\n    dfsFloodFill(r + 1, c, image, rows, cols, oldColor, newColor)\n    dfsFloodFill(r - 1, c, image, rows, cols, oldColor, newColor)\n    dfsFloodFill(r, c + 1, image, rows, cols, oldColor, newColor)\n    dfsFloodFill(r, c - 1, image, rows, cols, oldColor, newColor)\n\ndef floodFill(image, sr, sc, newColor):\n    rows = len(image)\n    cols = len(image[0])\n    oldColor = image[sr][sc]\n\n    if oldColor == newColor:\n        return image\n\n    dfsFloodFill(sr, sc, image, rows, cols, oldColor, newColor)\n    return image\n\nimage = [\n    [1,1,1],\n    [1,1,0],\n    [1,0,1]\n]\n\nprint(floodFill(image, 1, 1, 2))\n\n[[2, 2, 2], [2, 2, 0], [2, 0, 1]]"
          ]
        ],
        "starter": "def dfsFloodFill(r, c, image, rows, cols, oldColor, newColor):\n    raise NotImplementedError\n\ndef floodFill(image, sr, sc, newColor):\n    raise NotImplementedError\n"
      },
      {
        "title": "Rotten Oranges",
        "page": 14,
        "id": "graphs-19",
        "description": [],
        "reference": [
          [
            "code",
            "from collections import deque\n\ndef orangesRotting(grid):\n    rows = len(grid)\n    cols = len(grid[0])\n\n    q = deque()\n    fresh = 0\n\n    # Step 1: Add all rotten oranges to queue\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == 2:\n                q.append((r, c))\n            elif grid[r][c] == 1:\n                fresh += 1\n\n    # If no fresh oranges\n    if fresh == 0:\n        return 0\n\n    minutes = 0\n    directions = [(1,0), (-1,0), (0,1), (0,-1)]\n\n    # Step 2: BFS\n    while q:\n        size = len(q)\n        rotted = False\n\n        for _ in range(size):\n            r, c = q.popleft()\n\n            for dr, dc in directions:\n                nr, nc = r + dr, c + dc\n                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] ==\n                    grid[nr][nc] = 2\n                    fresh -= 1\n                    q.append((nr, nc))\n                    rotted = True\n\n        if rotted:\n            minutes += 1\n\n    return minutes if fresh == 0 else -1\n\ngrid = [\n    [2,1,1],\n    [1,1,0],\n    [0,1,1]\n]\n\nprint(orangesRotting(grid))\n\n4"
          ]
        ],
        "starter": "def orangesRotting(grid):\n    raise NotImplementedError\n"
      },
      {
        "title": "Course Schedule Problem",
        "page": 15,
        "id": "graphs-20",
        "description": [],
        "reference": [
          [
            "code",
            "from collections import deque, defaultdict\n\ndef courseSchedule(numCourses, prerequisites):\n    adj = defaultdict(list)\n    indegree = [0] * numCourses\n\n    # Build graph\n    for course, prereq in prerequisites:\n        adj[prereq].append(course)\n        indegree[course] += 1\n\n    # Queue for nodes with indegree 0\n    q = deque()\n    for i in range(numCourses):\n        if indegree[i] == 0:\n            q.append(i)\n\n    completed = 0\n\n    # BFS (Kahn's Algorithm)\n    while q:\n        node = q.popleft()\n        completed += 1\n\n        for neighbor in adj[node]:\n            indegree[neighbor] -= 1\n            if indegree[neighbor] == 0:\n                q.append(neighbor)\n\n    return completed == numCourses\n\nnumCourses = 4\nprerequisites = [\n    [1, 0],\n    [2, 1],\n    [3, 2]\n]\n\nprint(courseSchedule(numCourses, prerequisites))\n\nTrue"
          ]
        ],
        "starter": "def courseSchedule(numCourses, prerequisites):\n    raise NotImplementedError\n"
      },
      {
        "title": "Number of Islands",
        "page": 15,
        "id": "graphs-21",
        "description": [
          "Given an m x n 2D binary grid grid which represents a map of '1's (land) and '0's\n(water), return the number of islands.",
          "An island is surrounded by water and is formed by connecting adjacent lands\nhorizontally or vertically. You may assume all four edges of the grid are all surrounded\nby water.",
          "Input: grid = [\n[\"1\",\"1\",\"1\",\"1\",\"0\"],\n[\"1\",\"1\",\"0\",\"1\",\"0\"],\n[\"0\",\"0\",\"0\",\"0\",\"0\"]\n]\nOutput: 1"
        ],
        "reference": [
          [
            "code",
            "\"\"\"\nApproach: DFS Flood Fill\n\nWhenever we find a land cell ('1'), we've discovered a new island.\n1. Increment island count.\n2. Run DFS from that cell.\n3. Mark all connected land cells as visited ('0').\n4. Continue scanning the grid.\n\"\"\"\nclass Solution:\n    def numIslands(self, grid):\n        if not grid:\n            return 0\n\n        rows = len(grid)\n        cols = len(grid[0])\n\n        def dfs(r, c):\n            if (\n                r < 0 or\n                r >= rows or\n                c < 0 or\n                c >= cols or\n                grid[r][c] == \"0\"\n            ):\n                return\n\n            grid[r][c] = \"0\"\n\n            dfs(r + 1, c)\n            dfs(r - 1, c)\n            dfs(r, c + 1)\n            dfs(r, c - 1)\n\n        islands = 0\n\n        for r in range(rows):\n            for c in range(cols):\n                if grid[r][c] == \"1\":\n                    islands += 1\n                    dfs(r, c)\n\n        return islands"
          ]
        ],
        "starter": "class Solution:\n    def numIslands(self, grid):\n        raise NotImplementedError\n"
      },
      {
        "title": "Clone Graph",
        "page": 16,
        "id": "graphs-22",
        "description": [
          "Given a reference of a node in a connected undirected graph.",
          "Return a deep copy (clone) of the graph. Each node in the graph contains a value\n(int) and a list (List[Node]) of its neighbors."
        ],
        "reference": [
          [
            "code",
            "# Definition for a Node.\nclass Node:\n    def __init__(self, val=0, neighbors=None):\n        self.val = val\n        self.neighbors = neighbors if neighbors is not None else []\n\nclass Solution:\n    def cloneGraph(self, node):\n        if not node:\n            return None\n\n        old_to_new = {}\n\n        def dfs(curr):\n            if curr in old_to_new:\n                return old_to_new[curr]\n\n            copy = Node(curr.val)\n            old_to_new[curr] = copy\n\n            for nei in curr.neighbors:\n                copy.neighbors.append(dfs(nei))\n\n            return copy\n\n        return dfs(node)"
          ]
        ],
        "starter": "class Node:\n    def __init__(self, val=0, neighbors=None):\n        raise NotImplementedError\n\nclass Solution:\n    def cloneGraph(self, node):\n        raise NotImplementedError\n"
      },
      {
        "title": "Number of Provinces",
        "page": 17,
        "id": "graphs-23",
        "description": [
          "There are n cities. Some of them are connected, while some are not. If city a is\nconnected directly with city b, and city b is connected directly with city c, then city a\nis connected indirectly with city c.",
          "A province is a group of directly or indirectly connected cities and no other cities\noutside of the group.",
          "You are given an n x n matrix isConnected where isConnected[i][j] = 1 if the ith city\nand the jth city are directly connected, and isConnected[i][j] = 0 otherwise.",
          "Return the total number of provinces.",
          "Input: isConnected = [[1,1,0],[1,1,0],[0,0,1]]\nOutput: 2"
        ],
        "reference": [
          [
            "code",
            "# This is essentially \"Count Connected Components in an Undirected Graph\"\n# DFS solution\nclass Solution:\n    def findCircleNum(self, isConnected):\n        n = len(isConnected)\n\n        visited = set()\n\n        def dfs(city):\n            visited.add(city)\n                if (\n                    isConnected[city][neighbor] == 1\n                    and neighbor not in visited\n                ):\n                    dfs(neighbor)\n\n        provinces = 0\n\n        for city in range(n):\n            if city not in visited:\n                provinces += 1\n                dfs(city)\n\n        return provinces\n\n# Union Find Solution\n\nclass Solution:\n    def findCircleNum(self, isConnected):\n        n = len(isConnected)\n\n        parent = [i for i in range(n)]\n\n        def find(x):\n            if parent[x] != x:\n                parent[x] = find(parent[x])\n\n            return parent[x]\n\n        def union(x, y):\n            px = find(x)\n            py = find(y)\n\n            if px != py:\n                parent[px] = py\n\n        for i in range(n):\n            for j in range(i + 1, n):\n\n                if isConnected[i][j] == 1:\n                    union(i, j)\n\n        provinces = set()\n\n        for i in range(n):\n            provinces.add(find(i))\n\n        return len(provinces)"
          ]
        ],
        "starter": "class Solution:\n    def findCircleNum(self, isConnected):\n        raise NotImplementedError\n"
      },
      {
        "title": "Keys and Rooms",
        "page": 18,
        "id": "graphs-24",
        "description": [
          "There are n rooms labeled from 0 to n - 1 and all the rooms are locked except for\nroom 0. Your goal is to visit all the rooms. However, you cannot enter a locked room\nwithout having its key.",
          "When you visit a room, you may find a set of distinct keys in it. Each key has a\nnumber on it, denoting which room it unlocks, and you can take all of them with you\nGiven an array rooms where rooms[i] is the set of keys that you can obtain if you\nvisited room i, return true if you can visit all the rooms, or false otherwise.",
          "Input: rooms = [[1],[2],[3],[]]\nOutput: true",
          "Explanation:\nWe visit room 0 and pick up key 1.\nWe then visit room 1 and pick up key 2.\nWe then visit room 2 and pick up key 3.\nWe then visit room 3.\nSince we were able to visit every room, we return true."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def canVisitAllRooms(self, rooms):\n        visited = set()\n\n        def dfs(room):\n            visited.add(room)\n\n            for key in rooms[room]:\n                if key not in visited:\n                    dfs(key)\n\n        dfs(0)\n\n        return len(visited) == len(rooms)"
          ]
        ],
        "starter": "class Solution:\n    def canVisitAllRooms(self, rooms):\n        raise NotImplementedError\n"
      },
      {
        "title": "Surrounded Regions",
        "page": 19,
        "id": "graphs-25",
        "description": [
          "You are given an m x n matrix board containing letters 'X' and 'O', capture regions\nthat are surrounded:",
          "Connect: A cell is connected to adjacent cells horizontally or vertically.\nRegion: To form a region connect every 'O' cell.\nSurround: A region is surrounded if none of the 'O' cells in that region are on the\nedge of the board. Such regions are completely enclosed by 'X' cells. To capture\na surrounded region, replace all 'O's with 'X's in-place within the original board.\nYou do not need to return anything.",
          "Input: board = [[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"O\",\"X\"],[\"X\",\"X\",\"O\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]",
          "Output: [[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]"
        ],
        "reference": [
          [
            "code",
            "\"\"\"\nThis is a classic reverse thinking DFS/BFS problem.\n\nMost people initially think: Find every region and check if it's surround\nThat's complicated.\n\nInstead think:\nKey Observation\nAny 'O' connected to the border can never be captured.\n\nSo:\n\nStart DFS/BFS from all border 'O's.\nMark them as safe ('#').\nConvert all remaining 'O' → 'X'.\nConvert '#' back → 'O'.\n\"\"\"\n\nclass Solution:\n    def solve(self, board):\n        if not board:\n            return\n\n        rows = len(board)\n        cols = len(board[0])\n\n        def dfs(r, c):\n\n            if (\n                r < 0 or r >= rows or\n                c < 0 or c >= cols or\n                board[r][c] != \"O\"\n            ):\n                return\n\n            board[r][c] = \"#\"\n\n            dfs(r + 1, c)\n            dfs(r - 1, c)\n            dfs(r, c + 1)\n            dfs(r, c - 1)\n\n        # Left & Right borders\n        for r in range(rows):\n            dfs(r, 0)\n            dfs(r, cols - 1)\n\n        # Top & Bottom borders\n        for c in range(cols):\n            dfs(0, c)\n            dfs(rows - 1, c)\n\n        # Final pass\n        for r in range(rows):\n            for c in range(cols):\n\n                if board[r][c] == \"O\":\n                    board[r][c] = \"X\"\n\n                elif board[r][c] == \"#\":\n                    board[r][c] = \"O\""
          ]
        ],
        "starter": "class Solution:\n    def solve(self, board):\n        raise NotImplementedError\n"
      },
      {
        "title": "Pacific Atlantic Water Flow",
        "page": 20,
        "id": "graphs-26",
        "description": [
          "Ocean. The Pacific Ocean touches the island's left and top edges, and the Atlantic\nOcean touches the island's right and bottom edges.",
          "The island is partitioned into a grid of square cells. You are given an m x n integer\nmatrix heights where heights[r][c] represents the height above sea level of the cell at\ncoordinate (r, c).",
          "The island receives a lot of rain, and the rain water can flow to neighboring cells\ndirectly north, south, east, and west if the neighboring cell's height is less than or\nequal to the current cell's height. Water can flow from any cell adjacent to an ocean\ninto the ocean.",
          "Return a 2D list of grid coordinates result where result[i] = [ri, ci] denotes that rain\nwater can flow from cell (ri, ci) to both the Pacific and Atlantic oceans.",
          "Input: heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]\nOutput: [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def pacificAtlantic(self, heights):\n\n        rows = len(heights)\n        cols = len(heights[0])\n\n        pacific = set()\n        atlantic = set()\n\n        def dfs(r, c, visited):\n\n            visited.add((r, c))\n\n            directions = [\n                (1, 0),\n                (-1, 0),\n                (0, 1),\n                (0, -1)\n            ]\n\n            for dr, dc in directions:\n\n                nr = r + dr\n                nc = c + dc\n\n                if (\n                    0 <= nr < rows and\n                    0 <= nc < cols and\n                    (nr, nc) not in visited and\n                    heights[nr][nc] >= heights[r][c]\n                ):\n                    dfs(nr, nc, visited)\n\n        # Pacific\n        for r in range(rows):\n            dfs(r, 0, pacific)\n            dfs(r, cols - 1, atlantic)\n        for c in range(cols):\n            dfs(0, c, pacific)\n            dfs(rows - 1, c, atlantic)\n\n        result = []\n\n        for r in range(rows):\n            for c in range(cols):\n\n                if (\n                    (r, c) in pacific and\n                    (r, c) in atlantic\n                ):\n                    result.append([r, c])\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def pacificAtlantic(self, heights):\n        raise NotImplementedError\n"
      },
      {
        "title": "Shortest Path in Binary Matrix",
        "page": 22,
        "id": "graphs-27",
        "description": [
          "Given an n x n binary matrix grid, return the length of the shortest clear path in the\nmatrix. If there is no clear path, return -1.",
          "A clear path in a binary matrix is a path from the top-left cell (i.e., (0, 0)) to the\nbottom-right cell (i.e., (n - 1, n - 1)) such that:",
          "All the visited cells of the path are 0.\nAll the adjacent cells of the path are 8-directionally connected (i.e., they are\ndifferent and they share an edge or a corner). The length of a clear path is the\nnumber of visited cells of this path.",
          "Input: grid = [[0,1],[1,0]]\nOutput: 2"
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass Solution:\n    def shortestPathBinaryMatrix(self, grid):\n\n        n = len(grid)\n\n        if grid[0][0] == 1 or grid[n - 1][n - 1] == 1:\n            return -1\n\n        directions = [\n            (-1,-1), (-1,0), (-1,1),\n            (0,-1),          (0,1),\n            (1,-1),  (1,0),  (1,1)\n        ]\n\n        q = deque([(0, 0, 1)])\n\n        grid[0][0] = 1  # visited\n\n        while q:\n            if r == n - 1 and c == n - 1:\n                return dist\n\n            for dr, dc in directions:\n\n                nr = r + dr\n                nc = c + dc\n\n                if (\n                    0 <= nr < n and\n                    0 <= nc < n and\n                    grid[nr][nc] == 0\n                ):\n                    grid[nr][nc] = 1\n                    q.append((nr, nc, dist + 1))\n\n        return -1"
          ]
        ],
        "starter": "class Solution:\n    def shortestPathBinaryMatrix(self, grid):\n        raise NotImplementedError\n"
      },
      {
        "title": "Walls and Gates (LeetCode 286)",
        "page": 23,
        "id": "graphs-28",
        "description": [
          "You are given a grid where:",
          "-1 = Wall 0 = Gate INF = Empty Room (2147483647)",
          "Fill each empty room with the distance to its nearest gate.\nIf a gate cannot be reached, leave it as INF.",
          "Input:",
          "INF -1 0 INF\nINF INF INF -1\nINF -1 INF -1\n0 -1 INF INF",
          "Output:",
          "3 -1 0 1\n2 2 1 -1\n1 -1 2 -1\n0 -1 3 4"
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass Solution:\n    def wallsAndGates(self, rooms):\n\n        if not rooms:\n            return\n\n        rows = len(rooms)\n        cols = len(rooms[0])\n\n        q = deque()\n        # Add all gates\n        for r in range(rows):\n            for c in range(cols):\n\n                if rooms[r][c] == 0:\n                    q.append((r, c))\n\n        directions = [\n            (1, 0),\n            (-1, 0),\n            (0, 1),\n            (0, -1)\n        ]\n\n        while q:\n\n            r, c = q.popleft()\n\n            for dr, dc in directions:\n\n                nr = r + dr\n                nc = c + dc\n\n                if (\n                    0 <= nr < rows and\n                    0 <= nc < cols and\n                    rooms[nr][nc] == 2147483647\n                ):\n\n                    rooms[nr][nc] = rooms[r][c] + 1\n                    q.append((nr, nc))"
          ]
        ],
        "starter": "class Solution:\n    def wallsAndGates(self, rooms):\n        raise NotImplementedError\n"
      },
      {
        "title": "Flood Fill",
        "page": 24,
        "id": "graphs-29",
        "description": [
          "You are given an image represented by an m x n grid of integers image, where\nimage[i][j] represents the pixel value of the image. You are also given three integers\nsr, sc, and color. Your task is to perform a flood fill on the image starting from the\npixel image[sr][sc].",
          "To perform a flood fill:",
          "Begin with the starting pixel and change its color to color.\nPerform the same process for each pixel that is directly adjacent (pixels that\nshare a side with the original pixel, either horizontally or vertically) and shares\nthe same color as the starting pixel.\nKeep repeating this process by checking neighboring pixels of the updated pixels\nand modifying their color if it matches the original color of the starting pixel.\nThe process stops when there are no more adjacent pixels of the original color to\nupdate. Return the modified image after performing the flood fill.",
          "Example 1:",
          "Input: image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2\nOutput: [[2,2,2],[2,2,0],[2,0,1]]"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def floodFill(self, image, sr, sc, color):\n\n        original = image[sr][sc]\n\n        if original == color:\n            return image\n\n        rows = len(image)\n        cols = len(image[0])\n\n        def dfs(r, c):\n\n            if (\n                r < 0 or\n                r >= rows or\n                c < 0 or\n                c >= cols or\n                image[r][c] != original\n            ):\n                return\n\n            image[r][c] = color\n\n            dfs(r + 1, c)\n            dfs(r - 1, c)\n            dfs(r, c + 1)\n            dfs(r, c - 1)\n\n        dfs(sr, sc)\n\n        return image"
          ]
        ],
        "starter": "class Solution:\n    def floodFill(self, image, sr, sc, color):\n        raise NotImplementedError\n"
      },
      {
        "title": "Course Schedule",
        "page": 25,
        "id": "graphs-30",
        "description": [
          "There are a total of numCourses courses you have to take, labeled from 0 to\nnumCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi]\nindicates that you must take course bi first if you want to take course ai.",
          "For example, the pair [0, 1], indicates that to take course 0 you have to first take\ncourse 1.\nReturn true if you can finish all courses. Otherwise, return false.",
          "Input: numCourses = 2, prerequisites = [[1,0]]\nOutput: true\nExplanation: There are a total of 2 courses to take. To take course 1 you should have\nfinished course 0. So it is possible."
        ],
        "reference": [
          [
            "code",
            "# Topological sort\n\nfrom collections import deque\n\nclass Solution:\n    def canFinish(self, numCourses, prerequisites):\n        indegree = [0] * numCourses\n\n        for course, prereq in prerequisites:\n            graph[prereq].append(course)\n            indegree[course] += 1\n\n        q = deque()\n\n        for i in range(numCourses):\n            if indegree[i] == 0:\n                q.append(i)\n\n        completed = 0\n\n        while q:\n\n            curr = q.popleft()\n            completed += 1\n\n            for nei in graph[curr]:\n\n                indegree[nei] -= 1\n\n                if indegree[nei] == 0:\n                    q.append(nei)\n\n        return completed == numCourses"
          ]
        ],
        "starter": "class Solution:\n    def canFinish(self, numCourses, prerequisites):\n        raise NotImplementedError\n"
      },
      {
        "title": "Course Schedule II",
        "page": 26,
        "id": "graphs-31",
        "description": [
          "There are a total of numCourses courses you have to take, labeled from 0 to\nnumCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi]\nindicates that you must take course bi first if you want to take course ai.",
          "For example, the pair [0, 1], indicates that to take course 0 you have to first take\ncourse 1. Return the ordering of courses you should take to finish all courses. If there\nare many valid answers, return any of them. If it is impossible to finish all courses,\nreturn an empty array.",
          "Input: numCourses = 2, prerequisites = [[1,0]]\nOutput: [0,1]\nExplanation: There are a total of 2 courses to take. To take course 1 you should have\nfinished course 0. So the correct course order is [0,1]."
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass Solution:\n    def findOrder(self, numCourses, prerequisites):\n\n        graph = {i: [] for i in range(numCourses)}\n        indegree = [0] * numCourses\n\n        for course, prereq in prerequisites:\n            graph[prereq].append(course)\n            indegree[course] += 1\n        q = deque()\n\n        for i in range(numCourses):\n            if indegree[i] == 0:\n                q.append(i)\n\n        order = []\n\n        while q:\n\n            curr = q.popleft()\n            order.append(curr)\n\n            for neighbor in graph[curr]:\n\n                indegree[neighbor] -= 1\n\n                if indegree[neighbor] == 0:\n                    q.append(neighbor)\n\n        return order if len(order) == numCourses else []"
          ]
        ],
        "starter": "class Solution:\n    def findOrder(self, numCourses, prerequisites):\n        raise NotImplementedError\n"
      },
      {
        "title": "Alien Dictionary",
        "page": 27,
        "id": "graphs-32",
        "description": [
          "This is one of the most important Topological Sort + Graph Construction interview\nproblems. Given a sorted dictionary in an alien language:",
          "words = [\"wrt\",\"wrf\",\"er\",\"ett\",\"rftt\"]",
          "Return a valid character ordering.",
          "Example answer: \"wertf\""
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict, deque\n\nclass Solution:\n    def alienOrder(self, words):\n\n        graph = defaultdict(set)\n        indegree = {}\n\n        # initialize all chars\n        for word in words:\n            for ch in word:\n                indegree[ch] = 0\n\n        # build graph\n        for i in range(len(words) - 1):\n\n            w1 = words[i]\n            w2 = words[i + 1]\n\n            # invalid prefix case\n            if (\n                len(w1) > len(w2)\n                and w1.startswith(w2)\n            ):\n            min_len = min(len(w1), len(w2))\n\n            for j in range(min_len):\n\n                if w1[j] != w2[j]:\n\n                    if w2[j] not in graph[w1[j]]:\n                        graph[w1[j]].add(w2[j])\n                        indegree[w2[j]] += 1\n\n                    break\n\n        q = deque()\n\n        for ch in indegree:\n            if indegree[ch] == 0:\n                q.append(ch)\n\n        order = []\n\n        while q:\n\n            ch = q.popleft()\n            order.append(ch)\n\n            for nei in graph[ch]:\n\n                indegree[nei] -= 1\n\n                if indegree[nei] == 0:\n                    q.append(nei)\n\n        if len(order) != len(indegree):\n            return \"\"\n\n        return \"\".join(order)"
          ]
        ],
        "starter": "class Solution:\n    def alienOrder(self, words):\n        raise NotImplementedError\n"
      },
      {
        "title": "Parallel Courses",
        "page": 28,
        "id": "graphs-33",
        "description": [
          "Pattern: Topological Sort + BFS (Kahn's Algorithm)",
          "Key Observation",
          "Any number of courses can be taken in a semester.\nA course can only be taken when all prerequisites are completed.\nEach BFS level = one semester.\nIf a cycle exists, some courses can never be completed → return -1."
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict, deque\n\nclass Solution:\n    def minimumSemesters(self, n: int, relations: List[List[int]]) -> int\n        graph = defaultdict(list)\n        indegree = [0] * (n + 1)\n            graph[u].append(v)\n            indegree[v] += 1\n\n        q = deque()\n\n        for course in range(1, n + 1):\n            if indegree[course] == 0:\n                q.append(course)\n\n        semesters = 0\n        completed = 0\n\n        while q:\n            semesters += 1\n\n            for _ in range(len(q)):\n                node = q.popleft()\n                completed += 1\n\n                for nei in graph[node]:\n                    indegree[nei] -= 1\n\n                    if indegree[nei] == 0:\n                        q.append(nei)\n\n        return semesters if completed == n else -1"
          ]
        ],
        "starter": "class Solution:\n    pass\n"
      },
      {
        "title": "Is Graph Bipartite",
        "page": 29,
        "id": "graphs-34",
        "description": [
          "There is an undirected graph with n nodes, where each node is numbered between 0\nand n - 1. You are given a 2D array graph, where graph[u] is an array of nodes that\nnode u is adjacent to. More formally, for each v in graph[u], there is an undirected\nedge between node u and node v. The graph has the following properties:",
          "There are no self-edges (graph[u] does not contain u).\nThere are no parallel edges (graph[u] does not contain duplicate values).\nIf v is in graph[u], then u is in graph[v] (the graph is undirected).\nThe graph may not be connected, meaning there may be two nodes u and v such\nthat there is no path between them.",
          "A graph is bipartite if the nodes can be partitioned into two independent sets A and B\nsuch that every edge in the graph connects a node in set A and a node in set B.",
          "Return true if and only if it is bipartite.",
          "Input: graph = [[1,2,3],[0,2],[0,1,3],[0,2]]\nOutput: false\nExplanation: There is no way to partition the nodes into two independent sets such\nthat every edge connects a node in one and a node in the other."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def isBipartite(self, graph: List[List[int]]) -> bool:\n        n = len(graph)\n        def dfs(node, c):\n            color[node] = c\n\n            for nei in graph[node]:\n\n                if color[nei] == -1:\n                    if not dfs(nei, 1 - c):\n                        return False\n\n                elif color[nei] == c:\n                    return False\n\n            return True\n\n        for i in range(n):\n\n            if color[i] == -1:\n                if not dfs(i, 0):\n                    return False\n\n        return True"
          ]
        ],
        "starter": "class Solution:\n    def isBipartite(self, graph: List[List[int]]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Possible Bipartition",
        "page": 30,
        "id": "graphs-35",
        "description": [
          "We want to split a group of n people (labeled from 1 to n) into two groups of any size.\nEach person may dislike some other people, and they should not go into the same\ngroup.",
          "Given the integer n and the array dislikes where dislikes[i] = [ai, bi] indicates that the\nperson labeled ai does not like the person labeled bi, return true if it is possible to\nsplit everyone into two groups in this way.",
          "Input: n = 4, dislikes = [[1,2],[1,3],[2,4]]\nOutput: true\nExplanation: The first group has [1,4], and the second group has [2,3]."
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict\n\nclass Solution:\n    def possibleBipartition(self, n: int, dislikes: List[List[int]]) -> b\n\n        graph = defaultdict(list)\n\n        for u, v in dislikes:\n            graph[u].append(v)\n            graph[v].append(u)\n\n        color = [-1] * (n + 1)\n\n        def dfs(node, c):\n\n            color[node] = c\n\n            for nei in graph[node]:\n                if color[nei] == -1:\n                    if not dfs(nei, 1 - c):\n                        return False\n\n                elif color[nei] == c:\n                    return False\n\n            return True\n\n        for i in range(1, n + 1):\n\n            if color[i] == -1:\n                if not dfs(i, 0):\n                    return False\n\n        return True"
          ]
        ],
        "starter": "class Solution:\n    pass\n"
      },
      {
        "title": "Network Delay Time",
        "page": 31,
        "id": "graphs-36",
        "description": [
          "You are given a network of n nodes, labeled from 1 to n. You are also given times, a\nlist of travel times as directed edges times[i] = (ui, vi, wi), where ui is the source\nnode, vi is the target node, and wi is the time it takes for a signal to travel from\nsource to target.",
          "We will send a signal from a given node k. Return the minimum time it takes for all the\nn nodes to receive the signal. If it is impossible for all the n nodes to receive the\nsignal, return -1.",
          "Input: times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2\nOutput: 2"
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict\nimport heapq\n\nclass Solution:\n    def networkDelayTime(self, times, n, k):\n\n        graph = defaultdict(list)\n\n        for u, v, w in times:\n            graph[u].append((v, w))\n\n        heap = [(0, k)]\n\n        shortest = {}\n\n        while heap:\n\n            dist, node = heapq.heappop(heap)\n\n            if node in shortest:\n                continue\n\n            shortest[node] = dist\n                if nei not in shortest:\n                    heapq.heappush(\n                        heap,\n                        (dist + weight, nei)\n                    )\n\n        if len(shortest) != n:\n            return -1\n\n        return max(shortest.values())"
          ]
        ],
        "starter": "class Solution:\n    def networkDelayTime(self, times, n, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Cheapest Flights Within K Stops",
        "page": 32,
        "id": "graphs-37",
        "description": [
          "There are n cities connected by some number of flights. You are given an array flights\nwhere flights[i] = [fromi, toi, pricei] indicates that there is a flight from city fromi to\ncity toi with cost pricei.",
          "You are also given three integers src, dst, and k, return the cheapest price from src to\ndst with at most k stops. If there is no such route, return -1.",
          "Input: n = 4, flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src = 0, dst =\n3, k = 1\nOutput: 700",
          "Explanation:\nThe optimal path with at most 1 stop from city 0 to 3 is marked in red and has cost\n100 + 600 = 700. Note that the path through cities [0,1,2,3] is cheaper but is invalid\nbecause it uses 2 stops."
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict\nimport heapq\nfrom typing import List\n\nclass Solution:\n    def findCheapestPrice(\n        self,\n        n: int,\n        flights: List[List[int]],\n        src: int,\n        dst: int,\n        k: int\n    ) -> int:\n\n        graph = defaultdict(list)\n\n        for u, v, price in flights:\n            graph[u].append((v, price))\n\n        heap = [(0, src, 0)]\n\n        # node -> minimum stops seen\n        visited = {}\n            cost, node, stops = heapq.heappop(heap)\n\n            if node == dst:\n                return cost\n\n            if stops > k + 1:\n                continue\n\n            if (node in visited and\n                visited[node] <= stops):\n                continue\n\n            visited[node] = stops\n\n            for nei, price in graph[node]:\n                heapq.heappush(\n                    heap,\n                    (cost + price,\n                     nei,\n                     stops + 1)\n                )\n\n        return -1"
          ]
        ],
        "starter": "class Solution:\n    pass\n"
      },
      {
        "title": "Path With Minimum Effort",
        "page": 33,
        "id": "graphs-38",
        "description": [
          "You are a hiker preparing for an upcoming hike. You are given heights, a 2D array of\nsize rows x columns, where heights[row][col] represents the height of cell (row, col).\nYou are situated in the top-left cell, (0, 0), and you hope to travel to the bottom-right\ncell, (rows-1, columns-1) (i.e., 0-indexed). You can move up, down, left, or right, and\nyou wish to find a route that requires the minimum effort.",
          "A route's effort is the maximum absolute difference in heights between two\nconsecutive cells of the route. Return the minimum effort required to travel from the\ntop-left cell to the bottom-right cell.",
          "Input: heights = [[1,2,2],[3,8,2],[5,3,5]]\nOutput: 2"
        ],
        "reference": [
          [
            "code",
            "from heapq import heappush, heappop\n\nclass Solution:\n    def minimumEffortPath(self, heights):\n\n        rows = len(heights)\n        cols = len(heights[0])\n\n        efforts = [\n            [float('inf')] * cols\n            for _ in range(rows)\n        ]\n\n        efforts[0][0] = 0\n        directions = [\n            (1,0),\n            (-1,0),\n            (0,1),\n            (0,-1)\n        ]\n\n        while heap:\n\n            effort, r, c = heappop(heap)\n\n            if r == rows - 1 and c == cols - 1:\n                return effort\n\n            if effort > efforts[r][c]:\n                continue\n\n            for dr, dc in directions:\n\n                nr = r + dr\n                nc = c + dc\n\n                if not (\n                    0 <= nr < rows and\n                    0 <= nc < cols\n                ):\n                    continue\n\n                edge = abs(\n                    heights[r][c]\n                    - heights[nr][nc]\n                )\n\n                new_effort = max(\n                    effort,\n                    edge\n                )\n\n                if new_effort < efforts[nr][nc]:\n\n                    efforts[nr][nc] = new_effort\n\n                    heappush(\n                        heap,\n                        (\n                            new_effort,\n                            nr,\n                            nc\n                        )\n                    )\n\n        return 0"
          ]
        ],
        "starter": "class Solution:\n    def minimumEffortPath(self, heights):\n        raise NotImplementedError\n"
      },
      {
        "title": "Swim in Rising Water",
        "page": 34,
        "id": "graphs-39",
        "description": [
          "You are given an n x n integer matrix grid where each value grid[i][j] represents the\nelevation at that point (i, j).\nmeaning any cell with elevation less than equal to t is submerged or reachable.",
          "You can swim from a square to another 4-directionally adjacent square if and only if\nthe elevation of both squares individually are at most t. You can swim infinite\ndistances in zero time. Of course, you must stay within the boundaries of the grid\nduring your swim.",
          "Return the minimum time until you can reach the bottom right square (n - 1, n - 1) if\nyou start at the top left square (0, 0).",
          "Input: grid = [[0,2],[1,3]]\nOutput: 3"
        ],
        "reference": [
          [
            "code",
            "from heapq import heappush, heappop\n\nclass Solution:\n    def swimInWater(self, grid):\n\n        n = len(grid)\n\n        heap = [(grid[0][0], 0, 0)]\n\n        visited = set()\n\n        directions = [\n            (1,0),\n            (-1,0),\n            (0,1),\n            (0,-1)\n        ]\n\n        while heap:\n\n            time, r, c = heappop(heap)\n\n            if (r, c) in visited:\n                continue\n\n            visited.add((r, c))\n\n            if r == n - 1 and c == n - 1:\n                return time\n\n            for dr, dc in directions:\n\n                nr = r + dr\n                nc = c + dc\n\n                if not (\n                    0 <= nr < n and\n                    0 <= nc < n\n                ):\n                    continue\n\n                if (nr, nc) in visited:\n                    continue\n                heappush(\n                    heap,\n                    (\n                        max(\n                            time,\n                            grid[nr][nc]\n                        ),\n                        nr,\n                        nc\n                    )\n                )"
          ]
        ],
        "starter": "class Solution:\n    def swimInWater(self, grid):\n        raise NotImplementedError\n"
      },
      {
        "title": "Accounts Merge",
        "page": 36,
        "id": "graphs-40",
        "description": [
          "Given a list of accounts where each element accounts[i] is a list of strings, where the\nfirst element accounts[i][0] is a name, and the rest of the elements are emails\nrepresenting emails of the account.",
          "Now, we would like to merge these accounts. Two accounts definitely belong to the\nsame person if there is some common email to both accounts. Note that even if two\naccounts have the same name, they may belong to different people as people could\nhave the same name. A person can have any number of accounts initially, but all of\ntheir accounts definitely have the same name.",
          "After merging the accounts, return the accounts in the following format: the first\nelement of each account is the name, and the rest of the elements are emails in\nsorted order. The accounts themselves can be returned in any order.",
          "Input: accounts = [[\"John\",\"johnsmith@mail.com\",\"john_newyork@mail.com\"],\n[\"John\",\"johnsmith@mail.com\",\"john00@mail.com\"],[\"Mary\",\"mary@mail.com\"],\n[\"John\",\"johnnybravo@mail.com\"]]\nOutput:\n[[\"John\",\"john00@mail.com\",\"john_newyork@mail.com\",\"johnsmith@mail.com\"],\n[\"Mary\",\"mary@mail.com\"],[\"John\",\"johnnybravo@mail.com\"]]"
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict\n\nclass DSU:\n\n    def __init__(self):\n        self.parent = {}\n\n    def find(self, x):\n\n        if self.parent[x] != x:\n            self.parent[x] = self.find(self.parent[x])\n\n        return self.parent[x]\n\n    def union(self, x, y):\n\n        px = self.find(x)\n        py = self.find(y)\n        if px != py:\n            self.parent[py] = px\n\nclass Solution:\n\n    def accountsMerge(self, accounts):\n\n        dsu = DSU()\n\n        email_to_name = {}\n\n        # initialize\n        for account in accounts:\n\n            name = account[0]\n\n            for email in account[1:]:\n\n                email_to_name[email] = name\n\n                if email not in dsu.parent:\n                    dsu.parent[email] = email\n\n        # union emails in same account\n        for account in accounts:\n\n            first_email = account[1]\n\n            for email in account[2:]:\n                dsu.union(first_email, email)\n\n        groups = defaultdict(list)\n\n        for email in email_to_name:\n\n            root = dsu.find(email)\n\n            groups[root].append(email)\n\n        result = []\n\n        for root, emails in groups.items():\n\n            result.append(\n                [email_to_name[root]]\n                + sorted(emails)\n            )\n\n        return result"
          ]
        ],
        "starter": "class DSU:\n    def __init__(self):\n        raise NotImplementedError\n\n    def find(self, x):\n        raise NotImplementedError\n\n    def union(self, x, y):\n        raise NotImplementedError\n\nclass Solution:\n    def accountsMerge(self, accounts):\n        raise NotImplementedError\n"
      },
      {
        "title": "Redundant Connection",
        "page": 37,
        "id": "graphs-41",
        "description": [
          "In this problem, a tree is an undirected graph that is connected and has no cycles.",
          "You are given a graph that started as a tree with n nodes labeled from 1 to n, with one\nadditional edge added. The added edge has two different vertices chosen from 1 to\nedges of length n where edges[i] = [ai, bi] indicates that there is an edge between\nnodes ai and bi in the graph.",
          "Return an edge that can be removed so that the resulting graph is a tree of n nodes.\nIf there are multiple answers, return the answer that occurs last in the input.",
          "Input: edges = [[1,2],[1,3],[2,3]]\nOutput: [2,3]"
        ],
        "reference": [
          [
            "code",
            "class DSU:\n\n    def __init__(self, n):\n        self.parent = list(range(n + 1))\n\n    def find(self, x):\n        if self.parent[x] != x:\n            self.parent[x] = self.find(self.parent[x])\n\n        return self.parent[x]\n\n    def union(self, x, y):\n\n        px = self.find(x)\n        py = self.find(y)\n\n        if px == py:\n            return False\n\n        self.parent[py] = px\n        return True\n\nclass Solution:\n    def findRedundantConnection(self, edges):\n        n = len(edges)\n        dsu = DSU(n)\n\n        for u, v in edges:\n\n            if not dsu.union(u, v):\n                return [u, v]"
          ]
        ],
        "starter": "class DSU:\n    def __init__(self, n):\n        raise NotImplementedError\n\n    def find(self, x):\n        raise NotImplementedError\n\n    def union(self, x, y):\n        raise NotImplementedError\n\nclass Solution:\n    def findRedundantConnection(self, edges):\n        raise NotImplementedError\n"
      },
      {
        "title": "Number of Islands II",
        "page": 38,
        "id": "graphs-42",
        "description": [
          "You start with an m x n grid that represents a map where all cells are initially water\n(represented by 0). You can perform operations to add land (represented by 1) to\nspecific positions on this map.",
          "Given an array positions where positions[i] = [ri, ci] represents the coordinates where\nyou want to add land in the i-th operation, you need to track how many islands exist\nafter each operation.",
          "An island is defined as a group of adjacent land cells (1s) that are connected\nhorizontally or vertically. Land cells that are only diagonally adjacent do not form the\nYour task is to return an array answer where answer[i] represents the total number of\nislands present in the grid after performing the i-th operation (adding land at position\n[ri, ci])."
        ],
        "reference": [
          [
            "code",
            "class DSU:\n\n    def __init__(self, size):\n\n        self.parent = list(range(size))\n        self.rank = [0] * size\n\n    def find(self, x):\n\n        if self.parent[x] != x:\n            self.parent[x] = self.find(self.parent[x])\n\n        return self.parent[x]\n\n    def union(self, x, y):\n\n        px = self.find(x)\n        py = self.find(y)\n\n        if px == py:\n            return False\n\n        if self.rank[px] < self.rank[py]:\n            px, py = py, px\n\n        self.parent[py] = px\n\n        if self.rank[px] == self.rank[py]:\n            self.rank[px] += 1\n\n        return True\n\nclass Solution:\n\n    def numIslands2(self, m, n, positions):\n\n        dsu = DSU(m * n)\n\n        land = set()\n\n        islands = 0\n\n        result = []\n\n        directions = [\n            (1,0),\n            (-1,0),\n            (0,1),\n            (0,-1)\n        ]\n            if (r, c) in land:\n                result.append(islands)\n                continue\n\n            land.add((r, c))\n            islands += 1\n\n            node = r * n + c\n\n            for dr, dc in directions:\n\n                nr = r + dr\n                nc = c + dc\n\n                if (nr, nc) not in land:\n                    continue\n\n                neighbor = nr * n + nc\n\n                if dsu.union(node, neighbor):\n                    islands -= 1\n\n            result.append(islands)\n\n        return result"
          ]
        ],
        "starter": "class DSU:\n    def __init__(self, size):\n        raise NotImplementedError\n\n    def find(self, x):\n        raise NotImplementedError\n\n    def union(self, x, y):\n        raise NotImplementedError\n\nclass Solution:\n    def numIslands2(self, m, n, positions):\n        raise NotImplementedError\n"
      },
      {
        "title": "Most Stones Removed with Same Row or Column",
        "page": 40,
        "id": "graphs-43",
        "description": [
          "On a 2D plane, we place n stones at some integer coordinate points. Each coordinate\npoint may have at most one stone.",
          "A stone can be removed if it shares either the same row or the same column as\nanother stone that has not been removed.",
          "Given an array stones of length n where stones[i] = [xi, yi] represents the location of\nthe ith stone, return the largest possible number of stones that can be removed.",
          "Input: stones = [[0,0],[0,1],[1,0],[1,2],[2,1],[2,2]]\nOutput: 5"
        ],
        "reference": [
          [
            "code",
            "class DSU:\n\n    def __init__(self, n):\n\n        self.parent = list(range(n))\n        self.rank = [0] * n\n\n    def find(self, x):\n\n        if self.parent[x] != x:\n            self.parent[x] = self.find(self.parent[x])\n\n        return self.parent[x]\n\n    def union(self, x, y):\n        px = self.find(x)\n        py = self.find(y)\n\n        if px == py:\n            return\n\n        if self.rank[px] < self.rank[py]:\n            px, py = py, px\n\n        self.parent[py] = px\n\n        if self.rank[px] == self.rank[py]:\n            self.rank[px] += 1\n\nclass Solution:\n\n    def removeStones(self, stones):\n\n        n = len(stones)\n\n        dsu = DSU(n)\n\n        for i in range(n):\n\n            x1, y1 = stones[i]\n\n            for j in range(i + 1, n):\n\n                x2, y2 = stones[j]\n\n                if x1 == x2 or y1 == y2:\n                    dsu.union(i, j)\n\n        components = set()\n\n        for i in range(n):\n            components.add(dsu.find(i))\n\n        return n - len(components)"
          ]
        ],
        "starter": "class DSU:\n    def __init__(self, n):\n        raise NotImplementedError\n\n    def find(self, x):\n        raise NotImplementedError\n\n    def union(self, x, y):\n        raise NotImplementedError\n\nclass Solution:\n    def removeStones(self, stones):\n        raise NotImplementedError\n"
      },
      {
        "title": "Min Cost to Connect All Points",
        "page": 41,
        "id": "graphs-44",
        "description": [
          "You are given an array points representing integer coordinates of some points on a\n2D-plane, where points[i] = [xi, yi].",
          "The cost of connecting two points [xi, yi] and [xj, yj] is the manhattan distance\nbetween them: |xi - xj| + |yi - yj|, where |val| denotes the absolute value of val.",
          "Return the minimum cost to make all points connected. All points are connected if\nthere is exactly one simple path between any two points.",
          "Input: points = [[0,0],[2,2],[3,10],[5,2],[7,0]]\nOutput: 20"
        ],
        "reference": [
          [
            "code",
            "class DSU:\n\n    def __init__(self, n):\n        self.parent = list(range(n))\n\n    def find(self, x):\n\n        if self.parent[x] != x:\n            self.parent[x] = self.find(\n                self.parent[x]\n            )\n\n        return self.parent[x]\n\n    def union(self, x, y):\n\n        px = self.find(x)\n        py = self.find(y)\n\n        if px == py:\n            return False\n\n        self.parent[py] = px\n        return True\n\nclass Solution:\n\n    def minCostConnectPoints(self, points):\n\n        n = len(points)\n\n        edges = []\n\n        for i in range(n):\n\n            x1, y1 = points[i]\n\n            for j in range(i + 1, n):\n\n                x2, y2 = points[j]\n\n                cost = (\n                    abs(x1 - x2)\n                    + abs(y1 - y2)\n                )\n\n                edges.append(\n                    (cost, i, j)\n                )\n\n        edges.sort()\n\n        dsu = DSU(n)\n\n        total = 0\n        used = 0\n\n        for cost, u, v in edges:\n            if dsu.union(u, v):\n\n                total += cost\n                used += 1\n\n                if used == n - 1:\n                    break\n\n        return total"
          ]
        ],
        "starter": "class DSU:\n    def __init__(self, n):\n        raise NotImplementedError\n\n    def find(self, x):\n        raise NotImplementedError\n\n    def union(self, x, y):\n        raise NotImplementedError\n\nclass Solution:\n    def minCostConnectPoints(self, points):\n        raise NotImplementedError\n"
      },
      {
        "title": "Word Ladder",
        "page": 43,
        "id": "graphs-45",
        "description": [
          "A transformation sequence from word beginWord to word endWord using a dictionary\nwordList is a sequence of words beginWord -> s1 -> s2 -> ... -> sk such that:",
          "Every adjacent pair of words differs by a single letter. Every si for 1 <= i <= k is in\nwordList. Note that beginWord does not need to be in wordList. sk == endWord Given\ntwo words, beginWord and endWord, and a dictionary wordList, return the number of\nwords in the shortest transformation sequence from beginWord to endWord, or 0 if\nno such sequence exists.",
          "Input: beginWord = \"hit\", endWord = \"cog\", wordList =\n[\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]\nOutput: 5"
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict, deque\n\nclass Solution:\n    def ladderLength(\n        self,\n        beginWord,\n        endWord,\n        wordList\n    ):\n\n        if endWord not in wordList:\n            return 0\n\n        L = len(beginWord)\n\n        patterns = defaultdict(list)\n\n        for word in wordList:\n\n            for i in range(L):\n\n                pattern = (\n                    word[:i]\n                    + \"*\"\n                    + word[i+1:]\n                )\n\n                patterns[pattern].append(word)\n\n        q = deque([(beginWord, 1)])\n        visited = {beginWord}\n\n        while q:\n\n            word, steps = q.popleft()\n\n            if word == endWord:\n                return steps\n\n            for i in range(L):\n\n                pattern = (\n                    word[:i]\n                    + \"*\"\n                    + word[i+1:]\n                )\n\n                for neighbor in patterns[pattern]:\n\n                    if neighbor not in visited:\n\n                        visited.add(neighbor)\n\n                        q.append(\n                            (\n                                neighbor,\n                                steps + 1\n                            )\n                        )\n\n        return 0"
          ]
        ],
        "starter": "class Solution:\n    def ladderLength(self, beginWord, endWord, wordList):\n        raise NotImplementedError\n"
      },
      {
        "title": "Open the Lock",
        "page": 44,
        "id": "graphs-46",
        "description": [
          "You have a lock in front of you with 4 circular wheels. Each wheel has 10 slots: '0', '1',\n'2', '3', '4', '5', '6', '7', '8', '9'. The wheels can rotate freely and wrap around: for\nexample we can turn '9' to be '0', or '0' to be '9'. Each move consists of turning one\nwheel one slot.",
          "The lock initially starts at '0000', a string representing the state of the 4 wheels.",
          "You are given a list of deadends dead ends, meaning if the lock displays any of these\ncodes, the wheels of the lock will stop turning and you will be unable to open it.",
          "Given a target representing the value of the wheels that will unlock the lock, return\nthe minimum total number of turns required to open the lock, or -1 if it is impossible.",
          "Input: deadends = [\"0201\",\"0101\",\"0102\",\"1212\",\"2002\"], target = \"0202\"\nOutput: 6"
        ],
        "reference": [
          [
            "code",
            "from collections import deque\n\nclass Solution:\n    def openLock(self, deadends, target):\n        if \"0000\" in dead:\n            return -1\n\n        q = deque([(\"0000\", 0)])\n\n        visited = {\"0000\"}\n\n        while q:\n\n            state, moves = q.popleft()\n\n            if state == target:\n                return moves\n\n            for i in range(4):\n\n                digit = int(state[i])\n\n                # rotate forward\n                up = (\n                    state[:i]\n                    + str((digit + 1) % 10)\n                    + state[i+1:]\n                )\n\n                # rotate backward\n                down = (\n                    state[:i]\n                    + str((digit - 1) % 10)\n                    + state[i+1:]\n                )\n\n                for nxt in (up, down):\n\n                    if (\n                        nxt not in visited\n                        and nxt not in dead\n                    ):\n\n                        visited.add(nxt)\n\n                        q.append(\n                            (nxt, moves + 1)\n                        )\n\n        return -1"
          ]
        ],
        "starter": "class Solution:\n    def openLock(self, deadends, target):\n        raise NotImplementedError\n"
      },
      {
        "title": "Bus Routes",
        "page": 45,
        "id": "graphs-47",
        "description": [
          "You are given an array routes representing bus routes where routes[i] is a bus route\nthat the ith bus repeats forever.",
          "For example, if routes[0] = [1, 5, 7], this means that the 0th bus travels in the\nsequence 1 -> 5 -> 7 -> 1 -> 5 -> 7 -> 1 -> ... forever. You will start at the bus stop\nYou can travel between bus stops by buses only.",
          "Return the least number of buses you must take to travel from source to target.\nReturn -1 if it is not possible.",
          "Input: routes = [[1,2,7],[3,6,7]], source = 1, target = 6\nOutput: 2"
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict, deque\n\nclass Solution:\n\n    def numBusesToDestination(\n        self,\n        routes,\n        source,\n        target\n    ):\n\n        if source == target:\n            return 0\n\n        stop_to_buses = defaultdict(list)\n\n        for bus, route in enumerate(routes):\n\n            for stop in route:\n                stop_to_buses[stop].append(bus)\n\n        q = deque([(source, 0)])\n\n        visited_stops = {source}\n        visited_buses = set()\n\n        while q:\n\n            stop, buses_taken = q.popleft()\n\n            if stop == target:\n                return buses_taken\n\n            for bus in stop_to_buses[stop]:\n\n                if bus in visited_buses:\n                    continue\n\n                visited_buses.add(bus)\n\n                for nxt_stop in routes[bus]:\n\n                    if nxt_stop not in visited_stops:\n\n                        visited_stops.add(nxt_stop)\n\n                        q.append(\n                            (\n                                nxt_stop,\n                            )\n                        )\n\n        return -1"
          ]
        ],
        "starter": "class Solution:\n    def numBusesToDestination(self, routes, source, target):\n        raise NotImplementedError\n"
      },
      {
        "title": "Evaluate Division",
        "page": 47,
        "id": "graphs-48",
        "description": [
          "You are given an array of variable pairs equations and an array of real numbers\nvalues, where equations[i] = [Ai, Bi] and values[i] represent the equation Ai / Bi =\nvalues[i]. Each Ai or Bi is a string that represents a single variable. You are also given\nsome queries, where queries[j] = [Cj, Dj] represents the jth query where you must\nfind the answer for Cj / Dj = ?. Return the answers to all queries. If a single answer\ncannot be determined, return -1.0.",
          "The input is always valid. You may assume that evaluating the queries will not\nresult in division by zero and that there is no contradiction.\nThe variables that do not occur in the list of equations are undefined, so the\nanswer cannot be determined for them.",
          "Input: equations = [[\"a\",\"b\"],[\"b\",\"c\"]], values = [2.0,3.0], queries = [[\"a\",\"c\"],\n[\"b\",\"a\"],[\"a\",\"e\"],[\"a\",\"a\"],[\"x\",\"x\"]]\nOutput: [6.00000,0.50000,-1.00000,1.00000,-1.00000]"
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict\n\nclass Solution:\n\n    def calcEquation(\n        self,\n        equations,\n        values,\n        queries\n    ):\n\n        graph = defaultdict(list)\n\n        for (u, v), val in zip(equations, values):\n\n            graph[u].append((v, val))\n            graph[v].append((u, 1 / val))\n\n        def dfs(curr, target, visited, product):\n\n            if curr == target:\n                return product\n\n            visited.add(curr)\n\n            for nei, weight in graph[curr]:\n\n                if nei not in visited:\n\n                    ans = dfs(\n                        nei,\n                        visited,\n                        product * weight\n                    )\n\n                    if ans != -1:\n                        return ans\n\n            return -1\n\n        result = []\n\n        for src, dst in queries:\n\n            if (\n                src not in graph\n                or dst not in graph\n            ):\n                result.append(-1.0)\n\n            elif src == dst:\n                result.append(1.0)\n\n            else:\n\n                result.append(\n                    dfs(\n                        src,\n                        dst,\n                        set(),\n                        1.0\n                    )\n                )\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def calcEquation(self, equations, values, queries):\n        raise NotImplementedError\n"
      },
      {
        "title": "Reconstruct Itinerary",
        "page": 48,
        "id": "graphs-49",
        "description": [
          "You are given a list of airline tickets where tickets[i] = [fromi, toi] represent the\ndeparture and the arrival airports of one flight. Reconstruct the itinerary in order and\nreturn it.",
          "All of the tickets belong to a man who departs from \"JFK\", thus, the itinerary must\nbegin with \"JFK\". If there are multiple valid itineraries, you should return the itinerary\nthat has the smallest lexical order when read as a single string.",
          "For example, the itinerary [\"JFK\", \"LGA\"] has a smaller lexical order than [\"JFK\",\n\"LGB\"]. You may assume all tickets form at least one valid itinerary. You must use all\nthe tickets once and only once.",
          "Input: tickets = [[\"MUC\",\"LHR\"],[\"JFK\",\"MUC\"],[\"SFO\",\"SJC\"],[\"LHR\",\"SFO\"]]\nOutput: [\"JFK\",\"MUC\",\"LHR\",\"SFO\",\"SJC\"]"
        ],
        "reference": [
          [
            "code",
            "from collections import defaultdict\nimport heapq\n    def findItinerary(self, tickets):\n\n        graph = defaultdict(list)\n\n        for src, dst in tickets:\n            heapq.heappush(\n                graph[src],\n                dst\n            )\n\n        itinerary = []\n\n        def dfs(airport):\n\n            heap = graph[airport]\n\n            while heap:\n\n                nxt = heapq.heappop(heap)\n\n                dfs(nxt)\n\n            itinerary.append(airport)\n\n        dfs(\"JFK\")\n\n        return itinerary[::-1]"
          ]
        ],
        "starter": "def solve(*args):\n    raise NotImplementedError\n"
      }
    ]
  },
  {
    "id": "backtracking",
    "title": "Recursion and Backtracking",
    "source": "dsa-sources/10-backtracking.pdf",
    "problems": [
      {
        "title": "Factorial",
        "page": 1,
        "id": "backtracking-1",
        "description": [],
        "reference": [
          [
            "code",
            "def factorial(n: int):\n    if n == 0:\n        return 1\n\n    return n * factorial(n-1)\n\nfactorial(5)\n\n120"
          ]
        ],
        "starter": "def factorial(n: int):\n    raise NotImplementedError\n"
      },
      {
        "id": "backtracking-power",
        "title": "Power of Two Using Recursion",
        "page": 1,
        "description": [],
        "reference": [
          [
            "code",
            "def powerof2(n: int):\n    if n == 0:\n        return 1\n\n    return 2 * powerof2(n-1)\n\npowerof2(4)\n\n16"
          ]
        ],
        "starter": "def powerof2(n: int):\n    raise NotImplementedError\n"
      },
      {
        "id": "backtracking-stairs",
        "title": "Climbing Stairs Using Recursion",
        "page": 1,
        "description": [],
        "reference": [
          [
            "code",
            "def climbing_stairs(n):\n    if n == 0:\n        return 1\n    if n < 0:\n        return 0\n    return climbing_stairs(n-1) + climbing_stairs(n-2)\n\nclimbing_stairs(4)\n\n5"
          ]
        ],
        "starter": "def climbing_stairs(n):\n    raise NotImplementedError\n"
      },
      {
        "id": "backtracking-fib",
        "title": "Fibonacci Using Recursion",
        "page": 1,
        "description": [],
        "reference": [
          [
            "code",
            "def fibonnaci(n):\n    if n == 0:\n        return 0\n    if n == 1:\n        return 1\n    return fibonnaci(n-1) + fibonnaci(n-2)\n\nfibonnaci(7)\n\n13"
          ]
        ],
        "starter": "def fibonnaci(n):\n    raise NotImplementedError\n"
      },
      {
        "id": "backtracking-say-digit",
        "title": "Read Digits Aloud Using Recursion",
        "page": 1,
        "description": [],
        "reference": [
          [
            "code",
            "def solve(arr, n):\n    if n == 0:\n        return\n\n    digit = n % 10\n    n = n // 10\n\n    solve(arr, n)\n    print(arr[digit], end=\" \")\ndef sayDigit(n):\n    arr = [\"zero\", \"one\", \"two\", \"three\", \"four\", \"five\", \"six\", \"seven\",\n    solve(arr, n)\n\nsayDigit(412)\n\nfour one two"
          ]
        ],
        "starter": "def solve(arr, n):\n    raise NotImplementedError\n\ndef sayDigit(n):\n    raise NotImplementedError\n"
      },
      {
        "title": "Binary Search using Recursion",
        "page": 2,
        "id": "backtracking-2",
        "description": [],
        "reference": [
          [
            "code",
            "def binary_search(nums, target, start, end):\n    if start > end:\n        return -1\n\n    mid = start + (end - start) // 2\n\n    if nums[mid] == target:\n        return mid\n    elif target > nums[mid]:\n        ans = binary_search(nums, target, mid+1, end)\n    else:\n        ans = binary_search(nums, target, start, mid-1)\n\n    return ans\n\ndef search(nums: [int], target: int):\n    s = 0\n    e = len(nums) - 1\n\n    return binary_search(nums, target, s, e)"
          ]
        ],
        "starter": "def binary_search(nums, target, start, end):\n    raise NotImplementedError\n\ndef search(nums: [int], target: int):\n    raise NotImplementedError\n"
      },
      {
        "id": "backtracking-strict-palindrome",
        "title": "Palindrome Check Using Recursion",
        "page": 2,
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def solve(self, s, i, j):\n        if i > j:\n            return True\n\n        if s[i] != s[j]:\n            return False\n\n        return self.solve(s, i+1, j-1)\n\n    def isPalindrome(self, s: str) -> bool:\n        n = len(s)\n        return self.solve(s, 0, n-1)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, s, i, j):\n        raise NotImplementedError\n\n    def isPalindrome(self, s: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "Valid Palindrome",
        "page": 2,
        "id": "backtracking-3",
        "description": [
          "A phrase is a palindrome if, after converting all uppercase letters into lowercase\nletters and removing all non-alphanumeric characters, it reads the same forward and\nbackward. Alphanumeric characters include letters and numbers.",
          "Given a string s, return true if it is a palindrome, or false otherwise."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def solve(self, s, i, j):\n        if i > j:\n            return True\n\n        if not s[i].isalnum():\n            return self.solve(s, i+1, j)\n        if not s[j].isalnum():\n            return self.solve(s, i, j-1)\n\n        if s[i].lower() != s[j].lower():\n            return False\n\n        return self.solve(s, i+1, j-1)\n\n    def isPalindrome(self, s: str) -> bool:\n        n = len(s)\n        return self.solve(s, 0, n-1)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, s, i, j):\n        raise NotImplementedError\n\n    def isPalindrome(self, s: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "Bubble Sort",
        "page": 3,
        "id": "backtracking-4",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def solve(self, arr, n):\n        if n == 0 or n == 1:\n            return\n\n        for i in range(n-1):\n            if arr[i] > arr[i+1]:\n                arr[i], arr[i+1] = arr[i+1], arr[i]\n\n        self.solve(arr, n-1)\n\n    def bubbleSort(self,arr):\n        n = len(arr)\n        self.solve(arr, n)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, arr, n):\n        raise NotImplementedError\n\n    def bubbleSort(self, arr):\n        raise NotImplementedError\n"
      },
      {
        "title": "Selection Sort",
        "page": 3,
        "id": "backtracking-5",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n    def solve(self, arr, n, i):\n        if i == n:\n            return\n\n        min_index = i\n\n        for j in range(i+1, n):\n            if arr[j] < arr[min_index]:\n                min_index = j\n\n        arr[i], arr[min_index] = arr[min_index], arr[i]\n\n        self.solve(arr, n, i+1)\n        n = len(arr)\n        self.solve(arr, n, 0)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, arr, n, i):\n        raise NotImplementedError\n"
      },
      {
        "title": "Insertion Sort",
        "page": 4,
        "id": "backtracking-6",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n    def solve(self, arr, idx, n):\n\n        if idx == n:\n            return\n\n        key = arr[idx]\n        j = idx - 1\n\n        while j >= 0 and arr[j] > key:\n            arr[j+1] = arr[j]\n            j -= 1\n\n        arr[j+1] = key\n\n        self.solve(arr, idx+1, n)\n\n    def insertionSort(self, arr):\n        n = len(arr)\n        self.solve(arr, 1, n)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, arr, idx, n):\n        raise NotImplementedError\n\n    def insertionSort(self, arr):\n        raise NotImplementedError\n"
      },
      {
        "title": "Subsets",
        "page": 4,
        "id": "backtracking-7",
        "description": [
          "Given an integer array nums of unique elements, return all possible subsets (the\npower set).",
          "The solution set must not contain duplicate subsets. Return the solution in any order."
        ],
        "reference": [
          [
            "code",
            "from typing import List\nclass Solution:\n    def solve(self, nums, output, index, ans):\n        if index >= len(nums):\n            ans.append(output.copy())\n            return\n\n        # Exclude\n        self.solve(nums, output, index+1, ans)\n\n        # Include\n        output.append(nums[index])\n        self.solve(nums, output, index+1, ans)\n        output.pop()\n\n    def subsets(self, nums):\n        index = 0\n        output = []\n        ans = []\n\n        self.solve(nums, output, index, ans)\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, nums, output, index, ans):\n        raise NotImplementedError\n\n    def subsets(self, nums):\n        raise NotImplementedError\n"
      },
      {
        "title": "Subsequences of String",
        "page": 5,
        "id": "backtracking-8",
        "description": [
          "You are given a string 'STR' containing lowercase English letters from a to z inclusive.\nYour task is to find all non-empty possible subsequences of 'STR'.",
          "A Subsequence of a string is the one which is generated by deleting 0 or more letters\nfrom the string and keeping the rest of the letters in the same order."
        ],
        "reference": [
          [
            "code",
            "def solve(s, index, output, ans):\n    if index == len(s):\n        if output:\n            ans.append(output)\n        return\n\n    # Exclude\n    solve(s, index + 1, output, ans)\n\n    # Include\n    solve(s, index + 1, output + s[index], ans)\n\ndef subsequences(s):\n    ans = []\n    solve(s, 0, \"\", ans)\n    ans.sort()\n    return ans"
          ]
        ],
        "starter": "def solve(s, index, output, ans):\n    raise NotImplementedError\n\ndef subsequences(s):\n    raise NotImplementedError\n"
      },
      {
        "title": "Letter Combinations of a Phone Number",
        "page": 5,
        "id": "backtracking-9",
        "description": [
          "Given a string containing digits from 2-9 inclusive, return all possible letter\ncombinations that the number could represent. Return the answer in any order.",
          "A mapping of digits to letters (just like on the telephone buttons) is given below. Note\nthat 1 does not map to any letters."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def backtrack(self, index, path, mapping, ans, digits):\n        if index == len(digits):\n            ans.append(path)\n            return\n\n        letters = mapping[digits[index]]\n        for ch in letters:\n            self.backtrack(index + 1, path + ch, mapping, ans, digits)\n\n    def letterCombinations(self, digits: str):\n        if not digits:\n            return []\n\n        mapping = {\n            \"2\": \"abc\",\n            \"3\": \"def\",\n            \"4\": \"ghi\",\n            \"5\": \"jkl\",\n            \"6\": \"mno\",\n            \"7\": \"pqrs\",\n            \"9\": \"wxyz\"\n        }\n\n        ans = []\n        self.backtrack(0, \"\", mapping, ans, digits)\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def backtrack(self, index, path, mapping, ans, digits):\n        raise NotImplementedError\n\n    def letterCombinations(self, digits: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "Permutations",
        "page": 6,
        "id": "backtracking-10",
        "description": [
          "Given an array nums of distinct integers, return all the possible permutations. You\ncan return the answer in any order.",
          "Example 1:"
        ],
        "reference": [
          [
            "code",
            "    Input: nums = [1,2,3]\n    Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]\n\nclass Solution:\n    def backtrack(self, nums,used, ans, path):\n        if len(path) == len(nums):\n            ans.append(path.copy())\n            return\n\n        for i in range(len(nums)):\n            if used[i]:\n                continue\n\n            used[i] = True\n            path.append(nums[i])\n            self.backtrack(nums, used, ans, path)\n            path.pop()\n            used[i] = False\n\n    def permute(self, nums: List[int]) -> List[List[int]]:\n        ans = []\n        used = [False] * len(nums)\n        self.backtrack(nums, used, ans, [])\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def backtrack(self, nums, used, ans, path):\n        raise NotImplementedError\n\n    def permute(self, nums: List[int]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Rat in a Maze",
        "page": 6,
        "id": "backtracking-11",
        "description": [
          "Consider a rat placed at position (0, 0) in an n x n square matrix maze[][]. The rat's\ngoal is to reach the destination at position (n-1, n-1). The rat can move in four\npossible directions: 'U'(up), 'D'(down), 'L' (left), 'R' (right).",
          "The matrix contains only two possible values:",
          "0: A blocked cell through which the rat cannot travel.\n1: A free cell that the rat can pass through.",
          "Your task is to find all possible paths the rat can take to reach the destination,\nstarting from (0, 0) and ending at (n-1, n-1), under the condition that the rat cannot\nrevisit any cell along the same path. Furthermore, the rat can only move to adjacent\nreturn an empty list."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def ratInMaze(self, maze):\n        n = len(maze)\n        if maze[0][0] == 0:\n            return []\n\n        ans = []\n        visited = [[False]*n for _ in range(n)]\n\n        self.solve(0, 0, maze, n, visited, \"\", ans)\n        ans.sort()      # GFG expects lexicographical order\n        return ans\n\n    def solve(self, x, y, maze, n, visited, path, ans):\n        if x < 0 or x >= n or y < 0 or y >= n or maze[x][y] == 0 or visit\n            return\n\n        if x == n - 1 and y == n - 1:\n            ans.append(path)\n            return\n\n        visited[x][y] = True\n\n        # Explore in D, L, R, U order\n        self.solve(x + 1, y, maze, n, visited, path + 'D', ans)\n        self.solve(x, y - 1, maze, n, visited, path + 'L', ans)\n        self.solve(x, y + 1, maze, n, visited, path + 'R', ans)\n        self.solve(x - 1, y, maze, n, visited, path + 'U', ans)\n\n        visited[x][y] = False"
          ]
        ],
        "starter": "class Solution:\n    def ratInMaze(self, maze):\n        raise NotImplementedError\n\n    def solve(self, x, y, maze, n, visited, path, ans):\n        raise NotImplementedError\n"
      },
      {
        "title": "N-Queens",
        "page": 7,
        "id": "backtracking-12",
        "description": [
          "The n-queens puzzle is the problem of placing n queens on an n x n chessboard such\nthat no two queens attack each other.",
          "Given an integer n, return all distinct solutions to the n-queens puzzle. You may\nreturn the answer in any order.",
          "Each solution contains a distinct board configuration of the n-queens' placement,\nwhere 'Q' and '.' both indicate a queen and an empty space, respectively."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def isSafe(self, row, col, board, n):\n        # Check column\n        for i in range(row):\n            if board[i][col] == \"Q\":\n                return False\n\n        # Check upper-left diagonal\n        i, j = row - 1, col - 1\n        while i >= 0 and j >= 0:\n            if board[i][j] == \"Q\":\n            i -= 1\n            j -= 1\n\n        # Check upper-right diagonal\n        i, j = row - 1, col + 1\n        while i >= 0 and j < n:\n            if board[i][j] == \"Q\":\n                return False\n            i -= 1\n            j += 1\n\n        return True\n\n    def solve(self, row, board, n, ans):\n        if row == n:\n            ans.append([\"\".join(r) for r in board])\n            return\n\n        for col in range(n):\n            if self.isSafe(row, col, board, n):\n                board[row][col] = \"Q\"\n                self.solve(row + 1, board, n, ans)\n                board[row][col] = \".\"   # backtrack\n\n    def solveNQueens(self, n: int):\n        board = [[\".\"] * n for _ in range(n)]\n        ans = []\n\n        self.solve(0, board, n, ans)\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def isSafe(self, row, col, board, n):\n        raise NotImplementedError\n\n    def solve(self, row, board, n, ans):\n        raise NotImplementedError\n\n    def solveNQueens(self, n: int):\n        raise NotImplementedError\n"
      },
      {
        "title": "Solve the Sudoku",
        "page": 8,
        "id": "backtracking-13",
        "description": [
          "Given an incomplete Sudoku in the form of matrix mat[][] of order 9*9, the task is to\nsolve the Sudoku. It is guaranteed that the input Sudoku will have exactly one\nsolution.",
          "A sudoku solution must satisfy all of the following rules:"
        ],
        "reference": [
          [
            "code",
            "    Each of the digits 1-9 must occur exactly once in each\n    row.\n    Each of the digits 1-9 must occur exactly once in each\n    column.\n    Each of the digits 1-9 must occur exactly once in each of\n    the 9, 3x3 sub-boxes of the grid."
          ],
          [
            "text",
            "Note: Zeros represent blanks to be filled with numbers 1-9, while non-zero cells are\nfixed and cannot be changed."
          ],
          [
            "code",
            "class Solution:\n\n    def isValid(self, board, row, col, ch):\n        # Check row\n        for j in range(9):\n            if board[row][j] == ch:\n        # Check column\n        for i in range(9):\n            if board[i][col] == ch:\n                return False\n\n        # Check 3x3 box\n        startRow = (row // 3) * 3\n        startCol = (col // 3) * 3\n\n        for i in range(startRow, startRow + 3):\n            for j in range(startCol, startCol + 3):\n                if board[i][j] == ch:\n                    return False\n\n        return True\n\n    def solve(self, board):\n        for i in range(9):\n            for j in range(9):\n                if board[i][j] == \".\":\n                    for ch in \"123456789\":\n                        if self.isValid(board, i, j, ch):\n                            board[i][j] = ch\n                            if self.solve(board):\n                                return True\n                            board[i][j] = \".\"   # backtrack\n                    return False\n        return True\n\n    def solveSudoku(self, board):\n        self.solve(board)"
          ]
        ],
        "starter": "class Solution:\n    def isValid(self, board, row, col, ch):\n        raise NotImplementedError\n\n    def solve(self, board):\n        raise NotImplementedError\n\n    def solveSudoku(self, board):\n        raise NotImplementedError\n"
      },
      {
        "title": "Subsets",
        "page": 9,
        "id": "backtracking-14",
        "description": [
          "Given an integer array nums of unique elements, return all possible subsets (the\npower set). The solution set must not contain duplicate subsets. Return the solution\nin any order.",
          "Input: nums = [1,2,3]\nOutput: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def subsets(self, nums):\n        result = []\n\n        def backtrack(index, subset):\n            if index == len(nums):\n                result.append(subset[:])\n                return\n\n            # Include nums[index]\n            subset.append(nums[index])\n            backtrack(index + 1, subset)\n\n            # Exclude nums[index]\n            backtrack(index + 1, subset)\n\n        backtrack(0, [])\n        return result\n\n## Iterative Solution\nclass Solution:\n    def subsets(self, nums):\n        result = [[]]\n\n        for num in nums:\n            new_subsets = []\n            for subset in result:\n                new_subsets.append(subset + [num])\n\n            result.extend(new_subsets)\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def subsets(self, nums):\n        raise NotImplementedError\n"
      },
      {
        "title": "Permutations",
        "page": 10,
        "id": "backtracking-15",
        "description": [
          "Given an array nums of distinct integers, return all the possible permutations. You\ncan return the answer in any order.",
          "Input: nums = [1,2,3]\nOutput: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def permute(self, nums):\n        result = []\n\n        def backtrack(start):\n            if start == len(nums):\n                result.append(nums[:])\n                return\n\n            for i in range(start, len(nums)):\n                nums[start], nums[i] = nums[i], nums[start]\n\n                backtrack(start + 1)\n\n                nums[start], nums[i] = nums[i], nums[start]\n\n        backtrack(0)\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def permute(self, nums):\n        raise NotImplementedError\n"
      },
      {
        "title": "Combination Sum",
        "page": 10,
        "id": "backtracking-16",
        "description": [
          "Given an array of distinct integers candidates and a target integer target, return a list\nof all unique combinations of candidates where the chosen numbers sum to target.\nYou may return the combinations in any order.",
          "The same number may be chosen from candidates an unlimited number of times.\nTwo combinations are unique if the frequency of at least one of the chosen numbers\nThe test cases are generated such that the number of unique combinations that sum\nup to target is less than 150 combinations for the given input.",
          "Input: candidates = [2,3,6,7], target = 7\nOutput: [[2,2,3],[7]]",
          "Explanation:\n2 and 3 are candidates, and 2 + 2 + 3 = 7. Note that 2 can be used multiple times.\n7 is a candidate, and 7 = 7.\nThese are the only two combinations."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def combinationSum(self, candidates, target):\n        result = []\n\n        def backtrack(start, remaining, path):\n\n            if remaining == 0:\n                result.append(path[:])\n                return\n\n            if remaining < 0:\n                return\n\n            for i in range(start, len(candidates)):\n\n                path.append(candidates[i])\n\n                # i (not i+1) because reuse allowed\n                backtrack(i, remaining - candidates[i], path)\n\n                path.pop()\n\n        backtrack(0, target, [])\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def combinationSum(self, candidates, target):\n        raise NotImplementedError\n"
      },
      {
        "title": "Word Search",
        "page": 11,
        "id": "backtracking-17",
        "description": [
          "Given an m x n grid of characters board and a string word, return true if word exists in\nthe grid.",
          "The word can be constructed from letters of sequentially adjacent cells, where\nadjacent cells are horizontally or vertically neighboring. The same letter cell may not\nbe used more than once.",
          "Input: board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"ABCCED\"\nOutput: true"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def exist(self, board, word):\n        cols = len(board[0])\n\n        def dfs(r, c, idx):\n\n            # matched entire word\n            if idx == len(word):\n                return True\n\n            # invalid cell\n            if (\n                r < 0 or\n                c < 0 or\n                r >= rows or\n                c >= cols or\n                board[r][c] != word[idx]\n            ):\n                return False\n\n            temp = board[r][c]\n            board[r][c] = \"#\"\n\n            found = (\n                dfs(r + 1, c, idx + 1) or\n                dfs(r - 1, c, idx + 1) or\n                dfs(r, c + 1, idx + 1) or\n                dfs(r, c - 1, idx + 1)\n            )\n\n            board[r][c] = temp\n\n            return found\n\n        for r in range(rows):\n            for c in range(cols):\n                if dfs(r, c, 0):\n                    return True\n\n        return False"
          ]
        ],
        "starter": "class Solution:\n    def exist(self, board, word):\n        raise NotImplementedError\n"
      }
    ]
  },
  {
    "id": "dp",
    "title": "Dynamic Programming",
    "source": "dsa-sources/11-dp.pdf",
    "problems": [
      {
        "title": "Min cost climbing stairs",
        "page": 1,
        "id": "dp-1",
        "description": [
          "You are given an integer array cost where cost[i] is the cost of ith step on a staircase.\nOnce you pay the cost, you can either climb one or two steps. You can either start\nfrom the step with index 0, or the step with index 1. Return the minimum cost to reach\nthe top of the floor."
        ],
        "reference": [
          [
            "code",
            "from typing import List\n\nclass Solution:\n    def solve(self, cost: List[int], n: int):\n        if n == 0:\n            return cost[0]\n        if n == 1:\n            return cost[1]\n\n        ans = cost[n] + min(self.solve(cost, n-1), self.solve(cost, n-2))\n        return ans\n\n    def minCostClimbingStairs(self, cost: List[int]) -> int:\n        n = len(cost)\n        return min(self.solve(cost, n-1), self.solve(cost, n-2))"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, cost: List[int], n: int):\n        raise NotImplementedError\n\n    def minCostClimbingStairs(self, cost: List[int]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Minimum Elements",
        "page": 1,
        "id": "dp-2",
        "description": [
          "You are given an array of ‘Nʼ distinct integers and an integer ‘Xʼ representing the\ntarget sum. You have to tell the minimum number of elements you have to take to\nreach the target sum ‘Xʼ. You have an infinite number of elements of each type."
        ],
        "reference": [
          [
            "code",
            "from typing import List\n\ndef solve(num: List[int], x: int):\n    if x == 0:\n        return 0\n    if x < 0:\n        return sys.maxsize\n    mini = sys.maxsize\n    for i in range(0, len(num)):\n        ans = solve(num, x - num[i])\n        if ans != sys.maxsize:\n            mini = min(mini, 1 + ans)\n    return mini\n\ndef minimumElements(num: List[int], x: int) -> int:\n    n = len(num)\n    ans = solve(num, x)\n    if ans == sys.maxsize:\n        return -1\n    return ans"
          ]
        ],
        "starter": "def solve(num: List[int], x: int):\n    raise NotImplementedError\n\ndef minimumElements(num: List[int], x: int):\n    raise NotImplementedError\n"
      },
      {
        "title": "Maximum sum of non-adjacent elements",
        "page": 1,
        "id": "dp-3",
        "description": [
          "sum of the subsequence with the constraint that no two elements are adjacent in the\ngiven array/list."
        ],
        "reference": [
          [
            "code",
            "def solve(nums, index):\n    if index == 0:\n        return nums[0]\n    if index < 0:\n        return 0\n\n    take = nums[index] + solve(nums, index - 2)\n    notTake = solve(nums, index - 1)\n\n    ans = max(take, notTake)\n    return ans\n\ndef maximumNonAdjacentSum(nums):\n    n = len(nums)\n    return solve(nums, n-1)"
          ]
        ],
        "starter": "def solve(nums, index):\n    raise NotImplementedError\n\ndef maximumNonAdjacentSum(nums):\n    raise NotImplementedError\n"
      },
      {
        "title": "House Robber II",
        "page": 2,
        "id": "dp-4",
        "description": [
          "Mr. X is a professional robber planning to rob houses along a street. Each house has\na certain amount of money hidden.",
          "All houses along this street are arranged in a circle. That means the first house is the\nneighbour of the last one. Meanwhile, adjacent houses have a security system\nconnected, and it will automatically contact the police if two adjacent houses are\nbroken into on the same night.",
          "You are given an array/list of non-negative integers 'ARR' representing the amount of\nmoney of each house. Your task is to return the maximum amount of money Mr. X\ncan rob tonight without alerting the police."
        ],
        "reference": [
          [
            "code",
            "def solve(valueInHouse: List[int], index: int):\n    if index == 0:\n        return valueInHouse[0];\n    if index < 0:\n        return 0\n\n    take = valueInHouse[index] + solve(valueInHouse, index - 2)\n    notTake = solve(valueInHouse, index - 1)\n    ans = max(take, notTake)\n    return ans\n\ndef houseRobber(valueInHouse):\n    n = len(valueInHouse)\n    arr1 = []\n    arr2 = []\n\n    if len(valueInHouse) == 1:\n        return valueInHouse[0]\n\n    for i in range(0, n-1):\n        arr1.append(valueInHouse[i])\n        arr2.append(valueInHouse[i])\n\n    ans = max(solve(arr1, n-2), solve(arr2, n-2))\n    return ans"
          ]
        ],
        "starter": "def solve(valueInHouse: List[int], index: int):\n    raise NotImplementedError\n\ndef houseRobber(valueInHouse):\n    raise NotImplementedError\n"
      },
      {
        "title": "Cut Into Segments",
        "page": 3,
        "id": "dp-5",
        "description": [
          "You are given an integer ‘Nʼ denoting the length of the rod. You need to determine\nthe maximum number of segments you can make of this rod provided that each\nsegment should be of the length 'X', 'Y', or 'Z'."
        ],
        "reference": [
          [
            "code",
            "def solve(n , x, y, z):\n    if n == 0:\n        return 0\n    if n < 0:\n        return -sys.maxsize\n\n    a = 1 + solve(n - x, x, y, z)\n    b = 1 + solve(n - y, x, y, z)\n    c = 1 + solve(n - z, x, y, z)\n\n    ans = max(a, max(b, c))\n    return ans\n\ndef cutSegments(n, x, y, z):\n    ans =  solve(n , x, y, z)\n    if ans < -0:\n        return 0\n    return ans"
          ]
        ],
        "starter": "def solve(n, x, y, z):\n    raise NotImplementedError\n\ndef cutSegments(n, x, y, z):\n    raise NotImplementedError\n"
      },
      {
        "title": "Count derangements",
        "page": 3,
        "id": "dp-6",
        "description": [
          "A Derangement is a permutation of ‘Nʼ elements, such that no element appears in its\noriginal position. For example, an instance of derangement of {0, 1, 2, 3} is {2, 3, 1, 0},\nbecause 2 present at index 0 is not at its initial position which is 2 and similarly for\nother elements of the sequence. Given a number ‘Nʼ, find the total number of\nderangements possible of a set of 'Nʼ elements."
        ],
        "reference": [
          [
            "code",
            "def solve(n):\n    if n == 0 or n == 1:\n        return 0\n    if n == 2:\n        return 1\n\n    ans = (n - 1) * (solve(n - 1) + solve(n-2))\n    return ans\n\ndef countDerangements(n):\n    return solve(n)"
          ]
        ],
        "starter": "def solve(n):\n    raise NotImplementedError\n\ndef countDerangements(n):\n    raise NotImplementedError\n"
      },
      {
        "title": "0/1 Knapsack",
        "page": 3,
        "id": "dp-7",
        "description": [],
        "reference": [
          [
            "code",
            "from typing import List\n\nclass Solution:\n    def solve(self, weight, value,  n,  maxWeight, dp):\n        if n == 0:\n            if weight[0] <= maxWeight:\n                return value[0]\n            return 0\n\n        if dp[n][maxWeight] != -1:\n            return dp[n][maxWeight]\n\n        include = 0\n        if weight[n] <= maxWeight:\n            include = value[n] + self.solve(weight, value, n-1, maxWeight\n        exclude = self.solve(weight, value, n-1, maxWeight, dp)\n\n        dp[n][maxWeight] = max(include, exclude)\n        return dp[n][maxWeight]\n\n    def knapsack01(self, weight, value, n, maxWeight):\n        dp = [[-1 for _ in range(maxWeight + 1)] for _ in range(n)]\n        return self.solve(weight, value, n-1, maxWeight, dp)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, weight, value, n, maxWeight, dp):\n        raise NotImplementedError\n\n    def knapsack01(self, weight, value, n, maxWeight):\n        raise NotImplementedError\n"
      },
      {
        "title": "Combination Sum IV",
        "page": 4,
        "id": "dp-8",
        "description": [
          "You are given an array of distinct integers and you have to tell how many different\nways of selecting the elements from the array are there such that the sum of chosen\nelements is equal to the target number tar.",
          "Note: Two ways are considered the same if for every index the contents of both the\nways are equal example way1=[1,2,3,1] and way2= [1,2,3,1] both way1 and way 2 are\nthe same."
        ],
        "reference": [
          [
            "code",
            "def solve(nums, tar, dp):\n    if tar < 0:\n        return 0\n    if tar == 0:\n        return 1\n\n    if dp[tar] != -1:\n        return dp[tar]\n\n    ans = 0\n    for num in nums:\n        ans += solve(nums, tar - num, dp)\n    dp[tar] = ans\n    return dp[tar]\n\ndef findWays(num: List[int], tar: int) -> int:\n    dp = [-1 for _ in range(tar + 1)]\n    return solve(num, tar, dp)"
          ]
        ],
        "starter": "def solve(nums, tar, dp):\n    raise NotImplementedError\n\ndef findWays(num: List[int], tar: int):\n    raise NotImplementedError\n"
      },
      {
        "title": "Get Minimum Squares",
        "page": 4,
        "id": "dp-9",
        "description": [
          "integer) that sum up to n."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def solve(self, n, dp):\n        if n == 0:\n            return 0\n\n        if dp[n] != -1:\n            return dp[n]\n\n        ans = n\n        i = 1\n        while i * i <= n:\n            temp = i * i\n            ans = min(ans, 1 + self.solve(n - temp, dp))\n            i += 1\n\n        dp[n] = ans\n        return dp[n]\n\n    def minSquares(self, n):\n            dp = [-1] * (n+1)\n            return self.solve(n, dp)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, n, dp):\n        raise NotImplementedError\n\n    def minSquares(self, n):\n        raise NotImplementedError\n"
      },
      {
        "id": "dp-tickets",
        "title": "Minimum Cost for Tickets",
        "page": 5,
        "description": [
          "Ninja is willing to take some time off from his training and planning a year-long tour.\nYou are given a DAYS array consisting of ‘Nʼ days when Ninjas will be traveling during\nthe year. Each Day is an integer between 1 to 365 (both inclusive). Train tickets are\nsold in three different ways:",
          "1. 1-day pass is sold for 'COST'[0] coins,\n2. 7-day pass is sold for 'COST'[1] coins, and\n3. 30-day pass is sold for 'COST'[2] coins.",
          "The passes allow for many days of consecutive travel. Your task is to help the Ninja to\nfind the minimum number of coins required to complete his tour."
        ],
        "reference": [
          [
            "code",
            "def solve(n, days, costs, index, dp):\n    if index >= n:\n        return 0\n\n    if dp[index] != -1:\n        return dp[index]\n\n    option1 = costs[0] + solve(n, days, costs, index + 1, dp)\n\n    i = index\n    while (i < n and days[i] < days[index] + 7):\n        i += 1\n    option2 = costs[1] + solve(n, days, costs, i, dp)\n\n    i = index\n    while (i < n and days[i] < days[index] + 30):\n        i += 1\n    option3 = costs[2] + solve(n, days, costs, i, dp)\n    dp[index] = ans\n    return dp[index]\n\ndef minimumCoins(n, days, costs):\n    dp = [-1] * n\n    return solve(n, days, costs, 0, dp)"
          ]
        ],
        "starter": "def solve(n, days, costs, index, dp):\n    raise NotImplementedError\n\ndef minimumCoins(n, days, costs):\n    raise NotImplementedError\n"
      },
      {
        "title": "Largest square formed in a matrix",
        "page": 6,
        "id": "dp-10",
        "description": [
          "Given a binary matrix mat, find out the maximum length of a side of a square sub-\nmatrix with all 1s."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def __init__(self):\n        self.maxi = 0\n\n    def solve(self, mat, i, j, dp):\n        # base case - out of bounds\n        if i >= len(mat) or j >= len(mat[0]):\n            return 0\n\n        if dp[i][j] != -1:\n            return dp[i][j]\n\n        right = self.solve(mat, i+1, j, dp)\n        bottom = self.solve(mat, i, j+1, dp)\n        diagonal = self.solve(mat, i+1, j+1, dp)\n\n        if mat[i][j] == 1:\n            ans = 1 + min(right, bottom, diagonal)\n            self.maxi = max(self.maxi, ans)\n            dp[i][j] = ans\n            return dp[i][j]\n        else:\n            return 0\n\n    def maxSquare(self, mat):\n        dp = [[-1 for _ in range(len(mat[0]))] for _ in range(len(mat))]\n        self.solve(mat, 0, 0, dp)\n        return self.maxi"
          ]
        ],
        "starter": "class Solution:\n    def __init__(self):\n        raise NotImplementedError\n\n    def solve(self, mat, i, j, dp):\n        raise NotImplementedError\n\n    def maxSquare(self, mat):\n        raise NotImplementedError\n"
      },
      {
        "title": "Minimum Score Triangulation of Polygon",
        "page": 6,
        "id": "dp-11",
        "description": [
          "You have a convex n-sided polygon where each vertex has an integer value. You are\ngiven an integer array values where values[i] is the value of the ith vertex in\nclockwise order. Polygon triangulation is a process where you divide a polygon into a\nset of triangles and the vertices of each triangle must also be vertices of the original\npolygon. Note that no other shapes other than triangles are allowed in the division.\nThis process will result in n - 2 triangles. You will triangulate the polygon. For each\ntriangle, the weight of that triangle is the product of the values at its vertices. The\ntotal score of the triangulation is the sum of these weights over all n - 2 triangles.\nthe polygon."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def solve(self, values, i, j, dp):\n        if (i+1 == j):\n            return 0\n\n        if dp[i][j] != -1:\n            return dp[i][j]\n\n        ans = sys.maxsize\n        k = i+1\n        while(k < j):\n            ans = min(ans, values[i] * values[k] * values[j] + self.solve\n            k+=1\n\n        dp[i][j] = ans\n        return dp[i][j]\n\n    def minScoreTriangulation(self, values: List[int]) -> int:\n        n = len(values)\n        dp = [[-1 for _ in range(n+1)] for _ in range(n+1)]\n        return self.solve(values, 0, n-1, dp)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, values, i, j, dp):\n        raise NotImplementedError\n\n    def minScoreTriangulation(self, values: List[int]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Longest Increasing Subsequence",
        "page": 7,
        "id": "dp-12",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def solve(self, n, arr, curr, prev, dp):\n\n        if curr == n:\n            return 0\n\n        if dp[curr][prev] != -1:\n            return dp[curr][prev+1]\n\n        take = 0\n        if (prev == -1 or arr[curr] > arr[prev]):\n            take = 1 + self.solve(n, arr, curr + 1, curr, dp)\n\n        not_take = self.solve(n, arr, curr+1, prev, dp)\n\n        dp[curr][prev+1] = max(take, not_take)\n        return dp[curr][prev+1]\n\n    def lis(self, arr):\n        n = len(arr)\n        dp = [[-1 for _ in range(n+1)] for _ in range(n+1)]\n        return self.solve(n, arr, 0, -1, dp)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, n, arr, curr, prev, dp):\n        raise NotImplementedError\n\n    def lis(self, arr):\n        raise NotImplementedError\n"
      },
      {
        "title": "Maximum Height by Stacking Cuboids",
        "page": 7,
        "id": "dp-13",
        "description": [
          "Given n cuboids where the dimensions of the ith cuboid is cuboids[i] = [widthi,\nlengthi, heighti] (0-indexed). Choose a subset of cuboids and place them on each\nother. You can place cuboid i on cuboid j if widthi <= widthj and lengthi <= lengthj\nput it on another cuboid. Return the maximum height of the stacked cuboids."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def check(self, cuboids, curr, prev):\n        return cuboids[curr][1] >= cuboids[prev][1] and cuboids[curr][0]\n\n    def solve(self, n, cuboids, curr, prev, dp):\n\n        if curr == n:\n            return 0\n\n        if dp[curr][prev] != -1:\n            return dp[curr][prev]\n\n        take = 0\n        if prev == -1 or self.check(cuboids, curr, prev):\n            take = cuboids[curr][2] + self.solve(n, cuboids, curr+1, curr\n\n        not_take = self.solve(n, cuboids, curr+1, prev, dp)\n\n        dp[curr][prev] = max(take, not_take)\n        return dp[curr][prev]\n\n    def maxHeight(self, cuboids: List[List[int]]) -> int:\n\n        n = len(cuboids)\n        for i in cuboids:\n            i.sort()\n\n        cuboids.sort()\n        dp = [[-1 for _ in range(n+1)] for _ in range(n+1)]\n        return self.solve(n, cuboids, 0, -1, dp)"
          ]
        ],
        "starter": "class Solution:\n    def check(self, cuboids, curr, prev):\n        raise NotImplementedError\n\n    def solve(self, n, cuboids, curr, prev, dp):\n        raise NotImplementedError\n\n    def maxHeight(self, cuboids: List[List[int]]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Minimum Sideway Jumps",
        "page": 8,
        "id": "dp-14",
        "description": [
          "There is a 3 lane road of length n that consists of n + 1 points labeled from 0 to n. A\nfrog starts at point 0 in the second lane and wants to jump to point n. However, there\ncould be obstacles along the way.",
          "You are given an array of obstacles of length n + 1 where each obstacles[i] (ranging\nfrom 0 to 3) describes an obstacle on the lane obstacles[i] at point i. If obstacles[i]\n== 0, there are no obstacles at point i. There will be at most one obstacle in the 3\nlanes at each point.",
          "For example, if obstacles[2] == 1, then there is an obstacle on lane 1 at point 2. The\nfrog can only travel from point i to point i + 1 on the same lane if there is not an\nobstacle on the lane at point i + 1. To avoid obstacles, the frog can also perform a\nside jump to jump to another lane (even if they are not adjacent) at the same point if\nthere is no obstacle on the new lane.\nminimum number of side jumps the frog needs to reach any lane at point n starting\nfrom lane 2 at point 0."
        ],
        "reference": [
          [
            "code",
            "import sys\n\nclass Solution:\n    def solve(self, n, obstacles, curr_pos, curr_lane, dp):\n        if obstacles[curr_pos] == curr_lane:\n            return sys.maxsize\n\n        if curr_pos == n-1:\n            return 0\n\n        if dp[curr_lane][curr_pos] != -1:\n            return dp[curr_lane][curr_pos]\n\n        if obstacles[curr_pos+1] != curr_lane:\n            dp[curr_lane][curr_pos] = self.solve(n, obstacles, curr_pos+1\n            return dp[curr_lane][curr_pos]\n\n        ans = sys.maxsize\n        for i in range(1, 4):\n            if (curr_lane != i and obstacles[curr_pos] != i):\n                ans = min(ans, 1 + self.solve(n, obstacles, curr_pos, i,\n\n        dp[curr_lane][curr_pos] = ans\n        return dp[curr_lane][curr_pos]\n\n    def minSideJumps(self, obstacles: List[int]) -> int:\n        n = len(obstacles)\n        dp = [[-1] * n for _ in range(4)]\n        return self.solve(n, obstacles, 0, 2, dp)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, n, obstacles, curr_pos, curr_lane, dp):\n        raise NotImplementedError\n\n    def minSideJumps(self, obstacles: List[int]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Reducing Dishes",
        "page": 9,
        "id": "dp-15",
        "description": [
          "A chef has collected data on the satisfaction level of his n dishes. Chef can cook any\ndish in 1 unit of time. Like-time coefficient of a dish is defined as the time taken to\ncook that dish including previous dishes multiplied by its satisfaction level i.e. time[i]\n* satisfaction[i]. Return the maximum sum of like-time coefficient that the chef can\nobtain after preparing some amount of dishes. Dishes can be prepared in any order\nand the chef can discard some dishes to get this maximum value."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def solve(self, satisfaction, n, index, time,  dp):\n\n        if index == n:\n            return 0\n\n        if dp[index][time] != -1:\n            return dp[index][time]\n\n        take = ((time+1) * satisfaction[index]) + self.solve(satisfaction\n        not_take = self.solve(satisfaction, n, index+1, time, dp)\n\n        dp[index][time] = max(take, not_take)\n    def maxSatisfaction(self, satisfaction: List[int]) -> int:\n        n = len(satisfaction)\n        satisfaction.sort()\n        dp = [[-1 for _ in range(n+1)] for _ in range(n+1)]\n        return self.solve(satisfaction, n, 0, 0, dp)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, satisfaction, n, index, time, dp):\n        raise NotImplementedError\n\n    def maxSatisfaction(self, satisfaction: List[int]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Pizza With 3n Slices",
        "page": 10,
        "id": "dp-16",
        "description": [
          "There is a pizza with 3n slices of varying size, you and your friends will take slices of\npizza as follows:",
          "You will pick any pizza slice. Your friend Alice will pick the next slice in the anti-\nclockwise direction of your pick. Your friend Bob will pick the next slice in the\nclockwise direction of your pick. Repeat until there are no more slices of pizzas.\nGiven an integer array slices that represent the sizes of the pizza slices in a\nclockwise direction, return the maximum possible sum of slice sizes that you can\npick."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def solve(self, slices, n, curr_index, end_index,  dp):\n        if n == 0 or curr_index > end_index:\n            return 0\n\n        if dp[curr_index][n] != -1:\n            return dp[curr_index][n]\n\n        take = slices[curr_index] + self.solve(slices, n-1, curr_index+2,\n        not_take = self.solve(slices, n, curr_index+1, end_index, dp)\n\n        dp[curr_index][n] = max(take, not_take)\n        return dp[curr_index][n]\n\n    def maxSizeSlices(self, slices: List[int]) -> int:\n        n = len(slices)\n        k = n//3. #k is slices eaten by me\n        dp1 = [[-1] * (k + 1) for _ in range(n)]\n        dp2 = [[-1] * (k + 1) for _ in range(n)]\n\n        case1 = self.solve(slices, k,  0, n-2, dp1)\n        case2 = self.solve(slices, k,  1, n-1,  dp2)\n\n        return max(case1, case2)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, slices, n, curr_index, end_index, dp):\n        raise NotImplementedError\n\n    def maxSizeSlices(self, slices: List[int]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Dice throw",
        "page": 10,
        "id": "dp-17",
        "description": [
          "Given n dice each with m faces. Find the number of ways to get sum x which is the\nsummation of values on each face when all the dice are thrown."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def solve(self, dice, faces, target, dp):\n        if target < 0:\n            return 0\n            return 0\n\n        if target != 0 and dice == 0:\n            return 0\n\n        if target == 0 and dice == 0:\n            return 1\n\n        if dp[dice][target] != -1:\n            return dp[dice][target]\n\n        ans = 0\n        for i in range(1, faces+1):\n            ans = ans + self.solve(dice-1, faces, target - i, dp)\n\n        dp[dice][target] = ans\n        return dp[dice][target]\n\n    def noOfWays(self, m,n,x):\n        dp = [[-1 for _ in range(x+1)] for _ in range(n+1)]\n        return self.solve(n, m, x, dp)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, dice, faces, target, dp):\n        raise NotImplementedError\n\n    def noOfWays(self, m, n, x):\n        raise NotImplementedError\n"
      },
      {
        "title": "Partition Equal Subset Sum",
        "page": 11,
        "id": "dp-18",
        "description": [
          "Given an array arr[], determine if it can be partitioned into two subsets such that the\nsum of elements in both parts is the same."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def solve(self, arr, n, target, index, dp):\n        if target == 0:\n            return 1\n\n        if index >= n:\n            return 0\n\n        if target < 0:\n            return 0\n\n        if dp[target][index] != -1:\n            return dp[target][index]\n\n        inc = self.solve(arr, n, target - arr[index], index+1, dp)\n        exc = self.solve(arr, n, target, index+1, dp)\n\n        dp[target][index] =  inc or exc\n        return dp[target][index]\n\n    def equalPartition(self, arr):\n        sum1 = 0\n        n = len(arr)\n        for i in range(n):\n            sum1 += arr[i]\n\n        total = sum1//2\n        if sum1 % 2 != 0:\n            return 0\n        dp = [[-1 for _ in range(n+1)] for _ in range(total+1)]\n        return self.solve(arr, n, total, 0, dp)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, arr, n, target, index, dp):\n        raise NotImplementedError\n\n    def equalPartition(self, arr):\n        raise NotImplementedError\n"
      },
      {
        "title": "Best Time to Buy and Sell Stock",
        "page": 12,
        "id": "dp-19",
        "description": [
          "You are given an array prices where prices[i] is the price of a given stock on the ith\nday.",
          "You want to maximize your profit by choosing a single day to buy one stock and\nchoosing a different day in the future to sell that stock. Return the maximum profit\nyou can achieve from this transaction. If you cannot achieve any profit, return 0."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def maxProfit(self, prices: List[int]) -> int:\n        buy = prices[0]\n        profit = 0\n\n        n = len(prices)\n\n        for i in range(n):\n            profit = max(profit, prices[i] - buy)\n            buy = min(buy, prices[i])\n\n        return profit"
          ]
        ],
        "starter": "class Solution:\n    def maxProfit(self, prices: List[int]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Best Time to Buy and Sell Stock II",
        "page": 12,
        "id": "dp-20",
        "description": [
          "You are given an integer array prices where prices[i] is the price of a given stock on\nthe ith day.",
          "On each day, you may decide to buy and/or sell the stock. You can only hold at most\none share of the stock at any time. However, you can sell and buy the stock multiple\ntimes on the same day, ensuring you never hold more than one share of the stock.\nFind and return the maximum profit you can achieve."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def solve(self, prices: List[int], buy: int,  index: int, dp: List[in\n        if index == len(prices):\n            return 0\n\n        if index == len(prices) - 1 and buy:\n            return 0\n\n        if dp[index][buy] != -1:\n            return dp[index][buy]\n\n        if buy:\n            buyKaro = -prices[index] + self.solve(prices, 0, index + 1, d\n            skipBuy = self.solve(prices, 1, index + 1, dp)\n            profit = max(buyKaro, skipBuy)\n        else:\n            sellKaro = prices[index] + self.solve(prices, 1, index + 1, d\n            skipSell = self.solve(prices, 0, index + 1, dp)\n        dp[index][buy] = profit\n        return dp[index][buy]\n\n    def maxProfit(self, prices: List[int]) -> int:\n        n = len(prices)\n        dp = [[-1 for _ in range(2)] for _ in range(n)]\n        return self.solve(prices, 1, 0, dp)"
          ]
        ],
        "starter": "class Solution:\n    def maxProfit(self, prices: List[int]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Best Time to Buy and Sell Stock III",
        "page": 13,
        "id": "dp-21",
        "description": [
          "You are given an array prices where prices[i] is the price of a given stock on the ith\nday. Find the maximum profit you can achieve. You may complete at most two\ntransactions. Note: You may not engage in multiple transactions simultaneously (i.e.,\nyou must sell the stock before you buy again)."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def solve(self, prices: List[int], buy: int,  index: int, dp: List[in\n        if index == len(prices):\n            return 0\n\n        if limit == 0:\n            return 0\n\n        if dp[index][buy][limit] != -1:\n            return dp[index][buy][limit]\n\n        profit = 0\n        if buy:\n            buyKaro = -prices[index] + self.solve(prices, 0, index + 1, d\n            skipBuy = self.solve(prices, 1, index + 1, dp, limit)\n            profit = max(buyKaro, skipBuy)\n        else:\n            sellKaro = prices[index] + self.solve(prices, 1, index + 1, d\n            skipSell = self.solve(prices, 0, index + 1, dp, limit)\n            profit = max(sellKaro, skipSell)\n\n        dp[index][buy][limit] = profit\n        return dp[index][buy][limit]\n\n    def maxProfit(self, prices: List[int]) -> int:\n        n = len(prices)\n        limit = 2\n        dp = [[[-1 for _ in range(3)] for _ in range(2)] for _ in range(n\n        return self.solve(prices, 1, 0, dp, limit)"
          ]
        ],
        "starter": "class Solution:\n    def maxProfit(self, prices: List[int]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Best Time to Buy and Sell Stock IV",
        "page": 13,
        "id": "dp-22",
        "description": [
          "You are given an integer array prices where prices[i] is the price of a given stock on\nthe ith day, and an integer k. Find the maximum profit you can achieve. You may\ncomplete at most k transactions: i.e. you may buy at most k times and sell at most k\ntimes. Note: You may not engage in multiple transactions simultaneously (i.e., you\nmust sell the stock before you buy again)."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def solve(self, prices: List[int], buy: int,  index: int, dp: List[in\n        if index == len(prices):\n            return 0\n\n        if limit == 0:\n            return 0\n\n        if dp[index][buy][limit] != -1:\n            return dp[index][buy][limit]\n\n        profit = 0\n        if buy:\n            buyKaro = -prices[index] + self.solve(prices, 0, index + 1, d\n            skipBuy = self.solve(prices, 1, index + 1, dp, limit)\n            profit = max(buyKaro, skipBuy)\n        else:\n            sellKaro = prices[index] + self.solve(prices, 1, index + 1, d\n            skipSell = self.solve(prices, 0, index + 1, dp, limit)\n            profit = max(sellKaro, skipSell)\n\n        dp[index][buy][limit] = profit\n        return dp[index][buy][limit]\n\n    def maxProfit(self, k: int, prices: List[int]) -> int:\n        n = len(prices)\n        limit = k\n        dp = [[[-1 for _ in range(1000)] for _ in range(1000)] for _ in r\n        return self.solve(prices, 1, 0, dp, limit)"
          ]
        ],
        "starter": "class Solution:\n    def maxProfit(self, k: int, prices: List[int]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Best Time to Buy and Sell Stock with Transaction Fee",
        "page": 14,
        "id": "dp-23",
        "description": [
          "You are given an array prices where prices[i] is the price of a given stock on the ith\nday, and an integer fee representing a transaction fee. Find the maximum profit you\ncan achieve. You may complete as many transactions as you like, but you need to pay\nthe transaction fee for each transaction.",
          "Note:",
          "You may not engage in multiple transactions simultaneously (i.e., you must sell the\nstock before you buy again). The transaction fee is only charged once for each stock\npurchase and sale."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def solve(self, prices: List[int], fee: int,  buy: int,  index: int,\n        if index == len(prices):\n            return 0\n\n        if index == len(prices) -1 and buy == 1:\n            return 0\n\n        if dp[index][buy] != -1:\n            return dp[index][buy]\n\n        if buy:\n            skipKaro = self.solve(prices, fee, 1, index+1, dp)\n            profit = max(buyKaro, skipKaro)\n        else:\n            sellKaro = (prices[index] - fee) + self.solve(prices,fee, 1,\n            skipKaro = self.solve(prices, fee, 0, index+1, dp)\n            profit = max(sellKaro, skipKaro)\n\n        dp[index][buy] = profit\n        return dp[index][buy]\n\n    def maxProfit(self, prices: List[int], fee: int) -> int:\n\n        n = len(prices)\n        dp = [[-1 for _ in range(2)] for _ in range(n)]\n        return self.solve(prices,fee, 1, 0, dp)"
          ]
        ],
        "starter": "class Solution:\n    def maxProfit(self, prices: List[int], fee: int):\n        raise NotImplementedError\n"
      },
      {
        "title": "Longest Common Subsequence",
        "page": 15,
        "id": "dp-24",
        "description": [
          "Given two strings text1 and text2, return the length of their longest common\nsubsequence. If there is no common subsequence, return 0.",
          "A subsequence of a string is a new string generated from the original string with\nsome characters (can be none) deleted without changing the relative order of the\nremaining characters.",
          "For example, \"ace\" is a subsequence of \"abcde\". A common subsequence of two\nstrings is a subsequence that is common to both strings."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def solve(self, text1, text2, i, j, dp):\n        if i == len(text1):\n            return 0\n        if j == len(text2):\n            return 0\n\n        if dp[i][j] != -1:\n            return dp[i][j]\n\n        ans = 0\n\n        if (text1[i] == text2[j]):\n            ans = 1 + self.solve(text1, text2, i+1, j+1, dp)\n        else:\n            ans = max(self.solve(text1, text2, i, j+1, dp), self.solve(te\n\n        dp[i][j] = ans\n        return dp[i][j]\n    def longestCommonSubsequence(self, text1: str, text2: str) -> int:\n        a = len(text1)\n        b = len(text2)\n\n        dp = [[-1 for _ in range(b)] for _ in range(a)]\n        return self.solve(text1, text2, 0, 0, dp)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, text1, text2, i, j, dp):\n        raise NotImplementedError\n\n    def longestCommonSubsequence(self, text1: str, text2: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "Longest Palindromic Subsequence",
        "page": 16,
        "id": "dp-25",
        "description": [],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def solve(self, text1, text2, i, j, dp):\n        if i == len(text1):\n            return 0\n        if j == len(text2):\n            return 0\n\n        if dp[i][j] != -1:\n            return dp[i][j]\n\n        ans = 0\n\n        if (text1[i] == text2[j]):\n            ans = 1 + self.solve(text1, text2, i+1, j+1, dp)\n        else:\n            ans = max(self.solve(text1, text2, i, j+1, dp), self.solve(te\n\n        dp[i][j] = ans\n        return dp[i][j]\n\n    def longestPalindromeSubseq(self, s: str) -> int:\n        a = len(s)\n\n        s1 = s[::-1]\n        dp = [[-1 for _ in range(a)] for _ in range(a)]\n        return self.solve(s, s1, 0, 0, dp)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, text1, text2, i, j, dp):\n        raise NotImplementedError\n\n    def longestPalindromeSubseq(self, s: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "Edit Distance",
        "page": 16,
        "id": "dp-26",
        "description": [
          "Given two strings word1 and word2, return the minimum number of operations\nrequired to convert word1 to word2. You have the following three operations\npermitted on a word:",
          "1. Insert a character\n2. Delete a character\n3. Replace a character"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def solve(self, word1,  word2, i, j, dp):\n        if i == len(word1):\n            return len(word2) - j\n\n        if j == len(word2):\n            return len(word1) - i\n\n        if dp[i][j] != -1:\n            return dp[i][j]\n\n        ans = 0\n\n        if word1[i] == word2[j]:\n            ans = self.solve(word1, word2, i+1, j+1, dp)\n            x = 1 + self.solve(word1, word2, i, j+1, dp)\n            y = 1 + self.solve(word1, word2, i+1, j, dp)\n            z = 1 + self.solve(word1, word2, i+1, j+1, dp)\n            ans = min(x, min(y, z))\n\n        dp[i][j] = ans\n        return dp[i][j]\n\n    def minDistance(self, word1: str, word2: str) -> int:\n        a = len(word1)\n        b = len(word2)\n\n        dp = [[-1 for _ in range(b)] for _ in range(a)]\n        return self.solve(word1, word2, 0, 0, dp)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, word1, word2, i, j, dp):\n        raise NotImplementedError\n\n    def minDistance(self, word1: str, word2: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "Wildcard Matching",
        "page": 17,
        "id": "dp-27",
        "description": [
          "Given an input string (s) and a pattern (p), implement wildcard pattern matching with\nsupport for '?' and '*' where:",
          "'?' Matches any single character. '*' Matches any sequence of characters (including\nthe empty sequence). The matching should cover the entire input string (not partial)."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def solve(self, s, p , i, j, dp):\n\n        if i < 0 and j <0:\n            return True\n\n        if i >= 0 and j <0:\n            return False\n\n        if i < 0 and j >= 0:\n            for k in range(0, j+1):\n                if p[k] != \"*\":\n                    return False\n            return True\n\n        if dp[i][j] != -1:\n            return dp[i][j]\n\n        if s[i] == p[j] or p[j] == \"?\":\n            dp[i][j] =  self.solve(s, p, i-1, j-1, dp)\n\n        elif p[j] == \"*\":\n            dp[i][j] =  self.solve(s, p, i-1, j, dp) or self.solve(s, p ,\n        else:\n            dp[i][j] =  False\n\n        return dp[i][j]\n\n    def isMatch(self, s: str, p: str) -> bool:\n        a = len(s)\n        b = len(p)\n        return self.solve(s, p, a-1, b-1, dp)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, s, p, i, j, dp):\n        raise NotImplementedError\n\n    def isMatch(self, s: str, p: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "Minimum Swaps To Make Sequences Increasing",
        "page": 18,
        "id": "dp-28",
        "description": [
          "You are given two integer arrays of the same length nums1 and nums2. In one\noperation, you are allowed to swap nums1[i] with nums2[i].",
          "For example, if nums1 = [1,2,3,8], and nums2 = [5,6,7,4], you can swap the element at\ni = 3 to obtain nums1 = [1,2,3,4] and nums2 = [5,6,7,8]. Return the minimum number\nof needed operations to make nums1 and nums2 strictly increasing. The test cases\nare generated so that the given input always makes it possible.",
          "An array arr is strictly increasing if and only if arr[0] < arr[1] < arr[2] < ... <\narr[arr.length - 1]."
        ],
        "reference": [
          [
            "code",
            "import sys\nclass Solution:\n\n    def solve(self, nums1, nums2, index, swapped, dp):\n        if index == len(nums1):\n            return 0\n\n        prev1 =  nums1[index-1]\n        prev2 = nums2[index-1]\n\n        if dp[index][swapped] != -1:\n            return dp[index][swapped]\n\n        ans = sys.maxsize\n\n        if swapped:\n            prev1, prev2 = prev2, prev1\n\n        #noswap\n        if nums1[index] > prev1 and nums2[index] > prev2:\n            ans = self.solve(nums1, nums2, index+1, 0, dp)\n\n        #swap\n        if nums1[index] > prev2 and nums2[index] > prev1:\n            ans = min(ans, 1+ self.solve(nums1, nums2, index+1, 1, dp))\n\n        dp[index][swapped] = ans\n        return dp[index][swapped]\n\n    def minSwap(self, nums1: List[int], nums2: List[int]) -> int:\n        nums1.insert(0, -1)\n        nums2.insert(0, -1)\n\n        n = len(nums1)\n        dp = [[-1 for _ in range(2)] for _ in range(n)]\n        return self.solve(nums1, nums2, 1, 0, dp)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, nums1, nums2, index, swapped, dp):\n        raise NotImplementedError\n\n    def minSwap(self, nums1: List[int], nums2: List[int]):\n        raise NotImplementedError\n"
      },
      {
        "title": "Longest Arithmetic Subsequence",
        "page": 18,
        "id": "dp-29",
        "description": [
          "length of the longest arithmetic progression in a given array. Note: A sequence seq is\nan arithmetic progression if seq[i + 1] - seq[i] are all the same value (for 0 <= i <\nseq.length - 1)."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def lengthOfLongestAP(self, arr):\n        n = len(arr)\n        if n <= 2:\n            return n\n\n        dp = [{} for _ in range(n)]\n        ans = 2\n        for i in range(n):\n            for j in range(i):\n                diff = arr[i] - arr[j]\n\n                count = 1\n\n                if dp[j].get(diff):\n                    count = dp[j].get(diff)\n\n                dp[i][diff] = 1 + count\n                ans = max(ans, dp[i][diff])\n\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def lengthOfLongestAP(self, arr):\n        raise NotImplementedError\n"
      },
      {
        "title": "Longest Arithmetic Subsequence of Given Difference",
        "page": 19,
        "id": "dp-30",
        "description": [
          "Given an integer array arr and an integer difference, return the length of the longest\nsubsequence in arr which is an arithmetic sequence such that the difference\nbetween adjacent elements in the subsequence equals difference.",
          "A subsequence is a sequence that can be derived from arr by deleting some or no\nelements without changing the order of the remaining elements."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def longestSubsequence(self, arr: List[int], difference: int) -> int:\n        n = len(arr)\n        dp = {}\n        ans = 0\n\n        for i in range(n):\n            temp = arr[i] - difference\n\n            if temp in dp:\n                dp[arr[i]] = 1 + dp[temp]\n            else:\n                dp[arr[i]] = 1\n\n            ans = max(ans, dp[arr[i]])\n\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def longestSubsequence(self, arr: List[int], difference: int):\n        raise NotImplementedError\n"
      },
      {
        "title": "Unique Binary Search Trees",
        "page": 19,
        "id": "dp-31",
        "description": [
          "trees) which has exactly n nodes of unique values from 1 to n."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def solve(self, n, dp):\n        if n <= 1:\n            return 1\n\n        if dp[n] != -1:\n            return dp[n]\n\n        ans = 0\n\n        for i in range(1, n+1):\n            ans += self.solve(i-1, dp) * self.solve(n-i, dp)\n\n        dp[n] =  ans\n        return dp[n]\n\n    def numTrees(self, n: int) -> int:\n        dp = [-1 for i in range(n+1)]\n        return self.solve(n, dp)"
          ]
        ],
        "starter": "class Solution:\n    def solve(self, n, dp):\n        raise NotImplementedError\n\n    def numTrees(self, n: int):\n        raise NotImplementedError\n"
      },
      {
        "title": "Coin Change I",
        "page": 20,
        "id": "dp-32",
        "description": [
          "You are given an integer array coins representing coins of different denominations\nand an integer amount representing a total amount of money.",
          "Return the fewest number of coins that you need to make up that amount. If that\namount of money cannot be made up by any combination of the coins, return -1.",
          "You may assume that you have an infinite number of each kind of coin.",
          "Input: coins = [1,2,5], amount = 11\nOutput: 3\nExplanation: 11 = 5 + 5 + 1"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def coinChange(self, coins, amount):\n        dp = [float('inf')] * (amount + 1)\n        dp[0] = 0\n\n        for curr_amount in range(1, amount + 1):\n            for coin in coins:\n                if curr_amount >= coin:\n                    dp[curr_amount] = min(\n                        dp[curr_amount],\n                        dp[curr_amount - coin] + 1\n                    )\n\n        return dp[amount] if dp[amount] != float('inf') else -1"
          ]
        ],
        "starter": "class Solution:\n    def coinChange(self, coins, amount):\n        raise NotImplementedError\n"
      },
      {
        "title": "Coin Change II",
        "page": 20,
        "id": "dp-33",
        "description": [
          "and an integer amount representing a total amount of money.",
          "Return the number of combinations that make up that amount. If that amount of\nmoney cannot be made up by any combination of the coins, return 0. You may\nassume that you have an infinite number of each kind of coin.",
          "Input: amount = 5, coins = [1,2,5]\nOutput: 4"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def change(self, amount, coins):\n        dp = [0] * (amount + 1)\n        dp[0] = 1\n\n        for coin in coins:\n            for amt in range(coin, amount + 1):\n                dp[amt] += dp[amt - coin]\n\n        return dp[amount]"
          ]
        ],
        "starter": "class Solution:\n    def change(self, amount, coins):\n        raise NotImplementedError\n"
      },
      {
        "title": "Target Sum",
        "page": 21,
        "id": "dp-34",
        "description": [
          "You are given an integer array nums and an integer target.",
          "You want to build an expression out of nums by adding one of the symbols '+' and '-'\nbefore each integer in nums and then concatenate all the integers.",
          "For example, if nums = [2, 1], you can add a '+' before 2 and a '-' before 1 and\nconcatenate them to build the expression \"+2-1\". Return the number of different\nexpressions that you can build, which evaluates to target.",
          "Input: nums = [1,1,1,1,1], target = 3\nOutput: 5"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def findTargetSumWays(self, nums, target):\n        memo = {}\n\n        def dfs(i, total):\n            if i == len(nums):\n                return 1 if total == target else 0\n\n            if (i, total) in memo:\n                return memo[(i, total)]\n\n            memo[(i, total)] = (\n                dfs(i + 1, total + nums[i]) +\n                dfs(i + 1, total - nums[i])\n            )\n\n            return memo[(i, total)]\n\n        return dfs(0, 0)\n    def findTargetSumWays(self, nums, target):\n        total = sum(nums)\n\n        if abs(target) > total:\n            return 0\n\n        if (total + target) % 2:\n            return 0\n\n        subset_sum = (total + target) // 2\n\n        dp = [0] * (subset_sum + 1)\n        dp[0] = 1\n\n        for num in nums:\n            for s in range(subset_sum, num - 1, -1):\n                dp[s] += dp[s - num]\n\n        return dp[subset_sum]"
          ]
        ],
        "starter": "class Solution:\n    def findTargetSumWays(self, nums, target):\n        raise NotImplementedError\n"
      },
      {
        "title": "Distinct Subsequences",
        "page": 22,
        "id": "dp-35",
        "description": [
          "Given two strings s and t, return the number of distinct subsequences of s which\nequals t.",
          "Input: s = \"rabbbit\", t = \"rabbit\" Output: 3"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def numDistinct(self, s, t):\n        memo = {}\n\n        def dfs(i, j):\n            if j == len(t):\n                return 1\n\n            if i == len(s):\n                return 0\n\n            if (i, j) in memo:\n                return memo[(i, j)]\n\n            if s[i] == t[j]:\n                memo[(i, j)] = (\n                    dfs(i + 1, j + 1) +\n                    dfs(i + 1, j)\n                )\n            else:\n                memo[(i, j)] = dfs(i + 1, j)\n\n            return memo[(i, j)]\n\n        return dfs(0, 0)\n\n# Space optimized solution\n\nclass Solution:\n        n = len(t)\n\n        dp = [0] * (n + 1)\n        dp[0] = 1\n\n        for i in range(len(s)):\n            for j in range(n - 1, -1, -1):\n\n                if s[i] == t[j]:\n                    dp[j + 1] += dp[j]\n\n        return dp[n]"
          ]
        ],
        "starter": "class Solution:\n    def numDistinct(self, s, t):\n        raise NotImplementedError\n"
      },
      {
        "title": "Palindromic Substrings",
        "page": 23,
        "id": "dp-36",
        "description": [
          "Given a string s, return the number of palindromic substrings in it.",
          "A string is a palindrome when it reads the same backward as forward. A substring is a\ncontiguous sequence of characters within the string.",
          "Input: s = \"abc\" Output: 3 Explanation: Three palindromic strings: \"a\", \"b\", \"c\"."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def countSubstrings(self, s):\n        n = len(s)\n        count = 0\n\n        def expand(left, right):\n            nonlocal count\n\n            while left >= 0 and right < n and s[left] == s[right]:\n                count += 1\n                left -= 1\n                right += 1\n\n        for i in range(n):\n            # odd length\n            expand(i, i)\n\n            # even length\n            expand(i, i + 1)\n\n        return count"
          ]
        ],
        "starter": "class Solution:\n    def countSubstrings(self, s):\n        raise NotImplementedError\n"
      },
      {
        "title": "Decode Ways",
        "page": 23,
        "id": "dp-37",
        "description": [
          "You have intercepted a secret message encoded as a string of numbers. The\nmessage is decoded via the following mapping:",
          "\"1\" -> 'A'\n\"2\" -> 'B'\n...\n\"25\" -> 'Y'\n\"26\" -> 'Z'\nyou can decode the message because some codes are contained in other codes (\"2\"\nand \"5\" vs \"25\").",
          "For example, \"11106\" can be decoded into:",
          "\"AAJF\" with the grouping (1, 1, 10, 6)\n\"KJF\" with the grouping (11, 10, 6)\nThe grouping (1, 11, 06) is invalid because \"06\" is not a valid code (only \"6\" is\nvalid). Note: there may be strings that are impossible to decode.",
          "Given a string s containing only digits, return the number of ways to decode it. If the\nentire string cannot be decoded in any valid way, return 0.",
          "Input: s = \"12\"\nOutput: 2",
          "Explanation: \"12\" could be decoded as \"AB\" (1 2) or \"L\" (12)."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def numDecodings(self, s):\n        memo = {}\n\n        def dfs(i):\n            if i == len(s):\n                return 1\n\n            if s[i] == '0':\n                return 0\n\n            if i in memo:\n                return memo[i]\n\n            ways = dfs(i + 1)\n\n            if (\n                i + 1 < len(s)\n                and 10 <= int(s[i:i+2]) <= 26\n            ):\n                ways += dfs(i + 2)\n\n            memo[i] = ways\n            return ways\n\n        return dfs(0)\n\n# Space optimized\n\nclass Solution:\n    def numDecodings(self, s):\n        n = len(s)\n\n        dp1 = 1      # dp[i+1]\n        dp2 = 0      # dp[i+2]\n\n        for i in range(n - 1, -1, -1):\n            if s[i] != '0':\n                curr = dp1\n\n                if (\n                    i + 1 < n\n                    and 10 <= int(s[i:i+2]) <= 26\n                ):\n                    curr += dp2 if i + 2 <= n - 1 else 1\n\n            dp2 = dp1\n            dp1 = curr\n\n        return dp1"
          ]
        ],
        "starter": "class Solution:\n    def numDecodings(self, s):\n        raise NotImplementedError\n"
      },
      {
        "title": "Word Break",
        "page": 25,
        "id": "dp-38",
        "description": [
          "Given a string s and a dictionary of strings wordDict, return true if s can be\nsegmented into a space-separated sequence of one or more dictionary words.",
          "Note that the same word in the dictionary may be reused multiple times in the\nsegmentation.",
          "Input: s = \"leetcode\", wordDict = [\"leet\",\"code\"]\nOutput: true\nExplanation: Return true because \"leetcode\" can be segmented as \"leet code\"."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def wordBreak(self, s, wordDict):\n        wordSet = set(wordDict)\n        memo = {}\n\n        def dfs(i):\n            if i == len(s):\n                return True\n\n            if i in memo:\n                return memo[i]\n\n            for word in wordSet:\n                if s.startswith(word, i):\n                    if dfs(i + len(word)):\n                        memo[i] = True\n                        return True\n\n            memo[i] = False\n            return False\n\n        return dfs(0)"
          ]
        ],
        "starter": "class Solution:\n    def wordBreak(self, s, wordDict):\n        raise NotImplementedError\n"
      },
      {
        "title": "Burst Balloons",
        "page": 25,
        "id": "dp-39",
        "description": [
          "You are given n balloons, indexed from 0 to n - 1. Each balloon is painted with a\nnumber on it represented by an array nums. You are asked to burst all the balloons.\n1 or i + 1 goes out of bounds of the array, then treat it as if there is a balloon with a 1\npainted on it.",
          "Return the maximum coins you can collect by bursting the balloons wisely.",
          "Input: nums = [3,1,5,8]\nOutput: 167"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def maxCoins(self, nums):\n        nums = [1] + nums + [1]\n\n        memo = {}\n\n        def dfs(left, right):\n\n            if left + 1 == right:\n                return 0\n\n            if (left, right) in memo:\n                return memo[(left, right)]\n\n            ans = 0\n\n            for k in range(left + 1, right):\n\n                coins = (\n                    nums[left] * nums[k] * nums[right]\n                    + dfs(left, k)\n                    + dfs(k, right)\n                )\n\n                ans = max(ans, coins)\n\n            memo[(left, right)] = ans\n            return ans\n\n        return dfs(0, len(nums) - 1)"
          ]
        ],
        "starter": "class Solution:\n    def maxCoins(self, nums):\n        raise NotImplementedError\n"
      },
      {
        "title": "Longest Increasing Path in a Matrix",
        "page": 26,
        "id": "dp-40",
        "description": [
          "Given an m x n integers matrix, return the length of the longest increasing path in\nmatrix.",
          "From each cell, you can either move in four directions: left, right, up, or down. You\nmay not move diagonally or move outside the boundary (i.e., wrap-around is not\nallowed).",
          "Input: matrix = [[9,9,4],[6,6,8],[2,1,1]]\nOutput: 4\nExplanation: The longest increasing path is [1, 2, 6, 9]."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def longestIncreasingPath(self, matrix):\n        cols = len(matrix[0])\n\n        memo = {}\n\n        directions = [\n            (1, 0),\n            (-1, 0),\n            (0, 1),\n            (0, -1)\n        ]\n\n        def dfs(r, c):\n\n            if (r, c) in memo:\n                return memo[(r, c)]\n\n            longest = 1\n\n            for dr, dc in directions:\n\n                nr = r + dr\n                nc = c + dc\n\n                if (\n                    0 <= nr < rows and\n                    0 <= nc < cols and\n                    matrix[nr][nc] > matrix[r][c]\n                ):\n                    longest = max(\n                        longest,\n                        1 + dfs(nr, nc)\n                    )\n\n            memo[(r, c)] = longest\n            return longest\n\n        ans = 0\n\n        for r in range(rows):\n            for c in range(cols):\n                ans = max(ans, dfs(r, c))\n\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def longestIncreasingPath(self, matrix):\n        raise NotImplementedError\n"
      },
      {
        "title": "Dungeon Game",
        "page": 27,
        "id": "dp-41",
        "description": [
          "The demons had captured the princess and imprisoned her in the bottom-right\ncorner of a dungeon. The dungeon consists of m x n rooms laid out in a 2D grid. Our\nvaliant knight was initially positioned in the top-left room and must fight his way\nthrough dungeon to rescue the princess.",
          "The knight has an initial health point represented by a positive integer. If at any point\nhis health point drops to 0 or below, he dies immediately.\nSome of the rooms are guarded by demons (represented by negative integers), so\nthe knight loses health upon entering these rooms; other rooms are either empty\n(represented by positive integers).",
          "To reach the princess as quickly as possible, the knight decides to move only\nrightward or downward in each step.",
          "Return the knight's minimum initial health so that he can rescue the princess.",
          "Note that any room can contain threats or power-ups, even the first room the knight\nenters and the bottom-right room where the princess is imprisoned.",
          "Input: dungeon = [[-2,-3,3],[-5,-10,1],[10,30,-5]]\nOutput: 7\nExplanation: The initial health of the knight must be at least 7 if he follows the optimal\npath: RIGHT-> RIGHT -> DOWN -> DOWN."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def calculateMinimumHP(self, dungeon):\n        m = len(dungeon)\n        n = len(dungeon[0])\n\n        dp = [[float('inf')] * (n + 1)\n              for _ in range(m + 1)]\n\n        dp[m][n - 1] = 1\n        dp[m - 1][n] = 1\n\n        for r in range(m - 1, -1, -1):\n            for c in range(n - 1, -1, -1):\n\n                need = min(\n                    dp[r + 1][c],\n                    dp[r][c + 1]\n                )\n\n                dp[r][c] = max(\n                    1,\n                    need - dungeon[r][c]\n                )\n\n        return dp[0][0]"
          ]
        ],
        "starter": "class Solution:\n    def calculateMinimumHP(self, dungeon):\n        raise NotImplementedError\n"
      },
      {
        "title": "Partition Array for Maximum Sum",
        "page": 28,
        "id": "dp-42",
        "description": [
          "Given an integer array arr, partition the array into (contiguous) subarrays of length at\nmost k. After partitioning, each subarray has their values changed to become the\nmaximum value of that subarray.",
          "Return the largest sum of the given array after partitioning. Test cases are generated\nso that the answer fits in a 32-bit integer.",
          "Input: arr = [1,15,7,9,2,5,10], k = 3\nOutput: 84\nExplanation: arr becomes [15,15,15,9,10,10,10]"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def maxSumAfterPartitioning(self, arr, k):\n        n = len(arr)\n        memo = {}\n\n        def dfs(i):\n\n            if i == n:\n                return 0\n\n            if i in memo:\n                return memo[i]\n\n            best = 0\n            curr_max = 0\n\n            for j in range(i, min(i + k, n)):\n\n                curr_max = max(curr_max, arr[j])\n\n                length = j - i + 1\n\n                best = max(\n                    best,\n                    curr_max * length + dfs(j + 1)\n                )\n\n            memo[i] = best\n            return best\n\n        return dfs(0)"
          ]
        ],
        "starter": "class Solution:\n    def maxSumAfterPartitioning(self, arr, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Interleaving String",
        "page": 29,
        "id": "dp-43",
        "description": [
          "Given strings s1, s2, and s3, find whether s3 is formed by an interleaving of s1 and s2.",
          "An interleaving of two strings s and t is a configuration where s and t are divided into\nn and m substrings respectively, such that:",
          "s = s1 + s2 + ... + sn\nt = t1 + t2 + ... + tm\n|n - m| <= 1\nThe interleaving is s1 + t1 + s2 + t2 + s3 + t3 + ... or t1 + s1 + t2 + s2 + t3 + s3 + ...\nNote: a + b is the concatenation of strings a and b.",
          "Input: s1 = \"aabcc\", s2 = \"dbbca\", s3 = \"aadbbcbcac\"\nOutput: true\nExplanation: One way to obtain s3 is:\nSplit s1 into s1 = \"aa\" + \"bc\" + \"c\", and s2 into s2 = \"dbbc\" + \"a\".\nInterleaving the two splits, we get \"aa\" + \"dbbc\" + \"bc\" + \"a\" + \"c\" = \"aadbbcbcac\".\nSince s3 can be obtained by interleaving s1 and s2, we return true."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def isInterleave(self, s1, s2, s3):\n        if len(s1) + len(s2) != len(s3):\n            return False\n\n        memo = {}\n\n        def dfs(i, j):\n\n            if i == len(s1) and j == len(s2):\n                return True\n\n            if (i, j) in memo:\n                return memo[(i, j)]\n\n            k = i + j\n\n            ans = False\n\n            if (\n                i < len(s1)\n                and s1[i] == s3[k]\n            ):\n                ans = dfs(i + 1, j)\n\n            if (\n                not ans\n                and j < len(s2)\n                and s2[j] == s3[k]\n            ):\n                ans = dfs(i, j + 1)\n\n            memo[(i, j)] = ans\n            return ans\n\n        return dfs(0, 0)"
          ]
        ],
        "starter": "class Solution:\n    def isInterleave(self, s1, s2, s3):\n        raise NotImplementedError\n"
      },
      {
        "title": "Regular Expression Matching",
        "page": 30,
        "id": "dp-44",
        "description": [
          "Given an input string s and a pattern p, implement regular expression matching with\nsupport for '.' and '*' where:",
          "'.' Matches any single character.\n'*' Matches zero or more of the preceding element.\nReturn a boolean indicating whether the matching covers the entire input string (not\npartial).",
          "Input: s = \"aa\", p = \"a\"\nOutput: false\nExplanation: \"a\" does not match the entire string \"aa\"."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def isMatch(self, s, p):\n\n        memo = {}\n\n        def dfs(i, j):\n            if (i, j) in memo:\n                return memo[(i, j)]\n\n            if j == len(p):\n                return i == len(s)\n\n            first_match = (\n                i < len(s)\n                and (\n                    s[i] == p[j]\n                    or p[j] == '.'\n                )\n            )\n\n            if j + 1 < len(p) and p[j + 1] == '*':\n\n                ans = (\n                    dfs(i, j + 2)\n                    or\n                    (first_match and dfs(i + 1, j))\n                )\n\n            else:\n\n                ans = (\n                    first_match\n                    and dfs(i + 1, j + 1)\n                )\n\n            memo[(i, j)] = ans\n            return ans\n\n        return dfs(0, 0)"
          ]
        ],
        "starter": "class Solution:\n    def isMatch(self, s, p):\n        raise NotImplementedError\n"
      },
      {
        "title": "Frog Jump",
        "page": 31,
        "id": "dp-45",
        "description": [
          "A frog is crossing a river. The river is divided into some number of units, and at each\nunit, there may or may not exist a stone. The frog can jump on a stone, but it must\nnot jump into the water.",
          "Given a list of stones positions (in units) in sorted ascending order, determine if the\nfrog can cross the river by landing on the last stone. Initially, the frog is on the first\nstone and assumes the first jump must be 1 unit.",
          "If the frog's last jump was k units, its next jump must be either k - 1, k, or k + 1 units.\nThe frog can only jump in the forward direction.",
          "Input: stones = [0,1,3,5,6,8,12,17]\nOutput: true\nExplanation: The frog can jump to the last stone by jumping 1 unit to the 2nd stone,\nthen 2 units to the 3rd stone, then 2 units to the 4th stone, then 3 units to the 6th\nstone, 4 units to the 7th stone, and 5 units to the 8th stone."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def canCross(self, stones):\n        stone_set = set(stones)\n        last_stone = stones[-1]\n\n        memo = {}\n\n        def dfs(pos, jump):\n\n            if pos == last_stone:\n                return True\n\n            if (pos, jump) in memo:\n                return memo[(pos, jump)]\n\n            for nxt_jump in (jump - 1, jump, jump + 1):\n\n                if nxt_jump <= 0:\n                    continue\n\n                nxt_pos = pos + nxt_jump\n\n                if nxt_pos in stone_set:\n                    if dfs(nxt_pos, nxt_jump):\n                        memo[(pos, jump)] = True\n                        return True\n\n            memo[(pos, jump)] = False\n            return False\n\n        return dfs(1, 1)\n\n#Approch 2\nclass Solution:\n    def canCross(self, stones):\n        dp = {stone: set() for stone in stones}\n        dp[0].add(0)\n\n        for stone in stones:\n\n            for jump in dp[stone]:\n\n                for nxt in (jump - 1, jump, jump + 1):\n\n                    if nxt > 0 and stone + nxt in dp:\n                        dp[stone + nxt].add(nxt)\n\n        return len(dp[stones[-1]]) > 0"
          ]
        ],
        "starter": "class Solution:\n    def canCross(self, stones):\n        raise NotImplementedError\n"
      }
    ]
  },
  {
    "id": "greedy",
    "title": "Greedy Algorithms",
    "source": "dsa-sources/12-greedy.pdf",
    "problems": [
      {
        "title": "N meetings in one room",
        "page": 1,
        "id": "greedy-1",
        "description": [
          "You are given timings of n meetings in the form of (start[i], end[i]) where start[i] is\nthe start time of meeting i and end[i] is the finish time of meeting i. Return the\nmaximum number of meetings that can be accommodated in a single meeting room,\nwhen only one meeting can be held in the meeting room at a particular time.",
          "Note: The start time of one chosen meeting can't be equal to the end time of the\nother chosen meeting."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n\n    def maximumMeetings(self,start,end):\n\n        slots = []\n        for i in range(len(start)):\n            slots.append((start[i], end[i]))\n\n        slots.sort(key=lambda x: x[1])\n\n        count = 1\n        end_time = slots[0][1]\n\n        for i in range(1, len(slots)):\n            if slots[i][0] > end_time:\n                count += 1\n                end_time = slots[i][1]\n\n        return count"
          ]
        ],
        "starter": "class Solution:\n    def maximumMeetings(self, start, end):\n        raise NotImplementedError\n"
      },
      {
        "title": "Maximum Meetings in One Room",
        "page": 1,
        "id": "greedy-2",
        "description": [
          "There is one meeting room in a firm. There are N meetings in the form of (S[i], F[i])\nwhere S[i] is the start time of meeting i and F[i] is the finish time of meeting i. The\ntask is to find the maximum number of meetings that can be accommodated in the\nmeeting room. You can accommodate a meeting if the start time of the meeting is\nstrictly greater than the finish time of the previous meeting. Print all meeting\nnumbers."
        ],
        "reference": [
          [
            "code",
            "from typing import List\n\nclass Solution:\n    def maxMeetings(self, N : int, S : List[int], F : List[int]) -> List[\n        slots = []\n        meeting_numbers = []\n\n        for i in range(len(S)):\n            slots.append((S[i], F[i], i+1))\n        end_time = -1\n\n        for start, finish, idx in slots:\n            if start > end_time:\n                meeting_numbers.append(idx)\n                end_time = finish\n\n        meeting_numbers.sort()\n        return meeting_numbers"
          ]
        ],
        "starter": "class Solution:\n    pass\n"
      },
      {
        "title": "Activity Selection",
        "page": 2,
        "id": "greedy-3",
        "description": [
          "You are given a set of activities, each with a start time and a finish time, represented\nby the arrays start[] and finish[], respectively. A single person can perform only one\nactivity at a time, meaning no two activities can overlap. Your task is to determine the\nmaximum number of activities that a person can complete in a day."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def activitySelection(self, start, finish):\n        n = len(start)\n        if n == 0:\n            return 0\n\n        activities = []\n        for i in range(n):\n            activities.append((start[i], finish[i]))\n\n        activities.sort(key=lambda x: x[1])\n\n        count = 1\n        last_finish = activities[0][1]\n\n        for i in range(1, n):\n            if activities[i][0] > last_finish:\n                count += 1\n                last_finish = activities[i][1]\n\n        return count"
          ]
        ],
        "starter": "class Solution:\n    def activitySelection(self, start, finish):\n        raise NotImplementedError\n"
      },
      {
        "title": "Shop in Candy Store",
        "page": 2,
        "id": "greedy-4",
        "description": [
          "In a candy store, there are different types of candies available and prices[i] represent\nthe price of ith types of candies. You are now provided with an attractive offer. For\nevery candy you buy from the store, you can get up to k other different candies for\nfree. Find the minimum and maximum amount of money needed to buy all the\ncandies. Note: In both cases, you must take the maximum number of free candies\npossible during each purchase."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def minMaxCandy(self, prices, k):\n        prices.sort()\n\n        start = 0\n        mini = 0\n\n        while start <= end:\n            mini += prices[start]\n            start += 1\n            end -= k\n\n        maxi = 0\n        start = 0\n        end = len(prices) - 1\n        while start <= end:\n            maxi += prices[end]\n            end -= 1\n            start += k\n\n        return mini, maxi"
          ]
        ],
        "starter": "class Solution:\n    def minMaxCandy(self, prices, k):\n        raise NotImplementedError\n"
      },
      {
        "title": "Check if it is possible to survive on Island",
        "page": 3,
        "id": "greedy-5",
        "description": [
          "Geekina got stuck on an island. There is only one shop on this island and it is open on\nall days of the week except for Sunday. Consider following constraints:"
        ],
        "reference": [
          [
            "code",
            "    N – The maximum unit of food you can buy each day.\n    S – Number of days you are required to survive.\n    M – Unit of food required each day to survive."
          ],
          [
            "text",
            "Currently, itʼs Monday, and she needs to survive for the next S days. Find the\nminimum number of days on which you need to buy food from the shop so that she\ncan survive the next S days, or determine that it isnʼt possible to survive."
          ],
          [
            "code",
            "class Solution:\n    def minimumDays(self, S, N, M):\n        if N < M:\n            return -1\n\n        if S > 6 and (6 * N) < (7 * M):\n            return -1\n\n        sundays = S // 7\n        buying_days = S - sundays\n\n        food_required = S * M\n        food_that_can_bought = buying_days * N\n\n        if food_required > food_that_can_bought:\n            return -1\n\n        days = food_required // N\n        if food_required % N != 0:\n            days += 1\n\n        return days"
          ]
        ],
        "starter": "class Solution:\n    def minimumDays(self, S, N, M):\n        raise NotImplementedError\n"
      },
      {
        "title": "Reverse Words",
        "page": 3,
        "id": "greedy-6",
        "description": [
          "separated by dots(.).",
          "Note: The string may contain leading or trailing dots(.) or multiple dots(.) between\ntwo words. The returned string should only have a single dot(.) separating the words,\nand no extra dots should be included."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def reverseWords(self, s):\n        words = []\n        temp = \"\"\n\n        for ch in s:\n            if ch == \".\":\n                if temp:\n                    words.append(temp)\n                temp = \"\"\n            else:\n                temp += ch\n\n        if temp:            # ✅  last word check\n            words.append(temp)\n\n        return \".\".join(words[::-1])"
          ]
        ],
        "starter": "class Solution:\n    def reverseWords(self, s):\n        raise NotImplementedError\n"
      },
      {
        "title": "Chocolate Distribution Problem",
        "page": 4,
        "id": "greedy-7",
        "description": [
          "Given an array arr[] of positive integers, where each value represents the number of\nchocolates in a packet. Each packet can have a variable number of chocolates. There\nare m students, the task is to distribute chocolate packets among m students such\nthat -",
          "Each student gets exactly one packet.\nThe difference between maximum number of chocolates given to a student and\nminimum number of chocolates given to a student is minimum and return that\nminimum possible difference"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def findMinDiff(self, arr, m):\n        # Edge cases\n        n = len(arr)\n        if m == 0 or n == 0:\n            return 0\n        if m > n:\n            return -1\n\n        # Step 1: Sort the packets\n        arr.sort()\n\n        # Step 2: Sliding window of size m\n        min_diff = float('inf')\n        for i in range(n - m + 1):\n            diff = arr[i + m - 1] - arr[i]\n            min_diff = min(min_diff, diff)\n        return min_diff"
          ]
        ],
        "starter": "class Solution:\n    def findMinDiff(self, arr, m):\n        raise NotImplementedError\n"
      },
      {
        "title": "Minimum Cost of ropes",
        "page": 5,
        "id": "greedy-8",
        "description": [
          "Given an array, arr[] of rope lengths, connect all ropes into a single rope with the\nminimum total cost. The cost to connect two ropes is the sum of their lengths."
        ],
        "reference": [
          [
            "code",
            "import heapq\n\nclass Solution:\n    def minCost(self, arr):\n        # If only one or no rope, cost is 0\n        if len(arr) <= 1:\n            return 0\n\n        # Convert array into min-heap\n        heapq.heapify(arr)\n\n        total_cost = 0\n\n        # Keep combining two smallest ropes\n        while len(arr) > 1:\n            first = heapq.heappop(arr)\n            second = heapq.heappop(arr)\n\n            cost = first + second\n            total_cost += cost\n\n            heapq.heappush(arr, cost)\n\n        return total_cost"
          ]
        ],
        "starter": "class Solution:\n    def minCost(self, arr):\n        raise NotImplementedError\n"
      },
      {
        "title": "Huffman Encoding",
        "page": 5,
        "id": "greedy-9",
        "description": [
          "Given a string S of distinct character of size N and their corresponding frequency f[ ]\ni.e. character S[i] has f[i] frequency. Your task is to build the Huffman tree print all\nthe huffman codes in preorder traversal of the tree. Note: While merging if two nodes\nhave the same value, then the node which occurs at first will be taken on the left of\nBinary Tree and the other one to the right, otherwise Node with less value will be\ntaken on the left of the subtree and other one to the right."
        ],
        "reference": [
          [
            "code",
            "import heapq\n\nclass Node:\n    def __init__(self, freq, order, left=None, right=None):\n        self.freq = freq\n        self.order = order\n        self.left = left\n        self.right = right\n\n    # Comparator for heap\n    def __lt__(self, other):\n        if self.freq == other.freq:\n            return self.order < other.order\nclass Solution:\n    def huffmanCodes(self, S, f, N):\n        heap = []\n\n        # Step 1: Push all characters as leaf nodes\n        for i in range(N):\n            heapq.heappush(heap, Node(f[i], i))\n\n        # Step 2: Build Huffman Tree\n        while len(heap) > 1:\n            left = heapq.heappop(heap)\n            right = heapq.heappop(heap)\n\n            merged = Node(\n                left.freq + right.freq,\n                min(left.order, right.order),\n                left,\n                right\n            )\n\n            heapq.heappush(heap, merged)\n\n        # Step 3: Preorder traversal to get codes\n        ans = []\n\n        def preorder(node, code):\n            if not node.left and not node.right:\n                ans.append(code)\n                return\n            preorder(node.left, code + \"0\")\n            preorder(node.right, code + \"1\")\n\n        preorder(heap[0], \"\")\n        return ans"
          ]
        ],
        "starter": "class Node:\n    def __init__(self, freq, order, left=None, right=None):\n        raise NotImplementedError\n\n    def __lt__(self, other):\n        raise NotImplementedError\n\nclass Solution:\n    def huffmanCodes(self, S, f, N):\n        raise NotImplementedError\n"
      },
      {
        "title": "Fractional Knapsack",
        "page": 6,
        "id": "greedy-10",
        "description": [
          "Given two arrays, val[] and wt[] , representing the values and weights of items, and\nan integer capacity representing the maximum weight a knapsack can hold,\ndetermine the maximum total value that can be achieved by putting items in the\nknapsack. You are allowed to break items into fractions if necessary.",
          "Return the maximum value as a double, rounded to 6 decimal places."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def fractionalKnapsack(self, val, wt, capacity):\n\n        arr = []\n\n        for i in range(len(val)):\n            arr.append((val[i], wt[i]))\n\n        arr.sort(key= lambda x: x[0] / x[1], reverse=True)\n        for value, weight in arr:\n\n            if capacity == 0:\n                break\n\n            if weight < capacity:\n                total_value += value\n                capacity -= weight\n\n            else:\n                fraction = capacity / weight\n                total_value += (fraction * value)\n                capacity = 0\n\n        return total_value"
          ]
        ],
        "starter": "class Solution:\n    def fractionalKnapsack(self, val, wt, capacity):\n        raise NotImplementedError\n"
      },
      {
        "title": "Job Sequencing Problem",
        "page": 7,
        "id": "greedy-11",
        "description": [
          "You are given two arrays: deadline[], and profit[], which represent a set of jobs,\nwhere each job is associated with a deadline, and a profit. Each job takes 1 unit of\ntime to complete, and only one job can be scheduled at a time. You will earn the\nprofit associated with a job only if it is completed by its deadline.",
          "Your task is to find:",
          "The maximum number of jobs that can be completed within their deadlines.\nThe total maximum profit earned by completing those jobs."
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def JobScheduling(self, jobs, n):\n        # jobs[i] = (job_id, deadline, profit)\n\n        # Step 1: Sort jobs by profit (descending)\n        jobs.sort(key=lambda x: x[2], reverse=True)\n\n        # Step 2: Find maximum deadline\n        max_deadline = max(job[1] for job in jobs)\n\n        # Step 3: Create time slots\n        slots = [-1] * (max_deadline + 1)\n\n        count_jobs = 0\n        total_profit = 0\n\n        # Step 4: Schedule jobs\n        for job_id, deadline, profit in jobs:\n            for t in range(deadline, 0, -1):\n                if slots[t] == -1:\n                    slots[t] = job_id\n                    count_jobs += 1\n                    total_profit += profit\n                    break\n\n        return [count_jobs, total_profit]"
          ]
        ],
        "starter": "class Solution:\n    def JobScheduling(self, jobs, n):\n        raise NotImplementedError\n"
      },
      {
        "title": "Jump Game",
        "page": 8,
        "id": "greedy-12",
        "description": [
          "You are given an integer array nums. You are initially positioned at the array's first\nindex, and each element in the array represents your maximum jump length at that\nposition.",
          "Return true if you can reach the last index, or false otherwise.",
          "Input: nums = [2,3,1,1,4] Output: true"
        ],
        "reference": [
          [
            "code",
            "class Solution(object):\n    def canJump(self, nums):\n        max_reach = 0\n\n        for i in range(len(nums)):\n\n            if i > max_reach:\n                return False\n\n            max_reach = max(max_reach, i + nums[i])\n\n        return True\n# ---------------------------------------\nclass Solution(object):\n    def canJump(self, nums):\n        goal = len(nums) - 1\n\n        for i in range(len(nums) - 2, -1, -1):\n            if i + nums[i] >= goal:\n                goal = i\n\n        return goal == 0"
          ]
        ],
        "starter": "class Solution:\n    def canJump(self, nums):\n        raise NotImplementedError\n"
      },
      {
        "title": "Jump Game II",
        "page": 8,
        "id": "greedy-13",
        "description": [
          "You are given a 0-indexed array of integers nums of length n. You are initially\npositioned at index 0.",
          "Each element nums[i] represents the maximum length of a forward jump from index i.\nIn other words, if you are at index i, you can jump to any index (i + j) where:",
          "0 <= j <= nums[i] and i + j < n\nReturn the minimum number of jumps to reach index n - 1. The test cases are\ngenerated such that you can reach index n - 1.",
          "Input: nums = [2,3,1,1,4]\nOutput: 2\nExplanation: The minimum number of jumps to reach the last index is 2. Jump 1 step\nfrom index 0 to 1, then 3 steps to the last index."
        ],
        "reference": [
          [
            "code",
            "class Solution(object):\n    def jump(self, nums):\n        curr_end = 0\n        farthest = 0\n\n        for i in range(len(nums) - 1):\n\n            farthest = max(farthest, i + nums[i])\n\n            if i == curr_end:\n                jumps += 1\n                curr_end = farthest\n\n        return jumps"
          ]
        ],
        "starter": "class Solution:\n    def jump(self, nums):\n        raise NotImplementedError\n"
      },
      {
        "title": "Gas Station",
        "page": 9,
        "id": "greedy-14",
        "description": [
          "There are n gas stations along a circular route, where the amount of gas at the ith\nstation is gas[i].",
          "You have a car with an unlimited gas tank and it costs cost[i] of gas to travel from the\nith station to its next (i + 1)th station. You begin the journey with an empty tank at one\nof the gas stations.",
          "Given two integer arrays gas and cost, return the starting gas station's index if you\ncan travel around the circuit once in the clockwise direction, otherwise return -1. If\nthere exists a solution, it is guaranteed to be unique.",
          "Input: gas = [1,2,3,4,5], cost = [3,4,5,1,2] Output: 3"
        ],
        "reference": [
          [
            "code",
            "class Solution(object):\n    def canCompleteCircuit(self, gas, cost):\n\n        if sum(gas) < sum(cost):\n            return -1\n\n        start = 0\n        tank = 0\n\n        for i in range(len(gas)):\n\n            tank += gas[i] - cost[i]\n\n            if tank < 0:\n                start = i + 1\n                tank = 0\n\n        return start"
          ]
        ],
        "starter": "class Solution:\n    def canCompleteCircuit(self, gas, cost):\n        raise NotImplementedError\n"
      },
      {
        "title": "Task Scheduler",
        "page": 9,
        "id": "greedy-15",
        "description": [
          "You are given an array of CPU tasks, each labeled with a letter from A to Z, and a\nnumber n. Each CPU interval can be idle or allow the completion of one task. Tasks\ncan be completed in any order, but there's a constraint: there has to be a gap of at\nleast n intervals between two tasks with the same label.\nInput: tasks = [\"A\",\"A\",\"A\",\"B\",\"B\",\"B\"], n = 2\nOutput: 8\nExplanation: A possible sequence is: A -> B -> idle -> A -> B -> idle -> A -> B.",
          "After completing task A, you must wait two intervals before doing A again. The same\napplies to task B. In the 3rd interval, neither A nor B can be done, so you idle. By the\n4th interval, you can do A again as 2 intervals have passed."
        ],
        "reference": [
          [
            "code",
            "from collections import Counter\n\nclass Solution(object):\n    def leastInterval(self, tasks, n):\n\n        freq = Counter(tasks)\n\n        max_freq = max(freq.values())\n\n        max_count = sum(\n            1 for count in freq.values()\n            if count == max_freq\n        )\n\n        return max(\n            len(tasks),\n            (max_freq - 1) * (n + 1) + max_count\n        )"
          ]
        ],
        "starter": "class Solution:\n    def leastInterval(self, tasks, n):\n        raise NotImplementedError\n"
      },
      {
        "title": "Candy",
        "page": 10,
        "id": "greedy-16",
        "description": [
          "There are n children standing in a line. Each child is assigned a rating value given in\nthe integer array ratings.",
          "You are giving candies to these children subjected to the following requirements:",
          "Each child must have at least one candy.\nChildren with a higher rating get more candies than their neighbors.\nReturn the minimum number of candies you need to have to distribute the candies to\nthe children.",
          "Input: ratings = [1,0,2]\nOutput: 5\nExplanation: You can allocate to the first, second and third child with 2, 1, 2 candies\nrespectively."
        ],
        "reference": [
          [
            "code",
            "class Solution(object):\n    def candy(self, ratings):\n\n        n = len(ratings)\n\n        candies = [1] * n\n\n        # Left -> Right\n            if ratings[i] > ratings[i - 1]:\n                candies[i] = candies[i - 1] + 1\n\n        # Right -> Left\n        for i in range(n - 2, -1, -1):\n            if ratings[i] > ratings[i + 1]:\n                candies[i] = max(\n                    candies[i],\n                    candies[i + 1] + 1\n                )\n\n        return sum(candies)"
          ]
        ],
        "starter": "class Solution:\n    def candy(self, ratings):\n        raise NotImplementedError\n"
      },
      {
        "title": "Non-overlapping Intervals - Greedy",
        "page": 11,
        "id": "greedy-17",
        "description": [
          "Given an array of intervals intervals where intervals[i] = [starti, endi], return the\nminimum number of intervals you need to remove to make the rest of the intervals\nnon-overlapping.",
          "Note that intervals which only touch at a point are non-overlapping. For example, [1,\n2] and [2, 3] are non-overlapping.",
          "Input: intervals = [[1,2],[2,3],[3,4],[1,3]]\nOutput: 1\nExplanation: [1,3] can be removed and the rest of the intervals are non-overlapping."
        ],
        "reference": [
          [
            "code",
            "class Solution(object):\n    def eraseOverlapIntervals(self, intervals):\n        intervals.sort(key=lambda x: x[1])\n\n        keep = 1\n        prev_end = intervals[0][1]\n\n        for start, end in intervals[1:]:\n            if start >= prev_end:\n                keep += 1\n                prev_end = end\n\n        return len(intervals) - keep"
          ]
        ],
        "starter": "class Solution:\n    def eraseOverlapIntervals(self, intervals):\n        raise NotImplementedError\n"
      },
      {
        "title": "Minimum Number of Arrows to Burst Balloons",
        "page": 11,
        "id": "greedy-18",
        "description": [
          "There are some spherical balloons taped onto a flat wall that represents the XY-\nplane. The balloons are represented as a 2D integer array points where points[i] =\n[xstart, xend] denotes a balloon whose horizontal diameter stretches between xstart\nand xend. You do not know the exact y-coordinates of the balloons.",
          "Arrows can be shot up directly vertically (in the positive y-direction) from different\npoints along the x-axis. A balloon with xstart and xend is burst by an arrow shot at x if\nxstart <= x <= xend. There is no limit to the number of arrows that can be shot. A\nshot arrow keeps traveling up infinitely, bursting any balloons in its path.\nburst all balloons.",
          "Input: points = [[10,16],[2,8],[1,6],[7,12]]\nOutput: 2",
          "Explanation: The balloons can be burst by 2 arrows:",
          "Shoot an arrow at x = 6, bursting the balloons [2,8] and [1,6].\nShoot an arrow at x = 11, bursting the balloons [10,16] and [7,12]."
        ],
        "reference": [
          [
            "code",
            "class Solution(object):\n    def findMinArrowShots(self, points):\n\n        if not points:\n            return 0\n\n        points.sort(key=lambda x: x[1])\n\n        arrows = 1\n        arrow_pos = points[0][1]\n\n        for start, end in points[1:]:\n\n            if start > arrow_pos:\n                arrows += 1\n                arrow_pos = end\n\n        return arrows"
          ]
        ],
        "starter": "class Solution:\n    def findMinArrowShots(self, points):\n        raise NotImplementedError\n"
      },
      {
        "title": "Partition Labels",
        "page": 12,
        "id": "greedy-19",
        "description": [
          "You are given a string s. We want to partition the string into as many parts as\npossible so that each letter appears in at most one part. For example, the string\n\"ababcc\" can be partitioned into [\"abab\", \"cc\"], but partitions such as [\"aba\", \"bcc\"]\nor [\"ab\", \"ab\", \"cc\"] are invalid.",
          "Note that the partition is done so that after concatenating all the parts in order, the\nresultant string should be s.",
          "Return a list of integers representing the size of these parts.",
          "Input: s = \"ababcbacadefegdehijhklij\"\nOutput: [9,7,8]",
          "Explanation: The partition is \"ababcbaca\", \"defegde\", \"hijhklij\".\nThis is a partition so that each letter appears in at most one part.\nA partition like \"ababcbacadefegde\", \"hijhklij\" is incorrect, because it splits s into less\nparts."
        ],
        "reference": [
          [
            "code",
            "class Solution(object):\n    def partitionLabels(self, s):\n        last = {}\n        for i, ch in enumerate(s):\n            last[ch] = i\n\n        result = []\n\n        start = 0\n        end = 0\n\n        for i, ch in enumerate(s):\n            end = max(end, last[ch])\n\n            if i == end:\n                result.append(end - start + 1)\n                start = i + 1\n\n        return result"
          ]
        ],
        "starter": "class Solution:\n    def partitionLabels(self, s):\n        raise NotImplementedError\n"
      },
      {
        "title": "IPO",
        "page": 13,
        "id": "greedy-20",
        "description": [
          "Suppose LeetCode will start its IPO soon. In order to sell a good price of its shares to\nVenture Capital, LeetCode would like to work on some projects to increase its capital\nbefore the IPO. Since it has limited resources, it can only finish at most k distinct\nprojects before the IPO. Help LeetCode design the best way to maximize its total\ncapital after finishing at most k distinct projects.",
          "You are given n projects where the ith project has a pure profit profits[i] and a\nminimum capital of capital[i] is needed to start it.",
          "Initially, you have w capital. When you finish a project, you will obtain its pure profit\nand the profit will be added to your total capital.",
          "Pick a list of at most k distinct projects from given projects to maximize your final\ncapital, and return the final maximized capital.",
          "The answer is guaranteed to fit in a 32-bit signed integer.",
          "Input: k = 2, w = 0, profits = [1,2,3], capital = [0,1,1] Output: 4",
          "Explanation: Since your initial capital is 0, you can only start the project indexed 0.\nAfter finishing it you will obtain profit 1 and your capital becomes 1.\nWith capital 1, you can either start the project indexed 1 or the project indexed 2.\nSince you can choose at most 2 projects, you need to finish the project indexed 2 to\nget the maximum capital.\nTherefore, output the final maximized capital, which is 0 + 1 + 3 = 4."
        ],
        "reference": [
          [
            "code",
            "import heapq\n\nclass Solution(object):\n    def findMaximizedCapital(self, k, w, profits, capital):\n        projects = sorted(zip(capital, profits))\n\n        max_heap = []\n        i = 0\n        for _ in range(k):\n\n            while i < n and projects[i][0] <= w:\n                heapq.heappush(max_heap, -projects[i][1])\n                i += 1\n\n            if not max_heap:\n                break\n\n            w += -heapq.heappop(max_heap)\n\n        return w"
          ]
        ],
        "starter": "class Solution:\n    def findMaximizedCapital(self, k, w, profits, capital):\n        raise NotImplementedError\n"
      },
      {
        "title": "Course Schedule III",
        "page": 14,
        "id": "greedy-21",
        "description": [
          "There are n different online courses numbered from 1 to n. You are given an array\ncourses where courses[i] = [durationi, lastDayi] indicate that the ith course should be\ntaken continuously for durationi days and must be finished before or on lastDayi.",
          "You will start on the 1st day and you cannot take two or more courses simultaneously.\nReturn the maximum number of courses that you can take.",
          "Input: courses = [[100,200],[200,1300],[1000,1250],[2000,3200]]\nOutput: 3",
          "Explanation: There are totally 4 courses, but you can take 3 courses at most: \\",
          "First, take the 1st course, it costs 100 days so you will finish it on the 100th day,\nand ready to take the next course on the 101st day. \\\nSecond, take the 3rd course, it costs 1000 days so you will finish it on the 1100th\nday, and ready to take the next course on the 1101st day. \\\nThird, take the 2nd course, it costs 200 days so you will finish it on the 1300th\nday.\nThe 4th course cannot be taken now, since you will finish it on the 3300th day,\nwhich exceeds the closed date."
        ],
        "reference": [
          [
            "code",
            "import heapq\n\nclass Solution(object):\n    def scheduleCourse(self, courses):\n        courses.sort(key=lambda x: x[1])\n\n        max_heap = []\n        total_time = 0\n\n        for duration, deadline in courses:\n\n            total_time += duration\n            heapq.heappush(max_heap, -duration)\n\n            if total_time > deadline:\n                total_time -= longest\n\n        return len(max_heap)"
          ]
        ],
        "starter": "class Solution:\n    def scheduleCourse(self, courses):\n        raise NotImplementedError\n"
      },
      {
        "title": "Minimum Number of Refueling Stops",
        "page": 15,
        "id": "greedy-22",
        "description": [
          "A car travels from a starting position to a destination which is target miles east of the\nstarting position.",
          "There are gas stations along the way. The gas stations are represented as an array\nstations where stations[i] = [positioni, fueli] indicates that the ith gas station is\npositioni miles east of the starting position and has fueli liters of gas.",
          "The car starts with an infinite tank of gas, which initially has startFuel liters of fuel in\nit. It uses one liter of gas per one mile that it drives. When the car reaches a gas\nstation, it may stop and refuel, transferring all the gas from the station into the car.",
          "Return the minimum number of refueling stops the car must make in order to reach\nits destination. If it cannot reach the destination, return -1.",
          "Note that if the car reaches a gas station with 0 fuel left, the car can still refuel there.\nIf the car reaches the destination with 0 fuel left, it is still considered to have arrived.",
          "Input: target = 1, startFuel = 1, stations = []\nOutput: 0\nExplanation: We can reach the target without refueling."
        ],
        "reference": [
          [
            "code",
            "import heapq\n\nclass Solution(object):\n    def minRefuelStops(self, target, startFuel, stations):\n        max_heap = []\n\n        fuel = startFuel\n        i = 0\n        stops = 0\n        n = len(stations)\n\n        while fuel < target:\n\n            while i < n and stations[i][0] <= fuel:\n                heapq.heappush(max_heap, -stations[i][1])\n                i += 1\n\n            if not max_heap:\n                return -1\n\n            fuel += -heapq.heappop(max_heap)\n            stops += 1\n\n        return stops"
          ]
        ],
        "starter": "class Solution:\n    def minRefuelStops(self, target, startFuel, stations):\n        raise NotImplementedError\n"
      },
      {
        "title": "Furthest Building You Can Reach",
        "page": 15,
        "id": "greedy-23",
        "description": [
          "bricks, and some ladders.",
          "You start your journey from building 0 and move to the next building by possibly\nusing bricks or ladders.",
          "While moving from building i to building i+1 (0-indexed),",
          "If the current building's height is greater than or equal to the next building's\nheight, you do not need a ladder or bricks.\nIf the current building's height is less than the next building's height, you can\neither use one ladder or (h[i+1] - h[i]) bricks. Return the furthest building index\n(0-indexed) you can reach if you use the given ladders and bricks optimally.",
          "Input: heights = [4,2,7,6,9,14,12], bricks = 5, ladders = 1\nOutput: 4",
          "Explanation: Starting at building 0, you can follow these steps:",
          "Go to building 1 without using ladders nor bricks since 4 >= 2.\nGo to building 2 using 5 bricks. You must use either bricks or ladders because 2\n< 7.\nGo to building 3 without using ladders nor bricks since 7 >= 6.\nGo to building 4 using your only ladder. You must use either bricks or ladders\nbecause 6 < 9. It is impossible to go beyond building 4 because you do not have\nany more bricks or ladders."
        ],
        "reference": [
          [
            "code",
            "import heapq\n\nclass Solution(object):\n    def furthestBuilding(self, heights, bricks, ladders):\n        heap = []\n\n        for i in range(len(heights) - 1):\n\n            diff = heights[i + 1] - heights[i]\n\n            if diff <= 0:\n                continue\n\n            heapq.heappush(heap, diff)\n\n            if len(heap) > ladders:\n                bricks -= heapq.heappop(heap)\n\n            if bricks < 0:\n                return i\n\n        return len(heights) - 1"
          ]
        ],
        "starter": "class Solution:\n    def furthestBuilding(self, heights, bricks, ladders):\n        raise NotImplementedError\n"
      }
    ]
  },
  {
    "id": "tries",
    "title": "Tries",
    "source": "dsa-sources/13-tries.pdf",
    "problems": [
      {
        "title": "Implement a Trie",
        "page": 1,
        "id": "tries-1",
        "description": [],
        "reference": [
          [
            "code",
            "class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.isEnd = False\n\nclass Trie:\n\n    def __init__(self):\n        self.root = TrieNode()\n\n    # Insert a word\n    def insert(self, word: str) -> None:\n        node = self.root\n        for ch in word:\n            if ch not in node.children:\n                node.children[ch] = TrieNode()\n            node = node.children[ch]\n        node.isEnd = True\n\n    # Search a complete word\n    def search(self, word: str) -> bool:\n        node = self.root\n        for ch in word:\n            if ch not in node.children:\n                return False\n            node = node.children[ch]\n        return node.isEnd\n\n    # Check prefix\n    def startsWith(self, prefix: str) -> bool:\n        node = self.root\n        for ch in prefix:\n            if ch not in node.children:\n                return False\n            node = node.children[ch]\n        return True"
          ]
        ],
        "starter": "class TrieNode:\n    def __init__(self):\n        raise NotImplementedError\n\nclass Trie:\n    def __init__(self):\n        raise NotImplementedError\n\n    def insert(self, word: str):\n        raise NotImplementedError\n\n    def search(self, word: str):\n        raise NotImplementedError\n\n    def startsWith(self, prefix: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "Longest Common Prefix (LCP)",
        "page": 1,
        "id": "tries-2",
        "description": [
          "Given an array of strings, find the longest prefix that is common to all strings. If no\ncommon prefix exists, return an empty string \"\"."
        ],
        "reference": [
          [
            "code",
            "## Approach 1: Horizontal Scanning\nclass Solution:\n    def longestCommonPrefix(self, strs):\n        if not strs:\n            return \"\"\n\n        prefix = strs[0]\n            i = 0\n            while i < len(prefix) and i < len(s) and prefix[i] == s[i]:\n                i += 1\n            prefix = prefix[:i]\n            if not prefix:\n                return \"\"\n\n        return prefix\n\n# Approach 2: Using Trie\nclass TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.isEnd = False\n\nclass Trie:\n    def __init__(self):\n        self.root = TrieNode()\n\n    def insert(self, word):\n        node = self.root\n        for ch in word:\n            if ch not in node.children:\n                node.children[ch] = TrieNode()\n            node = node.children[ch]\n        node.isEnd = True\n\n    def longestCommonPrefix(self):\n        prefix = \"\"\n        node = self.root\n\n        while len(node.children) == 1 and not node.isEnd:\n            ch = next(iter(node.children))   # only child\n            prefix += ch\n            node = node.children[ch]\n\n        return prefix\n\nclass Solution:\n    def longestCommonPrefix(self, strs):\n        if not strs:\n            return \"\"\n\n        trie = Trie()\n        for word in strs:\n            trie.insert(word)\n\n        return trie.longestCommonPrefix()"
          ]
        ],
        "starter": "class Solution:\n    def longestCommonPrefix(self, strs):\n        raise NotImplementedError\n\nclass TrieNode:\n    def __init__(self):\n        raise NotImplementedError\n\nclass Trie:\n    def __init__(self):\n        raise NotImplementedError\n\n    def insert(self, word):\n        raise NotImplementedError\n\n    def longestCommonPrefix(self):\n        raise NotImplementedError\n"
      },
      {
        "title": "Implement a Phone Directory using Trie",
        "page": 2,
        "id": "tries-3",
        "description": [
          "A Phone Directory supports:",
          "Insert contacts\non a phone)"
        ],
        "reference": [
          [
            "code",
            "class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.isEnd = False\n\nclass Trie:\n    def __init__(self):\n        self.root = TrieNode()\n\n    # Insert a contact\n    def insert(self, word):\n        node = self.root\n        for ch in word:\n            if ch not in node.children:\n                node.children[ch] = TrieNode()\n            node = node.children[ch]\n        node.isEnd = True\n\n    # DFS to collect all words from a node\n    def dfs(self, node, prefix, result):\n        if node.isEnd:\n            result.append(prefix)\n\n        for ch in sorted(node.children.keys()):\n            self.dfs(node.children[ch], prefix + ch, result)\n\n    # Get suggestions for a prefix\n    def getSuggestions(self, prefix):\n        node = self.root\n        for ch in prefix:\n            if ch not in node.children:\n                return [\"0\"]\n            node = node.children[ch]\n\n        result = []\n        self.dfs(node, prefix, result)\n        return result if result else [\"0\"]\n\nclass Solution:\n    def displayContacts(self, n, contact, s):\n        trie = Trie()\n\n        # Remove duplicates and insert contacts\n        for name in set(contact):\n            trie.insert(name)\n\n        ans = []\n        prefix = \"\"\n\n        for ch in s:\n            prefix += ch\n            ans.append(trie.getSuggestions(prefix))\n\n        return ans"
          ]
        ],
        "starter": "class TrieNode:\n    def __init__(self):\n        raise NotImplementedError\n\nclass Trie:\n    def __init__(self):\n        raise NotImplementedError\n\n    def insert(self, word):\n        raise NotImplementedError\n\n    def dfs(self, node, prefix, result):\n        raise NotImplementedError\n\n    def getSuggestions(self, prefix):\n        raise NotImplementedError\n\nclass Solution:\n    def displayContacts(self, n, contact, s):\n        raise NotImplementedError\n"
      },
      {
        "title": "Implement a Dictionary using Trie",
        "page": 4,
        "id": "tries-4",
        "description": [
          "word, the program prints its meaning from the prebuilt dictionary.",
          "Input: str = \"map\"\nOutput: a diagrammatic representation of an area",
          "Input: str = \"language\"\nOutput: the method of human communication"
        ],
        "reference": [
          [
            "code",
            "class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.is_word = False\n        self.meaning = None\n\nclass DictionaryTrie:\n\n    def __init__(self):\n        self.root = TrieNode()\n\n    def insert(self, word, meaning):\n\n        node = self.root\n\n        for ch in word:\n            if ch not in node.children:\n                node.children[ch] = TrieNode()\n\n            node = node.children[ch]\n\n        node.is_word = True\n        node.meaning = meaning\n\n    def search(self, word):\n\n        node = self.root\n\n        for ch in word:\n            if ch not in node.children:\n                return \"Word not found\"\n\n            node = node.children[ch]\n\n        if node.is_word:\n            return node.meaning\n\n        return \"Word not found\""
          ]
        ],
        "starter": "class TrieNode:\n    def __init__(self):\n        raise NotImplementedError\n\nclass DictionaryTrie:\n    def __init__(self):\n        raise NotImplementedError\n\n    def insert(self, word, meaning):\n        raise NotImplementedError\n\n    def search(self, word):\n        raise NotImplementedError\n"
      },
      {
        "title": "Word Search II",
        "page": 5,
        "id": "tries-5",
        "description": [
          "Given an m x n board of characters and a list of strings words, return all words on the\nboard.\nEach word must be constructed from letters of sequentially adjacent cells, where\nadjacent cells are horizontally or vertically neighboring. The same letter cell may not\nbe used more than once in a word.\n[\"oath\",\"pea\",\"eat\",\"rain\"]\nOutput: [\"eat\",\"oath\"]"
        ],
        "reference": [
          [
            "code",
            "class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.word = None\n\nclass Solution(object):\n\n    def findWords(self, board, words):\n\n        root = TrieNode()\n\n        # Build Trie\n        for word in words:\n            node = root\n\n            for ch in word:\n                if ch not in node.children:\n                    node.children[ch] = TrieNode()\n\n                node = node.children[ch]\n\n            node.word = word\n\n        rows = len(board)\n        cols = len(board[0])\n\n        result = []\n\n        def dfs(r, c, node):\n\n            ch = board[r][c]\n\n            if ch not in node.children:\n                return\n\n            node = node.children[ch]\n\n            if node.word:\n                result.append(node.word)\n                node.word = None      # avoid duplicates\n\n            board[r][c] = \"#\"\n\n            directions = [\n                (1, 0),\n                (-1, 0),\n                (0, 1),\n                (0, -1)\n            ]\n\n            for dr, dc in directions:\n\n                nr = r + dr\n                if (\n                    0 <= nr < rows and\n                    0 <= nc < cols and\n                    board[nr][nc] != \"#\"\n                ):\n                    dfs(nr, nc, node)\n\n            board[r][c] = ch\n\n        for r in range(rows):\n            for c in range(cols):\n                dfs(r, c, root)\n\n        return result"
          ]
        ],
        "starter": "class TrieNode:\n    def __init__(self):\n        raise NotImplementedError\n\nclass Solution:\n    def findWords(self, board, words):\n        raise NotImplementedError\n"
      },
      {
        "title": "Search Suggestions System",
        "page": 7,
        "id": "tries-6",
        "description": [
          "You are given an array of strings products and a string searchWord.",
          "Design a system that suggests at most three product names from products after\neach character of searchWord is typed. Suggested products should have common\nprefix with searchWord. If there are more than three products with a common prefix\nreturn the three lexicographically minimums products.",
          "Return a list of lists of the suggested products after each character of searchWord is\ntyped.",
          "Input: products = [\"mobile\",\"mouse\",\"moneypot\",\"monitor\",\"mousepad\"], searchWord\n= \"mouse\"\nOutput: [[\"mobile\",\"moneypot\",\"monitor\"],[\"mobile\",\"moneypot\",\"monitor\"],\n[\"mouse\",\"mousepad\"],[\"mouse\",\"mousepad\"],[\"mouse\",\"mousepad\"]]",
          "Explanation: products sorted lexicographically =\n[\"mobile\",\"moneypot\",\"monitor\",\"mouse\",\"mousepad\"].\nAfter typing m and mo all products match and we show user\n[\"mobile\",\"moneypot\",\"monitor\"].\nAfter typing mou, mous and mouse the system suggests [\"mouse\",\"mousepad\"]."
        ],
        "reference": [
          [
            "code",
            "class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.suggestions = []\n\nclass Trie:\n    def __init__(self):\n        self.root = TrieNode()\n\n    def insert(self, word):\n        node = self.root\n\n        for ch in word:\n                node.children[ch] = TrieNode()\n\n            node = node.children[ch]\n\n            if len(node.suggestions) < 3:\n                node.suggestions.append(word)\n\nclass Solution:\n    def suggestedProducts(self, products, searchWord):\n        products.sort()\n\n        trie = Trie()\n\n        for product in products:\n            trie.insert(product)\n\n        ans = []\n        node = trie.root\n\n        for ch in searchWord:\n\n            if node and ch in node.children:\n                node = node.children[ch]\n                ans.append(node.suggestions)\n            else:\n                node = None\n                ans.append([])\n\n        return ans"
          ]
        ],
        "starter": "class TrieNode:\n    def __init__(self):\n        raise NotImplementedError\n\nclass Trie:\n    def __init__(self):\n        raise NotImplementedError\n\n    def insert(self, word):\n        raise NotImplementedError\n\nclass Solution:\n    def suggestedProducts(self, products, searchWord):\n        raise NotImplementedError\n"
      },
      {
        "title": "Replace Words",
        "page": 8,
        "id": "tries-7",
        "description": [
          "In English, we have a concept called root, which can be followed by some other word\nto form another longer word - let's call this word derivative. For example, when the\nroot \"help\" is followed by the word \"ful\", we can form a derivative \"helpful\".",
          "Given a dictionary consisting of many roots and a sentence consisting of words\nseparated by spaces, replace all the derivatives in the sentence with the root forming\nit. If a derivative can be replaced by more than one root, replace it with the root that\nhas the shortest length.",
          "Return the sentence after the replacement.",
          "Input: dictionary = [\"cat\",\"bat\",\"rat\"], sentence = \"the cattle was rattled by the\nbattery\"\nOutput: \"the cat was rat by the bat\""
        ],
        "reference": [
          [
            "code",
            "class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.is_word = False\n\nclass Trie:\n        self.root = TrieNode()\n\n    def insert(self, word):\n        node = self.root\n\n        for ch in word:\n            if ch not in node.children:\n                node.children[ch] = TrieNode()\n\n            node = node.children[ch]\n\n        node.is_word = True\n\n    def find_root(self, word):\n        node = self.root\n        prefix = []\n\n        for ch in word:\n\n            if ch not in node.children:\n                return word\n\n            node = node.children[ch]\n            prefix.append(ch)\n\n            if node.is_word:\n                return \"\".join(prefix)\n\n        return word\n\nclass Solution:\n    def replaceWords(self, dictionary, sentence):\n        trie = Trie()\n\n        for root in dictionary:\n            trie.insert(root)\n\n        words = sentence.split()\n\n        for i in range(len(words)):\n            words[i] = trie.find_root(words[i])\n\n        return \" \".join(words)"
          ]
        ],
        "starter": "class TrieNode:\n    def __init__(self):\n        raise NotImplementedError\n\nclass Trie:\n    def insert(self, word):\n        raise NotImplementedError\n\n    def find_root(self, word):\n        raise NotImplementedError\n\nclass Solution:\n    def replaceWords(self, dictionary, sentence):\n        raise NotImplementedError\n"
      },
      {
        "title": "Map Sum Pairs",
        "page": 9,
        "id": "tries-8",
        "description": [
          "Design a map that allows you to do the following:",
          "Maps a string key to a given value.\nReturns the sum of the values that have a key with a prefix equal to a given\nstring.",
          "Implement the MapSum class:",
          "MapSum() Initializes the MapSum object.\nalready existed, the original key-value pair will be overridden to the new one.\nint sum(string prefix) Returns the sum of all the pairs' value whose key starts\nwith the prefix.",
          "Input:\n[\"MapSum\", \"insert\", \"sum\", \"insert\", \"sum\"]\n[[], [\"apple\", 3], [\"ap\"], [\"app\", 2], [\"ap\"]]\nOutput:\n[null, null, 3, null, 5]"
        ],
        "reference": [
          [
            "code",
            "class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.sum = 0\n\nclass MapSum:\n\n    def __init__(self):\n        self.root = TrieNode()\n        self.values = {}\n\n    def insert(self, key: str, val: int) -> None:\n\n        old_val = self.values.get(key, 0)\n        delta = val - old_val\n\n        self.values[key] = val\n\n        node = self.root\n\n        for ch in key:\n\n            if ch not in node.children:\n                node.children[ch] = TrieNode()\n\n            node = node.children[ch]\n            node.sum += delta\n\n    def sum(self, prefix: str) -> int:\n\n        node = self.root\n\n        for ch in prefix:\n\n            if ch not in node.children:\n                return 0\n\n            node = node.children[ch]\n\n        return node.sum"
          ]
        ],
        "starter": "class TrieNode:\n    def __init__(self):\n        raise NotImplementedError\n\nclass MapSum:\n    def __init__(self):\n        raise NotImplementedError\n\n    def insert(self, key: str, val: int):\n        raise NotImplementedError\n\n    def sum(self, prefix: str):\n        raise NotImplementedError\n"
      },
      {
        "title": "Longest Word in Dictionary",
        "page": 10,
        "id": "tries-9",
        "description": [
          "word in words that can be built one character at a time by other words in words.",
          "If there is more than one possible answer, return the longest word with the smallest\nlexicographical order. If there is no answer, return the empty string.",
          "Note that the word should be built from left to right with each additional character\nbeing added to the end of a previous word.",
          "Input: words = [\"w\",\"wo\",\"wor\",\"worl\",\"world\"]\nOutput: \"world\"\nExplanation: The word \"world\" can be built one character at a time by \"w\", \"wo\",\n\"wor\", and \"worl\"."
        ],
        "reference": [
          [
            "code",
            "class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.is_word = False\n\nclass Trie:\n\n    def __init__(self):\n        self.root = TrieNode()\n\n    def insert(self, word):\n        node = self.root\n\n        for ch in word:\n            if ch not in node.children:\n                node.children[ch] = TrieNode()\n\n            node = node.children[ch]\n\n        node.is_word = True\n\n    def is_buildable(self, word):\n        node = self.root\n\n        for ch in word:\n            node = node.children[ch]\n\n            if not node.is_word:\n                return False\n\n        return True\n\nclass Solution:\n    def longestWord(self, words):\n        trie = Trie()\n\n        for word in words:\n            trie.insert(word)\n\n        ans = \"\"\n            if trie.is_buildable(word):\n\n                if len(word) > len(ans):\n                    ans = word\n\n                elif len(word) == len(ans) and word < ans:\n                    ans = word\n\n        return ans"
          ]
        ],
        "starter": "class TrieNode:\n    def __init__(self):\n        raise NotImplementedError\n\nclass Trie:\n    def __init__(self):\n        raise NotImplementedError\n\n    def insert(self, word):\n        raise NotImplementedError\n\n    def is_buildable(self, word):\n        raise NotImplementedError\n\nclass Solution:\n    def longestWord(self, words):\n        raise NotImplementedError\n"
      },
      {
        "title": "Implement Magic Dictionary",
        "page": 12,
        "id": "tries-10",
        "description": [
          "Design a data structure that is initialized with a list of different words. Provided a\nstring, you should determine if you can change exactly one character in this string to\nmatch any word in the data structure.",
          "Implement the MagicDictionary class:",
          "MagicDictionary() Initializes the object.\nvoid buildDict(String[] dictionary) Sets the data structure with an array of\ndistinct strings dictionary.\nbool search(String searchWord) Returns true if you can change exactly one\ncharacter in searchWord to match any string in the data structure, otherwise\nreturns false.",
          "Input\n[\"MagicDictionary\", \"buildDict\", \"search\", \"search\", \"search\", \"search\"]\n[[], [[\"hello\", \"leetcode\"]], [\"hello\"], [\"hhllo\"], [\"hell\"], [\"leetcoded\"]]\nOutput\n[null, null, false, true, false, false]"
        ],
        "reference": [
          [
            "code",
            "class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.is_word = False\n\nclass MagicDictionary:\n\n    def __init__(self):\n        self.root = TrieNode()\n\n    def buildDict(self, dictionary):\n\n        for word in dictionary:\n            node = self.root\n\n            for ch in word:\n\n                if ch not in node.children:\n                    node.children[ch] = TrieNode()\n\n                node = node.children[ch]\n            node.is_word = True\n\n    def search(self, searchWord):\n\n        def dfs(node, i, modified):\n\n            if i == len(searchWord):\n                return node.is_word and modified\n\n            ch = searchWord[i]\n\n            # use same character\n            if ch in node.children:\n                if dfs(node.children[ch], i + 1, modified):\n                    return True\n\n            # use modification\n            if not modified:\n\n                for nxt, child in node.children.items():\n\n                    if nxt != ch:\n                        if dfs(child, i + 1, True):\n                            return True\n\n            return False\n\n        return dfs(self.root, 0, False)"
          ]
        ],
        "starter": "class TrieNode:\n    def __init__(self):\n        raise NotImplementedError\n\nclass MagicDictionary:\n    def __init__(self):\n        raise NotImplementedError\n\n    def buildDict(self, dictionary):\n        raise NotImplementedError\n\n    def search(self, searchWord):\n        raise NotImplementedError\n"
      },
      {
        "title": "Maximum XOR of Two Numbers in an Array",
        "page": 13,
        "id": "tries-11",
        "description": [
          "Given an integer array nums, return the maximum result of nums[i] XOR nums[j],\nwhere 0 <= i <= j < n.",
          "Input: nums = [3,10,5,25,2,8]\nOutput: 28\nExplanation: The maximum result is 5 XOR 25 = 28."
        ],
        "reference": [
          [
            "code",
            "class TrieNode:\n    def __init__(self):\n        self.children = {}\n\nclass Solution:\n    def findMaximumXOR(self, nums):\n\n        root = TrieNode()\n\n        def insert(num):\n\n            node = root\n\n            for i in range(31, -1, -1):\n\n                bit = (num >> i) & 1\n                    node.children[bit] = TrieNode()\n\n                node = node.children[bit]\n\n        def max_xor(num):\n\n            node = root\n            xor_val = 0\n\n            for i in range(31, -1, -1):\n\n                bit = (num >> i) & 1\n                opposite = 1 - bit\n\n                if opposite in node.children:\n\n                    xor_val |= (1 << i)\n                    node = node.children[opposite]\n\n                else:\n                    node = node.children[bit]\n\n            return xor_val\n\n        for num in nums:\n            insert(num)\n\n        ans = 0\n\n        for num in nums:\n            ans = max(ans, max_xor(num))\n\n        return ans"
          ]
        ],
        "starter": "class TrieNode:\n    def __init__(self):\n        raise NotImplementedError\n\nclass Solution:\n    def findMaximumXOR(self, nums):\n        raise NotImplementedError\n"
      },
      {
        "title": "Palindrome Pairs",
        "page": 14,
        "id": "tries-12",
        "description": [
          "You are given a 0-indexed array of unique strings words.",
          "A palindrome pair is a pair of integers (i, j) such that:",
          "0 <= i, j < words.length,\ni != j, and\nwords[i] + words[j] (the concatenation of the two strings) is a palindrome.\nReturn an array of all the palindrome pairs of words.",
          "You must write an algorithm with O(sum of words[i].length) runtime complexity.",
          "Input: words = [\"abcd\",\"dcba\",\"lls\",\"s\",\"sssll\"]\nOutput: [[0,1],[1,0],[3,2],[2,4]]\nExplanation: The palindromes are [\"abcddcba\",\"dcbaabcd\",\"slls\",\"llssssll\"]"
        ],
        "reference": [
          [
            "code",
            "class Solution:\n    def palindromePairs(self, words):\n\n        word_to_index = {\n            for i, word in enumerate(words)\n        }\n\n        ans = []\n\n        def is_palindrome(s):\n            return s == s[::-1]\n\n        for i, word in enumerate(words):\n\n            for j in range(len(word) + 1):\n\n                left = word[:j]\n                right = word[j:]\n\n                # Case 1\n                if is_palindrome(left):\n\n                    rev = right[::-1]\n\n                    if (\n                        rev in word_to_index and\n                        word_to_index[rev] != i\n                    ):\n                        ans.append([word_to_index[rev], i])\n\n                # Case 2\n                if (\n                    j != len(word) and\n                    is_palindrome(right)\n                ):\n\n                    rev = left[::-1]\n\n                    if (\n                        rev in word_to_index and\n                        word_to_index[rev] != i\n                    ):\n                        ans.append([i, word_to_index[rev]])\n\n        return ans"
          ]
        ],
        "starter": "class Solution:\n    def palindromePairs(self, words):\n        raise NotImplementedError\n"
      }
    ]
  }
];
