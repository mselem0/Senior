- basic program construction, variables, and input/output (I/O)
- Compilers take source code and transform it into executable files
- Source files are text files (extension .CPP)
- Executable files have the .EXE extension
  - executed from compiler, DOS window (terminal)

#Functions

- one of the fundamental building blocks of C++
- function can be part of a class =  member function
- exist independently of classes
- () distinguishing feature of a function
  - without it function name refers to a variable or to some other pro-gram element
- (function arguments)
- int ....()  = function has a return value of type int
- {}  braces /  curly brackets = BEGIN and END keywords in some other languages
  - surrond a block of program statements
- Always Start with main()
  - its first statment = the first statement executed ( at least for the console made programs )
  - on startup,control always goes to main()
  - no main() = err
  - ![alt text](image.png)

#Porgram statment

- fundamental unit of C++ programming
- Most statements tell thecomputer to do something
- statements in C++ are similar to statements in otherlanguages
- statements in C++ are identical to state-ments in C.
- semicolon signals the end of the statement

  - BASIC --> end of the line
  - left semicolon ? = err
- In older versions of C++ you could give main() the return type of void = not correct in Standard C++

#Whitespace

- spaces, carriage returns r\ الرجوع لبداية السطر, line-feeds
  n\ سطر جديد, tabs t\, vertical tabs v\ مسافة رأسية, and formfeeds f\ امر انتقال لصفحة جديدة في الطباعه
- end of a line isn't important to a C++ compiler
- invisible to the compiler.
- You can :
  - several statements on one line
  - a statement over two or more lines
- Exceptions :
  - The firstline of the program: starting with #include = preprocessor directive = must be written on one line
  - string constants "Evey age ...." canot be broken into separate lines
    - back-slash \ at the line break
    - divide the string into 2 separate strings each surrounded by quotes
  -

#Output

- objects, operator overload-ing
- cout (C out) = identifier = actually an object = predefined in C++
- correspond to the standard output stream
- stream : abstraction that refers to a flow of data to other output devices
  - sequence of bytes flowing from a source to a destination
- ![alt text](image-1.png)
- std::cout
  - predefined object from the <iostream> header
  - represents the standard output stream
- can be redirected to other output devices
- operator <<
  - insertion (put to) operator
  - directs the contents of the variable on its right to the object on its left
    - "Every age..." to cout -> which sends it to the display
  - in C <<< = left-shift bit-wise operator
    - 5 (binary: 0000 0101)
    - 5 <<< 2 (binary: 0001 0100 (20))
    - in C++ operators can be overloaded = can perform different activites depending on the context

#string constants

- constant, unlike a variable, cannot be given anew value as the program runs ( set when the program is written )
- 2 ways of handling strings commonly used - strong can be represented by:
  - array of characters
  - object of a class
- \n : escape sequence = new line

#Directives

- #.... = preprocessor directive
- use.... = use directive
- they occupy a sort of grey area  = not part of basic c++ lang (But) they're necessary
- preprocessor directive
  - not a progrm statment
  - not part of a fucntion body
  - not end with ;
  - statment = instruction to the computer to do soemthing
  - preprocessor directive = instructions to the compiler to do something ( part of the compiler called preprocessor deals with it before real compiling process)
  - #include
    - tell the compiler to insert another file to the soruce file (test.cpp)
    - one of many other preprocessor direactives
      - all of them identified by # sign
  - use of it is not common in c++ as it is in C
  - the type file included by #include = header file

#header files

- header file = include file
- IOSTREAM
  - Basic input/output operations, and contains declarations that are needed by the cout identifier and the <<< operator
  - some older header files have the extension .H
  - simply a  asource file, written in normal ASCII characters.

# using Directive

- C++ program can be deviced into different namespaces
- namespace :
  - part of the program in which certain names are recognized (not recognized outside of it )
- using namespace std; = all the program statements that follow are within the std namespace
  - cout (instead of) std::cout
  - It simply makes names from std accessible without the std:: prefix within the current scope

# Comments

- important
- compiler ignores them = not add to the file size or eecution time
- //
  - one of the exceptions to that the compiler ignores whitespaces
  - lowercase
- / * */
  - old style
  - the only method available in C
  - uppercase
  - multi-line
- when to use :
  - explain to whoever looking what you;re trying to do
  - concentrate on the big picture
  - clarifying your reasons for using a certain statement or group of statements
-

# Integer Variables

