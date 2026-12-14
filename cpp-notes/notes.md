-  basic program construction, variables, and input/output (I/O)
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
-   fundamental unit of C++ programming
- Most statements tell thecomputer to do something
- statements in C++ are similar to statements in otherlanguages
- statements in C++ are identical to state-ments in C.
- semicolon signals the end of the statement
  - BASIC --> end of the line
  - left semicolon ? = err

- In older versions of C++ you could give main() the return type of void = not correct in Standard C++

#Whitespace
-   spaces, carriage returns r\ الرجوع لبداية السطر, line-feeds 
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
    -  "Every age..." to cout -> which sends it to the display
  - in C <<< = left-shift bit-wise operator
    - 5 (binary: 0000 0101)
    - 5 <<< 2 (binary: 0001 0100 (20))
    - in C++ operators can be overloaded = can perform different activites depending on the context



#string constants
   -    constant, unlike a variable, cannot be given anew value as the program runs ( set when the program is written )
   - 2 ways of handling strings commonly used - strong can be represented by: 
     - array of characters
     - object of a class
   - \n : escape sequence = new line


#Directives
-   #.... = preprocessor directive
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
   -    header file = include file
   - IOSTREAM
     - Basic input/output operations, and contains declarations that are needed by the cout identifier and the <<< operator
     - some older header files have the extension .H
     - simply a  asource file, written in normal ASCII characters.

# using Directive
-   C++ program can be deviced into different namespaces
- namespace : 
  - part of the program in which certain names are recognized (not recognized outside of it )
- using namespace std; = all the program statements that follow are within the std namespace
  - cout (instead of) std::cout