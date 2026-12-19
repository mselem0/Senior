// English translations for the 41 legacy C++ PDF days (sourceVersion === 1).
export const EN_LEGACY = {
  1: {
    read: [['Start of Ch. 2', 'Before "Expressions"']],
    focus: [
      'Difference between int and char and how each is stored',
      'cin reads up to the first whitespace',
      'What #include and using namespace std do',
    ],
    skim: ['The section on comments and whitespace — you already know this from PHP'],
    recall: [
      "What is the difference between endl and '\\n'?",
      'How do you compute ceiling integer division (like 617A: ceil(x / 5)) cleanly using only integers without double?',
      'Write from memory a program that reads two numbers and prints their sum.',
    ],
    problems: {
      '4A': 'if and % only',
      '617A': 'Ceiling division',
    },
    optionalProblems: {
      '1A': 'long long and ceiling division without double',
      '50A': 'Simple arithmetic',
    },
  },
  2: {
    read: [['"Expressions" section', 'End of Ch. 2 (through the Exercises)']],
    focus: [
      'Type conversion and casts — static_cast',
      'Integer division 7/2 and % with negative numbers',
      'i++ vs ++i',
    ],
    skim: ['setw and iomanip — you will rarely need them'],
    exercises: 'Ch. 2: *1, *2, *3 + Exercise 9 or 10',
    recall: [
      'What does (double)7/2 evaluate to? And (double)(7/2)?',
      'What is the difference between static_cast and (int)x?',
      'When does int overflow? Roughly what is its maximum value?',
    ],
    problems: {
      'subtract-the-product-and-sum-of-digits-of-an-integer': '% 10 and / 10',
    },
    optionalProblems: {
      '546A': 'long long and arithmetic series sum',
      'palindrome-number': 'Reverse the number without using a string',
      '977A': 'Simple loop',
    },
  },
  3: {
    read: [['Start of Ch. 3', 'Before "The else...if Construction"']],
    focus: [
      'for loop variations',
      'Difference between while and do-while',
    ],
    skim: [
      'You already know almost all of this chapter — skim fast, focus on syntax only, finish in 45 minutes, and spend more time on problems',
    ],
    recall: [
      'When would you use do-while instead of while?',
      'Write a loop that prints even numbers from 1 to 100 in 3 different ways.',
      'What happens if you forget to increment the counter in a while loop?',
    ],
    problems: {
      'fizz-buzz': 'loop + if',
      'number-of-steps-to-reduce-a-number-to-zero': 'while loop',
    },
    optionalProblems: {
      '791A': 'while loop',
      '116A': 'Track the running maximum',
    },
  },
  4: {
    read: [['"The else...if Construction" section', 'End of Ch. 3 (through the Exercises)']],
    focus: [
      'switch and fall-through when you forget break',
      'Short-circuit evaluation in && and ||',
      'The conditional operator ?:',
    ],
    skim: ['goto — do not use it at all'],
    exercises: 'Ch. 3: *1, *2, *3, *4 + Exercise 12',
    recall: [
      'What is short-circuit evaluation? Write an example that guards against division by zero.',
      'What happens in a switch statement if you omit break?',
      'When is continue clearer than a large if block?',
    ],
    problems: {
      '282A': 'Simple string + if',
      '231A': 'Counting',
    },
    optionalProblems: {
      'reverse-integer': 'Overflow check',
      'sqrtx': 'Loop or simple binary search',
    },
  },
  5: {
    read: [['Start of Ch. 4', 'End of Ch. 4 (through the Exercises)']],
    focus: [
      'Nested structs (a struct inside a struct)',
      'enum and how it is actually an int underneath',
    ],
    skim: ['The playing cards example — just grasp the idea'],
    exercises: 'Ch. 4: *1, *2, *3 + Exercise 7',
    recall: [
      'The difference between struct and class in C++ is one word — what is it?',
      'Write a Point struct and a function that computes the distance between two points (on paper).',
      'Why is enum class better than plain enum? (Look it up after answering.)',
    ],
    problems: {
      'rectangle-overlap': 'struct Rect and the overlap condition',
      'average-salary-excluding-the-minimum-and-maximum-salary': 'min/max',
    },
    optionalProblems: {
      '158A': 'Array',
      '69A': 'Struct for a 3D vector',
    },
  },
  6: {
    recall: [
      'Write down on paper everything you learned this week without looking — then compare with Chapters 2–4.',
      'What mistake did you make most often in the problems? (Overflow? Reading input?)',
      'How do C++ and PHP differ on types (static vs dynamic typing)?',
    ],
    problems: {
      '1A': 'long long and ceiling division without double',
      'palindrome-number': 'Reverse the number without using a string',
    },
    optionalProblems: {
      '69A': 'Struct for a 3D vector',
    },
  },
  8: {
    read: [['Start of Ch. 5', 'Before "Reference Arguments"']],
    focus: [
      'Declaration (prototype) vs definition',
      'Passing by value — a copy is made',
    ],
    skim: ['First 5 pages — intuitive for you'],
    recall: [
      'Why does C++ require a prototype before calling a function while PHP does not?',
      'If you pass a large struct by value, what happens in memory?',
      'Write a function that returns the largest of 3 numbers.',
    ],
    problems: {
      'fibonacci-number': 'Function + loop',
      'find-numbers-with-even-number-of-digits': 'Helper function',
    },
    optionalProblems: {
      'n-th-tribonacci-number': 'Same idea',
      '263A': '2D + abs',
    },
  },
  9: {
    read: [['"Reference Arguments" section', 'Before "Scope and Storage Class"']],
    focus: [
      'References (&) — the most important topic today',
      'Recursion and the base case',
      'Default arguments',
    ],
    recall: [
      'Write swap(int&, int&) and explain why swap(int, int) will not work.',
      'What is stack overflow in recursion?',
      'When should you use const T& instead of T?',
    ],
    problems: {
      'reverse-string': 'Swap by reference',
      'power-of-two': 'Recursion',
    },
    optionalProblems: {
      'power-of-three': 'Recursion',
      '136A': 'Array indexing',
    },
  },
  10: {
    read: [['"Scope and Storage Class" section', 'End of Ch. 5 (through the Exercises)']],
    focus: [
      'local vs global vs static local',
      'Returning by reference — and the danger of returning a reference to a local variable',
    ],
    note: "Today's LeetCode problems are a logic warm-up (LeetCode rarely tests scope/static/const). The real practice for this topic is the Ch. 5 exercises; also write a nextId() function using a static local and take inputs as const&.",
    exercises: 'Ch. 5: *1, *2, *3, *4 + Exercise 10',
    recall: [
      'How long does a static local variable live?',
      'Why is returning int& to a local variable a disaster?',
      'What is a prefix sum and why does it save time?',
    ],
    problems: {
      'running-sum-of-1d-array': 'Prefix sum — first time seeing it; take the input as const vector<int>& and return a new vector',
      'concatenation-of-array': 'vector — const& input, return the result by value (never a reference to a local)',
    },
    optionalProblems: {
      '467A': 'Counting',
      'final-value-of-variable-after-performing-operations': 'Strings',
    },
  },
  11: {
    read: [['Start of Ch. 6', 'Before "Member Functions Defined Outside the Class"']],
    focus: [
      'Constructor and initializer list',
      'When the destructor is called',
      'private / public',
    ],
    skim: ['The graphics example'],
    recall: [
      'What is the difference between an initializer list and assignment inside the constructor body?',
      'When is the destructor called for an object on the stack?',
      'Compare a C++ class with a PHP class — name 3 differences.',
    ],
    problems: {
      'design-parking-system': 'First class',
    },
    optionalProblems: {
      'simple-bank-system': 'Class + validation',
      '734A': 'Counting in a string',
    },
  },
  12: {
    read: [['"Member Functions Defined Outside the Class" section', 'End of Ch. 6 (through the Exercises)']],
    focus: [
      'What the default copy constructor actually copies',
      'static class data',
      'const member functions',
    ],
    skim: ['The playing cards example'],
    exercises: 'Ch. 6: *1, *2, *3 + Exercise 9',
    recall: [
      'When is the copy constructor called? List 3 cases.',
      'Why should a getter be const?',
      'Where is a static member variable declared and where is it stored?',
    ],
    problems: {
      'design-an-ordered-stream': 'Class + pointer index',
      'shuffle-the-array': 'Indexing',
    },
    optionalProblems: {
      'design-hashset': 'Array or vector<bool>',
    },
  },
  13: {
    recall: [
      'by value vs by reference vs by const reference — write a comparison table.',
      'Draw an object lifecycle: constructor → copy → destructor.',
      'Re-solve a problem from Week 1 without looking.',
    ],
    problems: {
      'reverse-string': 'Swap by reference',
      'running-sum-of-1d-array': 'Prefix sum',
    },
    optionalProblems: {
      'design-parking-system': 'Basic class design',
    },
  },
  15: {
    read: [['Start of Ch. 7', 'Before "C-Strings"']],
    focus: [
      'How an array is passed to a function (not copied!)',
      '2D arrays in memory',
    ],
    skim: ['The playing cards example'],
    recall: [
      'Why does sizeof(arr) inside a function return the size of a pointer?',
      'A 2D array is stored in row-major order — what does that mean?',
      'array vs vector: when do you use each?',
    ],
    problems: {
      'how-many-numbers-are-smaller-than-the-current-number': 'Nested loops then counting',
      'transpose-matrix': '2D',
    },
    optionalProblems: {
      'matrix-diagonal-sum': '2D indexing',
      'richest-customer-wealth': '2D array',
      '266B': 'Simulation',
    },
  },
  16: {
    read: [['"C-Strings" section', 'End of Ch. 7 (through the Exercises)']],
    focus: [
      "The '\\0' terminator at the end of a C-string",
      'std::string: find, substr, compare',
    ],
    skim: ['A User-Defined String Type — just understand the idea'],
    exercises: 'Ch. 7: *1, *2, *3 + Exercise 8',
    recall: [
      'What is a buffer overflow in a C-string?',
      'What does s.substr(2, 3) return?',
      'Why is std::string better than char[] in 99% of cases?',
    ],
    problems: {
      '71A': 'String length',
      '112A': 'tolower + compare',
    },
    optionalProblems: {
      'longest-common-prefix': 'Strings',
      'length-of-last-word': 'Scan from the end',
    },
  },
  17: {
    read: [['Start of Ch. 8', 'Before "Data Conversion"']],
    focus: [
      'operator+ as a member function',
      'Prefix vs postfix ++',
      'operator[]',
    ],
    extra: 'Write a Fraction class with +, -, *, and == and test it in main.',
    recall: [
      'Why does postfix ++ take a dummy int parameter?',
      'Why does operator[] return a reference?',
      'When is operator overloading a bad idea?',
    ],
    problems: {
      'roman-to-integer': 'map or switch',
      'defanging-an-ip-address': 'String building',
    },
    optionalProblems: {
      '339A': 'Sort characters',
    },
  },
  18: {
    read: [['"Data Conversion" section', 'End of Ch. 8 (through the Exercises)']],
    focus: [
      'Conversion constructors',
      'What explicit prevents',
    ],
    skim: ['UML Class Diagrams — quick overview'],
    exercises: 'Ch. 8: *1, *2, *3 + Exercise 7',
    recall: [
      'How can implicit conversion cause a bug? Give an example.',
      'Where do you write the explicit keyword?',
      'What does mutable do?',
    ],
    problems: {
      'add-binary': 'Add from the end',
      'add-strings': 'Same idea',
    },
    optionalProblems: {
      '236A': 'set or counting',
    },
  },
  19: {
    read: [['Start of Ch. 9', 'Before "Levels of Inheritance"']],
    focus: [
      'protected',
      'Order of constructor calls in inheritance',
      'public vs private inheritance',
    ],
    extra: 'Build Shape → Circle and Rectangle, each with its own area().',
    recall: [
      'What is the order of constructors and destructors in Base and Derived?',
      'What is the difference between protected and private?',
      'What relationship does public inheritance represent? (is-a)',
    ],
    problems: {
      'valid-palindrome': 'Two pointers',
    },
    optionalProblems: {
      'design-browser-history': 'vector + index',
      '59A': 'Count uppercase/lowercase',
    },
  },
  20: {
    recall: [
      'Write a small String class with operator+ and operator== without looking.',
      'What is the two-pointers technique? How many problems have you solved with it so far?',
      'Review the answers to the Chapters 7 and 8 Questions out loud.',
    ],
    problems: {
      'longest-common-prefix': 'Strings',
      'roman-to-integer': 'map or switch',
    },
    optionalProblems: {
      'add-binary': 'Add from the end',
    },
  },
  22: {
    read: [['"Levels of Inheritance" section', 'End of Ch. 9 (through the Exercises)']],
    focus: [
      'Aggregation vs composition',
      'Ambiguity in multiple inheritance',
    ],
    skim: ['private Derivation in EMPMULT'],
    exercises: 'Ch. 9: *1, *2, *3 + Exercise 8',
    recall: [
      'Composition over inheritance — what does it mean, and give an example from Laravel.',
      'What is the diamond problem?',
      'When should you use multiple inheritance? (Almost only for interfaces.)',
    ],
    problems: {
      '110A': 'Digits',
    },
    optionalProblems: {
      'implement-queue-using-stacks': 'Design + stack',
      'implement-stack-using-queues': 'The reverse',
    },
  },
  23: {
    read: [['Start of Ch. 10', 'Before "Pointers and C-Type Strings"']],
    focus: [
      '& and * — read slowly and draw memory diagrams on paper',
      'Pointer arithmetic',
      'Pointer vs reference',
    ],
    recall: [
      'What is *(arr + 3) equal to?',
      'Draw: int x=5; int* p=&x; int** pp=&p;',
      'When do you use a pointer and when do you use a reference?',
    ],
    problems: {
      'move-zeroes': 'Two pointers',
      'remove-duplicates-from-sorted-array': 'Slow/fast pointer',
    },
    optionalProblems: {
      'squares-of-a-sorted-array': 'Two pointers from both ends',
      'merge-sorted-array': 'Merge from the back',
    },
  },
  24: {
    read: [['"Pointers and C-Type Strings" section', 'Before "A Linked List Example"']],
    focus: [
      'new, delete, and delete[]',
      'Memory leaks',
      'Pointers to objects and ->',
    ],
    recall: [
      'What is the difference between delete and delete[]?',
      'What is a memory leak? Write code that creates one.',
      'Stack vs heap — who manages each one?',
    ],
    problems: {
      'reverse-vowels-of-a-string': 'Two pointers',
      'reverse-string-ii': 'Indexing',
    },
    optionalProblems: {
      'merge-strings-alternately': 'Two pointers',
    },
  },
  25: {
    read: [['"A Linked List Example" section', 'Before "Simulation: A Horse Race"']],
    focus: [
      'Linked list — write it yourself from memory after reading',
      'Pointer to pointer',
    ],
    skim: ['A Parsing Example — just understand the idea'],
    recall: [
      'Trace reversing the linked list 1→2→3 step by step.',
      'Why does a dummy node simplify linked list code?',
      'How does slow/fast find the middle of a linked list?',
    ],
    problems: {
      'reverse-linked-list': 'The most important pointers problem',
      'merge-two-sorted-lists': 'Dummy node',
    },
    optionalProblems: {
      'middle-of-the-linked-list': 'Slow/fast pointers',
      'remove-duplicates-from-sorted-list': 'next->next',
    },
  },
  26: {
    read: [['"Simulation: A Horse Race" section', 'End of Ch. 10 (through the Exercises)']],
    focus: [
      'Debugging pointers',
      'The Questions at the end of the chapter — answer all of them',
    ],
    skim: ['Horse Race and UML State Diagrams — skim quickly'],
    exercises: 'Ch. 10: *1, *2, *3, *4 + Exercise 10',
    recall: [
      'What is a dangling pointer?',
      'What is nullptr and why is it better than NULL?',
      'Floyd cycle detection — explain it out loud to yourself.',
    ],
    problems: {
      'linked-list-cycle': 'Floyd cycle detection',
      'remove-linked-list-elements': 'Dummy node',
    },
    optionalProblems: {
      'design-linked-list': 'Full class using pointers',
      'valid-parentheses': 'Stack',
    },
  },
  27: {
    recall: [
      'Write a complete linked list (insert, delete, print, reverse) in 30 minutes without references.',
      'Draw the stack and heap for a program using new.',
      'This is the most important week — if pointers still feel shaky, repeat Day 23.',
    ],
    problems: {
      'reverse-linked-list': 'Pointer reversal',
      'merge-two-sorted-lists': 'Dummy node',
    },
    optionalProblems: {
      'design-linked-list': 'Full class using pointers',
    },
  },
  29: {
    read: [['Start of Ch. 11', 'Before "Friend Functions"']],
    focus: [
      'virtual and late binding',
      'pure virtual and abstract classes',
      'virtual destructor — why it is required',
    ],
    extra: 'Extend Shape from the Inheritance basics day: make area() pure virtual, store Shape* in a vector<Shape*>, and loop over it.',
    recall: [
      'What happens if the destructor is not virtual and you delete a Base*?',
      'Roughly what is a vtable?',
      'Abstract class in C++ vs interface in PHP.',
    ],
    problems: {
      '41A': 'Reverse string',
    },
    optionalProblems: {
      'min-stack': 'Stack + design',
    },
  },
  30: {
    read: [['"Friend Functions" section', 'Before "A Memory-Efficient String Class"']],
    focus: [
      'operator= and copy constructor — Rule of Three',
      'static member functions',
    ],
    skim: ['friend — know that it exists'],
    extra: 'Write a small example applying the lesson topic, test edge cases, and explain your choices without assistance.',
    recall: [
      'What is the Rule of Three?',
      'Shallow copy vs deep copy — give an example with a pointer.',
      'Can a static member function access this? Why or why not?',
    ],
    problems: {},
    optionalProblems: {
      'design-a-stack-with-increment-operation': 'Design',
      'design-circular-queue': 'Array + indices',
    },
  },
  31: {
    read: [['"A Memory-Efficient String Class" section', 'End of Ch. 11 (through the Exercises)']],
    focus: [
      'this and how to return *this for chaining',
      'dynamic_cast',
    ],
    skim: ['UML Object Diagrams'],
    exercises: 'Ch. 11: *1, *2, *3 + Exercise 6',
    recall: [
      'What exactly does return *this return?',
      'What does dynamic_cast return when it fails on a pointer?',
      'Summarize OOP in C++ in 5 bullet points.',
    ],
    problems: {
      'palindrome-linked-list': 'Slow/fast + reverse',
    },
    optionalProblems: {
      'design-circular-deque': 'Design',
    },
  },
  32: {
    read: [['Start of Ch. 14', 'Before "Exceptions"']],
    focus: [
      'Function templates',
      'Class templates — generic linked list',
    ],
    skim: ['The UML and Templates'],
    extra: 'Write a template<typename T> class Stack backed by a vector.',
    recall: [
      'When is a template instantiated?',
      'Why is template code written in header files?',
      'Compare C++ templates with generics in other languages.',
    ],
    problems: {},
    optionalProblems: {
      'baseball-game': 'Stack',
      'next-greater-element-i': 'Monotonic stack — first time',
    },
  },
  33: {
    read: [['"Exceptions" section', 'End of Ch. 14 (through the Exercises)']],
    focus: [
      'try / throw / catch',
      'Catch by reference',
      'bad_alloc',
    ],
    exercises: 'Ch. 14: *1, *2, *3',
    recall: [
      'Why catch (const std::exception& e) by reference?',
      'What happens to stack-allocated objects when an exception is thrown? (stack unwinding)',
      'Exceptions in C++ vs PHP.',
    ],
    problems: {
      'remove-all-adjacent-duplicates-in-string': 'Stack',
    },
    optionalProblems: {
      'evaluate-reverse-polish-notation': 'Stack',
      '266A': 'Counting',
    },
  },
  34: {
    recall: [
      'Write a complete Shape hierarchy with virtual, pure virtual, and a virtual destructor.',
      'Write the Rule of Three for a class that owns a char*.',
      'Valid Parentheses & Stack: trace mismatched-bracket and empty-stack edge cases cleanly before submitting.',
    ],
    problems: {
      'valid-parentheses': 'Stack',
    },
    optionalProblems: {
      'min-stack': 'Stack + design',
      'design-circular-queue': 'Array + indices',
    },
  },
  36: {
    read: [['Start of Ch. 15', 'Before "Sequence Containers"']],
    focus: [
      'Containers + iterators + algorithms — the big picture',
      'sort, find, and count',
      'Container operation costs (table on days 37 and 38) and iterator invalidation',
    ],
    note: 'The book is a bit dated (1998) — after reading, check cppreference.com for any function to see its modern form.',
    recall: [
      'What is the time complexity of std::sort, and how do you detect a duplicate after sorting?',
      'Why does std::sort need random-access iterators (so it does not work on list)?',
      'What is an iterator and how is it similar to a pointer?',
    ],
    problems: {
      'contains-duplicate': 'sort or set',
      'third-maximum-number': 'sort + std::unique (or a set after day 38)',
    },
    optionalProblems: {
      'height-checker': 'sort',
      'valid-anagram': 'sort or counting',
    },
  },
  37: {
    read: [['"Sequence Containers" section', 'Before "Specialized Iterators"']],
    focus: [
      'vector: push_back, size, and capacity',
      'list vs vector — when to use each',
    ],
    recall: [
      'push_back is amortized O(1) — what does that mean?',
      'Why is inserting into the middle of a vector slow?',
      'How does deque differ from vector?',
    ],
    problems: {
      'number-of-good-pairs': 'Counting',
      'kids-with-the-greatest-number-of-candies': 'max_element',
    },
    optionalProblems: {
      'find-the-difference-of-two-arrays': 'set',
      '158B': 'Greedy + counting',
    },
  },
  38: {
    read: [['"Specialized Iterators" section', 'Before "Function Objects" (second occurrence)']],
    focus: [
      'set and map — the two most important containers for problem solving',
      'Storing User-Defined Objects — operator<',
    ],
    skim: ['Stream Iterators'],
    note: 'unordered_map is not in Lafore (dated) — read it on cppreference: average O(1) insert/find, worst case O(n), unlike map (red-black tree) = O(log n) and ordered.',
    recall: [
      'map vs unordered_map: complexity and ordering?',
      'Why does an object stored in a set need operator<?',
      'How is multiset different?',
      'How do you solve Two Sum in O(n), and why is unordered_map better than map here?',
    ],
    problems: {
      'two-sum': 'unordered_map — classic problem (hash: average O(1) find)',
      'ransom-note': 'Counting',
    },
    optionalProblems: {
      'first-unique-character-in-a-string': 'map',
      'intersection-of-two-arrays': 'set',
      '4C': 'map<string, int>',
    },
  },
  39: {
    read: [['"Function Objects" (second occurrence)', 'End of Ch. 15 (through the Exercises)']],
    focus: [
      'Custom comparator for sort',
      'greater<int>',
    ],
    exercises: 'Ch. 15: *1, *2, *3',
    recall: [
      'Write std::sort with a comparator that sorts in descending order without looking.',
      'Group Anagrams: what canonical key represents an anagram group, and what is its time complexity?',
      'What is priority_queue? (Look it up on cppreference.)',
    ],
    problems: {
      'sort-array-by-increasing-frequency': 'Custom comparator',
      'group-anagrams': 'map<string, vector>',
    },
    optionalProblems: {
      'sort-characters-by-frequency': 'map + sort',
      'top-k-frequent-elements': 'First Medium problem',
    },
  },
  40: {
    focus: [
      'No reading today — 3 hours of problem solving',
      'Per problem: 25 minutes solo attempt, then look at a hint only',
    ],
    recall: [
      'How many problems did you solve solo without a hint? Write down the number.',
      'Which container did you use the most?',
    ],
    problems: {
      'unique-number-of-occurrences': 'map + set',
      'find-lucky-integer-in-an-array': 'Counting',
    },
    optionalProblems: {
      'isomorphic-strings': '2 maps',
      'word-pattern': 'map + stringstream',
      '520A': 'set',
      'majority-element': 'map or Boyer-Moore',
    },
  },
  41: {
    recall: [
      'Write a handwritten cheat sheet: each container + top 5 functions + complexity.',
      'map vs unordered_map vs set vs vector — when to use each?',
    ],
    problems: {
      'two-sum': 'unordered_map',
      'group-anagrams': 'map<string, vector>',
    },
    optionalProblems: {
      'top-k-frequent-elements': 'Frequency map + sort/heap',
    },
  },
  43: {
    read: [['Start of Chapter 02', 'End of Chapter 02']],
    focus: [
      'auto and range-based for',
      'Structured bindings: auto [k, v]',
      'nullptr and constexpr',
    ],
    skim: ['Variadic templates — just a brief glance'],
    recall: [
      'for (auto& x : v) vs for (auto x : v)?',
      'Structured bindings with a map — write an example.',
      'constexpr vs const?',
    ],
    problems: {
      'check-if-two-string-arrays-are-equivalent': 'range-for',
      'count-items-matching-a-rule': 'auto',
    },
    optionalProblems: {
      'truncate-sentence': 'string',
    },
  },
  44: {
    read: [['Start of Chapter 03', 'End of Chapter 03']],
    focus: [
      'Lambdas and [&] vs [=] captures',
      'rvalue references and std::move',
    ],
    recall: [
      'Write sort(v.begin(), v.end(), lambda) without looking.',
      'Does std::move actually move anything? (No — it only casts.)',
      'What is the Rule of Five?',
    ],
    problems: {
      'sorting-the-sentence': 'lambda',
      'sort-the-people': 'sort with lambda',
    },
    optionalProblems: {
      'reorder-data-in-log-files': 'Complex comparator',
    },
  },
  45: {
    read: [['Start of Chapter 04', 'End of Chapter 05']],
    focus: [
      'unique_ptr and shared_ptr',
      'unordered_map, tuple, and array',
    ],
    recall: [
      'unique_ptr vs shared_ptr?',
      'Why is make_unique better than new?',
      'Why pick unordered_map over map here, and what does a composite/pair key need?',
    ],
    problems: {
      'design-underground-system': 'unordered_map + pair',
    },
    optionalProblems: {
      'lru-cache': 'list + unordered_map — classic Medium',
    },
  },
  46: {
    read: [['Start of Ch. 13', 'End of Ch. 13 (Multifile Programs)']],
    focus: ['First read Ch. 13 (Multifile Programs), pp. 659-706, then build a complete console project in 3 hours'],
    project: [
      'class Book, class Member, and class Library',
      'Library uses unordered_map<int, Book> and vector',
      'Abstract Item → Book and DVD (virtual + pure virtual)',
      'Use unique_ptr instead of new/delete',
      'Throw exceptions when someone borrows an unavailable book',
      'Sort with a lambda (by title / year)',
      'Push it to its own GitHub repo',
    ],
    recall: ['Which part took you the longest? That is the topic you need to review.'],
    problems: {},
  },
  47: {
    checklist: [
      'Build the library project from separate files with tests and clear ownership boundaries.',
      'Explain complexity, stack vs heap, and RAII, and fix a memory bug with sanitizers.',
    ],
    recall: ['If any item on the checklist is unchecked — revisit its days before Volume 2.'],
    problems: {
      'reverse-linked-list': 'Pointer reversal',
      'two-sum': 'unordered_map',
      'valid-parentheses': 'Stack',
    },
    optionalProblems: {
      'lru-cache': 'list + unordered_map',
    },
  },
};