- Variables :
  - most fundamental part of any language
  - symbolic name - given a variety of values
  - located in particular places in the computer’s
    memory
    - When given a value, that value placed in that memory space
  - general variable types:
    - integers, floating-point numbers, and characters ,...
  - Integer variables : integer numbers (1, -30,000, ...)
    - such numbers coutning discrete numebrs of objects
    - have no fractional part
    - exist in several sizes
      - most commonly : type int
        - amount of memory occupied is system dependent
          - 32-bit system = 4 bytes (32 bits)
          - range : –2,147,483,648 to 2,147,483,647.
          - MS-DOS = 2 bytes
        - header file LIMITS (ranges for various types)
      - ![alt text](image-2.png)
      - int = type of variable
    - must declare a variable before using it.
    - can place variable declarations anywhere in a program = necessary to declare variables before the first executable statement ( as in C)
      - but readable if commonly-used variables are
        located at the beginning of the program
  - Declarations and Definitions
    - declaration :
      - variable’s name - specifies its type
    - if a declaration also sets aside memory = defintion // int var1
    - There are various kinds of declarations that are not definitions.
  - Variable names
    - names given to variables (other program features) = identifiers
    - can use :
      - uppercase
      - lowercase
      - digits 1-9
      - letters
      - _
    - first character must be a letter or underscore.
    - can be as long as you like (most compilers only recognize the first few hundereds)
    - most compilers uppercase != lowercase
      - Var != var != VAR
    - can’t use a C++ keyword (predefined word)
      - int , class, if , while, ..
    - Conventions :
      - all lowercase letters
      - mixture of upper- and lowercase,
        - IntVar, dataCount
      - liberal use of underscores
      - Use whatever but be consistent throughout a program
    - all uppercase are sometimes reserved for constants
    - same conventions apply to naming other program elements (classess - functions -...)
    - should make clear to anyone
      - variable’s purpose
      - how it is used
      - boilerTemperature (better) bT
  - Assignment Statements
    - = in C++ is equivalent to the := in Pascal or the = in BASIC
  - Integer Constant
    - 20 = integer constant
    - integer constant consists of numerical digits = must be no decimal point = must lie within the range of integers.
  - Output Variations
    - cout and the << know how to treat an integer and a string differently
      - string -> print text
      - integer -> print number
      - = another example of operator overloading = ey feature of
        C++
        - in C printf() need to be told the type of the variable as well,
  - The endl Manipulator
    - linefeed to be inserted into the stream
    - same effect as '\n' (somewhat clearer)
    - manipulator :
      - instructions to the output stream that modify the
        output in various ways
    - strictly speaking also causes the output buffer to be flushed (invisibly)
  - Other Integer Types
    - several numerical integer types
      - 2 most ommon long - short
      - Strictly speaking type char is an integer type as well
      - long and
        short have fixed sizes no matter what system is used
      - long -> 4 bytes -> same as int on 32-bit systems -> same range
      - can also written as long int (same as long)
      - 16-bit system (MS-DOS) lon will gurantee the 4 bytes
      - n 16-bit systems, type int has the same range as type short.
        - 2 bytes
        - range of –32,768 to 32,767.
      - not much point using long and short unless it’s important
        to save memory
      - Type int, although twice as large (takes double the memory bytes of short), is accessed faster than type short.
      - create a constant of type long, use the letter L  // longvar = 7678L
      - Many compilers offer integer types explicitly specify the number of bits (there are 8 bits to a byte)
        - preceded by two underscores
          - _int8, __int16, __int32, and __int64. The __int8 (corresponds to char)
          - using them has the advantage the number of bytes is not implemnetation dependant (not usually an issue) = seldom used
        - in 32-bit systems :
          - __int16 corresponds to short
          - __int32 corresponds to both
            int and long
          - __int64 holds huge integers up to 19 decimal digits
      - Character Variables
        - char:
          - stores integers that range in value from –128 to 127
          - ccupy only 1 byte (eight bits) of memory.
        - sometimes used to store numbers that confine themselves to this limited range (more commonly used to store
          ASCII characters)
        - ASCII character set :
          - way of representing characters such as
            ‘a’, ‘B’, ‘$’, ‘3’, and so on, as numbers
            - numbers range from 0 to 127. (الحروف في الكتالوج ترقيمها بيبدأ من 0، مفيش حرف رقمه سالب!)
              - Most Windows systems extend this range to 255 to accommodate various foreign-language and graphics characters (Complexities arise when foreign languages are used) (even when programs are transferred between computer systems in the same language) (one-byte size of type char is too small to
                accommodate the number of characters in many languages ex: Japanese)
                - Standard C++
                  provides a larger character type called wchar_t to handle foreign languages (Wide Character)
                - العادي حجمه 1 byte فقط (يشيل 256 رمزًا بالكتير زي الإنجليزي في ASCII)، الـ wchar_t حجمه أكبر (2 أو 4 bytes) عشان يقدر يخزن حروف لغات العالم كلها (عربي، صيني، ياباني، رموز خاصة) عبر نظام Unicode.
      - Character Constants
        - use single quotation marks 'a'
          - string constants : double quotation marks.
        - C++ compiler translates it into the corresponding ASCII code.
          - ‘a’ -> 97
        - ![alt text](image-3.png)
        - Character variables can be assigned character constants as values
      - Variables can be initialized at the same time they are defined.
      - Escape Sequences
        - ‘\t’ : example of an escape sequence
        - backslash causes an “escape” from the normal way characters are interpreted
          - t is interpreted not as the character ‘t’ but as the tab character
          - tab causes printing to continue at the next tab stop.
            - In console-mode programs, tab stops are positioned every eight spaces.
        - ‘\n’ : sent directly to cout in the last line of the program.
        - ![alt text](image-4.png)
        - ![alt text](image-5.png)
        - backslash, single quotation marks,double quotation marks ll have specialized meanings when used in constants
          - must be represented by escape sequences when
            we want to display them as characters // “\”Run, Spot, run,\” she said.”
        - Sometimes you need to represent a character constant that doesn’t appear on the keyboard,
          such as the graphics characters above ASCII code 127. To do this, you can use the ‘\xdd’ representation
          - each d stands for a hexadecimal digit
          - solid rectangle = character listed as decimal number 178,
          - ![alt text](image-6.png)
          - 178 من عشري إلى Hexadecimal:
            - 178÷16=11 والباقي 2
            - في الـ Hexadecimal، الأرقام من 10 لـ 15 بتتكتب حروف (A=10, B=11, C=12, D=13, E=14, F=15). فـ 11 تبقى B
            - 178 بالعشري = B2
            - // '\xB2'
      - Input with cin
        - program  wait for the user
        - object, predefined in C++ to correspond to the standard input stream :
          - represents data coming from the keyboard
            (unless it has been redirected)
          - \>> is the extraction or get from operator
            - takes the value
              from the stream object on its left and places it in the variable on its right.
          - ![alt text](image-7.png)
      - Many languages, including C, require all variables to be defined before the first executable statement.
      - Defining variables where they are used easier to understand but Variables that are used in many places in
        a function are better defined at the start of the function.
      - Cascading <<
        - extraction operator >> can be cascaded with cin in the same way allowing the user to
          enter a series of values not used so often, since it eliminates the
          opportunity to prompt the user between inputs.
      - Expressions
        - expression :
          - arrangement of variables, constants, and operators that specifies a computation // alpha+12 // (alpha-37)*beta/2
          - computations specified in the expression are performed, the result is usually a value.
          - Parts of expressions may also be expressions
          - Even single variables and constants, like alpha and 37, are considered to be
            expressions
          - expressions aren’t the same as statements. Statements tell the compiler to do something and terminate with a semicolon, while expressions specify a computation. There can be
            several expressions in a statement.
      - Precedence

