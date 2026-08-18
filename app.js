// =============================================
// DSA Companion — Main Application Logic
// =============================================

document.addEventListener('DOMContentLoaded', () => {

// =============================================
// 1. DATA — DSA FUNDAMENTALS
// =============================================
const fundamentalsData = [
    {
        id: 'arrays',
        title: 'Arrays',
        icon: 'fa-solid fa-table-cells',
        description: 'The most fundamental data structure — a collection of elements stored in contiguous memory.',
        analogy: 'Think of an array like a row of lockers in school. Each locker has a number (index) starting from 0. You can directly go to locker #5 without opening lockers #1-4.',
        keyConcepts: ['Index-based access', 'O(1) read by index', 'Fixed vs Dynamic size', 'Iteration', 'In-place operations'],
        sections: [
            {
                title: '🤔 What is an Array?',
                content: 'An array is a collection of items stored at contiguous (side-by-side) memory locations. Each item can be accessed using its index number. Arrays are the most basic and widely used data structure in programming.'
            },
            {
                title: '📦 Real Life Example',
                content: 'Imagine a train with numbered seats. Seat 0, Seat 1, Seat 2... You can directly find seat #5 without checking every seat before it. That\'s how arrays work — direct access by index!'
            },
            {
                title: '⚡ Common Operations',
                content: '<ul><li><strong>Access an element:</strong> arr[i] → O(1) — super fast!</li><li><strong>Search for an element:</strong> Go through each one → O(n)</li><li><strong>Insert at end:</strong> O(1) if space exists</li><li><strong>Insert at beginning/middle:</strong> O(n) — everything shifts!</li><li><strong>Delete:</strong> O(n) — elements shift to fill gap</li></ul>'
            },
            {
                title: '💡 When to Use Arrays?',
                content: 'Use arrays when you need to store a list of items and access them by position. They\'re perfect when you know the size in advance and need fast access by index. Most DSA problems start with arrays!'
            }
        ]
    },
    {
        id: 'strings',
        title: 'Strings',
        icon: 'fa-solid fa-font',
        description: 'A sequence of characters — essentially an array of characters with special operations.',
        analogy: 'A string is like a necklace of letter beads. Each bead is a character, and they\'re all connected in a specific order. You can look at any bead by its position.',
        keyConcepts: ['Immutable in most languages', 'Character array underneath', 'Substring operations', 'String comparison', 'ASCII values'],
        sections: [
            {
                title: '🤔 What is a String?',
                content: 'A string is simply a sequence of characters. Under the hood, it\'s stored like an array of characters. "Hello" is stored as [\'H\', \'e\', \'l\', \'l\', \'o\'].'
            },
            {
                title: '📦 Real Life Example',
                content: 'Think of a string like words on a Scrabble board. Each tile is one character, placed one after another. You can read any letter by its position.'
            },
            {
                title: '⚡ Common Operations',
                content: '<ul><li><strong>Length:</strong> How many characters → O(1)</li><li><strong>Access character:</strong> str[i] → O(1)</li><li><strong>Concatenation:</strong> Join two strings → O(n+m)</li><li><strong>Substring:</strong> Extract a part → O(k)</li><li><strong>Reverse:</strong> Flip the string → O(n)</li></ul>'
            },
            {
                title: '💡 Key Tricks for Problems',
                content: 'Many string problems use: frequency counting (HashMap), two pointers, or sliding window. Always think — can I convert this to a character array problem?'
            }
        ]
    },
    {
        id: 'linked-list',
        title: 'Linked Lists',
        icon: 'fa-solid fa-link',
        description: 'A chain of nodes where each node points to the next one. No contiguous memory needed!',
        analogy: 'Imagine a treasure hunt where each clue tells you where the next clue is. You can\'t jump to clue #5 directly — you must follow the chain from clue #1.',
        keyConcepts: ['Node with data + pointer', 'Head and Tail', 'Singly vs Doubly', 'No random access', 'Dynamic size'],
        sections: [
            {
                title: '🤔 What is a Linked List?',
                content: 'A linked list is a chain of nodes. Each node contains two things: the data, and a pointer (reference) to the next node. Unlike arrays, linked list elements are NOT stored next to each other in memory.'
            },
            {
                title: '📦 Real Life Example',
                content: 'Think of a conga line at a party. Each person (node) holds onto the shoulders of the person in front (pointer). To find the 5th person, you start at the front and count along the line.'
            },
            {
                title: '⚡ Common Operations',
                content: '<ul><li><strong>Access by index:</strong> O(n) — must traverse from head</li><li><strong>Insert at beginning:</strong> O(1) — just update head pointer</li><li><strong>Insert at end:</strong> O(n) or O(1) with tail pointer</li><li><strong>Delete a node:</strong> O(n) to find, O(1) to remove</li><li><strong>Search:</strong> O(n) — traverse the chain</li></ul>'
            },
            {
                title: '💡 When to Use Linked Lists?',
                content: 'Use linked lists when you need frequent insertions/deletions at the beginning, when you don\'t know the size in advance, or when you don\'t need random access. Common in interview problems!'
            }
        ]
    },
    {
        id: 'stack-queue',
        title: 'Stacks & Queues',
        icon: 'fa-solid fa-layer-group',
        description: 'Restricted data structures — Stack follows LIFO, Queue follows FIFO.',
        analogy: 'Stack = a pile of plates (last plate placed is first removed). Queue = a line at a movie theater (first person in line gets served first).',
        keyConcepts: ['LIFO (Stack)', 'FIFO (Queue)', 'Push/Pop', 'Enqueue/Dequeue', 'Peek operation'],
        sections: [
            {
                title: '🤔 What are Stacks & Queues?',
                content: '<strong>Stack:</strong> Last In, First Out (LIFO). Think of stacking plates — you always take from the top.<br><br><strong>Queue:</strong> First In, First Out (FIFO). Think of standing in a line — first person in the line gets served first.'
            },
            {
                title: '📦 Real Life Examples',
                content: '<strong>Stack:</strong> Browser back button (last page visited is first to go back to), Undo in a text editor.<br><br><strong>Queue:</strong> Print queue (first document sent prints first), customer service line.'
            },
            {
                title: '⚡ Operations (Both O(1))',
                content: '<ul><li><strong>Stack Push:</strong> Add item to top</li><li><strong>Stack Pop:</strong> Remove item from top</li><li><strong>Stack Peek:</strong> Look at top item without removing</li><li><strong>Queue Enqueue:</strong> Add item to back</li><li><strong>Queue Dequeue:</strong> Remove item from front</li></ul>'
            },
            {
                title: '💡 When to Use Them?',
                content: '<strong>Stack:</strong> Matching parentheses, undo operations, DFS traversal, expression evaluation.<br><br><strong>Queue:</strong> BFS traversal, task scheduling, buffering.'
            }
        ]
    },
    {
        id: 'hash-map',
        title: 'Hash Maps',
        icon: 'fa-solid fa-hashtag',
        description: 'Key-value pairs with O(1) average lookup — the most useful data structure for interviews!',
        analogy: 'A hash map is like a phone book. You look up a name (key) and instantly get their phone number (value). You don\'t need to go through every page!',
        keyConcepts: ['Key-Value pairs', 'O(1) average lookup', 'Hash function', 'Collision handling', 'Frequency counting'],
        sections: [
            {
                title: '🤔 What is a Hash Map?',
                content: 'A hash map (also called dictionary or hash table) stores data as key-value pairs. Given a key, it can find the value in O(1) average time. This makes it incredibly powerful for solving problems quickly!'
            },
            {
                title: '📦 Real Life Example',
                content: 'Think of a dictionary book. You want to find the meaning of "apple". You don\'t read every word from A to Z. You jump directly to "A" section and find it fast. That\'s hashing!'
            },
            {
                title: '⚡ Common Operations',
                content: '<ul><li><strong>Put(key, value):</strong> Add a pair → O(1) average</li><li><strong>Get(key):</strong> Find value by key → O(1) average</li><li><strong>Contains(key):</strong> Check if key exists → O(1) average</li><li><strong>Delete(key):</strong> Remove a pair → O(1) average</li></ul>'
            },
            {
                title: '💡 Most Common Interview Uses',
                content: '1. <strong>Two Sum:</strong> Store complements in a map<br>2. <strong>Frequency counting:</strong> Count occurrences of each element<br>3. <strong>Grouping:</strong> Group items by a property<br>4. <strong>Caching:</strong> Store computed results to avoid recalculation'
            }
        ]
    },
    {
        id: 'trees',
        title: 'Trees',
        icon: 'fa-solid fa-sitemap',
        description: 'A hierarchical data structure with a root node and children — used everywhere in CS!',
        analogy: 'A tree is like a family tree. There\'s one ancestor at the top (root), who has children, who have their own children. Each person (node) can have at most 2 children (in binary trees).',
        keyConcepts: ['Root, Nodes, Leaves', 'Binary Tree', 'BST (Binary Search Tree)', 'Tree Traversals', 'Height & Depth'],
        sections: [
            {
                title: '🤔 What is a Tree?',
                content: 'A tree is a hierarchical data structure made of nodes. The topmost node is called the root. Each node can have child nodes. A binary tree is a tree where each node has at most 2 children (left and right).'
            },
            {
                title: '📦 Real Life Example',
                content: 'File system on your computer! C:\\ is the root folder. Inside it you have Documents, Downloads, etc. Each folder can contain sub-folders and files. That\'s a tree structure!'
            },
            {
                title: '⚡ Tree Traversals (Super Important!)',
                content: '<ul><li><strong>Inorder (Left → Root → Right):</strong> Gives sorted order in BST</li><li><strong>Preorder (Root → Left → Right):</strong> Used to copy trees</li><li><strong>Postorder (Left → Right → Root):</strong> Used to delete trees</li><li><strong>Level Order (BFS):</strong> Go level by level using a queue</li></ul>'
            },
            {
                title: '💡 Key Insight for Problems',
                content: 'Most tree problems can be solved with recursion! Think: "If I solve the left subtree and the right subtree, can I combine them to solve the whole tree?" This is the recursive pattern.'
            }
        ]
    },
    {
        id: 'graphs',
        title: 'Graphs',
        icon: 'fa-solid fa-diagram-project',
        description: 'Nodes connected by edges — models relationships like social networks, maps, and more.',
        analogy: 'Think of a city map. Cities are nodes, roads are edges. Some roads are one-way (directed), some are two-way (undirected). You want to find the shortest path from city A to city B.',
        keyConcepts: ['Nodes/Vertices & Edges', 'Directed vs Undirected', 'BFS & DFS', 'Adjacency List', 'Connected Components'],
        sections: [
            {
                title: '🤔 What is a Graph?',
                content: 'A graph is a collection of nodes (vertices) connected by edges. Unlike trees, graphs can have cycles (you can go in circles), and any node can connect to any other node.'
            },
            {
                title: '📦 Real Life Example',
                content: 'Social media! Each person is a node. If two people are friends, there\'s an edge between them. Instagram follow is a directed edge (one-way), Facebook friendship is undirected (two-way).'
            },
            {
                title: '⚡ How to Traverse Graphs',
                content: '<ul><li><strong>BFS (Breadth-First Search):</strong> Explore level by level using a queue. Good for shortest path in unweighted graphs.</li><li><strong>DFS (Depth-First Search):</strong> Go as deep as possible, then backtrack. Uses stack/recursion. Good for finding paths and cycles.</li></ul>'
            },
            {
                title: '💡 Beginner Tips',
                content: 'Start by understanding how to represent a graph (adjacency list is most common). Then practice BFS and DFS. These two traversals solve 80% of graph problems in interviews!'
            }
        ]
    },
    {
        id: 'sorting-searching',
        title: 'Sorting & Searching',
        icon: 'fa-solid fa-arrow-up-short-wide',
        description: 'Fundamental algorithms to organize data and find elements efficiently.',
        analogy: 'Sorting is like arranging books on a shelf alphabetically. Searching is like using a dictionary — you can find words fast because they\'re already sorted!',
        keyConcepts: ['Bubble Sort', 'Merge Sort', 'Quick Sort', 'Binary Search', 'Time Complexity comparison'],
        sections: [
            {
                title: '🤔 Why Do Sorting & Searching Matter?',
                content: 'Sorting makes data organized so we can search faster. An unsorted array needs O(n) to find something. A sorted array needs only O(log n) with binary search — that\'s 1000x faster for large data!'
            },
            {
                title: '📊 Sorting Algorithms Comparison',
                content: '<ul><li><strong>Bubble Sort:</strong> Simple but slow — O(n²). Compares adjacent elements and swaps.</li><li><strong>Merge Sort:</strong> Divide & conquer — O(n log n). Splits array, sorts halves, merges.</li><li><strong>Quick Sort:</strong> Fast on average — O(n log n). Picks a pivot and partitions.</li></ul>'
            },
            {
                title: '🔍 Binary Search (Most Important!)',
                content: 'Binary search works on sorted arrays. It cuts the search space in half each step:<br>1. Look at the middle element<br>2. If it\'s the target, done!<br>3. If target is smaller, search left half<br>4. If target is larger, search right half<br>This gives O(log n) — searching 1 billion items takes only 30 steps!'
            },
            {
                title: '💡 Key Takeaway',
                content: 'Always ask: "Is the array sorted?" If yes, think Binary Search. If not, consider sorting first. Sorting + binary search = O(n log n) which is often better than O(n²) brute force.'
            }
        ]
    }
];

// =============================================
// 2. DATA — PROBLEM BANK (30+ Problems)
// =============================================
const problemsData = [
    // ===== ARRAYS =====
    {
        id: 1, title: 'Two Sum', platform: 'leetcode', difficulty: 'easy', topic: 'arrays',
        tags: ['Hash Map', 'Arrays'],
        leetcodeNum: 1,
        description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution.',
        thinking: [
            'First, I need to find TWO numbers that add up to the target. So for each number, I need to find its "complement" (target - current number).',
            'The brute force way: check every pair of numbers. That\'s two nested loops = O(n²). Can we do better?',
            'Key insight: If I\'m looking at number 3 and target is 10, I need 7. Instead of searching the whole array for 7, what if I stored numbers I\'ve already seen?',
            'Use a HashMap! Store each number and its index. For each new number, check if its complement exists in the map.'
        ],
        approach: 'Create an empty HashMap. For each number in the array, calculate complement = target - current number. If complement exists in the map, return both indices. Otherwise, add current number and its index to the map.',
        code: {
            python: `def twoSum(nums, target):
    seen = {}  # HashMap to store number -> index
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
            java: `public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int complement = target - nums[i];
        if (seen.containsKey(complement)) {
            return new int[]{seen.get(complement), i};
        }
        seen.put(nums[i], i);
    }
    return new int[]{};
}`,
            cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < nums.size(); i++) {
        int complement = target - nums[i];
        if (seen.count(complement)) {
            return {seen[complement], i};
        }
        seen[nums[i]] = i;
    }
    return {};
}`,
            javascript: `function twoSum(nums, target) {
    const seen = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (seen.has(complement)) {
            return [seen.get(complement), i];
        }
        seen.set(nums[i], i);
    }
    return [];
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)'
    },
    {
        id: 2, title: 'Best Time to Buy and Sell Stock', platform: 'leetcode', difficulty: 'easy', topic: 'arrays',
        tags: ['Greedy', 'Arrays'],
        leetcodeNum: 121,
        description: 'You are given an array prices where prices[i] is the price of a given stock on the ith day. You want to maximize profit by choosing a single day to buy and a single day to sell (sell must be after buy). Return the maximum profit.',
        thinking: [
            'I need to buy low and sell high. But I must buy BEFORE I sell.',
            'Brute force: try every pair (buy on day i, sell on day j where j > i). That\'s O(n²).',
            'Key insight: As I scan left to right, I track the MINIMUM price seen so far. At each day, the best profit = today\'s price - minimum so far.',
            'Just one pass through the array! Keep track of min price and max profit.'
        ],
        approach: 'Initialize minPrice as infinity and maxProfit as 0. Loop through each price: update minPrice if current price is lower, then update maxProfit if (current price - minPrice) is higher than current maxProfit.',
        code: {
            python: `def maxProfit(prices):
    min_price = float('inf')
    max_profit = 0
    for price in prices:
        min_price = min(min_price, price)
        max_profit = max(max_profit, price - min_price)
    return max_profit`,
            java: `public int maxProfit(int[] prices) {
    int minPrice = Integer.MAX_VALUE;
    int maxProfit = 0;
    for (int price : prices) {
        minPrice = Math.min(minPrice, price);
        maxProfit = Math.max(maxProfit, price - minPrice);
    }
    return maxProfit;
}`,
            cpp: `int maxProfit(vector<int>& prices) {
    int minPrice = INT_MAX, maxProfit = 0;
    for (int price : prices) {
        minPrice = min(minPrice, price);
        maxProfit = max(maxProfit, price - minPrice);
    }
    return maxProfit;
}`,
            javascript: `function maxProfit(prices) {
    let minPrice = Infinity;
    let maxProfit = 0;
    for (const price of prices) {
        minPrice = Math.min(minPrice, price);
        maxProfit = Math.max(maxProfit, price - minPrice);
    }
    return maxProfit;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
    },
    {
        id: 3, title: 'Contains Duplicate', platform: 'leetcode', difficulty: 'easy', topic: 'arrays',
        tags: ['Hash Set', 'Arrays'],
        leetcodeNum: 217,
        description: 'Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.',
        thinking: [
            'I need to check if any number appears more than once.',
            'Brute force: compare every element with every other element → O(n²). Too slow!',
            'Better idea: Use a Set! A Set stores unique values. If I try to add a number that\'s already in the Set, I found a duplicate!',
            'Just one pass through the array with a HashSet.'
        ],
        approach: 'Create an empty HashSet. For each number, check if it\'s already in the set. If yes, return true (duplicate found). If no, add it to the set. If we finish the loop, return false.',
        code: {
            python: `def containsDuplicate(nums):
    seen = set()
    for num in nums:
        if num in seen:
            return True
        seen.add(num)
    return False`,
            java: `public boolean containsDuplicate(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int num : nums) {
        if (seen.contains(num)) return true;
        seen.add(num);
    }
    return false;
}`,
            cpp: `bool containsDuplicate(vector<int>& nums) {
    unordered_set<int> seen;
    for (int num : nums) {
        if (seen.count(num)) return true;
        seen.insert(num);
    }
    return false;
}`,
            javascript: `function containsDuplicate(nums) {
    const seen = new Set();
    for (const num of nums) {
        if (seen.has(num)) return true;
        seen.add(num);
    }
    return false;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)'
    },
    {
        id: 4, title: 'Maximum Subarray', platform: 'leetcode', difficulty: 'medium', topic: 'arrays',
        tags: ['Kadane\'s Algorithm', 'Dynamic Programming'],
        leetcodeNum: 53,
        description: 'Given an integer array nums, find the subarray with the largest sum, and return its sum. A subarray is a contiguous part of an array.',
        thinking: [
            'I need to find a contiguous section of the array that has the maximum sum.',
            'Brute force: try every possible subarray (start index, end index) and calculate sum → O(n³) or O(n²). Way too slow!',
            'Key insight (Kadane\'s Algorithm): At each position, I have two choices: either start a NEW subarray from here, or EXTEND the previous subarray.',
            'If extending the previous subarray makes the sum smaller than just starting fresh, then start fresh! Track the maximum sum seen so far.'
        ],
        approach: 'Initialize currentSum = nums[0] and maxSum = nums[0]. For each element starting from index 1: currentSum = max(nums[i], currentSum + nums[i]). Then update maxSum = max(maxSum, currentSum).',
        code: {
            python: `def maxSubArray(nums):
    current_sum = nums[0]
    max_sum = nums[0]
    for i in range(1, len(nums)):
        # Either start new subarray or extend
        current_sum = max(nums[i], current_sum + nums[i])
        max_sum = max(max_sum, current_sum)
    return max_sum`,
            java: `public int maxSubArray(int[] nums) {
    int currentSum = nums[0];
    int maxSum = nums[0];
    for (int i = 1; i < nums.length; i++) {
        currentSum = Math.max(nums[i], currentSum + nums[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    return maxSum;
}`,
            cpp: `int maxSubArray(vector<int>& nums) {
    int currentSum = nums[0], maxSum = nums[0];
    for (int i = 1; i < nums.size(); i++) {
        currentSum = max(nums[i], currentSum + nums[i]);
        maxSum = max(maxSum, currentSum);
    }
    return maxSum;
}`,
            javascript: `function maxSubArray(nums) {
    let currentSum = nums[0];
    let maxSum = nums[0];
    for (let i = 1; i < nums.length; i++) {
        currentSum = Math.max(nums[i], currentSum + nums[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    return maxSum;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
    },
    {
        id: 5, title: 'Move Zeroes', platform: 'leetcode', difficulty: 'easy', topic: 'arrays',
        tags: ['Two Pointers', 'Arrays'],
        leetcodeNum: 283,
        description: 'Given an integer array nums, move all 0\'s to the end of it while maintaining the relative order of the non-zero elements. Do this in-place.',
        thinking: [
            'I need to push all zeros to the end, but keep the order of non-zero numbers the same.',
            'I can\'t create a new array (in-place). So I need to use pointers.',
            'Key idea: Use a "write pointer" that tracks where the next non-zero element should go. Every time I find a non-zero, write it at the pointer position.',
            'After placing all non-zero elements, fill the rest with zeros.'
        ],
        approach: 'Use a pointer writePos = 0. Loop through the array: when you find a non-zero element, place it at writePos and increment writePos. After the loop, fill all remaining positions with 0.',
        code: {
            python: `def moveZeroes(nums):
    write_pos = 0
    # Move all non-zero elements forward
    for num in nums:
        if num != 0:
            nums[write_pos] = num
            write_pos += 1
    # Fill remaining with zeros
    while write_pos < len(nums):
        nums[write_pos] = 0
        write_pos += 1`,
            java: `public void moveZeroes(int[] nums) {
    int writePos = 0;
    for (int num : nums) {
        if (num != 0) {
            nums[writePos++] = num;
        }
    }
    while (writePos < nums.length) {
        nums[writePos++] = 0;
    }
}`,
            cpp: `void moveZeroes(vector<int>& nums) {
    int writePos = 0;
    for (int num : nums) {
        if (num != 0) nums[writePos++] = num;
    }
    while (writePos < nums.size()) {
        nums[writePos++] = 0;
    }
}`,
            javascript: `function moveZeroes(nums) {
    let writePos = 0;
    for (const num of nums) {
        if (num !== 0) nums[writePos++] = num;
    }
    while (writePos < nums.length) {
        nums[writePos++] = 0;
    }
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
    },
    {
        id: 6, title: 'Concatenation of Array', platform: 'leetcode', difficulty: 'easy', topic: 'arrays',
        tags: ['Arrays', 'Simulation'],
        leetcodeNum: 1929,
        description: 'Given an integer array nums of length n, create an array ans of length 2n where ans[i] == nums[i] and ans[i + n] == nums[i] for 0 <= i < n. Basically, append the array to itself.',
        thinking: [
            'I just need to create a new array that is the original array repeated twice.',
            'Simple: create a new array of size 2n, copy elements, then copy again.',
            'In most languages, there are built-in ways to concatenate arrays.'
        ],
        approach: 'Create a result array of size 2n. Copy nums into the first half, then copy nums again into the second half. Or use language-specific concatenation.',
        code: {
            python: `def getConcatenation(nums):
    return nums + nums  # Python makes it easy!`,
            java: `public int[] getConcatenation(int[] nums) {
    int n = nums.length;
    int[] ans = new int[2 * n];
    for (int i = 0; i < n; i++) {
        ans[i] = nums[i];
        ans[i + n] = nums[i];
    }
    return ans;
}`,
            cpp: `vector<int> getConcatenation(vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(2 * n);
    for (int i = 0; i < n; i++) {
        ans[i] = nums[i];
        ans[i + n] = nums[i];
    }
    return ans;
}`,
            javascript: `function getConcatenation(nums) {
    return [...nums, ...nums];
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)'
    },
    {
        id: 7, title: 'Running Sum of 1d Array', platform: 'leetcode', difficulty: 'easy', topic: 'arrays',
        tags: ['Prefix Sum', 'Arrays'],
        leetcodeNum: 1480,
        description: 'Given an array nums, return the running sum. Running sum is calculated as runningSum[i] = sum(nums[0]…nums[i]).',
        thinking: [
            'Running sum means each position should contain the sum of all elements from the start up to that position.',
            'This is the classic "prefix sum" technique! Each element = previous running sum + current element.',
            'We can do this in-place by modifying the original array.'
        ],
        approach: 'Starting from index 1, add the previous element to the current element. This builds up the running sum in-place.',
        code: {
            python: `def runningSum(nums):
    for i in range(1, len(nums)):
        nums[i] += nums[i - 1]
    return nums`,
            java: `public int[] runningSum(int[] nums) {
    for (int i = 1; i < nums.length; i++) {
        nums[i] += nums[i - 1];
    }
    return nums;
}`,
            cpp: `vector<int> runningSum(vector<int>& nums) {
    for (int i = 1; i < nums.size(); i++) {
        nums[i] += nums[i - 1];
    }
    return nums;
}`,
            javascript: `function runningSum(nums) {
    for (let i = 1; i < nums.length; i++) {
        nums[i] += nums[i - 1];
    }
    return nums;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
    },
    {
        id: 8, title: 'Product of Array Except Self', platform: 'leetcode', difficulty: 'medium', topic: 'arrays',
        tags: ['Prefix Product', 'Arrays'],
        leetcodeNum: 238,
        description: 'Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i]. You must not use division.',
        thinking: [
            'For each position, I need the product of ALL other elements. I can\'t use division.',
            'Brute force: for each element, multiply all others → O(n²).',
            'Key insight: For position i, the answer = (product of everything LEFT of i) × (product of everything RIGHT of i).',
            'I can compute prefix products (left to right) and suffix products (right to left), then multiply them!'
        ],
        approach: 'First pass (left to right): build prefix product for each position. Second pass (right to left): multiply each position by the suffix product. This gives us the product of all elements except self.',
        code: {
            python: `def productExceptSelf(nums):
    n = len(nums)
    result = [1] * n
    # Left prefix products
    prefix = 1
    for i in range(n):
        result[i] = prefix
        prefix *= nums[i]
    # Right suffix products
    suffix = 1
    for i in range(n - 1, -1, -1):
        result[i] *= suffix
        suffix *= nums[i]
    return result`,
            java: `public int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    int prefix = 1;
    for (int i = 0; i < n; i++) {
        result[i] = prefix;
        prefix *= nums[i];
    }
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        result[i] *= suffix;
        suffix *= nums[i];
    }
    return result;
}`,
            cpp: `vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size();
    vector<int> result(n, 1);
    int prefix = 1;
    for (int i = 0; i < n; i++) {
        result[i] = prefix;
        prefix *= nums[i];
    }
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        result[i] *= suffix;
        suffix *= nums[i];
    }
    return result;
}`,
            javascript: `function productExceptSelf(nums) {
    const n = nums.length;
    const result = new Array(n).fill(1);
    let prefix = 1;
    for (let i = 0; i < n; i++) {
        result[i] = prefix;
        prefix *= nums[i];
    }
    let suffix = 1;
    for (let i = n - 1; i >= 0; i--) {
        result[i] *= suffix;
        suffix *= nums[i];
    }
    return result;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) (output array not counted)'
    },
    // ===== STRINGS =====
    {
        id: 9, title: 'Valid Anagram', platform: 'leetcode', difficulty: 'easy', topic: 'strings',
        tags: ['Hash Map', 'Strings', 'Sorting'],
        leetcodeNum: 242,
        description: 'Given two strings s and t, return true if t is an anagram of s, and false otherwise. An anagram uses the exact same letters with the same frequencies.',
        thinking: [
            'An anagram means both strings have the SAME characters with the SAME count.',
            'Method 1: Sort both strings and compare. If they\'re equal → anagram!',
            'Method 2 (Better): Count the frequency of each character. If counts match → anagram!',
            'Use a HashMap or an array of size 26 (for lowercase letters).'
        ],
        approach: 'Count frequency of each character in string s (increment), then go through string t (decrement). If all counts are zero at the end, it\'s an anagram.',
        code: {
            python: `def isAnagram(s, t):
    if len(s) != len(t):
        return False
    count = {}
    for c in s:
        count[c] = count.get(c, 0) + 1
    for c in t:
        count[c] = count.get(c, 0) - 1
        if count[c] < 0:
            return False
    return True`,
            java: `public boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] count = new int[26];
    for (char c : s.toCharArray()) count[c - 'a']++;
    for (char c : t.toCharArray()) {
        count[c - 'a']--;
        if (count[c - 'a'] < 0) return false;
    }
    return true;
}`,
            cpp: `bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;
    int count[26] = {0};
    for (char c : s) count[c - 'a']++;
    for (char c : t) {
        count[c - 'a']--;
        if (count[c - 'a'] < 0) return false;
    }
    return true;
}`,
            javascript: `function isAnagram(s, t) {
    if (s.length !== t.length) return false;
    const count = {};
    for (const c of s) count[c] = (count[c] || 0) + 1;
    for (const c of t) {
        count[c] = (count[c] || 0) - 1;
        if (count[c] < 0) return false;
    }
    return true;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) (26 letters max)'
    },
    {
        id: 10, title: 'Valid Palindrome', platform: 'leetcode', difficulty: 'easy', topic: 'strings',
        tags: ['Two Pointers', 'Strings'],
        leetcodeNum: 125,
        description: 'A phrase is a palindrome if it reads the same forward and backward (ignoring cases, spaces, and non-alphanumeric characters). Return true if the given string is a palindrome.',
        thinking: [
            'A palindrome reads the same forwards and backwards, like "racecar".',
            'I need to ignore spaces, punctuation, and case.',
            'Use two pointers: one at the start, one at the end. Compare characters moving inward.',
            'Skip non-alphanumeric characters as I go.'
        ],
        approach: 'Use left and right pointers. Skip non-alphanumeric characters. Compare lowercase versions of characters at both pointers. If they don\'t match, return false. If pointers cross, return true.',
        code: {
            python: `def isPalindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        while left < right and not s[left].isalnum():
            left += 1
        while left < right and not s[right].isalnum():
            right -= 1
        if s[left].lower() != s[right].lower():
            return False
        left += 1
        right -= 1
    return True`,
            java: `public boolean isPalindrome(String s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        while (left < right && !Character.isLetterOrDigit(s.charAt(left)))
            left++;
        while (left < right && !Character.isLetterOrDigit(s.charAt(right)))
            right--;
        if (Character.toLowerCase(s.charAt(left)) != 
            Character.toLowerCase(s.charAt(right)))
            return false;
        left++;
        right--;
    }
    return true;
}`,
            cpp: `bool isPalindrome(string s) {
    int left = 0, right = s.size() - 1;
    while (left < right) {
        while (left < right && !isalnum(s[left])) left++;
        while (left < right && !isalnum(s[right])) right--;
        if (tolower(s[left]) != tolower(s[right]))
            return false;
        left++;
        right--;
    }
    return true;
}`,
            javascript: `function isPalindrome(s) {
    let left = 0, right = s.length - 1;
    const isAlphaNum = c => /[a-zA-Z0-9]/.test(c);
    while (left < right) {
        while (left < right && !isAlphaNum(s[left])) left++;
        while (left < right && !isAlphaNum(s[right])) right--;
        if (s[left].toLowerCase() !== s[right].toLowerCase())
            return false;
        left++;
        right--;
    }
    return true;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
    },
    {
        id: 11, title: 'Reverse String', platform: 'leetcode', difficulty: 'easy', topic: 'strings',
        tags: ['Two Pointers', 'Strings'],
        leetcodeNum: 344,
        description: 'Write a function that reverses a string. The input is given as an array of characters s. Do it in-place with O(1) extra memory.',
        thinking: [
            'I need to reverse the array in-place, meaning no extra array allowed.',
            'Classic two-pointer approach: swap characters from both ends moving inward.',
            'Left pointer starts at 0, right pointer starts at the end. Swap and move inward until they meet.'
        ],
        approach: 'Use two pointers at the start and end. Swap characters at both pointers, then move them inward. Stop when they meet in the middle.',
        code: {
            python: `def reverseString(s):
    left, right = 0, len(s) - 1
    while left < right:
        s[left], s[right] = s[right], s[left]
        left += 1
        right -= 1`,
            java: `public void reverseString(char[] s) {
    int left = 0, right = s.length - 1;
    while (left < right) {
        char temp = s[left];
        s[left] = s[right];
        s[right] = temp;
        left++;
        right--;
    }
}`,
            cpp: `void reverseString(vector<char>& s) {
    int left = 0, right = s.size() - 1;
    while (left < right) {
        swap(s[left], s[right]);
        left++;
        right--;
    }
}`,
            javascript: `function reverseString(s) {
    let left = 0, right = s.length - 1;
    while (left < right) {
        [s[left], s[right]] = [s[right], s[left]];
        left++;
        right--;
    }
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
    },
    {
        id: 12, title: 'Longest Common Prefix', platform: 'leetcode', difficulty: 'easy', topic: 'strings',
        tags: ['Strings'],
        leetcodeNum: 14,
        description: 'Write a function to find the longest common prefix string amongst an array of strings. If there is no common prefix, return "".',
        thinking: [
            'I need to find the prefix that ALL strings share.',
            'Simple approach: take the first string as a reference. Compare character by character with all other strings.',
            'As soon as any string doesn\'t match at a position, that\'s where the common prefix ends.'
        ],
        approach: 'Use the first string as reference. For each character position, check if ALL strings have the same character at that position. If any string differs or is shorter, return the prefix found so far.',
        code: {
            python: `def longestCommonPrefix(strs):
    if not strs:
        return ""
    prefix = strs[0]
    for s in strs[1:]:
        while not s.startswith(prefix):
            prefix = prefix[:-1]
            if not prefix:
                return ""
    return prefix`,
            java: `public String longestCommonPrefix(String[] strs) {
    if (strs.length == 0) return "";
    String prefix = strs[0];
    for (int i = 1; i < strs.length; i++) {
        while (!strs[i].startsWith(prefix)) {
            prefix = prefix.substring(0, prefix.length() - 1);
            if (prefix.isEmpty()) return "";
        }
    }
    return prefix;
}`,
            cpp: `string longestCommonPrefix(vector<string>& strs) {
    if (strs.empty()) return "";
    string prefix = strs[0];
    for (int i = 1; i < strs.size(); i++) {
        while (strs[i].find(prefix) != 0) {
            prefix = prefix.substr(0, prefix.size() - 1);
            if (prefix.empty()) return "";
        }
    }
    return prefix;
}`,
            javascript: `function longestCommonPrefix(strs) {
    if (!strs.length) return "";
    let prefix = strs[0];
    for (let i = 1; i < strs.length; i++) {
        while (!strs[i].startsWith(prefix)) {
            prefix = prefix.slice(0, -1);
            if (!prefix) return "";
        }
    }
    return prefix;
}`
        },
        timeComplexity: 'O(S) where S = sum of all characters',
        spaceComplexity: 'O(1)'
    },
    // ===== LINKED LIST =====
    {
        id: 13, title: 'Reverse Linked List', platform: 'leetcode', difficulty: 'easy', topic: 'linked-list',
        tags: ['Linked List', 'Recursion'],
        leetcodeNum: 206,
        description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
        thinking: [
            'I need to flip all the arrows in the linked list. Currently: 1→2→3→null. After: 3→2→1→null.',
            'Key idea: As I walk through the list, I change each node\'s "next" pointer to point BACKWARD instead of forward.',
            'I need three pointers: prev (starts as null), curr (starts as head), and next (temporary storage).',
            'For each node: save next, point current backward, move forward.'
        ],
        approach: 'Use three pointers: prev = null, curr = head. Loop: save curr.next, set curr.next = prev, move prev = curr, move curr = saved next. At the end, prev is the new head.',
        code: {
            python: `def reverseList(head):
    prev = None
    curr = head
    while curr:
        next_node = curr.next  # Save next
        curr.next = prev       # Reverse pointer
        prev = curr            # Move prev forward
        curr = next_node       # Move curr forward
    return prev  # New head`,
            java: `public ListNode reverseList(ListNode head) {
    ListNode prev = null, curr = head;
    while (curr != null) {
        ListNode next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}`,
            cpp: `ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr) {
        ListNode* next = curr->next;
        curr->next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}`,
            javascript: `function reverseList(head) {
    let prev = null, curr = head;
    while (curr) {
        const next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
    },
    {
        id: 14, title: 'Merge Two Sorted Lists', platform: 'leetcode', difficulty: 'easy', topic: 'linked-list',
        tags: ['Linked List', 'Two Pointers'],
        leetcodeNum: 21,
        description: 'Merge two sorted linked lists and return it as a sorted list. The list should be made by splicing together the nodes of the two input lists.',
        thinking: [
            'Both lists are already sorted. I need to merge them into one sorted list.',
            'Like merging two sorted card piles: always pick the smaller card from the top of either pile.',
            'Use a dummy node to build the result. Compare current nodes of both lists, attach the smaller one.'
        ],
        approach: 'Create a dummy head node. Use a pointer to build the merged list. Compare nodes from both lists, attach the smaller one. When one list runs out, attach the remaining of the other.',
        code: {
            python: `def mergeTwoLists(list1, list2):
    dummy = ListNode(0)
    current = dummy
    while list1 and list2:
        if list1.val <= list2.val:
            current.next = list1
            list1 = list1.next
        else:
            current.next = list2
            list2 = list2.next
        current = current.next
    current.next = list1 or list2
    return dummy.next`,
            java: `public ListNode mergeTwoLists(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0);
    ListNode curr = dummy;
    while (l1 != null && l2 != null) {
        if (l1.val <= l2.val) {
            curr.next = l1;
            l1 = l1.next;
        } else {
            curr.next = l2;
            l2 = l2.next;
        }
        curr = curr.next;
    }
    curr.next = (l1 != null) ? l1 : l2;
    return dummy.next;
}`,
            cpp: `ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
    ListNode dummy(0);
    ListNode* curr = &dummy;
    while (l1 && l2) {
        if (l1->val <= l2->val) {
            curr->next = l1;
            l1 = l1->next;
        } else {
            curr->next = l2;
            l2 = l2->next;
        }
        curr = curr->next;
    }
    curr->next = l1 ? l1 : l2;
    return dummy.next;
}`,
            javascript: `function mergeTwoLists(list1, list2) {
    const dummy = { next: null };
    let curr = dummy;
    while (list1 && list2) {
        if (list1.val <= list2.val) {
            curr.next = list1;
            list1 = list1.next;
        } else {
            curr.next = list2;
            list2 = list2.next;
        }
        curr = curr.next;
    }
    curr.next = list1 || list2;
    return dummy.next;
}`
        },
        timeComplexity: 'O(n + m)',
        spaceComplexity: 'O(1)'
    },
    {
        id: 15, title: 'Linked List Cycle', platform: 'leetcode', difficulty: 'easy', topic: 'linked-list',
        tags: ['Linked List', 'Two Pointers', 'Floyd\'s Algorithm'],
        leetcodeNum: 141,
        description: 'Given head of a linked list, determine if the linked list has a cycle in it. A cycle means some node\'s next pointer points back to a previous node.',
        thinking: [
            'How do I detect if a linked list loops back on itself?',
            'Brute force: use a HashSet to store visited nodes. If I visit a node twice → cycle! But that uses O(n) space.',
            'Floyd\'s Tortoise and Hare: use two pointers — slow (moves 1 step) and fast (moves 2 steps). If there\'s a cycle, they WILL meet!',
            'It\'s like two runners on a circular track — the faster one will lap the slower one.'
        ],
        approach: 'Use slow and fast pointers. Slow moves 1 step, fast moves 2 steps. If fast reaches null, no cycle. If slow === fast at any point, there\'s a cycle.',
        code: {
            python: `def hasCycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next        # 1 step
        fast = fast.next.next   # 2 steps
        if slow == fast:
            return True
    return False`,
            java: `public boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}`,
            cpp: `bool hasCycle(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}`,
            javascript: `function hasCycle(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) return true;
    }
    return false;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
    },
    {
        id: 16, title: 'Middle of the Linked List', platform: 'leetcode', difficulty: 'easy', topic: 'linked-list',
        tags: ['Linked List', 'Two Pointers'],
        leetcodeNum: 876,
        description: 'Given the head of a singly linked list, return the middle node. If there are two middle nodes, return the second middle node.',
        thinking: [
            'To find the middle, I could first count all nodes (one pass) then go to count/2 (second pass). But can I do it in one pass?',
            'Slow and fast pointer trick! Slow moves 1 step, fast moves 2 steps. When fast reaches the end, slow is at the middle!',
            'Why? Because fast covers twice the distance. When fast finishes the whole list, slow is exactly at the halfway point.'
        ],
        approach: 'Use slow and fast pointers both starting at head. Move slow by 1, fast by 2. When fast reaches the end, slow is at the middle.',
        code: {
            python: `def middleNode(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow`,
            java: `public ListNode middleNode(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}`,
            cpp: `ListNode* middleNode(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}`,
            javascript: `function middleNode(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
    },
    // ===== STACK & QUEUE =====
    {
        id: 17, title: 'Valid Parentheses', platform: 'leetcode', difficulty: 'easy', topic: 'stack-queue',
        tags: ['Stack', 'Strings'],
        leetcodeNum: 20,
        description: 'Given a string containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid. Brackets must close in the correct order.',
        thinking: [
            'Every opening bracket must have a matching closing bracket in the CORRECT order.',
            '"([)]" is INVALID (wrong order). "()[]{}" is VALID.',
            'Key insight: When I see a closing bracket, the most recent unmatched opening bracket should match it. This is LIFO — Stack!',
            'Push opening brackets onto stack. For closing brackets, check if the top of stack matches.'
        ],
        approach: 'Create a stack. For each character: if it\'s an opening bracket, push it. If it\'s a closing bracket, check if the stack is empty (invalid) or if the top doesn\'t match (invalid). Pop if match. At the end, stack should be empty.',
        code: {
            python: `def isValid(s):
    stack = []
    pairs = {')': '(', '}': '{', ']': '['}
    for char in s:
        if char in pairs:  # Closing bracket
            if not stack or stack[-1] != pairs[char]:
                return False
            stack.pop()
        else:  # Opening bracket
            stack.append(char)
    return len(stack) == 0`,
            java: `public boolean isValid(String s) {
    Stack<Character> stack = new Stack<>();
    for (char c : s.toCharArray()) {
        if (c == '(') stack.push(')');
        else if (c == '{') stack.push('}');
        else if (c == '[') stack.push(']');
        else if (stack.isEmpty() || stack.pop() != c)
            return false;
    }
    return stack.isEmpty();
}`,
            cpp: `bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(') st.push(')');
        else if (c == '{') st.push('}');
        else if (c == '[') st.push(']');
        else if (st.empty() || st.top() != c)
            return false;
        else st.pop();
    }
    return st.empty();
}`,
            javascript: `function isValid(s) {
    const stack = [];
    const pairs = { ')': '(', '}': '{', ']': '[' };
    for (const char of s) {
        if (pairs[char]) {
            if (!stack.length || stack[stack.length-1] !== pairs[char])
                return false;
            stack.pop();
        } else {
            stack.push(char);
        }
    }
    return stack.length === 0;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)'
    },
    {
        id: 18, title: 'Min Stack', platform: 'leetcode', difficulty: 'medium', topic: 'stack-queue',
        tags: ['Stack', 'Design'],
        leetcodeNum: 155,
        description: 'Design a stack that supports push, pop, top, and retrieving the minimum element in O(1) time.',
        thinking: [
            'A regular stack can push/pop in O(1), but finding the minimum would need O(n) scan.',
            'Key idea: maintain a SECOND stack that tracks the minimum at each level!',
            'Whenever I push a value, I also push the current minimum onto the min stack.',
            'When I pop, I pop from both stacks. The top of the min stack is always the current minimum!'
        ],
        approach: 'Use two stacks: main stack and min stack. On push, push value to main stack, and push min(value, current min) to min stack. On pop, pop from both. getMin() returns top of min stack.',
        code: {
            python: `class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []

    def push(self, val):
        self.stack.append(val)
        min_val = min(val, self.min_stack[-1] if self.min_stack else val)
        self.min_stack.append(min_val)

    def pop(self):
        self.stack.pop()
        self.min_stack.pop()

    def top(self):
        return self.stack[-1]

    def getMin(self):
        return self.min_stack[-1]`,
            java: `class MinStack {
    Stack<Integer> stack = new Stack<>();
    Stack<Integer> minStack = new Stack<>();

    public void push(int val) {
        stack.push(val);
        int min = minStack.isEmpty() ? val : Math.min(val, minStack.peek());
        minStack.push(min);
    }

    public void pop() {
        stack.pop();
        minStack.pop();
    }

    public int top() { return stack.peek(); }
    public int getMin() { return minStack.peek(); }
}`,
            cpp: `class MinStack {
    stack<int> st, minSt;
public:
    void push(int val) {
        st.push(val);
        int minVal = minSt.empty() ? val : min(val, minSt.top());
        minSt.push(minVal);
    }
    void pop() { st.pop(); minSt.pop(); }
    int top() { return st.top(); }
    int getMin() { return minSt.top(); }
};`,
            javascript: `class MinStack {
    constructor() {
        this.stack = [];
        this.minStack = [];
    }
    push(val) {
        this.stack.push(val);
        const min = this.minStack.length === 0 
            ? val 
            : Math.min(val, this.minStack[this.minStack.length-1]);
        this.minStack.push(min);
    }
    pop() { this.stack.pop(); this.minStack.pop(); }
    top() { return this.stack[this.stack.length-1]; }
    getMin() { return this.minStack[this.minStack.length-1]; }
}`
        },
        timeComplexity: 'O(1) for all operations',
        spaceComplexity: 'O(n)'
    },
    // ===== HASH MAP =====
    {
        id: 19, title: 'First Unique Character in a String', platform: 'leetcode', difficulty: 'easy', topic: 'hash-map',
        tags: ['Hash Map', 'Strings'],
        leetcodeNum: 387,
        description: 'Given a string s, find the first non-repeating character in it and return its index. If it does not exist, return -1.',
        thinking: [
            'I need to find the first character that appears only ONCE.',
            'Step 1: Count the frequency of every character using a HashMap.',
            'Step 2: Go through the string again and return the first character with count = 1.',
            'Two passes through the string, both O(n). Total: O(n).'
        ],
        approach: 'First pass: count frequency of each character in a HashMap. Second pass: iterate through string, return index of first character with frequency = 1.',
        code: {
            python: `def firstUniqChar(s):
    count = {}
    for c in s:
        count[c] = count.get(c, 0) + 1
    for i, c in enumerate(s):
        if count[c] == 1:
            return i
    return -1`,
            java: `public int firstUniqChar(String s) {
    int[] count = new int[26];
    for (char c : s.toCharArray()) count[c - 'a']++;
    for (int i = 0; i < s.length(); i++) {
        if (count[s.charAt(i) - 'a'] == 1) return i;
    }
    return -1;
}`,
            cpp: `int firstUniqChar(string s) {
    int count[26] = {0};
    for (char c : s) count[c - 'a']++;
    for (int i = 0; i < s.size(); i++) {
        if (count[s[i] - 'a'] == 1) return i;
    }
    return -1;
}`,
            javascript: `function firstUniqChar(s) {
    const count = {};
    for (const c of s) count[c] = (count[c] || 0) + 1;
    for (let i = 0; i < s.length; i++) {
        if (count[s[i]] === 1) return i;
    }
    return -1;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) (26 letters)'
    },
    {
        id: 20, title: 'Intersection of Two Arrays II', platform: 'leetcode', difficulty: 'easy', topic: 'hash-map',
        tags: ['Hash Map', 'Arrays'],
        leetcodeNum: 350,
        description: 'Given two integer arrays nums1 and nums2, return an array of their intersection. Each element in the result must appear as many times as it shows in both arrays.',
        thinking: [
            'I need to find common elements between two arrays, including duplicates.',
            'Use a HashMap to count frequencies of elements in the first array.',
            'Then iterate through the second array: if the element exists in the map with count > 0, add it to result and decrement count.'
        ],
        approach: 'Count frequencies of nums1 in a HashMap. Iterate nums2: if element exists in map with count > 0, add to result and decrement count.',
        code: {
            python: `def intersect(nums1, nums2):
    count = {}
    for num in nums1:
        count[num] = count.get(num, 0) + 1
    result = []
    for num in nums2:
        if count.get(num, 0) > 0:
            result.append(num)
            count[num] -= 1
    return result`,
            java: `public int[] intersect(int[] nums1, int[] nums2) {
    Map<Integer, Integer> count = new HashMap<>();
    for (int n : nums1)
        count.merge(n, 1, Integer::sum);
    List<Integer> result = new ArrayList<>();
    for (int n : nums2) {
        if (count.getOrDefault(n, 0) > 0) {
            result.add(n);
            count.merge(n, -1, Integer::sum);
        }
    }
    return result.stream().mapToInt(i -> i).toArray();
}`,
            cpp: `vector<int> intersect(vector<int>& nums1, vector<int>& nums2) {
    unordered_map<int, int> count;
    for (int n : nums1) count[n]++;
    vector<int> result;
    for (int n : nums2) {
        if (count[n] > 0) {
            result.push_back(n);
            count[n]--;
        }
    }
    return result;
}`,
            javascript: `function intersect(nums1, nums2) {
    const count = {};
    for (const n of nums1) count[n] = (count[n] || 0) + 1;
    const result = [];
    for (const n of nums2) {
        if ((count[n] || 0) > 0) {
            result.push(n);
            count[n]--;
        }
    }
    return result;
}`
        },
        timeComplexity: 'O(n + m)',
        spaceComplexity: 'O(min(n, m))'
    },
    // ===== TREES =====
    {
        id: 21, title: 'Maximum Depth of Binary Tree', platform: 'leetcode', difficulty: 'easy', topic: 'trees',
        tags: ['Trees', 'Recursion', 'DFS'],
        leetcodeNum: 104,
        description: 'Given the root of a binary tree, return its maximum depth. Maximum depth is the number of nodes along the longest path from root to the farthest leaf.',
        thinking: [
            'The depth of a tree = 1 + maximum depth of its deeper subtree.',
            'This is a perfect recursive problem! The depth of a node = 1 + max(depth of left, depth of right).',
            'Base case: if the node is null, depth = 0.',
            'The recursion handles everything — it\'s like asking: "How deep is my left side? How deep is my right side? Take the bigger one and add 1."'
        ],
        approach: 'Recursively calculate: if node is null, return 0. Otherwise return 1 + max(maxDepth(left), maxDepth(right)).',
        code: {
            python: `def maxDepth(root):
    if not root:
        return 0
    left_depth = maxDepth(root.left)
    right_depth = maxDepth(root.right)
    return 1 + max(left_depth, right_depth)`,
            java: `public int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(
        maxDepth(root.left), 
        maxDepth(root.right)
    );
}`,
            cpp: `int maxDepth(TreeNode* root) {
    if (!root) return 0;
    return 1 + max(maxDepth(root->left), maxDepth(root->right));
}`,
            javascript: `function maxDepth(root) {
    if (!root) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h) where h = height of tree'
    },
    {
        id: 22, title: 'Invert Binary Tree', platform: 'leetcode', difficulty: 'easy', topic: 'trees',
        tags: ['Trees', 'Recursion', 'DFS'],
        leetcodeNum: 226,
        description: 'Given the root of a binary tree, invert the tree (mirror it), and return its root.',
        thinking: [
            'Inverting a tree means swapping left and right children at EVERY node.',
            'Think recursively: swap left and right children, then recursively invert both subtrees.',
            'Base case: if node is null, return null.',
            'This is the problem that made Homebrew\'s creator fail a Google interview! But it\'s actually simple with recursion.'
        ],
        approach: 'If root is null, return null. Swap root.left and root.right. Then recursively invert left subtree and right subtree. Return root.',
        code: {
            python: `def invertTree(root):
    if not root:
        return None
    # Swap left and right
    root.left, root.right = root.right, root.left
    # Recursively invert subtrees
    invertTree(root.left)
    invertTree(root.right)
    return root`,
            java: `public TreeNode invertTree(TreeNode root) {
    if (root == null) return null;
    TreeNode temp = root.left;
    root.left = root.right;
    root.right = temp;
    invertTree(root.left);
    invertTree(root.right);
    return root;
}`,
            cpp: `TreeNode* invertTree(TreeNode* root) {
    if (!root) return nullptr;
    swap(root->left, root->right);
    invertTree(root->left);
    invertTree(root->right);
    return root;
}`,
            javascript: `function invertTree(root) {
    if (!root) return null;
    [root.left, root.right] = [root.right, root.left];
    invertTree(root.left);
    invertTree(root.right);
    return root;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h)'
    },
    {
        id: 23, title: 'Symmetric Tree', platform: 'leetcode', difficulty: 'easy', topic: 'trees',
        tags: ['Trees', 'Recursion'],
        leetcodeNum: 101,
        description: 'Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).',
        thinking: [
            'A tree is symmetric if its left subtree is a mirror of its right subtree.',
            'Two subtrees are mirrors if: their roots have the same value, AND left\'s left = right\'s right, AND left\'s right = right\'s left.',
            'Write a helper function isMirror(t1, t2) that checks this recursively.'
        ],
        approach: 'Create a helper function that takes two nodes. They\'re mirrors if: both are null (true), one is null (false), values are equal AND isMirror(t1.left, t2.right) AND isMirror(t1.right, t2.left).',
        code: {
            python: `def isSymmetric(root):
    def isMirror(t1, t2):
        if not t1 and not t2:
            return True
        if not t1 or not t2:
            return False
        return (t1.val == t2.val and
                isMirror(t1.left, t2.right) and
                isMirror(t1.right, t2.left))
    return isMirror(root, root)`,
            java: `public boolean isSymmetric(TreeNode root) {
    return isMirror(root, root);
}
private boolean isMirror(TreeNode t1, TreeNode t2) {
    if (t1 == null && t2 == null) return true;
    if (t1 == null || t2 == null) return false;
    return t1.val == t2.val
        && isMirror(t1.left, t2.right)
        && isMirror(t1.right, t2.left);
}`,
            cpp: `bool isMirror(TreeNode* t1, TreeNode* t2) {
    if (!t1 && !t2) return true;
    if (!t1 || !t2) return false;
    return t1->val == t2->val
        && isMirror(t1->left, t2->right)
        && isMirror(t1->right, t2->left);
}
bool isSymmetric(TreeNode* root) {
    return isMirror(root, root);
}`,
            javascript: `function isSymmetric(root) {
    function isMirror(t1, t2) {
        if (!t1 && !t2) return true;
        if (!t1 || !t2) return false;
        return t1.val === t2.val
            && isMirror(t1.left, t2.right)
            && isMirror(t1.right, t2.left);
    }
    return isMirror(root, root);
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h)'
    },
    // ===== SORTING & SEARCHING =====
    {
        id: 24, title: 'Binary Search', platform: 'leetcode', difficulty: 'easy', topic: 'sorting-searching',
        tags: ['Binary Search'],
        leetcodeNum: 704,
        description: 'Given a sorted array of integers nums and a target value, return the index of target. If not found, return -1. You must write an algorithm with O(log n) runtime.',
        thinking: [
            'The array is SORTED. That\'s the key — it means I can use Binary Search!',
            'Instead of checking every element (O(n)), I cut the search space in half each time (O(log n)).',
            'Look at the middle element. If it\'s the target, done! If target is smaller, search left half. If larger, search right half.',
            'This is like the number guessing game: "Is it higher or lower?"'
        ],
        approach: 'Set left = 0, right = length-1. While left <= right: find mid, compare with target. If equal, return mid. If target < mid, move right = mid-1. If target > mid, move left = mid+1.',
        code: {
            python: `def search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
            java: `public int search(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        else if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
            cpp: `int search(vector<int>& nums, int target) {
    int left = 0, right = nums.size() - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        else if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
            javascript: `function search(nums, target) {
    let left = 0, right = nums.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (nums[mid] === target) return mid;
        else if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`
        },
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)'
    },
    {
        id: 25, title: 'Search Insert Position', platform: 'leetcode', difficulty: 'easy', topic: 'sorting-searching',
        tags: ['Binary Search'],
        leetcodeNum: 35,
        description: 'Given a sorted array and a target value, return the index if the target is found. If not, return the index where it would be inserted to keep the array sorted.',
        thinking: [
            'This is Binary Search with a twist — if the target isn\'t found, I need to return where it SHOULD go.',
            'The key insight: when binary search ends without finding the target, the "left" pointer is exactly at the insertion position!',
            'This is because left always points to the first element greater than or equal to the target.'
        ],
        approach: 'Standard binary search. When the loop ends without finding the target, return left — it\'s the correct insertion position.',
        code: {
            python: `def searchInsert(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return left  # Insertion point!`,
            java: `public int searchInsert(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        else if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return left;
}`,
            cpp: `int searchInsert(vector<int>& nums, int target) {
    int left = 0, right = nums.size() - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        else if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return left;
}`,
            javascript: `function searchInsert(nums, target) {
    let left = 0, right = nums.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (nums[mid] === target) return mid;
        else if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return left;
}`
        },
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)'
    },
    {
        id: 26, title: 'Sort Colors', platform: 'leetcode', difficulty: 'medium', topic: 'sorting-searching',
        tags: ['Two Pointers', 'Sorting'],
        leetcodeNum: 75,
        description: 'Given an array with n objects colored red (0), white (1), and blue (2), sort them in-place so that the same colors are adjacent, in order 0, 1, 2.',
        thinking: [
            'I have only 3 values: 0, 1, 2. I need to sort them in-place.',
            'Simple approach: count 0s, 1s, 2s, then overwrite array. But can we do it in one pass?',
            'Dutch National Flag algorithm: use 3 pointers — low (0s boundary), mid (current), high (2s boundary).',
            'Move 0s to the front, 2s to the back, 1s stay in the middle.'
        ],
        approach: 'Three pointers: low=0, mid=0, high=n-1. While mid <= high: if nums[mid]=0, swap with low, advance both. If nums[mid]=1, just advance mid. If nums[mid]=2, swap with high, decrease high.',
        code: {
            python: `def sortColors(nums):
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1`,
            java: `public void sortColors(int[] nums) {
    int low = 0, mid = 0, high = nums.length - 1;
    while (mid <= high) {
        if (nums[mid] == 0) {
            int temp = nums[low]; nums[low] = nums[mid]; nums[mid] = temp;
            low++; mid++;
        } else if (nums[mid] == 1) {
            mid++;
        } else {
            int temp = nums[mid]; nums[mid] = nums[high]; nums[high] = temp;
            high--;
        }
    }
}`,
            cpp: `void sortColors(vector<int>& nums) {
    int low = 0, mid = 0, high = nums.size() - 1;
    while (mid <= high) {
        if (nums[mid] == 0) swap(nums[low++], nums[mid++]);
        else if (nums[mid] == 1) mid++;
        else swap(nums[mid], nums[high--]);
    }
}`,
            javascript: `function sortColors(nums) {
    let low = 0, mid = 0, high = nums.length - 1;
    while (mid <= high) {
        if (nums[mid] === 0) {
            [nums[low], nums[mid]] = [nums[mid], nums[low]];
            low++; mid++;
        } else if (nums[mid] === 1) {
            mid++;
        } else {
            [nums[mid], nums[high]] = [nums[high], nums[mid]];
            high--;
        }
    }
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
    },
    // ===== DYNAMIC PROGRAMMING =====
    {
        id: 27, title: 'Climbing Stairs', platform: 'leetcode', difficulty: 'easy', topic: 'dynamic-programming',
        tags: ['Dynamic Programming', 'Fibonacci'],
        leetcodeNum: 70,
        description: 'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
        thinking: [
            'To reach step n, I can come from step n-1 (take 1 step) or step n-2 (take 2 steps).',
            'So ways(n) = ways(n-1) + ways(n-2). This is the Fibonacci sequence!',
            'Base cases: ways(1) = 1, ways(2) = 2.',
            'This is the gentlest introduction to Dynamic Programming — building answers from smaller sub-problems.'
        ],
        approach: 'This follows the Fibonacci pattern. Start with dp[1]=1, dp[2]=2. For each step i: dp[i] = dp[i-1] + dp[i-2]. Return dp[n]. Can optimize space to use just two variables.',
        code: {
            python: `def climbStairs(n):
    if n <= 2:
        return n
    prev2, prev1 = 1, 2
    for i in range(3, n + 1):
        current = prev1 + prev2
        prev2 = prev1
        prev1 = current
    return prev1`,
            java: `public int climbStairs(int n) {
    if (n <= 2) return n;
    int prev2 = 1, prev1 = 2;
    for (int i = 3; i <= n; i++) {
        int curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`,
            cpp: `int climbStairs(int n) {
    if (n <= 2) return n;
    int prev2 = 1, prev1 = 2;
    for (int i = 3; i <= n; i++) {
        int curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`,
            javascript: `function climbStairs(n) {
    if (n <= 2) return n;
    let prev2 = 1, prev1 = 2;
    for (let i = 3; i <= n; i++) {
        const curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
    },
    {
        id: 28, title: 'House Robber', platform: 'leetcode', difficulty: 'medium', topic: 'dynamic-programming',
        tags: ['Dynamic Programming'],
        leetcodeNum: 198,
        description: 'You are a robber planning to rob houses along a street. Each house has money. You cannot rob two adjacent houses (alarm will go off). Find the maximum amount you can rob.',
        thinking: [
            'At each house, I have two choices: ROB it or SKIP it.',
            'If I rob house i, I can\'t rob house i-1. So profit = nums[i] + best profit up to house i-2.',
            'If I skip house i, my profit = best profit up to house i-1.',
            'dp[i] = max(rob it: nums[i] + dp[i-2], skip it: dp[i-1])'
        ],
        approach: 'For each house, decide: take it (value + dp[i-2]) or skip it (dp[i-1]). Track the max. Optimize space to just two variables.',
        code: {
            python: `def rob(nums):
    if len(nums) <= 2:
        return max(nums)
    prev2 = nums[0]
    prev1 = max(nums[0], nums[1])
    for i in range(2, len(nums)):
        current = max(prev1, nums[i] + prev2)
        prev2 = prev1
        prev1 = current
    return prev1`,
            java: `public int rob(int[] nums) {
    if (nums.length == 1) return nums[0];
    int prev2 = nums[0];
    int prev1 = Math.max(nums[0], nums[1]);
    for (int i = 2; i < nums.length; i++) {
        int curr = Math.max(prev1, nums[i] + prev2);
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`,
            cpp: `int rob(vector<int>& nums) {
    if (nums.size() == 1) return nums[0];
    int prev2 = nums[0];
    int prev1 = max(nums[0], nums[1]);
    for (int i = 2; i < nums.size(); i++) {
        int curr = max(prev1, nums[i] + prev2);
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`,
            javascript: `function rob(nums) {
    if (nums.length <= 2) return Math.max(...nums);
    let prev2 = nums[0];
    let prev1 = Math.max(nums[0], nums[1]);
    for (let i = 2; i < nums.length; i++) {
        const curr = Math.max(prev1, nums[i] + prev2);
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
    },
    // ===== TWO POINTERS =====
    {
        id: 29, title: 'Container With Most Water', platform: 'leetcode', difficulty: 'medium', topic: 'two-pointers',
        tags: ['Two Pointers', 'Greedy'],
        leetcodeNum: 11,
        description: 'Given n non-negative integers representing heights of vertical lines, find two lines that together with the x-axis form a container that holds the most water.',
        thinking: [
            'Water area = min(height[left], height[right]) × distance between them.',
            'Brute force: try every pair → O(n²).',
            'Key insight: Start with widest container (left=0, right=end). Then always move the SHORTER line inward, because moving the taller one can\'t help (water is limited by the shorter line).',
            'This greedy two-pointer approach works in O(n)!'
        ],
        approach: 'Two pointers at start and end. Calculate area. Move the pointer with the shorter height inward. Track maximum area found.',
        code: {
            python: `def maxArea(height):
    left, right = 0, len(height) - 1
    max_water = 0
    while left < right:
        width = right - left
        h = min(height[left], height[right])
        max_water = max(max_water, width * h)
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return max_water`,
            java: `public int maxArea(int[] height) {
    int left = 0, right = height.length - 1;
    int maxWater = 0;
    while (left < right) {
        int w = right - left;
        int h = Math.min(height[left], height[right]);
        maxWater = Math.max(maxWater, w * h);
        if (height[left] < height[right]) left++;
        else right--;
    }
    return maxWater;
}`,
            cpp: `int maxArea(vector<int>& height) {
    int left = 0, right = height.size() - 1;
    int maxWater = 0;
    while (left < right) {
        int w = right - left;
        int h = min(height[left], height[right]);
        maxWater = max(maxWater, w * h);
        if (height[left] < height[right]) left++;
        else right--;
    }
    return maxWater;
}`,
            javascript: `function maxArea(height) {
    let left = 0, right = height.length - 1;
    let maxWater = 0;
    while (left < right) {
        const w = right - left;
        const h = Math.min(height[left], height[right]);
        maxWater = Math.max(maxWater, w * h);
        if (height[left] < height[right]) left++;
        else right--;
    }
    return maxWater;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
    },
    // ===== SLIDING WINDOW =====
    {
        id: 30, title: 'Longest Substring Without Repeating Characters', platform: 'leetcode', difficulty: 'medium', topic: 'sliding-window',
        tags: ['Sliding Window', 'Hash Map', 'Strings'],
        leetcodeNum: 3,
        description: 'Given a string s, find the length of the longest substring without repeating characters.',
        thinking: [
            'I need to find the longest part of the string where no character appears twice.',
            'Brute force: check every substring → O(n³). Way too slow!',
            'Sliding Window technique: maintain a window [left, right] that always contains unique characters.',
            'Expand right to include new characters. If a duplicate is found, shrink left until the window is valid again.'
        ],
        approach: 'Use a Set to track characters in the current window. Expand right: if character is new, add it and update max length. If duplicate, remove characters from left until the duplicate is gone.',
        code: {
            python: `def lengthOfLongestSubstring(s):
    char_set = set()
    left = 0
    max_len = 0
    for right in range(len(s)):
        while s[right] in char_set:
            char_set.remove(s[left])
            left += 1
        char_set.add(s[right])
        max_len = max(max_len, right - left + 1)
    return max_len`,
            java: `public int lengthOfLongestSubstring(String s) {
    Set<Character> set = new HashSet<>();
    int left = 0, maxLen = 0;
    for (int right = 0; right < s.length(); right++) {
        while (set.contains(s.charAt(right))) {
            set.remove(s.charAt(left));
            left++;
        }
        set.add(s.charAt(right));
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}`,
            cpp: `int lengthOfLongestSubstring(string s) {
    unordered_set<char> charSet;
    int left = 0, maxLen = 0;
    for (int right = 0; right < s.size(); right++) {
        while (charSet.count(s[right])) {
            charSet.erase(s[left]);
            left++;
        }
        charSet.insert(s[right]);
        maxLen = max(maxLen, right - left + 1);
    }
    return maxLen;
}`,
            javascript: `function lengthOfLongestSubstring(s) {
    const set = new Set();
    let left = 0, maxLen = 0;
    for (let right = 0; right < s.length; right++) {
        while (set.has(s[right])) {
            set.delete(s[left]);
            left++;
        }
        set.add(s[right]);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(min(n, alphabet))'
    },
    // ===== CODECHEF PROBLEMS =====
    {
        id: 31, title: 'Enormous Input Test', platform: 'codechef', difficulty: 'easy', topic: 'arrays',
        tags: ['I/O', 'Modulo'],
        description: 'Given n numbers, count how many of them are divisible by k. This is a basic problem to test fast input/output.',
        thinking: [
            'This is a simple problem: read n numbers, check if each is divisible by k.',
            'The "trick" is that the input is HUGE, so you need fast I/O.',
            'Just use modulo operator: if number % k == 0, it\'s divisible.',
        ],
        approach: 'Read n and k. For each of the n numbers, check if it\'s divisible by k using modulo. Count and print the total.',
        code: {
            python: `import sys
input = sys.stdin.readline
n, k = map(int, input().split())
count = 0
for _ in range(n):
    if int(input()) % k == 0:
        count += 1
print(count)`,
            java: `import java.io.*;
class Solution {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String[] nk = br.readLine().split(" ");
        int n = Integer.parseInt(nk[0]);
        int k = Integer.parseInt(nk[1]);
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (Integer.parseInt(br.readLine().trim()) % k == 0)
                count++;
        }
        System.out.println(count);
    }
}`,
            cpp: `#include <cstdio>
int main() {
    int n, k, num, count = 0;
    scanf("%d %d", &n, &k);
    for (int i = 0; i < n; i++) {
        scanf("%d", &num);
        if (num % k == 0) count++;
    }
    printf("%d\\n", count);
}`,
            javascript: `const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin });
let lines = [];
rl.on('line', line => lines.push(line));
rl.on('close', () => {
    const [n, k] = lines[0].split(' ').map(Number);
    let count = 0;
    for (let i = 1; i <= n; i++) {
        if (parseInt(lines[i]) % k === 0) count++;
    }
    console.log(count);
});`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
    },
    {
        id: 32, title: 'ATM Problem', platform: 'codechef', difficulty: 'easy', topic: 'arrays',
        tags: ['Math', 'Conditionals'],
        description: 'An ATM charges $0.50 for each withdrawal. Given balance and withdrawal amount (multiple of 5), output remaining balance. If insufficient funds, output original balance.',
        thinking: [
            'Simple math: check if withdrawal + fee ($0.50) is within balance.',
            'If yes, subtract both from balance. If no, keep original balance.',
            'Don\'t forget the transaction fee of $0.50!'
        ],
        approach: 'Read withdrawal amount and balance. If amount is a multiple of 5 AND (amount + 0.50) <= balance, subtract both. Otherwise, output original balance.',
        code: {
            python: `amount, balance = input().split()
amount = int(amount)
balance = float(balance)
if amount % 5 == 0 and amount + 0.50 <= balance:
    balance -= amount + 0.50
print(f"{balance:.2f}")`,
            java: `import java.util.Scanner;
class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int amount = sc.nextInt();
        double balance = sc.nextDouble();
        if (amount % 5 == 0 && amount + 0.50 <= balance) {
            balance -= amount + 0.50;
        }
        System.out.printf("%.2f%n", balance);
    }
}`,
            cpp: `#include <cstdio>
int main() {
    int amount;
    double balance;
    scanf("%d %lf", &amount, &balance);
    if (amount % 5 == 0 && amount + 0.50 <= balance) {
        balance -= amount + 0.50;
    }
    printf("%.2f\\n", balance);
}`,
            javascript: `const [amount, balance] = input.split(' ').map(Number);
let bal = balance;
if (amount % 5 === 0 && amount + 0.50 <= bal) {
    bal -= amount + 0.50;
}
console.log(bal.toFixed(2));`
        },
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)'
    },
    {
        id: 33, title: 'Chef and Strings', platform: 'codechef', difficulty: 'easy', topic: 'strings',
        tags: ['Strings', 'Frequency Count'],
        description: 'Given a string, count the number of pairs (i, j) where i < j and s[i] == s[j]. Basically count pairs of same characters.',
        thinking: [
            'I need to count pairs of identical characters.',
            'If a character appears n times, the number of pairs = n * (n-1) / 2 (combinations formula).',
            'Count the frequency of each character, then use the formula for each.'
        ],
        approach: 'Count frequency of each character. For each character with frequency f, add f*(f-1)/2 to the answer. Sum up all pairs.',
        code: {
            python: `t = int(input())
for _ in range(t):
    s = input()
    freq = {}
    for c in s:
        freq[c] = freq.get(c, 0) + 1
    pairs = sum(f * (f - 1) // 2 for f in freq.values())
    print(pairs)`,
            java: `import java.util.*;
class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        while (t-- > 0) {
            String s = sc.next();
            int[] freq = new int[26];
            for (char c : s.toCharArray()) freq[c - 'a']++;
            long pairs = 0;
            for (int f : freq) pairs += (long) f * (f - 1) / 2;
            System.out.println(pairs);
        }
    }
}`,
            cpp: `#include <iostream>
#include <string>
using namespace std;
int main() {
    int t; cin >> t;
    while (t--) {
        string s; cin >> s;
        int freq[26] = {0};
        for (char c : s) freq[c - 'a']++;
        long long pairs = 0;
        for (int f : freq) pairs += (long long)f * (f - 1) / 2;
        cout << pairs << endl;
    }
}`,
            javascript: `const T = parseInt(lines[0]);
for (let t = 0; t < T; t++) {
    const s = lines[t + 1];
    const freq = {};
    for (const c of s) freq[c] = (freq[c] || 0) + 1;
    let pairs = 0;
    for (const f of Object.values(freq)) {
        pairs += f * (f - 1) / 2;
    }
    console.log(pairs);
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
    },
    {
        id: 34, title: 'Coin Change', platform: 'leetcode', difficulty: 'medium', topic: 'dynamic-programming',
        tags: ['Dynamic Programming', 'BFS'],
        leetcodeNum: 322,
        description: 'Given coins of different denominations and a total amount, return the fewest number of coins needed to make up that amount. Return -1 if impossible.',
        thinking: [
            'For each amount, I want to find the minimum coins needed.',
            'Think bottom-up: to make amount x, I can use any coin c where c <= x. Then I need dp[x - c] + 1 coins.',
            'dp[i] = min(dp[i - coin] + 1) for all valid coins.',
            'Base case: dp[0] = 0 (zero coins needed for amount 0).'
        ],
        approach: 'Create dp array of size amount+1, initialized to infinity. dp[0] = 0. For each amount from 1 to target: try each coin, dp[i] = min(dp[i], dp[i-coin] + 1). Return dp[amount] or -1 if still infinity.',
        code: {
            python: `def coinChange(coins, amount):
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    for i in range(1, amount + 1):
        for coin in coins:
            if coin <= i:
                dp[i] = min(dp[i], dp[i - coin] + 1)
    return dp[amount] if dp[amount] != float('inf') else -1`,
            java: `public int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1);
    dp[0] = 0;
    for (int i = 1; i <= amount; i++) {
        for (int coin : coins) {
            if (coin <= i) {
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
            }
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
            cpp: `int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int i = 1; i <= amount; i++) {
        for (int coin : coins) {
            if (coin <= i)
                dp[i] = min(dp[i], dp[i - coin] + 1);
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
            javascript: `function coinChange(coins, amount) {
    const dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;
    for (let i = 1; i <= amount; i++) {
        for (const coin of coins) {
            if (coin <= i) {
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
            }
        }
    }
    return dp[amount] === Infinity ? -1 : dp[amount];
}`
        },
        timeComplexity: 'O(amount × coins)',
        spaceComplexity: 'O(amount)'
    },
    {
        id: 35, title: 'Fibonacci Number', platform: 'leetcode', difficulty: 'easy', topic: 'dynamic-programming',
        tags: ['Dynamic Programming', 'Recursion', 'Math'],
        leetcodeNum: 509,
        description: 'The Fibonacci numbers form a sequence where each number is the sum of the two preceding ones: F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2). Given n, calculate F(n).',
        thinking: [
            'Fibonacci is the classic DP problem. Each number = sum of previous two.',
            'Naive recursion: F(n) = F(n-1) + F(n-2) → exponential O(2^n)!',
            'Optimization: just keep track of the last two numbers. No need for an array!',
            'This is the foundation of Dynamic Programming thinking.'
        ],
        approach: 'Use two variables to track the last two Fibonacci numbers. Iterate from 2 to n, updating them. Return the result.',
        code: {
            python: `def fib(n):
    if n <= 1:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b`,
            java: `public int fib(int n) {
    if (n <= 1) return n;
    int a = 0, b = 1;
    for (int i = 2; i <= n; i++) {
        int temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}`,
            cpp: `int fib(int n) {
    if (n <= 1) return n;
    int a = 0, b = 1;
    for (int i = 2; i <= n; i++) {
        int temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}`,
            javascript: `function fib(n) {
    if (n <= 1) return n;
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
        [a, b] = [b, a + b];
    }
    return b;
}`
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
    }
];

// =============================================
// 3. DATA — PATTERN LIBRARY
// =============================================
const patternsData = [
    {
        id: 'two-pointers',
        title: 'Two Pointers',
        icon: 'fa-solid fa-arrows-left-right',
        color: '--accent',
        description: 'Use two pointers moving toward each other or in the same direction.',
        clues: 'Sorted arrays, finding pairs, palindromes, partitioning.',
        whenToUse: [
            'The array or string is sorted (or can be sorted).',
            'You need to find a pair of elements satisfying some condition.',
            'You need to reverse or check palindrome.',
            'You want to do in-place operations with O(1) space.'
        ],
        template: `# Two Pointer Template
left, right = 0, len(arr) - 1

while left < right:
    current_sum = arr[left] + arr[right]
    
    if current_sum == target:
        # Found the answer!
        return [left, right]
    elif current_sum < target:
        left += 1   # Need bigger sum
    else:
        right -= 1  # Need smaller sum`,
        problems: ['Two Sum (sorted)', 'Valid Palindrome', 'Container With Most Water', 'Move Zeroes', 'Reverse String']
    },
    {
        id: 'sliding-window',
        title: 'Sliding Window',
        icon: 'fa-solid fa-window-maximize',
        color: '--green',
        description: 'Maintain a dynamic window that slides through the data.',
        clues: 'Contiguous subarrays/substrings, "longest/shortest with condition", fixed-size windows.',
        whenToUse: [
            'You need to find longest/shortest subarray or substring.',
            'The problem mentions "contiguous" elements.',
            'You need to track a condition over a range.',
            'Keywords: "maximum sum subarray of size k", "longest without repeating".'
        ],
        template: `# Sliding Window Template
left = 0
window = {}  # or set, or counter

for right in range(len(s)):
    # Expand: add s[right] to window
    window[s[right]] = window.get(s[right], 0) + 1
    
    # Shrink: while window is invalid
    while window_is_invalid():
        window[s[left]] -= 1
        left += 1
    
    # Update answer
    max_len = max(max_len, right - left + 1)`,
        problems: ['Longest Substring Without Repeating Characters', 'Maximum Average Subarray', 'Minimum Window Substring']
    },
    {
        id: 'binary-search',
        title: 'Binary Search',
        icon: 'fa-solid fa-magnifying-glass',
        color: '--yellow',
        description: 'Divide the search space in half each step for O(log n) search.',
        clues: 'Sorted data, finding boundaries, "minimum/maximum that satisfies condition", O(log n) requirement.',
        whenToUse: [
            'The array is sorted.',
            'You need to find a specific value or boundary.',
            'The problem has a monotonic property (if X works, X+1 also works).',
            'You need O(log n) time complexity.'
        ],
        template: `# Binary Search Template
left, right = 0, len(arr) - 1

while left <= right:
    mid = (left + right) // 2
    
    if arr[mid] == target:
        return mid          # Found!
    elif arr[mid] < target:
        left = mid + 1      # Search right half
    else:
        right = mid - 1     # Search left half

return -1  # Not found`,
        problems: ['Binary Search', 'Search Insert Position', 'First Bad Version', 'Search in Rotated Array']
    },
    {
        id: 'hashmap-freq',
        title: 'HashMap / Frequency Count',
        icon: 'fa-solid fa-hashtag',
        color: '--purple',
        description: 'Use key-value storage for O(1) lookups and frequency counting.',
        clues: 'Counting occurrences, finding duplicates, grouping elements, "two sum" style problems.',
        whenToUse: [
            'You need to count frequency of elements.',
            'You need O(1) lookup for complements or targets.',
            'You need to group elements by some property.',
            'You want to reduce O(n²) to O(n) using space.'
        ],
        template: `# Frequency Count Template
freq = {}
for item in arr:
    freq[item] = freq.get(item, 0) + 1

# Now use freq for your logic
# Example: find elements appearing more than once
for key, count in freq.items():
    if count > 1:
        print(f"{key} appears {count} times")`,
        problems: ['Two Sum', 'Valid Anagram', 'First Unique Character', 'Group Anagrams', 'Top K Frequent']
    },
    {
        id: 'stack-pattern',
        title: 'Stack-Based',
        icon: 'fa-solid fa-layer-group',
        color: '--red',
        description: 'Use LIFO (Last In, First Out) for matching, nesting, and monotonic sequences.',
        clues: 'Matching brackets, nested structures, next greater/smaller element, expression evaluation.',
        whenToUse: [
            'You need to match opening/closing brackets or tags.',
            'You need "next greater" or "next smaller" element.',
            'The problem involves nested or recursive structures.',
            'You need to evaluate expressions or undo operations.'
        ],
        template: `# Stack Template (Next Greater Element)
stack = []
result = [-1] * len(arr)

for i in range(len(arr)):
    # Pop elements smaller than current
    while stack and arr[stack[-1]] < arr[i]:
        idx = stack.pop()
        result[idx] = arr[i]  # arr[i] is next greater
    stack.append(i)`,
        problems: ['Valid Parentheses', 'Min Stack', 'Daily Temperatures', 'Next Greater Element']
    },
    {
        id: 'recursion-bt',
        title: 'Recursion / Backtracking',
        icon: 'fa-solid fa-rotate-left',
        color: '--blue',
        description: 'Solve problems by breaking them into smaller subproblems, or explore all possibilities.',
        clues: 'Tree/graph traversal, generating combinations/permutations, "find all", divide and conquer.',
        whenToUse: [
            'The problem has a naturally recursive structure (trees, nested).',
            'You need to generate all combinations or permutations.',
            'You can break the problem into similar smaller subproblems.',
            'Keywords: "all possible", "generate all", "find every".'
        ],
        template: `# Backtracking Template
def backtrack(current_state, choices):
    if is_solution(current_state):
        results.append(current_state[:])
        return
    
    for choice in choices:
        if is_valid(choice):
            current_state.append(choice)    # Make choice
            backtrack(current_state, remaining_choices)
            current_state.pop()             # Undo choice`,
        problems: ['Subsets', 'Permutations', 'Combination Sum', 'N-Queens', 'Letter Combinations']
    },
    {
        id: 'bfs-dfs',
        title: 'BFS / DFS Traversal',
        icon: 'fa-solid fa-diagram-project',
        color: '--green',
        description: 'Explore graphs and trees systematically — level-by-level (BFS) or depth-first (DFS).',
        clues: 'Shortest path, level order, connected components, island problems, tree traversal.',
        whenToUse: [
            'You need the shortest path in an unweighted graph (BFS).',
            'You need to explore all connected nodes.',
            'Tree level-order traversal.',
            'Keywords: "number of islands", "shortest path", "connected components".'
        ],
        template: `# BFS Template
from collections import deque

queue = deque([start_node])
visited = {start_node}

while queue:
    node = queue.popleft()
    # Process node
    
    for neighbor in get_neighbors(node):
        if neighbor not in visited:
            visited.add(neighbor)
            queue.append(neighbor)`,
        problems: ['Number of Islands', 'Binary Tree Level Order', 'Rotting Oranges', 'Word Ladder']
    },
    {
        id: 'dp',
        title: 'Dynamic Programming',
        icon: 'fa-solid fa-table-cells-large',
        color: '--yellow',
        description: 'Break problems into overlapping subproblems and store results to avoid recomputation.',
        clues: 'Optimal substructure, overlapping subproblems, "minimum/maximum", counting ways.',
        whenToUse: [
            'The problem asks for minimum/maximum/count of ways.',
            'Making a choice at each step affects future choices.',
            'You can define the problem in terms of smaller subproblems.',
            'Brute force recursion has many repeated calculations.'
        ],
        template: `# DP Template (Bottom-Up)
# 1. Define state: dp[i] = answer for subproblem i
dp = [0] * (n + 1)

# 2. Base case
dp[0] = base_value

# 3. Transition
for i in range(1, n + 1):
    dp[i] = best_of(dp[i-1] + cost, dp[i-2] + cost)

# 4. Answer
return dp[n]`,
        problems: ['Climbing Stairs', 'House Robber', 'Coin Change', 'Longest Common Subsequence']
    },
    {
        id: 'greedy',
        title: 'Greedy',
        icon: 'fa-solid fa-bolt',
        color: '--orange',
        description: 'Make the locally optimal choice at each step, hoping it leads to a globally optimal solution.',
        clues: 'Activity selection, interval scheduling, making change, "minimum number of".',
        whenToUse: [
            'Making the best local choice leads to the best global result.',
            'The problem has "optimal substructure" without overlapping subproblems.',
            'Sorting helps reveal the greedy strategy.',
            'Keywords: "minimum number of", "maximum events", "earliest finish".'
        ],
        template: `# Greedy Template (Interval Scheduling)
# Sort by end time
intervals.sort(key=lambda x: x[1])

count = 0
last_end = float('-inf')

for start, end in intervals:
    if start >= last_end:
        count += 1
        last_end = end

return count`,
        problems: ['Jump Game', 'Best Time to Buy and Sell Stock', 'Container With Most Water']
    },
    {
        id: 'prefix-sum',
        title: 'Prefix Sum',
        icon: 'fa-solid fa-chart-line',
        color: '--accent',
        description: 'Precompute cumulative sums to answer range queries in O(1).',
        clues: 'Range sum queries, subarray sums, "sum between index i and j".',
        whenToUse: [
            'You need to calculate sum of a subarray multiple times.',
            'Range sum queries.',
            'Finding subarrays with a specific sum.',
            'Any problem where you need cumulative totals.'
        ],
        template: `# Prefix Sum Template
prefix = [0] * (len(arr) + 1)
for i in range(len(arr)):
    prefix[i + 1] = prefix[i] + arr[i]

# Sum of arr[l..r] (inclusive)
def range_sum(l, r):
    return prefix[r + 1] - prefix[l]`,
        problems: ['Running Sum of 1d Array', 'Subarray Sum Equals K', 'Product of Array Except Self']
    },
    {
        id: 'merge-intervals',
        title: 'Merge Intervals',
        icon: 'fa-solid fa-compress',
        color: '--red',
        description: 'Handle overlapping intervals by sorting and merging.',
        clues: 'Overlapping ranges, meeting rooms, insert interval, time conflicts.',
        whenToUse: [
            'The problem deals with intervals/ranges.',
            'You need to merge overlapping intervals.',
            'Finding gaps or conflicts in schedules.',
            'Keywords: "overlapping", "merge", "intervals".'
        ],
        template: `# Merge Intervals Template
intervals.sort(key=lambda x: x[0])  # Sort by start
merged = [intervals[0]]

for start, end in intervals[1:]:
    if start <= merged[-1][1]:  # Overlapping
        merged[-1][1] = max(merged[-1][1], end)
    else:
        merged.append([start, end])

return merged`,
        problems: ['Merge Intervals', 'Insert Interval', 'Meeting Rooms']
    },
    {
        id: 'monotonic-stack',
        title: 'Monotonic Stack',
        icon: 'fa-solid fa-stairs',
        color: '--purple',
        description: 'Maintain a stack in increasing or decreasing order for efficient comparisons.',
        clues: 'Next greater/smaller element, largest rectangle, stock span, temperature problems.',
        whenToUse: [
            'You need the "next greater" or "next smaller" element for each position.',
            'The brute force involves nested loops comparing elements.',
            'Problems involving spans, histograms, or skylines.',
            'You need to maintain relative ordering efficiently.'
        ],
        template: `# Monotonic Decreasing Stack (Next Greater Element)
stack = []  # Stores indices
result = [-1] * len(arr)

for i in range(len(arr)):
    while stack and arr[stack[-1]] < arr[i]:
        result[stack.pop()] = arr[i]
    stack.append(i)`,
        problems: ['Next Greater Element', 'Daily Temperatures', 'Largest Rectangle in Histogram']
    }
];

// =============================================
// 4. DATA — DAILY QUOTES
// =============================================
const quotes = [
    "The only way to learn DSA is to practice it every single day. — Consistency beats talent.",
    "Don't memorize solutions. Understand patterns, and solutions will come naturally.",
    "Every expert was once a beginner. Keep solving, keep learning. 🚀",
    "If you're stuck, that means you're learning. Embrace the struggle.",
    "One problem a day keeps the FAANG rejection away. 😄",
    "The best time to start was yesterday. The next best time is NOW.",
    "You don't have to be great to start, but you have to start to be great.",
    "Struggling with a problem for 30 minutes teaches more than reading 10 solutions.",
    "Progress, not perfection. Every solved problem is a step forward.",
    "Think first, code later. The best programmers spend 80% of time thinking.",
    "Debugging is like being a detective in a crime movie where you're also the criminal.",
    "It's not about how many problems you solve, but how deeply you understand each one."
];

// =============================================
// 5. STATE MANAGEMENT
// =============================================
let appState = JSON.parse(localStorage.getItem('dsaCompanionState')) || {
    streak: 0,
    lastVisitDate: null,
    problemsSolved: 0,
    topicsStudied: [],
    patternsLearned: [],
    mistakes: [],
    dailyTasks: {},
    expandedProblems: []
};

function saveState() {
    localStorage.setItem('dsaCompanionState', JSON.stringify(appState));
}

function updateStreak() {
    const today = new Date().toDateString();
    if (appState.lastVisitDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (appState.lastVisitDate === yesterday.toDateString()) {
            appState.streak++;
        } else if (appState.lastVisitDate !== null) {
            appState.streak = 1;
        } else {
            appState.streak = 1;
        }
        appState.lastVisitDate = today;
        saveState();
    }
}

// =============================================
// 6. NAVIGATION
// =============================================
const navLinks = document.querySelectorAll('.nav-links li');
const views = document.querySelectorAll('.view');
const sidebar = document.getElementById('sidebar');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const sidebarOverlay = document.getElementById('sidebar-overlay');

function navigateTo(targetId) {
    navLinks.forEach(l => l.classList.remove('active'));
    const targetLink = document.querySelector(`[data-target="${targetId}"]`);
    if (targetLink) targetLink.classList.add('active');

    views.forEach(view => {
        view.classList.remove('active');
        if (view.id === targetId) view.classList.add('active');
    });

    // Close mobile sidebar & reset scroll
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
    document.querySelector('.main-content').scrollTop = 0;

    // Reset sub-views
    if (targetId === 'fundamentals') {
        document.getElementById('fundamentals-list').style.display = 'block';
        document.getElementById('fundamental-detail-view').classList.remove('active');
    }
    if (targetId === 'patterns') {
        document.getElementById('patterns-list').style.display = 'block';
        document.getElementById('pattern-detail-view').classList.remove('active');
    }
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navigateTo(link.getAttribute('data-target'));
    });
});

// Quick action buttons
document.querySelectorAll('.quick-action-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        navigateTo(btn.dataset.action);
    });
});

// Mobile menu
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        sidebarOverlay.classList.toggle('active');
    });
}
if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('active');
    });
}

// =============================================
// 7. DASHBOARD RENDERING
// =============================================
function renderDashboard() {
    // Stats
    document.getElementById('streak-value').textContent = appState.streak + (appState.streak === 1 ? ' day' : ' days');
    document.getElementById('sidebar-streak').textContent = appState.streak;
    document.getElementById('problems-solved').textContent = appState.problemsSolved;
    document.getElementById('topics-studied').textContent = appState.topicsStudied.length;
    document.getElementById('patterns-learned').textContent = appState.patternsLearned.length;

    // Daily quote
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    document.getElementById('daily-quote').textContent = quotes[dayOfYear % quotes.length];

    // Daily tasks
    const today = new Date().toDateString();
    if (!appState.dailyTasks[today]) {
        appState.dailyTasks[today] = generateDailyTasks();
        saveState();
    }

    const taskList = document.getElementById('daily-tasks');
    taskList.innerHTML = '';
    const tasks = appState.dailyTasks[today];
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = task.completed ? 'completed' : '';
        li.innerHTML = `
            <input type="checkbox" id="daily-task-${index}" ${task.completed ? 'checked' : ''}>
            <label for="daily-task-${index}">
                <span class="task-tag ${task.type}">${task.type}</span>
                ${task.text}
            </label>
        `;
        const checkbox = li.querySelector('input');
        checkbox.addEventListener('change', (e) => {
            task.completed = e.target.checked;
            if (e.target.checked) {
                li.classList.add('completed');
            } else {
                li.classList.remove('completed');
            }
            saveState();
        });
        taskList.appendChild(li);
    });
}

function generateDailyTasks() {
    const topicIndex = Math.floor(Math.random() * fundamentalsData.length);
    const topic = fundamentalsData[topicIndex];
    const easyProblems = problemsData.filter(p => p.difficulty === 'easy');
    const medProblems = problemsData.filter(p => p.difficulty === 'medium');
    const randomEasy = easyProblems[Math.floor(Math.random() * easyProblems.length)];
    const randomMed = medProblems[Math.floor(Math.random() * medProblems.length)];

    return [
        { type: 'concept', text: `Study: ${topic.title} fundamentals`, completed: false },
        { type: 'problem', text: `Solve: ${randomEasy.title} (Easy)`, completed: false },
        { type: 'problem', text: `Solve: ${randomMed.title} (Medium)`, completed: false },
        { type: 'logic', text: 'Practice the 6-step problem solving framework', completed: false }
    ];
}

// =============================================
// 8. FUNDAMENTALS RENDERING
// =============================================
function renderFundamentals() {
    const grid = document.getElementById('fundamentals-grid');
    grid.innerHTML = '';

    fundamentalsData.forEach(topic => {
        const card = document.createElement('div');
        card.className = 'fundamental-card glass-card';
        const studied = appState.topicsStudied.includes(topic.id);
        card.innerHTML = `
            <div class="card-icon"><i class="${topic.icon}"></i></div>
            <h3>${topic.title} ${studied ? '✅' : ''}</h3>
            <p>${topic.description}</p>
            <div class="topic-count">${topic.sections.length} lessons • ${topic.keyConcepts.length} key concepts</div>
        `;
        card.addEventListener('click', () => showFundamentalDetail(topic));
        grid.appendChild(card);
    });
}

function showFundamentalDetail(topic) {
    document.getElementById('fundamentals-list').style.display = 'none';
    const detailView = document.getElementById('fundamental-detail-view');
    detailView.classList.add('active');

    // Mark as studied
    if (!appState.topicsStudied.includes(topic.id)) {
        appState.topicsStudied.push(topic.id);
        saveState();
        renderDashboard();
    }

    detailView.innerHTML = `
        <button class="back-btn" id="fund-back-btn"><i class="fa-solid fa-arrow-left"></i> Back to Topics</button>
        <div class="lesson-content">
            <h2>${topic.title}</h2>
            <p class="lesson-subtitle">${topic.description}</p>

            <div class="analogy-box">
                <div class="analogy-label">💡 Real-Life Analogy</div>
                <p>${topic.analogy}</p>
            </div>

            ${topic.sections.map(section => `
                <div class="lesson-section">
                    <h3>${section.title}</h3>
                    <div>${section.content}</div>
                </div>
            `).join('')}

            <div class="lesson-section">
                <h3>🔑 Key Concepts to Remember</h3>
                <div class="key-concepts">
                    ${topic.keyConcepts.map(c => `<span class="concept-tag">${c}</span>`).join('')}
                </div>
            </div>
        </div>
    `;

    document.getElementById('fund-back-btn').addEventListener('click', () => {
        detailView.classList.remove('active');
        document.getElementById('fundamentals-list').style.display = 'block';
        renderFundamentals();
    });
}

// =============================================
// 9. PROBLEM BANK RENDERING
// =============================================
function renderProblems(filteredProblems = null) {
    const list = document.getElementById('problems-list');
    const problems = filteredProblems || problemsData;

    document.getElementById('problems-count').textContent = `Showing ${problems.length} of ${problemsData.length} problems`;

    list.innerHTML = '';

    problems.forEach((problem, idx) => {
        const card = document.createElement('div');
        card.className = 'problem-card glass-card';
        card.id = `problem-${problem.id}`;

        const platformLabel = problem.platform === 'leetcode'
            ? (problem.leetcodeNum ? `LC #${problem.leetcodeNum}` : 'LeetCode')
            : 'CodeChef';

        card.innerHTML = `
            <div class="problem-header">
                <div class="problem-title-area">
                    <span class="problem-number">${idx + 1}.</span>
                    <span class="problem-title">${problem.title}</span>
                </div>
                <div class="problem-badges">
                    <span class="badge ${problem.difficulty}">${problem.difficulty}</span>
                    <span class="badge ${problem.platform}">${platformLabel}</span>
                    <i class="fa-solid fa-chevron-down problem-expand-icon"></i>
                </div>
            </div>
            <div class="problem-detail">
                <div class="problem-detail-inner">
                    <div class="problem-statement">${problem.description}</div>

                    <div class="thinking-section">
                        <div class="section-title"><i class="fa-solid fa-brain"></i> How to Think About This (Step by Step)</div>
                        <ol class="thinking-steps">
                            ${problem.thinking.map(step => `<li>${step}</li>`).join('')}
                        </ol>
                    </div>

                    <div class="approach-section">
                        <div class="section-title"><i class="fa-solid fa-route"></i> Approach</div>
                        <div class="approach-box">${problem.approach}</div>
                    </div>

                    <div class="code-section">
                        <div class="section-title"><i class="fa-solid fa-code"></i> Code in 4 Languages</div>
                        <div class="code-tabs">
                            <button class="code-tab active" data-lang="python" data-problem="${problem.id}"><i class="fa-brands fa-python"></i> Python</button>
                            <button class="code-tab" data-lang="java" data-problem="${problem.id}"><i class="fa-brands fa-java"></i> Java</button>
                            <button class="code-tab" data-lang="cpp" data-problem="${problem.id}">C++</button>
                            <button class="code-tab" data-lang="javascript" data-problem="${problem.id}"><i class="fa-brands fa-js"></i> JavaScript</button>
                        </div>
                        <div class="code-block-wrapper">
                            <pre class="code-block active" data-lang="python" data-problem="${problem.id}">${escapeHtml(problem.code.python)}</pre>
                            <pre class="code-block" data-lang="java" data-problem="${problem.id}">${escapeHtml(problem.code.java)}</pre>
                            <pre class="code-block" data-lang="cpp" data-problem="${problem.id}">${escapeHtml(problem.code.cpp)}</pre>
                            <pre class="code-block" data-lang="javascript" data-problem="${problem.id}">${escapeHtml(problem.code.javascript)}</pre>
                            <button class="copy-btn" data-problem="${problem.id}"><i class="fa-regular fa-copy"></i> Copy</button>
                        </div>
                    </div>

                    <div class="complexity-section">
                        <div class="section-title"><i class="fa-solid fa-gauge-high"></i> Complexity</div>
                        <div class="complexity-row">
                            <div class="complexity-badge">
                                <span class="label">Time:</span>
                                <span class="value">${problem.timeComplexity}</span>
                            </div>
                            <div class="complexity-badge">
                                <span class="label">Space:</span>
                                <span class="value">${problem.spaceComplexity}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Expand/collapse
        const header = card.querySelector('.problem-header');
        header.addEventListener('click', () => {
            card.classList.toggle('expanded');
        });

        list.appendChild(card);
    });

    // Code tab switching
    document.querySelectorAll('.code-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.stopPropagation();
            const lang = tab.dataset.lang;
            const problemId = tab.dataset.problem;

            // Update tabs
            document.querySelectorAll(`.code-tab[data-problem="${problemId}"]`).forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Update code blocks
            document.querySelectorAll(`.code-block[data-problem="${problemId}"]`).forEach(block => {
                block.classList.remove('active');
                if (block.dataset.lang === lang) block.classList.add('active');
            });
        });
    });

    // Copy buttons
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const problemId = btn.dataset.problem;
            const activeBlock = document.querySelector(`.code-block.active[data-problem="${problemId}"]`);
            if (activeBlock) {
                navigator.clipboard.writeText(activeBlock.textContent).then(() => {
                    btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
                    btn.classList.add('copied');
                    setTimeout(() => {
                        btn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy';
                        btn.classList.remove('copied');
                    }, 2000);
                });
            }
        });
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Search & Filter
const searchInput = document.getElementById('problem-search');
const filterTopic = document.getElementById('filter-topic');
const filterDifficulty = document.getElementById('filter-difficulty');
const filterPlatform = document.getElementById('filter-platform');

function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase();
    const topic = filterTopic.value;
    const difficulty = filterDifficulty.value;
    const platform = filterPlatform.value;

    const filtered = problemsData.filter(p => {
        const matchSearch = !searchTerm ||
            p.title.toLowerCase().includes(searchTerm) ||
            p.topic.toLowerCase().includes(searchTerm) ||
            p.tags.some(t => t.toLowerCase().includes(searchTerm)) ||
            (p.leetcodeNum && p.leetcodeNum.toString().includes(searchTerm));
        const matchTopic = topic === 'all' || p.topic === topic;
        const matchDiff = difficulty === 'all' || p.difficulty === difficulty;
        const matchPlatform = platform === 'all' || p.platform === platform;
        return matchSearch && matchTopic && matchDiff && matchPlatform;
    });

    renderProblems(filtered);
}

searchInput.addEventListener('input', applyFilters);
filterTopic.addEventListener('change', applyFilters);
filterDifficulty.addEventListener('change', applyFilters);
filterPlatform.addEventListener('change', applyFilters);

// =============================================
// 10. PATTERN LIBRARY RENDERING
// =============================================
function renderPatterns() {
    const grid = document.getElementById('pattern-grid');
    grid.innerHTML = '';

    patternsData.forEach(pattern => {
        const card = document.createElement('div');
        card.className = 'pattern-card glass-card';
        const learned = appState.patternsLearned.includes(pattern.id);
        const colorVar = pattern.color;

        card.innerHTML = `
            <div class="pattern-icon" style="background: rgba(var(${colorVar}-rgb, 129, 140, 248), 0.1); color: var(${colorVar});">
                <i class="${pattern.icon}"></i>
            </div>
            <h3>${pattern.title} ${learned ? '✅' : ''}</h3>
            <p class="pattern-clue"><strong>Clues:</strong> ${pattern.clues}</p>
            <div class="pattern-count">${pattern.problems.length} related problems</div>
        `;
        card.addEventListener('click', () => showPatternDetail(pattern));
        grid.appendChild(card);
    });
}

function showPatternDetail(pattern) {
    document.getElementById('patterns-list').style.display = 'none';
    const detailView = document.getElementById('pattern-detail-view');
    detailView.classList.add('active');

    // Mark as learned
    if (!appState.patternsLearned.includes(pattern.id)) {
        appState.patternsLearned.push(pattern.id);
        saveState();
        renderDashboard();
    }

    detailView.innerHTML = `
        <button class="back-btn" id="pattern-back-btn"><i class="fa-solid fa-arrow-left"></i> Back to Patterns</button>
        <div class="lesson-content">
            <h2>${pattern.title}</h2>
            <p class="lesson-subtitle">${pattern.description}</p>

            <div class="lesson-section">
                <h3>🔍 When to Use This Pattern</h3>
                <ul>
                    ${pattern.whenToUse.map(w => `<li>${w}</li>`).join('')}
                </ul>
            </div>

            <div class="lesson-section">
                <h3>📝 Template Code (Python)</h3>
                <pre class="template-code-block">${escapeHtml(pattern.template)}</pre>
            </div>

            <div class="lesson-section">
                <h3>🔗 Problems Using This Pattern</h3>
                <div class="key-concepts">
                    ${pattern.problems.map(p => `<span class="concept-tag">${p}</span>`).join('')}
                </div>
            </div>
        </div>
    `;

    document.getElementById('pattern-back-btn').addEventListener('click', () => {
        detailView.classList.remove('active');
        document.getElementById('patterns-list').style.display = 'block';
        renderPatterns();
    });
}

// =============================================
// 11. PROBLEM SOLVER FRAMEWORK
// =============================================
const nextStepBtns = document.querySelectorAll('.next-step-btn');
const steps = document.querySelectorAll('.framework-steps .step');

nextStepBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const currentStep = btn.closest('.step');
        const targetStepId = btn.getAttribute('data-next');
        const targetStep = document.getElementById(targetStepId);

        currentStep.classList.remove('active');
        targetStep.classList.add('active');
        targetStep.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
});

// Mark completed button
const markCompleteBtn = document.getElementById('mark-complete-btn');
if (markCompleteBtn) {
    markCompleteBtn.addEventListener('click', () => {
        appState.problemsSolved++;
        saveState();
        renderDashboard();

        // Visual feedback
        markCompleteBtn.innerHTML = '<i class="fa-solid fa-check-double"></i> Completed! 🚀';
        markCompleteBtn.style.background = 'var(--green)';

        setTimeout(() => {
            // Reset solver
            steps.forEach(s => s.classList.remove('active'));
            document.getElementById('step-understand').classList.add('active');
            document.querySelectorAll('.problem-area textarea, .problem-area input[type="text"]').forEach(input => {
                input.value = '';
            });
            markCompleteBtn.innerHTML = '<i class="fa-solid fa-check"></i> Mark as Completed';
            markCompleteBtn.style.background = '';

            // Reset hints
            currentHint = 1;
            document.querySelectorAll('.hint').forEach(hint => hint.classList.add('hidden'));
            revealHintBtn.innerHTML = '<i class="fa-solid fa-lightbulb"></i> I\'m stuck, give me a hint';
            revealHintBtn.disabled = false;
            revealHintBtn.style.opacity = '1';
        }, 2000);
    });
}

// =============================================
// 12. HINT SYSTEM
// =============================================
const revealHintBtn = document.getElementById('reveal-hint-btn');
const resetHintsBtn = document.getElementById('reset-hints-btn');
let currentHint = 1;
const maxHints = 4;

if (revealHintBtn) {
    revealHintBtn.addEventListener('click', () => {
        if (currentHint <= maxHints) {
            const hintElement = document.getElementById(`hint-${currentHint}`);
            if (hintElement) {
                hintElement.classList.remove('hidden');
                currentHint++;
            }
        }

        if (currentHint > maxHints) {
            revealHintBtn.innerHTML = '<i class="fa-solid fa-ban"></i> No more hints available';
            revealHintBtn.disabled = true;
            revealHintBtn.style.opacity = '0.5';
        }
    });
}

if (resetHintsBtn) {
    resetHintsBtn.addEventListener('click', () => {
        currentHint = 1;
        document.querySelectorAll('.hint').forEach(hint => hint.classList.add('hidden'));
        revealHintBtn.innerHTML = '<i class="fa-solid fa-lightbulb"></i> I\'m stuck, give me a hint';
        revealHintBtn.disabled = false;
        revealHintBtn.style.opacity = '1';
    });
}

// =============================================
// 13. MISTAKE NOTEBOOK
// =============================================
const addMistakeBtn = document.getElementById('add-mistake-btn');
const mistakeTypeInput = document.getElementById('mistake-type');
const mistakeDescInput = document.getElementById('mistake-desc');

function renderMistakes() {
    const ul = document.getElementById('mistakes-ul');
    ul.innerHTML = '';

    if (appState.mistakes.length === 0) {
        ul.innerHTML = '<div class="no-mistakes"><i class="fa-solid fa-check-circle"></i><p>No mistakes logged yet. Keep learning!</p></div>';
        return;
    }

    const reversed = [...appState.mistakes].reverse();
    reversed.forEach((mistake, index) => {
        const realIndex = appState.mistakes.length - 1 - index;
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="mistake-badge ${mistake.type}">${mistake.type}</span>
            <span>${mistake.desc}</span>
            <button class="delete-mistake-btn" data-index="${realIndex}"><i class="fa-solid fa-trash-can"></i></button>
        `;
        li.querySelector('.delete-mistake-btn').addEventListener('click', () => {
            appState.mistakes.splice(realIndex, 1);
            saveState();
            renderMistakes();
        });
        ul.appendChild(li);
    });
}

if (addMistakeBtn) {
    addMistakeBtn.addEventListener('click', () => {
        const type = mistakeTypeInput.value;
        const desc = mistakeDescInput.value.trim();
        if (desc) {
            appState.mistakes.push({ type, desc, date: new Date().toISOString() });
            saveState();
            renderMistakes();
            mistakeDescInput.value = '';
        }
    });

    // Allow Enter key to submit
    mistakeDescInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addMistakeBtn.click();
        }
    });
}

// =============================================
// 14. INITIALIZATION
// =============================================
updateStreak();
renderDashboard();
renderFundamentals();
renderProblems();
renderPatterns();
renderMistakes();

}); // End DOMContentLoaded
