/* ==========================================================================
     QUESTION BANK
     SUBJECTS[subjectName][DIFFICULTY] -> array of { q, c: [4 choices], a: "A/B/C/D" }
     Order below = display order: programming languages (alphabetical) first,
     then core CS subjects (software), then hardware/networking.
     ========================================================================== */
  const SUBJECT_ORDER = [
    "C","C++","Java","JavaScript","Python",
    "Data Structures & Algorithms","Databases & SQL","Operating Systems","Web Development",
    "Computer Architecture","Digital Electronics & Networking Hardware"
  ];
  const SUBJECT_TAG = {
    "C":"Language","C++":"Language","Java":"Language","JavaScript":"Language","Python":"Language",
    "Data Structures & Algorithms":"Software","Databases & SQL":"Software","Operating Systems":"Software","Web Development":"Software",
    "Computer Architecture":"Hardware","Digital Electronics & Networking Hardware":"Hardware"
  };

  const SUBJECTS = {
  "C": {
    EASY: [
      {q:"What is the correct file extension for C source files?", c:["A) .c","B) .cc","C) .ce","D) .cp"], a:"A"},
      {q:"Which function is used to print output in C?", c:["A) print()","B) printf()","C) echo()","D) console.log()"], a:"B"},
      {q:"Which header file is required to use printf()?", c:["A) stdlib.h","B) string.h","C) stdio.h","D) math.h"], a:"C"},
      {q:"What is the entry point function of a C program?", c:["A) start()","B) main()","C) init()","D) run()"], a:"B"},
      {q:"Which symbol is used to end a statement in C?", c:["A) :","B) ,","C) .","D) ;"], a:"D"},
      {q:"Which keyword declares an integer variable in C?", c:["A) int","B) num","C) integer","D) var"], a:"A"},
      {q:"Which operator is used to declare a pointer in C?", c:["A) &","B) *","C) #","D) @"], a:"B"},
      {q:"What is the correct way to declare a variable named x of type int?", c:["A) int x;","B) x int;","C) var x = int;","D) declare int x;"], a:"A"},
      {q:"Which loop checks its condition before executing the loop body?", c:["A) do-while","B) while","C) neither","D) both equally"], a:"B"},
      {q:"What is the typical size of a 'char' in C?", c:["A) 1 byte","B) 2 bytes","C) 4 bytes","D) 8 bytes"], a:"A"}
    ],
    MEDIUM: [
      {q:"What does malloc() do in C?", c:["A) Deletes a variable","B) Allocates memory dynamically at runtime","C) Frees memory","D) Declares a constant"], a:"B"},
      {q:"What is a pointer in C?", c:["A) A variable that stores the memory address of another variable","B) A type of loop","C) A function that returns nothing","D) A constant value"], a:"A"},
      {q:"What is the key difference between 'struct' and 'union' in C?", c:["A) A struct allocates separate memory for each member; a union shares memory among all members","B) They are identical","C) A union can only hold integers","D) A struct cannot hold multiple types"], a:"A"},
      {q:"What does the 'static' keyword do to a local variable in C?", c:["A) Deletes it after the function ends","B) Makes it retain its value between function calls","C) Makes it a global variable","D) Converts it to a pointer"], a:"B"},
      {q:"What typically causes a 'segmentation fault'?", c:["A) Accessing memory the program isn't allowed to access","B) A missing semicolon","C) An infinite loop","D) A slow CPU"], a:"A"},
      {q:"What does the '&' operator do when placed before a variable?", c:["A) Gets the memory address of the variable","B) Multiplies the variable by itself","C) Declares a new variable","D) Converts it to a string"], a:"A"},
      {q:"What is the difference between '++i' and 'i++'?", c:["A) No difference in behavior","B) '++i' increments before use, 'i++' increments after use","C) '++i' is invalid syntax","D) 'i++' increments by 2"], a:"B"},
      {q:"What does the 'const' keyword do in C?", c:["A) Makes a variable's value unmodifiable after initialization","B) Deletes the variable","C) Converts the variable to a pointer","D) Makes the variable global"], a:"A"},
      {q:"What is a 'null pointer'?", c:["A) A pointer that doesn't point to any valid memory location","B) A pointer to an integer","C) A deleted variable","D) A pointer with the highest possible address"], a:"A"},
      {q:"What does the sizeof() operator return?", c:["A) The size in bytes of a type or variable","B) The number of elements in an array only","C) The memory address of a variable","D) The value stored in a variable"], a:"A"}
    ],
    HARD: [
      {q:"What is 'undefined behavior' in C?", c:["A) Code whose result is unpredictable because the C standard places no requirements on it","B) A compiler warning only","C) Behavior fully documented by the standard","D) A runtime library function"], a:"A"},
      {q:"What is a 'dangling pointer'?", c:["A) A pointer that still points to memory that has already been freed","B) A pointer with no type","C) A pointer to a constant","D) A pointer that has never been initialized"], a:"A"},
      {q:"What is the key difference between calloc() and malloc()?", c:["A) calloc() initializes allocated memory to zero and takes element count and size; malloc() does not initialize memory","B) They are functionally identical","C) malloc() is used only for arrays","D) calloc() cannot allocate more than 1 byte"], a:"A"},
      {q:"What is a 'memory leak'?", c:["A) Dynamically allocated memory that is never freed, wasting resources over time","B) A compiler error","C) A pointer pointing to the stack","D) An overly large stack frame"], a:"A"},
      {q:"What does the 'volatile' keyword tell the compiler?", c:["A) The variable's value may change unexpectedly, so avoid certain optimizations on it","B) The variable is read-only","C) The variable must be deleted after use","D) The variable is thread-local"], a:"A"},
      {q:"What is a 'function pointer' in C?", c:["A) A variable that stores the address of a function, allowing it to be called indirectly","B) A pointer that can only point to integers","C) A syntax error","D) A macro definition"], a:"A"},
      {q:"What does the 'extern' keyword do?", c:["A) Declares a variable or function that is defined in another file/translation unit","B) Makes a variable local only","C) Deletes a variable","D) Forces immediate evaluation"], a:"A"},
      {q:"What is a 'buffer overflow'?", c:["A) Writing data beyond the boundaries of allocated memory, which can corrupt data or cause security issues","B) A compiler optimization","C) A type of infinite loop","D) A missing return statement"], a:"A"},
      {q:"When copying a struct containing a pointer, what does a 'shallow copy' do compared to a 'deep copy'?", c:["A) A shallow copy copies the pointer value (same target); a deep copy also duplicates the pointed-to data","B) They behave identically","C) A deep copy only copies the pointer, not the data","D) Shallow copies are always illegal in C"], a:"A"},
      {q:"What is the primary purpose of a Makefile?", c:["A) To automate and manage the compilation/build process of a C project","B) To store runtime variable values","C) To document function signatures","D) To manage memory allocation"], a:"A"}
    ]
  },
  "C++": {
    EASY: [
      {q:"C++ is primarily an extension of which language?", c:["A) Java","B) C","C) Python","D) Pascal"], a:"B"},
      {q:"Which keyword is used to define a class in C++?", c:["A) struct","B) object","C) class","D) def"], a:"C"},
      {q:"Which object is used for standard input in C++?", c:["A) cin","B) cout","C) input()","D) scanf"], a:"A"},
      {q:"Which object is used for standard output in C++?", c:["A) cin","B) cout","C) print()","D) echo"], a:"B"},
      {q:"Which header must be included to use cin and cout?", c:["A) stdio.h","B) iostream","C) conio.h","D) fstream"], a:"B"},
      {q:"What is the standard file extension for C++ source files?", c:["A) .cpp","B) .cplus","C) .ccp","D) .cxxfile"], a:"A"},
      {q:"Which operator is used to insert data into cout?", c:["A) >>","B) <<","C) ->","D) =="], a:"B"},
      {q:"What is the default access specifier for members of a C++ class?", c:["A) public","B) protected","C) private","D) internal"], a:"C"},
      {q:"What is a 'namespace' used for in C++?", c:["A) To avoid naming conflicts between identifiers","B) To allocate memory","C) To define a loop","D) To handle exceptions"], a:"A"},
      {q:"Which keyword is used for dynamic memory allocation in C++?", c:["A) malloc","B) alloc","C) new","D) create"], a:"C"}
    ],
    MEDIUM: [
      {q:"What is 'function overloading'?", c:["A) Defining multiple functions with the same name but different parameters","B) Calling a function recursively","C) Deleting a function","D) Renaming a function at runtime"], a:"A"},
      {q:"What is 'inheritance' in C++?", c:["A) A mechanism where a class derives properties and behavior from another class","B) Copying variables between functions","C) A type of memory allocation","D) A way to overload operators"], a:"A"},
      {q:"What is a 'constructor'?", c:["A) A special method automatically called to initialize a newly created object","B) A method that deletes an object","C) A type of loop","D) A global variable"], a:"A"},
      {q:"What is a 'destructor' used for?", c:["A) To perform cleanup when an object is destroyed","B) To create a new object","C) To overload an operator","D) To declare a namespace"], a:"A"},
      {q:"What's the main default difference between 'struct' and 'class' in C++?", c:["A) Default member access: public in struct, private in class","B) Structs cannot have methods","C) Classes cannot have constructors","D) Structs cannot be inherited"], a:"A"},
      {q:"What is 'operator overloading'?", c:["A) Redefining how an operator behaves for user-defined types","B) Using too many operators in one line","C) A type of compiler error","D) Removing an operator from the language"], a:"A"},
      {q:"What does the 'virtual' keyword enable in a member function?", c:["A) Runtime polymorphism (dynamic dispatch)","B) Faster compilation","C) Automatic memory management","D) Static-only binding"], a:"A"},
      {q:"What is a 'reference variable' in C++?", c:["A) An alias for another variable, referring to the same memory location","B) A pointer that can be null","C) A constant value","D) A type of array"], a:"A"},
      {q:"What does STL stand for in C++?", c:["A) Standard Template Library","B) Static Type Library","C) Structured Template Logic","D) System Type Layer"], a:"A"},
      {q:"What does the 'this' pointer refer to inside a member function?", c:["A) The object on which the member function was called","B) The base class","C) A null pointer by default","D) The global namespace"], a:"A"}
    ],
    HARD: [
      {q:"What is 'multiple inheritance'?", c:["A) A class deriving from more than one base class","B) Inheriting from the same class twice","C) A class with multiple constructors","D) A template with multiple parameters"], a:"A"},
      {q:"What is the 'diamond problem'?", c:["A) Ambiguity that arises when a class inherits from two classes that share a common base class","B) A memory allocation error","C) A type of infinite loop","D) An operator overloading conflict"], a:"A"},
      {q:"What does RAII stand for and describe?", c:["A) Resource Acquisition Is Initialization — tying resource lifetime to object lifetime","B) Random Access Iterator Implementation","C) Recursive Allocation In Instances","D) A type of exception handling"], a:"A"},
      {q:"What is a 'smart pointer' in modern C++?", c:["A) An object that automatically manages the lifetime of dynamically allocated memory","B) A pointer that can only point to integers","C) A pointer with built-in logging","D) A pointer used only in multithreading"], a:"A"},
      {q:"What is 'move semantics' used for?", c:["A) Transferring resources from a temporary object instead of copying them, for efficiency","B) Moving files on disk","C) Changing a variable's type at runtime","D) Reordering function parameters"], a:"A"},
      {q:"What is a 'template' in C++?", c:["A) A mechanism for writing generic, type-independent code","B) A predefined class layout only","C) A type of comment","D) A configuration file"], a:"A"},
      {q:"What does the 'Rule of Three/Five' refer to?", c:["A) Guidance that a class managing a resource should define its destructor, copy/move constructor, and copy/move assignment together","B) A rule about function parameter counts","C) A rule limiting template parameters","D) A memory alignment rule"], a:"A"},
      {q:"Why is a 'virtual destructor' important in a base class?", c:["A) It prevents undefined behavior/memory leaks when deleting a derived object through a base class pointer","B) It speeds up compilation","C) It's required for all classes","D) It disables inheritance"], a:"A"},
      {q:"What does SFINAE stand for in template metaprogramming?", c:["A) Substitution Failure Is Not An Error","B) Static Function Is Never An Exception","C) Simple Function Interface And Execution","D) Standard Function Inline And Extern"], a:"A"},
      {q:"What is a lambda expression in C++11 and later?", c:["A) An anonymous, inline function object that can capture variables from its surrounding scope","B) A named class template","C) A type of exception","D) A macro expansion technique"], a:"A"}
    ]
  },
  "Java": {
    EASY: [
      {q:"What is the entry point method of a Java application?", c:["A) start()","B) public static void main(String[] args)","C) init()","D) run()"], a:"B"},
      {q:"Which keyword is used to create a new object in Java?", c:["A) create","B) new","C) alloc","D) make"], a:"B"},
      {q:"What does JVM stand for?", c:["A) Java Virtual Machine","B) Java Verified Method","C) Java Variable Manager","D) Joint Virtual Module"], a:"A"},
      {q:"What is the standard file extension for Java source files?", c:["A) .jav","B) .class","C) .java","D) .jv"], a:"C"},
      {q:"Which keyword is used for a class to inherit from another class?", c:["A) inherits","B) implements","C) extends","D) super"], a:"C"},
      {q:"Which statement prints output to the console?", c:["A) print(\"text\")","B) System.out.println(\"text\")","C) echo \"text\"","D) console.log(\"text\")"], a:"B"},
      {q:"What is Java 'bytecode'?", c:["A) Compiled Java code that runs on the JVM","B) Raw machine code","C) Uncompiled source code","D) A type of comment"], a:"A"},
      {q:"Which keyword declares a constant in Java?", c:["A) const","B) static","C) final","D) readonly"], a:"C"},
      {q:"What does JDK stand for?", c:["A) Java Development Kit","B) Java Deployment Kernel","C) Java Design Key","D) Joint Development Kit"], a:"A"},
      {q:"Which access modifier restricts a member to only be accessible within its own class?", c:["A) public","B) protected","C) private","D) default"], a:"C"}
    ],
    MEDIUM: [
      {q:"What is polymorphism in Java?", c:["A) The ability of an object to take on many forms through a common interface","B) Having multiple constructors only","C) Storing multiple data types in one variable","D) A type of loop"], a:"A"},
      {q:"What is 'method overriding'?", c:["A) A subclass providing its own implementation of a method defined in its superclass","B) Defining two methods with the same name in the same class","C) Deleting an inherited method","D) Renaming a method"], a:"A"},
      {q:"What is the key difference between an interface and an abstract class in Java?", c:["A) An interface traditionally has no implementation (abstract methods only, until default methods); an abstract class can mix implemented and abstract methods","B) They are functionally identical","C) Abstract classes cannot have any methods","D) Interfaces can have instance fields with state by default"], a:"A"},
      {q:"What does the 'super' keyword refer to?", c:["A) The immediate parent class","B) The current object","C) A static method","D) The JVM itself"], a:"A"},
      {q:"What is 'garbage collection' in Java?", c:["A) Automatic reclamation of memory occupied by objects no longer in use","B) Manually deleting files","C) A compiler optimization for loops","D) A method for sorting arrays"], a:"A"},
      {q:"What is the purpose of a try-catch block?", c:["A) To handle exceptions/errors gracefully at runtime","B) To define a new class","C) To import a package","D) To declare a variable"], a:"A"},
      {q:"What is 'autoboxing' in Java?", c:["A) Automatic conversion between a primitive type and its corresponding wrapper class","B) Automatically formatting code","C) A garbage collection technique","D) A network serialization method"], a:"A"},
      {q:"What does the 'static' keyword mean when applied to a method or field?", c:["A) It belongs to the class itself rather than any specific instance","B) It cannot be inherited","C) It runs only once ever, even across restarts","D) It is automatically private"], a:"A"},
      {q:"What is a 'checked exception' in Java?", c:["A) An exception that is checked at compile time and must be declared or handled","B) An exception that only occurs at runtime and is never checked","C) An exception thrown by the JVM only","D) A warning, not an actual exception"], a:"A"},
      {q:"What is 'multithreading'?", c:["A) Executing multiple threads concurrently within a program","B) Running multiple separate programs","C) A method of file compression","D) A database indexing technique"], a:"A"}
    ],
    HARD: [
      {q:"What does the Java Memory Model (JMM) define?", c:["A) How threads interact through memory and when changes made by one thread become visible to others","B) The physical layout of RAM chips","C) How the JVM allocates disk storage","D) The syntax of Java generics"], a:"A"},
      {q:"What is a 'deadlock' in Java?", c:["A) A situation where two or more threads are blocked forever, each waiting on the other","B) A compiler error","C) A memory leak","D) An exception thrown during garbage collection"], a:"A"},
      {q:"What is the key difference between '==' and '.equals()' for objects in Java?", c:["A) '==' compares object references; '.equals()' compares logical/value equality (if overridden)","B) They always behave identically","C) '.equals()' compares references; '==' compares values","D) '==' only works on primitives and never on objects"], a:"A"},
      {q:"What is 'reflection' in Java used for?", c:["A) Inspecting and modifying classes, methods, and fields at runtime","B) Reversing an array","C) Reflecting light in graphics rendering","D) Copying an object"], a:"A"},
      {q:"What does the 'volatile' keyword guarantee in Java?", c:["A) Visibility of a variable's latest value across threads, preventing certain caching issues","B) The variable cannot be changed at all","C) The variable is automatically thread-safe for compound operations","D) The variable is stored only in the CPU cache"], a:"A"},
      {q:"What is a 'functional interface' in Java?", c:["A) An interface with exactly one abstract method, usable as a lambda expression target","B) Any interface with static methods only","C) An interface that cannot be implemented","D) A deprecated interface type"], a:"A"},
      {q:"What does the 'synchronized' keyword do?", c:["A) Ensures only one thread can execute a block of code or method at a time on a given lock","B) Speeds up method execution","C) Automatically parallelizes code","D) Prevents garbage collection"], a:"A"},
      {q:"What is 'type erasure' in Java generics?", c:["A) Generic type information is removed at runtime, existing only at compile time","B) Generic types are converted to Object permanently in source code","C) All generics are illegal at runtime","D) A compiler optimization for arrays"], a:"A"},
      {q:"What's a key performance difference between ArrayList and LinkedList?", c:["A) ArrayList offers fast random access but slower inserts/removals in the middle; LinkedList is the opposite","B) They perform identically in all cases","C) LinkedList cannot store objects","D) ArrayList cannot be resized"], a:"A"},
      {q:"What is the role of a Java classloader?", c:["A) Dynamically loading class files into the JVM at runtime","B) Compiling Java source into bytecode","C) Managing network sockets","D) Formatting console output"], a:"A"}
    ]
  },
  "JavaScript": {
    EASY: [
      {q:"Which keyword declares a variable that can be reassigned in modern JavaScript?", c:["A) let","B) final","C) const","D) fixed"], a:"A"},
      {q:"Which company originally created JavaScript?", c:["A) Microsoft","B) Netscape","C) Google","D) Apple"], a:"B"},
      {q:"Which keyword declares a variable whose reference cannot be reassigned?", c:["A) let","B) var","C) const","D) static"], a:"C"},
      {q:"Which method writes output to the browser's developer console?", c:["A) console.log()","B) print()","C) write()","D) log.console()"], a:"A"},
      {q:"What does the '===' operator check for?", c:["A) Value equality only","B) Both value and type equality","C) Reference equality only","D) Type only, ignoring value"], a:"B"},
      {q:"What is a function in JavaScript?", c:["A) A reusable block of code designed to perform a task","B) A type of variable","C) A CSS property","D) A hardware component"], a:"A"},
      {q:"What is an array in JavaScript?", c:["A) An ordered collection of values","B) A single key-value pair only","C) A type of function","D) A CSS selector"], a:"A"},
      {q:"Which keyword is used to define a traditional function?", c:["A) func","B) function","C) def","D) method"], a:"B"},
      {q:"What does JSON stand for?", c:["A) JavaScript Object Notation","B) Java Standard Object Network","C) JavaScript Ordered Numbers","D) Joint Syntax Object Notation"], a:"A"},
      {q:"What does the DOM represent?", c:["A) A tree-like structure representing the elements of a web page","B) A type of database","C) A JavaScript compiler","D) A network protocol"], a:"A"}
    ],
    MEDIUM: [
      {q:"What is a 'closure' in JavaScript?", c:["A) A function that retains access to variables from its enclosing scope even after that scope has closed","B) A function with no parameters","C) A syntax error","D) A type of loop"], a:"A"},
      {q:"What determines the value of 'this' inside a regular JavaScript function?", c:["A) How the function is called (its call-site)","B) Where the function is defined only","C) It is always the global object","D) It is always undefined"], a:"A"},
      {q:"What is 'event bubbling'?", c:["A) An event propagating from the target element up through its ancestors","B) An event that never fires","C) A CSS animation technique","D) A method for compressing event listeners"], a:"A"},
      {q:"What is a Promise used for in JavaScript?", c:["A) Representing the eventual result (success or failure) of an asynchronous operation","B) Declaring a constant","C) Styling HTML elements","D) Defining a class"], a:"A"},
      {q:"What is 'hoisting' in JavaScript?", c:["A) Variable and function declarations being conceptually moved to the top of their scope before execution","B) A CSS positioning technique","C) A way to import modules","D) A method for lifting DOM elements"], a:"A"},
      {q:"What is a key difference between 'var', 'let', and 'const'?", c:["A) They differ in scoping rules (function vs block scope) and whether reassignment is allowed","B) They are functionally identical","C) 'var' is block-scoped while 'let' is function-scoped","D) Only 'const' can be used inside functions"], a:"A"},
      {q:"What is an arrow function?", c:["A) A concise function syntax that does not bind its own 'this'","B) A function that always returns undefined","C) A function that can only take one argument","D) A deprecated function type"], a:"A"},
      {q:"What is the key difference between synchronous and asynchronous code?", c:["A) Synchronous code blocks execution until it completes; asynchronous code allows other operations to run while waiting","B) They always execute in the same order regardless","C) Asynchronous code can only run on the server","D) Synchronous code cannot use functions"], a:"A"},
      {q:"What is 'destructuring' in JavaScript?", c:["A) A syntax for extracting values from arrays or properties from objects into variables","B) Deleting an object permanently","C) A method for compressing arrays","D) A way to define classes"], a:"A"},
      {q:"What does the spread operator (...) do?", c:["A) Expands an iterable (like an array) into individual elements","B) Combines multiple functions into one","C) Deletes elements from an array","D) Converts a string to a number"], a:"A"}
    ],
    HARD: [
      {q:"What is the 'event loop' responsible for in JavaScript?", c:["A) Managing the execution of code, handling the call stack and processing queued callbacks in a single-threaded environment","B) Rendering CSS animations","C) Managing network sockets only","D) Compiling JavaScript to bytecode"], a:"A"},
      {q:"What is 'prototypal inheritance'?", c:["A) Objects inheriting properties and methods directly from other objects via a prototype chain","B) A class-only inheritance model with no object linking","C) A deprecated JavaScript feature","D) A CSS inheritance mechanism"], a:"A"},
      {q:"What commonly causes memory leaks in JavaScript applications?", c:["A) Lingering references such as forgotten closures or detached DOM nodes still referenced in memory","B) Using 'const' instead of 'let'","C) Using arrow functions","D) Declaring too many variables at the top level"], a:"A"},
      {q:"What does async/await provide in JavaScript?", c:["A) Syntactic sugar over Promises that lets asynchronous code be written in a more synchronous-looking style","B) A way to make all code run synchronously","C) A replacement for the event loop","D) A CSS animation timing function"], a:"A"},
      {q:"What is a WeakMap primarily used for?", c:["A) Storing key-value pairs where keys are weakly referenced, allowing garbage collection when unused elsewhere","B) Storing only string keys","C) Improving array sorting performance","D) Rendering the DOM faster"], a:"A"},
      {q:"What is 'currying' in JavaScript?", c:["A) Transforming a function that takes multiple arguments into a sequence of functions each taking a single argument","B) A way to compress JavaScript files","C) A CSS layout technique","D) A network caching strategy"], a:"A"},
      {q:"What is a key difference between call(), apply(), and bind()?", c:["A) They all set a function's 'this' context, but differ in argument passing and whether they invoke immediately","B) They are unrelated to function context","C) Only bind() can set arguments","D) call() and apply() permanently modify the function"], a:"A"},
      {q:"What is a generator function in JavaScript?", c:["A) A function that can pause and resume its execution using the yield keyword","B) A function that automatically generates random numbers","C) A function that cannot return a value","D) A deprecated ES5 feature"], a:"A"},
      {q:"What is 'debouncing' used for?", c:["A) Limiting how often a function executes in response to rapidly repeated events","B) Removing bugs from event listeners automatically","C) Compressing network requests","D) Preventing memory leaks entirely"], a:"A"},
      {q:"What is the purpose of the microtask queue in the JavaScript event loop?", c:["A) To process certain callbacks (like Promise callbacks) with higher priority than regular macrotasks","B) To store DOM elements temporarily","C) To manage CSS animations","D) To cache network requests"], a:"A"}
    ]
  },
  "Python": {
    EASY: [
      {q:"Which symbol is used for single-line comments in Python?", c:["A) //","B) #","C) --","D) /*"], a:"B"},
      {q:"What is the correct file extension for Python files?", c:["A) .py","B) .python","C) .pt","D) .pyt"], a:"A"},
      {q:"Which function is used to print output in Python?", c:["A) echo()","B) print()","C) console.log()","D) write()"], a:"B"},
      {q:"Which data type stores True/False values?", c:["A) Integer","B) Boolean","C) Float","D) String"], a:"B"},
      {q:"Which keyword is used to define a function in Python?", c:["A) function","B) func","C) def","D) lambda"], a:"C"},
      {q:"How do you create an empty list in Python?", c:["A) list()","B) []","C) {}","D) Both A and B"], a:"D"},
      {q:"What is indentation used for in Python?", c:["A) Defining code blocks","B) Adding comments","C) Declaring variables","D) Importing modules"], a:"A"},
      {q:"Which operator is used for exponentiation in Python?", c:["A) ^","B) **","C) %%","D) exp()"], a:"B"},
      {q:"What is the correct way to import a module in Python?", c:["A) include module_name","B) import module_name","C) require module_name","D) using module_name"], a:"B"},
      {q:"What does the len() function do?", c:["A) Returns the length of an object like a list or string","B) Deletes an object","C) Converts a string to lowercase","D) Rounds a number"], a:"A"}
    ],
    MEDIUM: [
      {q:"What is a 'list comprehension'?", c:["A) A concise way to create a list using a single line of code with a loop and optional condition","B) A function that compresses lists into files","C) A built-in Python module","D) A way to delete list items"], a:"A"},
      {q:"What is the key difference between a list and a tuple in Python?", c:["A) Lists are mutable; tuples are immutable","B) Tuples are mutable; lists are immutable","C) They are functionally identical","D) Lists can only store numbers"], a:"A"},
      {q:"What is a dictionary in Python?", c:["A) A collection of key-value pairs","B) An ordered list of numbers only","C) A type of function","D) A fixed-size array"], a:"A"},
      {q:"What does the 'self' parameter represent in an instance method?", c:["A) The instance the method is called on","B) The class itself","C) A global variable","D) The parent module"], a:"A"},
      {q:"What is a 'generator' in Python?", c:["A) A function that produces a sequence of values lazily using the yield keyword","B) A tool that writes code automatically","C) A built-in data type for storing text","D) A random number generator only"], a:"A"},
      {q:"What is the purpose of the 'with' statement?", c:["A) Context management, such as automatically closing a file after use","B) Declaring a global variable","C) Defining a new class","D) Looping over a range"], a:"A"},
      {q:"What is a 'decorator' in Python?", c:["A) A function that modifies or extends the behavior of another function without changing its source code","B) A way to style console output with colors","C) A built-in data structure","D) A type of exception"], a:"A"},
      {q:"What does GIL stand for in CPython?", c:["A) Global Interpreter Lock","B) General Import Library","C) Global Instance Loader","D) Generic Interface Layer"], a:"A"},
      {q:"What does *args allow a function to accept?", c:["A) A variable number of positional arguments","B) Only keyword arguments","C) Exactly one argument","D) No arguments at all"], a:"A"},
      {q:"What is 'duck typing' in Python?", c:["A) An object's suitability is determined by the methods/behavior it has, not its explicit type","B) A strict static typing system","C) A way to type-check at compile time","D) A deprecated Python 2 feature"], a:"A"}
    ],
    HARD: [
      {q:"What is the key difference between copy.deepcopy() and copy.copy()?", c:["A) deepcopy() recursively copies nested objects; copy() (shallow copy) only copies references to nested objects","B) They behave identically","C) copy() duplicates nested objects while deepcopy() does not","D) deepcopy() cannot handle lists"], a:"A"},
      {q:"What is a 'metaclass' in Python?", c:["A) A class whose instances are classes themselves, controlling class creation","B) A class that cannot be instantiated","C) A built-in exception type","D) A deprecated Python 2 concept"], a:"A"},
      {q:"What does the GIL primarily prevent in CPython?", c:["A) True parallel execution of Python bytecode across multiple threads for CPU-bound tasks","B) Any use of threads at all","C) Import of external modules","D) Garbage collection"], a:"A"},
      {q:"What is 'monkey patching'?", c:["A) Dynamically modifying or extending a class or module at runtime","B) A debugging tool for error messages","C) A built-in testing framework","D) A way to compile Python to machine code"], a:"A"},
      {q:"What is the key difference between @staticmethod and @classmethod?", c:["A) A static method receives neither instance nor class; a class method receives the class as its first argument","B) They behave identically","C) A class method cannot access class attributes","D) A static method must return the instance"], a:"A"},
      {q:"How is the context manager protocol implemented for use with 'with' statements?", c:["A) By defining __enter__ and __exit__ methods on an object","B) By defining __init__ and __del__ only","C) By inheriting from the 'Context' base class","D) By using the @staticmethod decorator"], a:"A"},
      {q:"What is the purpose of __slots__ in a Python class?", c:["A) To restrict the set of allowed instance attributes and reduce memory overhead","B) To define class methods only","C) To make a class immutable","D) To automatically generate a constructor"], a:"A"},
      {q:"What is a coroutine defined with 'async def' used for?", c:["A) Writing functions that can be paused and resumed for cooperative asynchronous execution","B) Running code faster by using multiple CPU cores automatically","C) Defining a regular synchronous function","D) Creating a new thread"], a:"A"},
      {q:"What does functools.lru_cache do?", c:["A) Caches the results of a function call so repeated calls with the same arguments are faster","B) Deletes unused variables automatically","C) Compresses function source code","D) Logs every function call to a file"], a:"A"},
      {q:"What does MRO (Method Resolution Order) determine?", c:["A) The order in which base classes are searched when looking up a method or attribute","B) The order functions are defined in a file","C) The order modules are imported","D) The order exceptions are raised"], a:"A"}
    ]
  },
  "Data Structures & Algorithms": {
    EASY: [
      {q:"Which data structure uses FIFO (First In First Out)?", c:["A) Stack","B) Queue","C) Tree","D) Graph"], a:"B"},
      {q:"Which data structure uses LIFO (Last In First Out)?", c:["A) Queue","B) Stack","C) Linked List","D) Array"], a:"B"},
      {q:"What is an 'array'?", c:["A) A collection of elements stored at contiguous memory locations","B) A single variable","C) A type of loop","D) A file format"], a:"A"},
      {q:"What is the index of the first element in most programming languages' arrays?", c:["A) 1","B) 0","C) -1","D) Depends on array size"], a:"B"},
      {q:"What does a 'linked list' consist of?", c:["A) Nodes connected via pointers/references","B) A single block of contiguous memory","C) Only numeric values","D) A type of hash table"], a:"A"},
      {q:"What is 'searching' in the context of data structures?", c:["A) Finding a specific element in a collection","B) Arranging elements in order","C) Removing all elements","D) Copying a data structure"], a:"A"},
      {q:"What is the simplest sorting algorithm typically taught first?", c:["A) Quick Sort","B) Bubble Sort","C) Merge Sort","D) Heap Sort"], a:"B"},
      {q:"What is a 'tree' in data structures?", c:["A) A linear structure","B) A hierarchical structure with nodes connected by edges","C) A type of array","D) A hash-based structure"], a:"B"},
      {q:"What is the term for the topmost node in a tree?", c:["A) Leaf","B) Root","C) Branch","D) Child"], a:"B"},
      {q:"What is a 'graph' used to represent?", c:["A) A collection of nodes and edges representing relationships","B) Only numerical data","C) A single linear sequence","D) A sorting method"], a:"A"}
    ],
    MEDIUM: [
      {q:"What is the time complexity of binary search?", c:["A) O(n)","B) O(n^2)","C) O(log n)","D) O(1)"], a:"C"},
      {q:"Which sorting algorithm has the best average-case time complexity among these?", c:["A) Bubble Sort","B) Selection Sort","C) Quick Sort","D) Insertion Sort"], a:"C"},
      {q:"What is a 'hash collision'?", c:["A) Two different keys mapping to the same hash value","B) A hash function crashing","C) A duplicate array index","D) An error in encryption"], a:"A"},
      {q:"What is the time complexity of inserting an element at the end of a dynamic array (amortized)?", c:["A) O(n)","B) O(1)","C) O(log n)","D) O(n^2)"], a:"B"},
      {q:"What traversal visits a binary tree's nodes in Left-Root-Right order?", c:["A) Preorder","B) Inorder","C) Postorder","D) Level order"], a:"B"},
      {q:"Which data structure is best suited for implementing recursion internally?", c:["A) Queue","B) Stack","C) Array","D) Hash Table"], a:"B"},
      {q:"What is a 'balanced binary search tree'?", c:["A) A tree with equal number of left and right nodes only at the root","B) A tree where the height difference between subtrees is kept small for efficient operations","C) A tree with no children","D) A tree sorted by insertion time"], a:"B"},
      {q:"What is the average time complexity for lookups in a well-implemented hash table?", c:["A) O(n)","B) O(log n)","C) O(1)","D) O(n^2)"], a:"C"},
      {q:"Which traversal is used for level-by-level exploration of a tree or graph?", c:["A) Depth-First Search","B) Breadth-First Search","C) Inorder Traversal","D) Postorder Traversal"], a:"B"},
      {q:"What is a 'priority queue' typically implemented with?", c:["A) A simple array only","B) A heap","C) A linked list only","D) A hash table"], a:"B"}
    ],
    HARD: [
      {q:"What is the time complexity of building a heap from an unsorted array?", c:["A) O(n log n)","B) O(n)","C) O(log n)","D) O(n^2)"], a:"B"},
      {q:"Which algorithm finds the shortest path in a weighted graph with non-negative edges?", c:["A) DFS","B) BFS","C) Dijkstra's Algorithm","D) Bubble Sort"], a:"C"},
      {q:"What is the time complexity of quicksort in the worst case?", c:["A) O(n log n)","B) O(n)","C) O(n^2)","D) O(log n)"], a:"C"},
      {q:"What problem does 'dynamic programming' primarily solve?", c:["A) Problems with overlapping subproblems and optimal substructure","B) Sorting large datasets","C) Memory leaks","D) Network routing only"], a:"A"},
      {q:"What is the purpose of 'union-find' (disjoint set) data structure?", c:["A) Sorting elements","B) Efficiently tracking a partition of elements into disjoint sets","C) Searching text strings","D) Compressing files"], a:"B"},
      {q:"What does 'NP-complete' mean in computational complexity theory?", c:["A) A problem solvable in polynomial time","B) A problem that is both in NP and as hard as any problem in NP","C) A problem with no known solution","D) A problem that only applies to networks"], a:"B"},
      {q:"Which algorithm is used to detect a cycle in a directed graph?", c:["A) Depth-First Search with recursion stack tracking","B) Bubble Sort","C) Binary Search","D) Linear Search"], a:"A"},
      {q:"What is the amortized time complexity of the union-find operations with path compression and union by rank?", c:["A) O(n)","B) O(log n)","C) Nearly O(1) (inverse Ackermann)","D) O(n^2)"], a:"C"},
      {q:"What is a 'trie' primarily used for?", c:["A) Efficient storage and retrieval of strings, especially prefixes","B) Sorting numbers","C) Graph traversal","D) Memory allocation"], a:"A"},
      {q:"What is the key idea behind the A* search algorithm?", c:["A) It explores all nodes without any heuristic","B) It uses a heuristic to guide the search toward the goal efficiently","C) It only works on trees","D) It sorts nodes alphabetically"], a:"B"}
    ]
  },
  "Databases & SQL": {
    EASY: [
      {q:"What does SQL stand for?", c:["A) Structured Query Language","B) Simple Query Logic","C) Sequential Query Language","D) Structured Question Language"], a:"A"},
      {q:"Which SQL command is used to retrieve data from a table?", c:["A) GET","B) SELECT","C) FETCH","D) SHOW"], a:"B"},
      {q:"What is a 'primary key'?", c:["A) A column that uniquely identifies each row in a table","B) The first column in a table","C) A password for the database","D) A backup key"], a:"A"},
      {q:"What does 'CRUD' stand for?", c:["A) Create, Read, Update, Delete","B) Copy, Run, Undo, Delete","C) Create, Retrieve, Undo, Drop","D) Connect, Read, Use, Disconnect"], a:"A"},
      {q:"Which SQL clause is used to filter rows?", c:["A) FILTER","B) WHERE","C) HAVING ONLY","D) LIMIT"], a:"B"},
      {q:"What is a 'table' in a relational database?", c:["A) A collection of rows and columns storing data","B) A single value","C) A type of query","D) A backup file"], a:"A"},
      {q:"What does 'NULL' represent in a database?", c:["A) Zero","B) An empty string","C) The absence of a value","D) A negative number"], a:"C"},
      {q:"Which command is used to add new data into a table?", c:["A) INSERT","B) ADD","C) NEW","D) CREATE"], a:"A"},
      {q:"What is a 'foreign key' used for?", c:["A) Encrypting data","B) Linking two tables together via a related column","C) Sorting a table","D) Backing up data"], a:"B"},
      {q:"Which type of database uses tables with rows and columns?", c:["A) Relational database","B) Graph database","C) Key-value store","D) File system"], a:"A"}
    ],
    MEDIUM: [
      {q:"What does the JOIN clause do in SQL?", c:["A) Combines rows from two or more tables based on a related column","B) Deletes a table","C) Creates a backup","D) Sorts a single table"], a:"A"},
      {q:"What is the difference between INNER JOIN and LEFT JOIN?", c:["A) No difference","B) INNER JOIN returns only matching rows; LEFT JOIN also returns unmatched rows from the left table","C) LEFT JOIN only returns matching rows","D) INNER JOIN always returns all rows"], a:"B"},
      {q:"What is 'normalization' in database design?", c:["A) Encrypting all data","B) Organizing data to reduce redundancy and improve integrity","C) Making all columns the same data type","D) Compressing database files"], a:"B"},
      {q:"What does the GROUP BY clause do?", c:["A) Sorts rows alphabetically only","B) Groups rows sharing a property so aggregate functions can be applied","C) Deletes duplicate tables","D) Creates an index"], a:"B"},
      {q:"What is an 'index' in a database used for?", c:["A) Speeding up data retrieval operations","B) Storing backup copies","C) Encrypting sensitive columns","D) Defining table relationships only"], a:"A"},
      {q:"What does ACID stand for in database transactions?", c:["A) Atomicity, Consistency, Isolation, Durability","B) Access, Control, Identity, Data","C) Atomic, Concurrent, Indexed, Distributed","D) Availability, Consistency, Integrity, Durability"], a:"A"},
      {q:"What is a 'view' in SQL?", c:["A) A physical copy of a table","B) A virtual table based on the result of a stored query","C) A type of index","D) A database backup"], a:"B"},
      {q:"Which SQL clause filters groups after aggregation?", c:["A) WHERE","B) HAVING","C) FILTER","D) GROUP"], a:"B"},
      {q:"What is a 'transaction' in database systems?", c:["A) A single SQL keyword","B) A sequence of operations performed as a single logical unit of work","C) A type of index","D) A backup process"], a:"B"},
      {q:"What does 'denormalization' typically trade off?", c:["A) Adds redundancy to improve read performance at the cost of data integrity risk","B) Removes all redundancy for perfect integrity","C) Has no effect on performance","D) Only applies to NoSQL databases"], a:"A"}
    ],
    HARD: [
      {q:"What isolation level prevents 'dirty reads' but may still allow 'non-repeatable reads'?", c:["A) Read Uncommitted","B) Read Committed","C) Serializable","D) Snapshot only"], a:"B"},
      {q:"What is a 'deadlock' in database systems?", c:["A) A query that never completes due to syntax errors","B) Two or more transactions waiting indefinitely for each other's locks","C) A corrupted index","D) A failed backup"], a:"B"},
      {q:"What is the purpose of 'query optimization' in a database engine?", c:["A) To rewrite and choose the most efficient execution plan for a query","B) To encrypt query results","C) To automatically back up data","D) To convert SQL to NoSQL"], a:"A"},
      {q:"What does the CAP theorem state about distributed databases?", c:["A) A system can only guarantee two of Consistency, Availability, and Partition tolerance at once","B) All three properties can always be guaranteed simultaneously","C) It applies only to relational databases","D) It is about query syntax"], a:"A"},
      {q:"What is 'sharding' in database architecture?", c:["A) Encrypting a database","B) Splitting a large database into smaller, faster, more manageable pieces across servers","C) Creating a backup copy","D) Merging multiple tables into one"], a:"B"},
      {q:"What is a 'covering index'?", c:["A) An index that includes all columns needed by a query, avoiding a table lookup","B) An index that covers the entire database","C) A backup index","D) An index with no columns"], a:"A"},
      {q:"What does 'MVCC' (Multi-Version Concurrency Control) primarily help achieve?", c:["A) Allowing concurrent reads and writes without heavy locking by maintaining multiple data versions","B) Compressing database size","C) Encrypting stored data","D) Managing user permissions"], a:"A"},
      {q:"What is the main difference between OLTP and OLAP systems?", c:["A) OLTP handles frequent short transactions; OLAP handles complex analytical queries on large data","B) They are identical","C) OLAP is only for backups","D) OLTP is used only for reporting"], a:"A"},
      {q:"What problem does the 'N+1 query' issue describe?", c:["A) Running one query, then one additional query per result row, causing performance issues","B) A database with N+1 tables","C) A syntax error type","D) An indexing algorithm"], a:"A"},
      {q:"What is 'write-ahead logging' (WAL) used for?", c:["A) Ensuring durability and crash recovery by logging changes before they're applied","B) Speeding up SELECT queries only","C) Compressing table data","D) Managing user authentication"], a:"A"}
    ]
  },
  "Operating Systems": {
    EASY: [
      {q:"What is the main function of an operating system?", c:["A) To manage hardware and software resources of a computer","B) To browse the internet","C) To write documents","D) To design graphics"], a:"A"},
      {q:"What is a 'process' in an operating system?", c:["A) A program in execution","B) A hardware component","C) A type of file","D) A network connection"], a:"A"},
      {q:"What does 'RAM' stand for?", c:["A) Random Access Memory","B) Read Access Memory","C) Run Access Memory","D) Rapid Access Module"], a:"A"},
      {q:"Which of the following is an operating system?", c:["A) Microsoft Word","B) Linux","C) Google Chrome","D) Photoshop"], a:"B"},
      {q:"What is a 'file system' used for?", c:["A) Organizing and storing files on a storage device","B) Running applications","C) Displaying graphics","D) Managing network traffic only"], a:"A"},
      {q:"What is 'multitasking' in an OS?", c:["A) Running multiple processes seemingly simultaneously","B) Using multiple monitors","C) Installing multiple operating systems","D) Deleting multiple files at once"], a:"A"},
      {q:"What is the 'kernel' of an operating system?", c:["A) A type of application","B) The core part that manages system resources and hardware communication","C) A file storage format","D) A user interface theme"], a:"B"},
      {q:"What does 'booting' a computer mean?", c:["A) Starting up the computer and loading the OS","B) Shutting down the computer","C) Installing new software","D) Connecting to the internet"], a:"A"},
      {q:"What is 'virtual memory'?", c:["A) Memory that uses disk space to extend RAM","B) A type of cache only","C) A backup storage device","D) A network storage protocol"], a:"A"},
      {q:"What is a 'thread' in the context of a process?", c:["A) The smallest unit of execution within a process","B) A type of hard drive","C) A network cable","D) A file extension"], a:"A"}
    ],
    MEDIUM: [
      {q:"What is a 'race condition' in concurrent programming?", c:["A) A CPU running too fast","B) When the outcome depends on the timing/order of uncontrollable events","C) A network latency issue","D) A type of deadlock"], a:"B"},
      {q:"What is 'deadlock' in an operating system?", c:["A) A situation where processes wait indefinitely for resources held by each other","B) A crashed application","C) A full hard drive","D) A slow network connection"], a:"A"},
      {q:"What is the purpose of a 'scheduler' in an OS?", c:["A) To decide which process runs on the CPU at a given time","B) To manage file names","C) To connect to Wi-Fi","D) To render graphics"], a:"A"},
      {q:"What is 'paging' in memory management?", c:["A) Dividing memory into fixed-size blocks to manage physical and virtual memory","B) Printing documents","C) A type of network protocol","D) A CPU scheduling algorithm"], a:"A"},
      {q:"What does 'context switching' refer to?", c:["A) Saving and restoring the state of a process/thread so execution can resume later","B) Changing the desktop background","C) Switching between applications visually only","D) Rebooting the OS"], a:"A"},
      {q:"What is a 'semaphore' used for in OS concurrency control?", c:["A) Controlling access to shared resources by multiple processes/threads","B) Displaying error messages","C) Managing file permissions only","D) Compressing files"], a:"A"},
      {q:"What is the difference between a process and a thread?", c:["A) No difference","B) A process has its own memory space; threads within a process share memory","C) Threads have separate memory spaces; processes share memory","D) Processes cannot run concurrently"], a:"B"},
      {q:"What is 'thrashing' in an operating system?", c:["A) Excessive paging causing a drastic drop in system performance","B) A type of virus","C) A hardware failure","D) A network congestion issue"], a:"A"},
      {q:"What does the 'FCFS' CPU scheduling algorithm stand for?", c:["A) First Come First Served","B) Fastest Core First Scheduling","C) Fixed Cycle First Scheduling","D) File Control First System"], a:"A"},
      {q:"What is a 'mutex' primarily used for?", c:["A) Ensuring mutual exclusion so only one thread accesses a critical section at a time","B) Managing user accounts","C) Compressing memory","D) Scheduling network packets"], a:"A"}
    ],
    HARD: [
      {q:"What is the 'Banker's Algorithm' used for?", c:["A) Deadlock avoidance by checking resource allocation safety","B) Memory compression","C) File encryption","D) CPU clock synchronization"], a:"A"},
      {q:"What is a 'priority inversion' problem?", c:["A) A low-priority task holds a resource needed by a high-priority task, causing the high-priority task to wait","B) All tasks have the same priority","C) A CPU scheduling algorithm with no priorities","D) A memory allocation error"], a:"A"},
      {q:"What is the purpose of the 'TLB' (Translation Lookaside Buffer)?", c:["A) To cache virtual-to-physical address translations for faster memory access","B) To store user passwords","C) To manage network buffers","D) To schedule processes"], a:"A"},
      {q:"What distinguishes a 'monolithic kernel' from a 'microkernel'?", c:["A) Monolithic kernels run most OS services in kernel space; microkernels keep most services in user space","B) They are functionally identical","C) Microkernels are always faster","D) Monolithic kernels cannot manage memory"], a:"A"},
      {q:"What is 'copy-on-write' (COW) used for in process creation?", c:["A) Delaying the copying of memory pages until a process modifies them, saving resources","B) Automatically backing up files","C) Compressing disk storage","D) Encrypting process memory"], a:"A"},
      {q:"What is the main goal of the 'Completely Fair Scheduler' (CFS) used in Linux?", c:["A) To give each process a fair share of CPU time based on virtual runtime","B) To always run the shortest job first","C) To prioritize I/O-bound tasks exclusively","D) To run processes in the order they were created only"], a:"A"},
      {q:"What is 'false sharing' in multi-core systems?", c:["A) Performance degradation when threads on different cores modify variables sharing the same cache line","B) Sharing a file between two users","C) A network security vulnerability","D) An OS licensing issue"], a:"A"},
      {q:"What is the purpose of 'NUMA' (Non-Uniform Memory Access) awareness in an OS scheduler?", c:["A) To optimize process/memory placement based on the varying cost of accessing different memory regions","B) To make all memory access equally fast automatically","C) To manage file permissions","D) To handle network routing"], a:"A"},
      {q:"What is a 'livelock', and how does it differ from a deadlock?", c:["A) Processes keep changing state in response to each other without making progress, unlike a deadlock where they're blocked","B) They are the same thing","C) A livelock only happens with a single process","D) A livelock is a hardware failure"], a:"A"},
      {q:"What does the 'clock (second-chance) page replacement algorithm' approximate?", c:["A) The Least Recently Used (LRU) algorithm, with lower overhead","B) First-In-First-Out only","C) Random replacement","D) Most Recently Used"], a:"A"}
    ]
  },
  "Web Development": {
    EASY: [
      {q:"What does HTML stand for?", c:["A) Hyperlinks and Text Markup Language","B) Home Tool Markup Language","C) Hyper Text Markup Language","D) Hyper Transfer Markup Language"], a:"C"},
      {q:"What does CSS stand for?", c:["A) Cascading Style Sheets","B) Computer Style Sheets","C) Creative Style System","D) Colorful Style Syntax"], a:"A"},
      {q:"Which language is primarily used to add interactivity to web pages?", c:["A) HTML","B) CSS","C) JavaScript","D) SQL"], a:"C"},
      {q:"What does a 'browser' do?", c:["A) Renders and displays web pages","B) Compiles code","C) Stores databases","D) Manages hardware drivers"], a:"A"},
      {q:"What tag is used to create a hyperlink in HTML?", c:["A) <link>","B) <a>","C) <href>","D) <url>"], a:"B"},
      {q:"Which HTTP method is typically used to retrieve data?", c:["A) POST","B) GET","C) DELETE","D) PUT"], a:"B"},
      {q:"What does URL stand for?", c:["A) Uniform Resource Locator","B) Universal Reference Link","C) Unique Resource Link","D) Uniform Reference Locator"], a:"A"},
      {q:"What is the purpose of CSS in web development?", c:["A) To style and visually format HTML elements","B) To store data","C) To handle server logic","D) To manage databases"], a:"A"},
      {q:"What does 'HTTP' stand for?", c:["A) HyperText Transfer Protocol","B) High Transfer Text Protocol","C) HyperText Type Protocol","D) Home Tool Transfer Protocol"], a:"A"},
      {q:"Which of these is a front-end JavaScript framework/library?", c:["A) Django","B) React","C) Flask","D) MySQL"], a:"B"}
    ],
    MEDIUM: [
      {q:"What is the purpose of an API in web development?", c:["A) To allow different software systems to communicate with each other","B) To style web pages","C) To store cookies","D) To render images only"], a:"A"},
      {q:"What does 'REST' stand for in RESTful APIs?", c:["A) Representational State Transfer","B) Reliable State Transfer","C) Remote Endpoint Service Transfer","D) Rapid Endpoint State Transfer"], a:"A"},
      {q:"What is the purpose of 'cookies' in web browsers?", c:["A) Storing small pieces of data on the client to remember state/info between requests","B) Speeding up CPU processing","C) Encrypting the entire website","D) Rendering images faster"], a:"A"},
      {q:"What is the Document Object Model (DOM)?", c:["A) A programming language","B) A tree-like representation of a web page that scripts can manipulate","C) A type of database","D) A network protocol"], a:"B"},
      {q:"What is the difference between 'localStorage' and 'sessionStorage' in browsers?", c:["A) No difference","B) localStorage persists after the browser closes; sessionStorage is cleared when the tab closes","C) sessionStorage persists longer than localStorage","D) Both are cleared on every page reload"], a:"B"},
      {q:"What is 'AJAX' primarily used for?", c:["A) Sending and receiving data asynchronously without reloading the page","B) Styling web pages","C) Compiling JavaScript","D) Managing databases directly"], a:"A"},
      {q:"What is 'CORS' (Cross-Origin Resource Sharing)?", c:["A) A mechanism that allows/restricts resources to be requested from another domain","B) A CSS layout system","C) A type of database join","D) A JavaScript testing framework"], a:"A"},
      {q:"What is the purpose of a 'responsive design'?", c:["A) Making a website adapt its layout to different screen sizes/devices","B) Making a website load faster only","C) Encrypting website traffic","D) Improving database query speed"], a:"A"},
      {q:"What does 'server-side rendering' (SSR) mean?", c:["A) The HTML is generated on the server before being sent to the browser","B) The page is rendered entirely by the browser with no server involvement","C) It refers to rendering 3D graphics only","D) It's a database rendering technique"], a:"A"},
      {q:"What is the main purpose of a 'CDN' (Content Delivery Network)?", c:["A) To serve content from geographically distributed servers for faster delivery","B) To store databases permanently","C) To compile source code","D) To manage user authentication"], a:"A"}
    ],
    HARD: [
      {q:"What problem does 'CSRF' (Cross-Site Request Forgery) exploit?", c:["A) Tricking a user's browser into making unwanted authenticated requests to a site","B) Intercepting network packets","C) Guessing weak passwords","D) Overloading a server with traffic"], a:"A"},
      {q:"What is the purpose of 'HTTP/2' multiplexing?", c:["A) Allowing multiple requests/responses to be sent concurrently over a single connection","B) Encrypting all traffic automatically","C) Compressing images","D) Replacing HTML with binary format entirely"], a:"A"},
      {q:"What is a 'race condition' risk in client-side state management for web apps?", c:["A) Two asynchronous updates competing, resulting in unpredictable final state","B) A CSS rendering bug","C) A DNS resolution failure","D) A type of HTML validation error"], a:"A"},
      {q:"What does 'tree shaking' do in modern JavaScript bundlers?", c:["A) Removes unused code from the final bundle to reduce size","B) Randomizes module load order","C) Compresses images automatically","D) Converts CSS to JavaScript"], a:"A"},
      {q:"What is 'hydration' in the context of server-side rendered JavaScript apps?", c:["A) Attaching client-side JavaScript event listeners/state to server-rendered HTML","B) Compressing HTML output","C) A database caching technique","D) A CSS animation technique"], a:"A"},
      {q:"What security risk does Content Security Policy (CSP) primarily mitigate?", c:["A) Cross-Site Scripting (XSS) attacks","B) SQL injection only","C) DNS spoofing","D) Denial of Service attacks"], a:"A"},
      {q:"What is the purpose of 'service workers' in Progressive Web Apps?", c:["A) To enable offline functionality and background tasks by intercepting network requests","B) To render 3D graphics","C) To manage database transactions","D) To compile TypeScript"], a:"A"},
      {q:"What does 'eventual consistency' mean in distributed web systems?", c:["A) All nodes will converge to the same data state given enough time, without immediate guarantees","B) Data is always immediately consistent across nodes","C) It refers to CSS rendering order","D) It's a type of caching header"], a:"A"},
      {q:"What is 'idempotency' in the context of HTTP methods like PUT?", c:["A) Making the same request multiple times has the same effect as making it once","B) The request always fails on repeat","C) It refers to response caching only","D) It means the request cannot be retried"], a:"A"},
      {q:"What is the main advantage of using WebSockets over traditional HTTP polling?", c:["A) A persistent, full-duplex connection enabling real-time bidirectional communication","B) Better SEO ranking","C) Automatic database synchronization","D) Reduced HTML file size"], a:"A"}
    ]
  },
  "Computer Architecture": {
    EASY: [
      {q:"What does CPU stand for?", c:["A) Central Process Unit","B) Central Processing Unit","C) Computer Personal Unit","D) Central Processor Utility"], a:"B"},
      {q:"What is the main function of the CPU?", c:["A) To execute instructions and process data","B) To store data permanently","C) To display graphics only","D) To connect to the internet"], a:"A"},
      {q:"Which component is considered the 'brain' of the computer?", c:["A) Hard Disk","B) CPU","C) Monitor","D) Keyboard"], a:"B"},
      {q:"What does 'ALU' stand for?", c:["A) Arithmetic Logic Unit","B) Advanced Logic Unit","C) Automated Logic Unit","D) Array Logic Unit"], a:"A"},
      {q:"What is the role of 'cache memory'?", c:["A) To provide fast, temporary storage close to the CPU for frequently used data","B) To permanently store the operating system","C) To display graphics","D) To connect peripherals"], a:"A"},
      {q:"What does 'motherboard' refer to?", c:["A) The main circuit board connecting all computer components","B) A type of storage device","C) A cooling fan","D) A software program"], a:"A"},
      {q:"What is 'ROM' used for?", c:["A) Storing data that generally cannot be modified, like firmware","B) Temporary working memory","C) Displaying video output","D) Connecting network cables"], a:"A"},
      {q:"What does 'clock speed' measure in a CPU?", c:["A) How many instruction cycles the CPU can perform per second","B) The CPU's physical size","C) The amount of RAM installed","D) The screen resolution"], a:"A"},
      {q:"What is a 'bit'?", c:["A) The smallest unit of data, either 0 or 1","B) A type of storage device","C) A network cable","D) A programming language"], a:"A"},
      {q:"How many bits make up one byte?", c:["A) 4","B) 8","C) 16","D) 32"], a:"B"}
    ],
    MEDIUM: [
      {q:"What is 'pipelining' in CPU design?", c:["A) Overlapping execution stages of multiple instructions to improve throughput","B) Connecting multiple monitors","C) A type of memory storage","D) A network routing technique"], a:"A"},
      {q:"What is the difference between RISC and CISC architectures?", c:["A) RISC uses a smaller set of simple instructions; CISC uses a larger set of complex instructions","B) They are identical in design","C) CISC only runs on mobile devices","D) RISC cannot execute arithmetic operations"], a:"A"},
      {q:"What is 'cache coherence' in multi-core systems?", c:["A) Ensuring all cores see a consistent view of shared memory across their caches","B) A method for compressing cache data","C) A CPU cooling technique","D) A type of network protocol"], a:"A"},
      {q:"What does 'instruction-level parallelism' (ILP) refer to?", c:["A) Executing multiple instructions simultaneously within a single processor","B) Running multiple operating systems at once","C) Parallel file storage","D) Network load balancing"], a:"A"},
      {q:"What is the purpose of 'registers' in a CPU?", c:["A) Small, extremely fast storage locations used directly by the CPU during execution","B) Long-term storage of files","C) Managing network connections","D) Displaying graphics"], a:"A"},
      {q:"What is 'virtual addressing' used for?", c:["A) Allowing programs to use memory addresses independent of physical memory layout","B) Speeding up network requests","C) Encrypting hard drive data","D) Rendering 3D graphics"], a:"A"},
      {q:"What does 'multithreading' at the hardware level (e.g., SMT/Hyper-Threading) enable?", c:["A) A single core executing multiple threads' instructions to improve utilization","B) Adding more RAM automatically","C) Increasing hard disk speed","D) Reducing screen resolution"], a:"A"},
      {q:"What is a 'bus' in computer architecture?", c:["A) A communication pathway that transfers data between components","B) A type of storage device","C) A cooling mechanism","D) A software scheduling algorithm"], a:"A"},
      {q:"What does 'branch prediction' attempt to do?", c:["A) Guess the outcome of a conditional branch to keep the pipeline full","B) Predict hard drive failures","C) Predict network congestion","D) Forecast memory usage"], a:"A"},
      {q:"What is the primary benefit of 'multi-core' processors?", c:["A) Executing multiple tasks/threads in true parallel on separate cores","B) Increasing screen resolution","C) Reducing power consumption to zero","D) Eliminating the need for RAM"], a:"A"}
    ],
    HARD: [
      {q:"What is 'out-of-order execution' in modern CPUs?", c:["A) Executing instructions based on operand availability rather than strict program order, to reduce stalls","B) Executing instructions in reverse","C) Randomizing instruction execution","D) A type of memory corruption"], a:"A"},
      {q:"What is the MESI protocol used for?", c:["A) Maintaining cache coherence across multiple CPU cores (Modified, Exclusive, Shared, Invalid states)","B) Managing network encryption","C) Scheduling disk I/O","D) Compressing instruction sets"], a:"A"},
      {q:"What is 'speculative execution' and what security risk is it associated with?", c:["A) Executing instructions before knowing they're needed, associated with Spectre/Meltdown vulnerabilities","B) A memory compression technique with no security implications","C) A type of RAID configuration","D) A network firewall technique"], a:"A"},
      {q:"What does 'NUMA' stand for in multiprocessor systems?", c:["A) Non-Uniform Memory Access","B) New Unified Memory Architecture","C) Network Utility Memory Allocation","D) Non-Unified Multiprocessing Array"], a:"A"},
      {q:"What is 'superscalar' CPU architecture?", c:["A) A design that can issue and execute multiple instructions per clock cycle using multiple execution units","B) A CPU with an unusually large physical size","C) A CPU with no cache","D) A single-instruction-only design"], a:"A"},
      {q:"What is the purpose of 'register renaming' in out-of-order processors?", c:["A) Eliminating false data dependencies between instructions by using extra physical registers","B) Changing variable names in source code","C) Renaming files on disk","D) A network security technique"], a:"A"},
      {q:"What distinguishes a 'Harvard architecture' from a 'Von Neumann architecture'?", c:["A) Harvard uses separate memory/buses for instructions and data; Von Neumann uses a shared memory/bus","B) They are the same thing","C) Von Neumann architecture has no CPU","D) Harvard architecture has no memory"], a:"A"},
      {q:"What is 'memory-level parallelism' (MLP)?", c:["A) The ability to have multiple outstanding memory requests in flight simultaneously","B) Running multiple operating systems on one machine","C) A type of disk RAID","D) A network bandwidth metric"], a:"A"},
      {q:"What is the primary purpose of a 'TLB' (Translation Lookaside Buffer) miss handling?", c:["A) Resolving a virtual-to-physical address translation not currently cached in the TLB","B) Handling a network packet loss","C) Recovering from a disk read error","D) Managing a cache coherence conflict"], a:"A"},
      {q:"What does 'Amdahl's Law' describe?", c:["A) The theoretical speedup limit of a task from parallelizing only part of it","B) The maximum clock speed of a CPU","C) The capacity limit of a hard drive","D) A network latency formula"], a:"A"}
    ]
  },
  "Digital Electronics & Networking Hardware": {
    EASY: [
      {q:"What is a 'logic gate'?", c:["A) A basic building block that performs a logical operation on binary inputs","B) A physical door on a server rack","C) A type of software license","D) A network cable type"], a:"A"},
      {q:"Which logic gate outputs true only if both inputs are true?", c:["A) OR","B) AND","C) NOT","D) XOR"], a:"B"},
      {q:"What does 'binary' number system use as its base?", c:["A) Base 10","B) Base 2","C) Base 8","D) Base 16"], a:"B"},
      {q:"What is a 'router' used for in networking?", c:["A) Directing data packets between different networks","B) Storing files permanently","C) Displaying video output","D) Cooling the CPU"], a:"A"},
      {q:"What does 'LAN' stand for?", c:["A) Local Area Network","B) Large Area Network","C) Long Access Network","D) Linked Area Node"], a:"A"},
      {q:"What is the purpose of a 'switch' in a computer network?", c:["A) Connecting devices within a network and forwarding data to the correct device","B) Converting AC to DC power","C) Storing backup data","D) Rendering graphics"], a:"A"},
      {q:"What is an 'IP address' used for?", c:["A) Uniquely identifying a device on a network","B) Measuring CPU speed","C) Storing files","D) Displaying colors on a screen"], a:"A"},
      {q:"What does 'Wi-Fi' primarily enable?", c:["A) Wireless network connectivity between devices","B) Wired-only connections","C) Faster CPU processing","D) Increased storage capacity"], a:"A"},
      {q:"What is a 'NOT gate' also known as?", c:["A) Buffer","B) Inverter","C) Comparator","D) Amplifier"], a:"B"},
      {q:"What does 'Ethernet' refer to?", c:["A) A common wired networking technology for LANs","B) A wireless-only protocol","C) A type of RAM","D) A CPU manufacturer"], a:"A"}
    ],
    MEDIUM: [
      {q:"What does a 'flip-flop' circuit do?", c:["A) Stores a single bit of data as a stable state (memory element)","B) Converts digital to analog signals only","C) Amplifies audio signals","D) Cools down the CPU"], a:"A"},
      {q:"What is the purpose of a 'multiplexer' (MUX)?", c:["A) Selecting one of several input signals to forward to a single output line","B) Splitting one signal into many outputs always","C) Storing data permanently","D) Encrypting network traffic"], a:"A"},
      {q:"What does 'TCP/IP' primarily define?", c:["A) A suite of protocols governing how data is transmitted over networks","B) A type of hard drive","C) A programming language","D) A graphics rendering standard"], a:"A"},
      {q:"What is the difference between a 'hub' and a 'switch'?", c:["A) A hub broadcasts data to all ports; a switch sends data only to the intended recipient port","B) They function identically","C) A switch only works wirelessly","D) A hub encrypts traffic"], a:"A"},
      {q:"What does 'DNS' stand for and do?", c:["A) Domain Name System — translates domain names into IP addresses","B) Data Network Storage — stores network data","C) Digital Network Security — encrypts traffic","D) Direct Node Selector — chooses network routes manually"], a:"A"},
      {q:"What is 'analog-to-digital conversion' used for?", c:["A) Converting continuous signals into discrete digital values","B) Converting digital files into images","C) Compressing digital files","D) Speeding up CPU clock rate"], a:"A"},
      {q:"What is the purpose of a 'firewall' in networking?", c:["A) Monitoring and controlling incoming/outgoing network traffic based on security rules","B) Physically cooling network hardware","C) Increasing internet speed","D) Storing network logs only"], a:"A"},
      {q:"What does 'bandwidth' measure in networking?", c:["A) The maximum rate of data transfer across a network path","B) The physical length of a cable","C) The number of devices connected","D) The CPU processing speed"], a:"A"},
      {q:"What is a 'half adder' in digital electronics?", c:["A) A circuit that adds two single binary digits and outputs a sum and carry","B) A circuit that only subtracts numbers","C) A memory storage circuit","D) A network amplifier"], a:"A"},
      {q:"What is the function of a 'network protocol'?", c:["A) Defining a set of rules for how data is formatted and transmitted between devices","B) Physically connecting cables","C) Cooling network switches","D) Storing user passwords"], a:"A"}
    ],
    HARD: [
      {q:"What is the purpose of 'Karnaugh maps' in digital logic design?", c:["A) Simplifying Boolean expressions to minimize the number of logic gates needed","B) Mapping IP addresses to devices","C) Designing network topologies","D) Measuring signal latency"], a:"A"},
      {q:"What does 'Nyquist theorem' state about sampling analog signals?", c:["A) The sampling rate must be at least twice the highest frequency component to avoid aliasing","B) All analog signals must be sampled at a fixed rate of 1Hz","C) Digital signals cannot be sampled","D) It applies only to network packets"], a:"A"},
      {q:"What is 'subnetting' used for in IP networking?", c:["A) Dividing a network into smaller, more manageable sub-networks","B) Increasing CPU clock speed","C) Encrypting hard drives","D) Compressing video files"], a:"A"},
      {q:"What is the difference between 'synchronous' and 'asynchronous' digital circuits?", c:["A) Synchronous circuits are driven by a clock signal; asynchronous circuits are not","B) They are functionally identical","C) Asynchronous circuits always run faster","D) Synchronous circuits cannot store data"], a:"A"},
      {q:"What does 'BGP' (Border Gateway Protocol) primarily manage?", c:["A) Routing between autonomous systems on the internet","B) Local device power management","C) File compression across networks","D) Screen resolution negotiation"], a:"A"},
      {q:"What is 'quantization error' in analog-to-digital conversion?", c:["A) The difference between the actual analog value and its nearest digital representation","B) A network transmission error","C) A CPU rounding error in floating-point math","D) A type of memory leak"], a:"A"},
      {q:"What is the purpose of 'CRC' (Cyclic Redundancy Check) in networking?", c:["A) Detecting accidental changes/errors in transmitted data","B) Encrypting data during transmission","C) Compressing large files","D) Assigning IP addresses"], a:"A"},
      {q:"What does 'VLAN' (Virtual LAN) allow network administrators to do?", c:["A) Logically segment a physical network into separate broadcast domains","B) Physically merge multiple networks into one cable","C) Increase CPU processing speed","D) Automatically encrypt all traffic"], a:"A"},
      {q:"What is a 'race condition' in asynchronous digital circuit design?", c:["A) An unpredictable outcome caused by signal propagation delays affecting circuit state","B) A CPU scheduling issue only relevant to software","C) A network congestion problem","D) A hard drive read/write conflict"], a:"A"},
      {q:"What is the primary purpose of 'QoS' (Quality of Service) in networking?", c:["A) Prioritizing certain types of network traffic to ensure performance for critical applications","B) Encrypting all network traffic uniformly","C) Increasing total available bandwidth physically","D) Assigning static IP addresses only"], a:"A"}
    ]
  }
  };

  /* ==========================================================================
     APP STATE
     ========================================================================== */
  const state = {
    screen: "login",        // login | otp | dashboard | quiz | result | folder
    mobile: "",
    otpCode: null,           // the "sent" code (demo mode, shown on screen)
    otpError: "",
    selectedSubject: null,
    selectedDifficulty: null,
    quiz: {
      questions: [],
      index: 0,
      score: 0,
      answeredThisQ: false
    },
    lastResult: null,        // { subject, difficulty, score, total, isRecord }
    highscores: {},          // loaded per-user on login
    history: [],              // loaded per-user on login
    loading: false
  };

  const app = document.getElementById("app");

  /* ==========================================================================
     STORAGE HELPERS
     Scores are stored under SHARED storage keyed by mobile number, so the
     same "account" can log in and see its history from any browser session
     that opens this app. (Shared storage is visible to anyone using this
     artifact — that's what lets the mobile-number login work across visits.)
     ========================================================================== */
  async function loadUserData(mobile){
    let history = [];
    let highscores = {};
    try{
      const h = await window.storage.get(`history:${mobile}`, true);
      if(h && h.value) history = JSON.parse(h.value);
    }catch(e){ /* no history yet */ }
    try{
      const hs = await window.storage.get(`highscores:${mobile}`, true);
      if(hs && hs.value) highscores = JSON.parse(hs.value);
    }catch(e){ /* no highscores yet */ }
    state.history = history;
    state.highscores = highscores;
  }

  async function saveAttempt(mobile, subject, difficulty, score, total){
    const attempt = {
      subject, difficulty, score, total,
      percentage: Math.round((score/total)*1000)/10,
      date: new Date().toISOString()
    };
    state.history.unshift(attempt);
    try{
      await window.storage.set(`history:${mobile}`, JSON.stringify(state.history), true);
    }catch(e){ console.error("Failed to save history", e); }

    const key = `${subject}|${difficulty}`;
    const existing = state.highscores[key];
    let isRecord = false;
    if(!existing || attempt.percentage > existing.percentage){
      state.highscores[key] = { score, total, percentage: attempt.percentage, date: attempt.date };
      isRecord = true;
      try{
        await window.storage.set(`highscores:${mobile}`, JSON.stringify(state.highscores), true);
      }catch(e){ console.error("Failed to save highscores", e); }
    }
    return isRecord;
  }

  function getHigh(subject, difficulty){
    return state.highscores[`${subject}|${difficulty}`] || null;
  }

  /* ==========================================================================
     OTP LOGIN (SIMULATED — no real SMS gateway is available in this
     environment, so the code is generated and shown on screen instead of
     being texted. In a production build this generation + verification
     step would live on a server, and the code would be sent via an SMS API.)
     ========================================================================== */
  function generateOtp(){
    return String(Math.floor(100000 + Math.random()*900000));
  }

  function isValidMobile(m){
    const digits = m.replace(/\D/g, "");
    return digits.length >= 10;
  }

  /* ==========================================================================
     RENDER: LOGIN SCREEN
     ========================================================================== */
  function renderLogin(){
    app.innerHTML = `
      <div class="login-wrap">
        <div class="eyebrow">// quiz_terminal.login</div>
        <h1 class="hero">Sign in with your <span class="accent">mobile number</span></h1>
        <p class="lede">Your scores are saved to your number, so you can log back in anytime and see your best marks in every subject and level.</p>
        <div class="card">
          <label for="mobile-input">Mobile number</label>
          <input type="tel" id="mobile-input" placeholder="e.g. 9876543210" value="${state.mobile}" />
          <div id="login-error" class="error-msg" style="display:${state.otpError?'block':'none'}">${state.otpError}</div>
          <button class="btn btn-primary btn-block" id="send-otp-btn" style="margin-top:16px;">Send OTP</button>
          <p class="helptext">Demo mode: no real SMS is sent (this app has no SMS gateway connected). The verification code will appear on screen so you can log in and test the app.</p>
        </div>
      </div>
    `;
    const input = document.getElementById("mobile-input");
    input.focus();
    const submit = () => {
      const val = input.value.trim();
      if(!isValidMobile(val)){
        state.otpError = "Enter a valid mobile number (at least 10 digits).";
        renderLogin();
        return;
      }
      state.mobile = val.replace(/\s+/g, "");
      state.otpError = "";
      state.otpCode = generateOtp();
      state.screen = "otp";
      render();
    };
    document.getElementById("send-otp-btn").addEventListener("click", submit);
    input.addEventListener("keydown", e => { if(e.key === "Enter") submit(); });
  }

  /* ==========================================================================
     RENDER: OTP VERIFY SCREEN
     ========================================================================== */
  function renderOtp(){
    app.innerHTML = `
      <div class="login-wrap">
        <div class="eyebrow">// quiz_terminal.verify</div>
        <h1 class="hero">Enter the <span class="accent">verification code</span></h1>
        <p class="lede">We generated a 6-digit code for <strong style="color:var(--text)">${state.mobile}</strong>.</p>
        <div class="card">
          <div class="otp-banner">
            DEMO MODE — no SMS was actually sent. Your code is:
            <span class="code">${state.otpCode}</span>
          </div>
          <label for="otp-input" style="margin-top:18px;">6-digit code</label>
          <input type="text" id="otp-input" class="otp-input" maxlength="6" placeholder="••••••" />
          <div id="otp-error" class="error-msg" style="display:${state.otpError?'block':'none'}">${state.otpError}</div>
          <button class="btn btn-primary btn-block" id="verify-btn" style="margin-top:16px;">Verify & Log In</button>
          <button class="btn btn-ghost btn-block" id="back-btn" style="margin-top:10px;">Use a different number</button>
        </div>
      </div>
    `;
    const input = document.getElementById("otp-input");
    input.focus();
    const submit = async () => {
      if(input.value.trim() !== state.otpCode){
        state.otpError = "That code doesn't match. Check the demo code above and try again.";
        renderOtp();
        return;
      }
      state.otpError = "";
      state.loading = true;
      renderLoading("Logging you in…");
      await loadUserData(state.mobile);
      state.loading = false;
      state.screen = "dashboard";
      render();
    };
    document.getElementById("verify-btn").addEventListener("click", submit);
    input.addEventListener("keydown", e => { if(e.key === "Enter") submit(); });
    document.getElementById("back-btn").addEventListener("click", () => {
      state.screen = "login";
      state.otpError = "";
      render();
    });
  }

  function renderLoading(msg){
    app.innerHTML = `<div class="loading-note">${msg}</div>`;
  }

  /* ==========================================================================
     RENDER: TOP BAR (shown on all logged-in screens)
     ========================================================================== */
  function topBarHtml(){
    return `
      <div class="topbar">
        <div class="brand"><span class="dot"></span> quiz_terminal</div>
        <div class="userbadge">
          <span class="num">${state.mobile}</span>
          <button class="btn-logout" id="logout-btn">LOG OUT</button>
        </div>
      </div>
    `;
  }
  function attachTopBar(){
    document.getElementById("logout-btn").addEventListener("click", () => {
      state.screen = "login";
      state.mobile = "";
      state.otpCode = null;
      state.selectedSubject = null;
      state.selectedDifficulty = null;
      state.history = [];
      state.highscores = {};
      render();
    });
  }

  /* ==========================================================================
     RENDER: DASHBOARD (subject + difficulty picker)
     ========================================================================== */
  function renderDashboard(){
    const langs = SUBJECT_ORDER.filter(s => SUBJECT_TAG[s] === "Language");
    const soft = SUBJECT_ORDER.filter(s => SUBJECT_TAG[s] === "Software");
    const hard = SUBJECT_ORDER.filter(s => SUBJECT_TAG[s] === "Hardware");

    function cardHtml(subject){
      const best = ["EASY","MEDIUM","HARD"].map(d => getHigh(subject,d)).filter(Boolean);
      const bestLine = best.length
        ? `Best: ${Math.max(...best.map(b=>b.percentage))}%`
        : "Not attempted yet";
      const sel = state.selectedSubject === subject ? "selected" : "";
      return `
        <div class="subject-card ${sel}" data-subject="${subject}">
          <div class="tag">${SUBJECT_TAG[subject]}</div>
          <div class="name">${subject}</div>
          <div class="best">${bestLine}</div>
        </div>
      `;
    }

    const diffHtml = state.selectedSubject ? `
      <div class="section-title">Difficulty</div>
      <div class="diff-row">
        ${["EASY","MEDIUM","HARD"].map(d => {
          const h = getHigh(state.selectedSubject, d);
          const sel = state.selectedDifficulty === d ? "selected" : "";
          return `
            <div class="diff-btn ${d} ${sel}" data-diff="${d}">
              <div class="lvl">${d}</div>
              <div class="best-line">${h ? `Best: ${h.score}/${h.total} (${h.percentage}%)` : "No attempts yet"}</div>
            </div>
          `;
        }).join("")}
      </div>
      <div class="start-row">
        <button class="btn btn-primary" id="start-quiz-btn" ${state.selectedDifficulty ? "" : "disabled"}>Start Quiz →</button>
      </div>
    ` : "";

    app.innerHTML = `
      ${topBarHtml()}
      <div class="eyebrow">// select a subject</div>
      <h1 class="hero">Pick your <span class="accent">practice exam</span></h1>
      <p class="lede">Choose a language or subject, then a difficulty. Ten questions per level. Your best score is saved automatically.</p>

      <div class="section-title">Programming Languages</div>
      <div class="subject-grid">${langs.map(cardHtml).join("")}</div>

      <div class="section-title">Software</div>
      <div class="subject-grid">${soft.map(cardHtml).join("")}</div>

      <div class="section-title">Hardware</div>
      <div class="subject-grid">${hard.map(cardHtml).join("")}</div>

      ${diffHtml}

      <div style="margin-top:36px; text-align:center;">
        <button class="btn btn-ghost" id="folder-btn">View Score Folder →</button>
      </div>
    `;

    attachTopBar();
    document.querySelectorAll(".subject-card").forEach(el => {
      el.addEventListener("click", () => {
        state.selectedSubject = el.dataset.subject;
        state.selectedDifficulty = null;
        render();
      });
    });
    document.querySelectorAll(".diff-btn").forEach(el => {
      el.addEventListener("click", () => {
        state.selectedDifficulty = el.dataset.diff;
        render();
      });
    });
    const startBtn = document.getElementById("start-quiz-btn");
    if(startBtn){
      startBtn.addEventListener("click", startQuiz);
    }
    document.getElementById("folder-btn").addEventListener("click", () => {
      state.screen = "folder";
      render();
    });
  }

  /* ==========================================================================
     QUIZ ENGINE
     ========================================================================== */
  function shuffled(arr){
    const a = arr.slice();
    for(let i=a.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [a[i],a[j]] = [a[j],a[i]];
    }
    return a;
  }

  function startQuiz(){
    const qs = shuffled(SUBJECTS[state.selectedSubject][state.selectedDifficulty]);
    state.quiz = { questions: qs, index: 0, score: 0, answeredThisQ: false };
    state.screen = "quiz";
    render();
  }

  function renderQuiz(){
    const { questions, index, score } = state.quiz;
    const q = questions[index];
    const pct = Math.round((index/questions.length)*100);

    app.innerHTML = `
      ${topBarHtml()}
      <div class="quiz-head">
        <div class="qsubject">${state.selectedSubject} — <span class="lvl">${state.selectedDifficulty}</span></div>
        <div class="qsubject">Score: ${score}/${questions.length}</div>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div class="q-counter">QUESTION ${index+1} OF ${questions.length}</div>
      <div class="q-text">${q.q}</div>
      <div class="choice-list">
        ${q.c.map((choice,i) => `<div class="choice" data-letter="${choice[0]}">${choice}</div>`).join("")}
      </div>
      <div class="quiz-footer">
        <button class="btn btn-primary" id="next-btn" style="display:none;">
          ${index === questions.length-1 ? "See Results →" : "Next Question →"}
        </button>
      </div>
    `;
    attachTopBar();

    document.querySelectorAll(".choice").forEach(el => {
      el.addEventListener("click", () => {
        if(state.quiz.answeredThisQ) return;
        state.quiz.answeredThisQ = true;
        const chosen = el.dataset.letter;
        const correct = q.a;
        document.querySelectorAll(".choice").forEach(c => {
          c.classList.add("disabled");
          if(c.dataset.letter === correct) c.classList.add("correct");
          else if(c.dataset.letter === chosen) c.classList.add("wrong");
          else c.classList.add("dim");
        });
        if(chosen === correct) state.quiz.score++;
        document.getElementById("next-btn").style.display = "inline-block";
        document.querySelector(".qsubject:last-child") && (document.querySelectorAll(".qsubject")[1].textContent = `Score: ${state.quiz.score}/${questions.length}`);
      });
    });

    const nextBtn = document.getElementById("next-btn");
    nextBtn.addEventListener("click", async () => {
      if(state.quiz.index < questions.length-1){
        state.quiz.index++;
        state.quiz.answeredThisQ = false;
        render();
      } else {
        renderLoading("Saving your score…");
        const isRecord = await saveAttempt(
          state.mobile, state.selectedSubject, state.selectedDifficulty,
          state.quiz.score, questions.length
        );
        state.lastResult = {
          subject: state.selectedSubject,
          difficulty: state.selectedDifficulty,
          score: state.quiz.score,
          total: questions.length,
          isRecord
        };
        state.screen = "result";
        render();
      }
    });
  }

  /* ==========================================================================
     RENDER: RESULT SCREEN
     ========================================================================== */
  function renderResult(){
    const r = state.lastResult;
    const pct = Math.round((r.score/r.total)*1000)/10;
    let msg = "Time to review the basics — you'll get there.";
    if(pct === 100) msg = "Perfect score. Flawless run.";
    else if(pct >= 70) msg = "Great job — solid grasp of this level.";
    else if(pct >= 50) msg = "Not bad. A bit more practice and you've got this.";

    app.innerHTML = `
      ${topBarHtml()}
      <div class="result-wrap">
        <div class="eyebrow">${r.subject} — ${r.difficulty}</div>
        ${r.isRecord ? `<div class="record-flag">★ NEW HIGH SCORE</div><br/>` : ""}
        <div class="result-score">${r.score}/${r.total}</div>
        <div class="result-pct">${pct}% correct</div>
        <p class="lede" style="margin:0 auto;">${msg}</p>
        <div class="result-actions">
          <button class="btn btn-primary" id="retry-btn">Try Again</button>
          <button class="btn btn-ghost" id="folder-btn2">View Score Folder</button>
          <button class="btn btn-ghost" id="dash-btn">Choose Another Subject</button>
        </div>
      </div>
    `;
    attachTopBar();
    document.getElementById("retry-btn").addEventListener("click", startQuiz);
    document.getElementById("folder-btn2").addEventListener("click", () => { state.screen = "folder"; render(); });
    document.getElementById("dash-btn").addEventListener("click", () => {
      state.selectedSubject = null;
      state.selectedDifficulty = null;
      state.screen = "dashboard";
      render();
    });
  }

  /* ==========================================================================
     RENDER: SCORE FOLDER (high scores + full history)
     ========================================================================== */
  function renderFolder(){
    const summaryHtml = SUBJECT_ORDER.map(subject => {
      const lines = ["EASY","MEDIUM","HARD"].map(d => {
        const h = getHigh(subject, d);
        return `
          <div class="lvl-line">
            <span class="lvl-name ${d}">${d}</span>
            <span class="lvl-score">${h ? `${h.score}/${h.total} · ${h.percentage}%` : "—"}</span>
          </div>
        `;
      }).join("");
      return `<div class="best-tile"><div class="subj">${subject}</div>${lines}</div>`;
    }).join("");

    const historyHtml = state.history.length
      ? state.history.map(a => `
          <div class="ticket">
            <div class="t-left">
              <div class="t-subject">${a.subject}</div>
              <div class="t-meta"><span class="lvl ${a.difficulty}">${a.difficulty}</span> · ${new Date(a.date).toLocaleDateString()} ${new Date(a.date).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</div>
            </div>
            <div class="t-score">${a.score}/${a.total}<span class="pct">${a.percentage}%</span></div>
          </div>
        `).join("")
      : `<div class="empty-state">No attempts yet. Take a quiz to start your score folder.</div>`;

    app.innerHTML = `
      ${topBarHtml()}
      <div class="eyebrow">// score_folder.${state.mobile}</div>
      <h1 class="hero">Your <span class="accent">score folder</span></h1>
      <p class="lede">Your highest mark in every subject and difficulty, plus a full history of every attempt.</p>

      <div class="section-title">Highest Marks</div>
      <div class="folder-summary">${summaryHtml}</div>

      <div class="section-title">Attempt History</div>
      ${historyHtml}

      <div style="margin-top:30px; text-align:center;">
        <button class="btn btn-ghost" id="back-dash-btn">← Back to Subjects</button>
      </div>
    `;
    attachTopBar();
    document.getElementById("back-dash-btn").addEventListener("click", () => {
      state.screen = "dashboard";
      render();
    });
  }

  /* ==========================================================================
     ROUTER
     ========================================================================== */
  function render(){
    if(state.loading) return;
    switch(state.screen){
      case "login": renderLogin(); break;
      case "otp": renderOtp(); break;
      case "dashboard": renderDashboard(); break;
      case "quiz": renderQuiz(); break;
      case "result": renderResult(); break;
      case "folder": renderFolder(); break;
      default: renderLogin();
    }
  }

  render();