`char` holds 1 byte (a single ASCII character/code, not a multi-digit value like `int`), and `cin >>` reads only what fits each type from the input buffer—leaving the rest queued for the next `>>`.

cin reads up to the first whitespace

`cin >> x` evaluates to `true` if reading succeeds and `false` on failure/EOF, so `if (!(cin >> x))` safely guards against invalid or missing input (and `while (cin >> x)` reads until EOF).

## Codeforces 617A — Elephant (`O(1)` Time, `O(1)` Space)

- **Goal:** Minimum steps of size `1..5` to reach `x` (`1 <= x <= 10^6`).
- **Rule:** Use integer ceiling division `(a + b - 1) / b` → `(x + 4) / 5` shifts `[1..5]` to `[5..9]` so any remainder counts as `+1` step without floating-point `double`/`ceil()`.
- **Clean Solution:**
  ```cpp
  int x = 0;
  if (!(std::cin >> x)) return 0;
  std::cout << (x + 4) / 5 << '\n';
  ```

To round integer division `x / b` up (ceiling), add `b - 1` before dividing: `(x + b - 1) / b` — e.g., for `x = 12, b = 5`: `(12 + 4) / 5 = 16 / 5 = 3` (whereas `10` gives `(10 + 4) / 5 = 14 / 5 = 2`).To round integer division `x / b` up (ceiling), add `b - 1` before dividing: `(x + b - 1) / b` (e.g., `(x + 4) / 5`).





-----------------

#Lesson-2

# Precedence
- all operations inside parentheses are carried out first
- same precedence -> left to right
- same way in algebra and in other computer languages


# Floating Point Types
- int - char both of which represent numbers as integers
- floating-point variables
  - numbers with a decimal place
  - integer par - fractional part
  - mathematicians call real numbers
    - used for measurable quantities (distance - area ...)
  - three kinds floating-point variables:
    - float 'smallest'
    - double
    - long double
  - float
    - range : 3.4x10–38 to 3.4x1038
    - precision of seven digits
    - 4 bytes (32 bits)
    - const float PI = 3.1459F
      - لو كتبت float PI = 3.14159; → الرقم بيتعمل كـ double الأول، وبعدين يتحول/يتقص لـ float (وبعض الكومبايلرز تطلعلك Warning إن فيه فقدان دقة).
لما تحط F (أو f) في الآخر 3.14159F → بتقول للكومبايلر: «اعتبر الرقم ده float من الأول ومتحولوش»
      -   const = constant
    - ![alt text](image-8.png)
    - Type double and long double
      - require more memory space
      - provide a wider range of values
      - more precision
      - double 
        - 8 bytes
        - 1.7x10–308 to 1.7x10308
        - precision of 15 digits
      - long : compiler-dependent but is often the same as double
      - ![alt text](image-9.png)
      - 

# Floating-Point Constants
- 3.1459F
  - floating-point constant
  - F specifies that it’s type float rather than double or long double
    - (with double you don't need suffix because it's the default)
    - long -> L
- exponential notation
  - way of writing large numbers without lots of zeros
  - 1,000,000,000 = 1.0E9
  - 1234.56 = 1.23456E3 = 1234.56  * 10^3
  - En (n = exponent = how many places the decimal point must be moved)
    - can be positive or negative
  - 

# The const Qualifier
- keyword const precedes the data type
- value of a variable will not change throughout the program
- const modifier can apply to other entities besides simple variables

```md
int = عربية.

long int (Modifier) = عربية نقل (غيرت الحجم والسعة).
  
const int (Qualifier) = عربية عليها قفل/ممنوع تعديلها (نفس العربية ونفس الحجم، بس عليها قيد في الاستخدام).

```



# The #define Directive
- not recommended in C++
- constants can also be specified using preprocessor directive #define
- sets up an equivalence between an identifier and a text phrase
  - كل ما تقابل الاسم ده، شيله واحشر مكانه النص ده بالظبط
- beginning of your program
- popular in C
- can’t specify the data type
- even in C #define has been superseded by const
    



# bool
 - relational operators
 - int : billions of possible values
 - char : 256
 - bool : only two
 - theory : bool type requires only one bit (not byte)
 - practicaly : compilers often store them as bytes because a byte can be quickly accessed
   - individual bit must be extracted from a byte, which requires additional time
 - most commonly used to hold the results of comparisons
 - George Boole
 - true/false values = Boolean values



# setw Manipulator
- manipulators: operators used with the insertion operator (<<) to modify—or manipulate—the way data is displayed (endl manipulator)
- setw : changes the field width of output
- value displayed by cout : imaginary box with a certain width just wide enough to hold the value
  - 567 -> field 3 characters wide
  - certain situations this may not lead to optimal results
- The value is right-justified
- ![alt text](image-10.png)
- IOMANIP header file

# Multiple Definitions
- separating the variable names with commas. This saves space - all the same type

# IOMANIP header file
- declarations for the manipulators (except endl) are not in the usual IOSTREAM header file but IOMANIP




![alt text](image-11.png)

![alt text](image-12.png)













### ## Extracting Digits from an Integer (`% 10` then `/ 10`)
**Complexity:** `O(log₁₀ n)` Time | `O(1)` Space

```cpp
int product = 1, sum = 0; // identity values: 1 for *, 0 for +
while (n > 0) {           // NOT (n % 10 > 0) or (n / 10 != 0)
    int digit = n % 10;   // 1. extract last digit
    product *= digit;
    sum += digit;
    n /= 10;              // 2. drop last digit (must update n!)
}
```

**Pitfalls to Remember:**
- **Loop condition:** Always use `n > 0` — `n % 10 > 0` fails on zeros (e.g., `100`, `105`), and `n / 10 != 0` skips the leftmost digit.
- **Update `n`:** Forgetting `n /= 10` causes an infinite loop & signed integer overflow.
- **Order & Identity:** Always do `% 10` **before** `/ 10`; initialize `product = 1` (not `0`) and `sum = 0`.





-----------------

#Lesson-3
# Loops






