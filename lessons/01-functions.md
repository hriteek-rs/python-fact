# Lesson 01: Functions in Python

**Level:** NEB Grade 10\
**Purpose:** Pre-board preparation\
**Estimated time:** 1 hour 50 minutes--2 hours\
**Prior knowledge:** `input()`, `print()`, variables, arithmetic
operators, `if-else`, and `for` loops.

------------------------------------------------------------------------

## Teaching route

  ------------------------------------------------------------------------
  Stage                                         Time What you do
  --------------------- ---------------------------- ---------------------
  1\. Introduce                               10 min Explain the
  functions                                          definition and why
                                                     functions are used.

  2\. Teach the syntax                        10 min Explain `def`,
                                                     function name, colon,
                                                     indentation, and
                                                     calling.

  3\. Solved question 1                       15 min Display a name using
                                                     a function.

  4\. Solved question 2                       20 min Add two numbers using
                                                     a function.

  5\. Solved question 3                       15 min Check even or odd
                                                     using `if-else`.

  6\. Factorial                               25 min Explain the
                                                     mathematics first,
                                                     then the algorithm,
                                                     dry run, and code.

  7\. Independent                             20 min Give the three
  practice                                           questions in the
                                                     practice file.

  8\. Review                                   5 min Ask the recap
                                                     questions at the end.
  ------------------------------------------------------------------------

> **Teacher instruction:** Do not begin by showing all the code. Explain
> the problem, identify the input/process/output, write the algorithm,
> and only then show the code.

------------------------------------------------------------------------

# Part A --- Understanding functions

## 1. What is a function?

**Write this definition on the board:**

A function is a named block of statements that performs a specific task
when it is called.

**Teacher says:**

"Imagine that we need to display the word `Welcome` five times. We could
write the same print statement five times. But if we put that statement
inside a function, we can call the function whenever we need it."

### Without a function

``` python
print("Welcome")
print("Welcome")
print("Welcome")
print("Welcome")
print("Welcome")
```

### With a function

``` python
def welcome():
    print("Welcome")

welcome()
welcome()
welcome()
welcome()
welcome()
```

**Explain:** Both programs produce the same output. The second program
puts the repeated task inside a function and calls it repeatedly.

### Why are functions used?

1.  To divide a large program into smaller parts.
2.  To avoid writing the same statements repeatedly.
3.  To make programs easier to understand.
4.  To make programs easier to test and maintain.

**NEB-style definition:** A function is a block of reusable code that
performs a specific task when it is called.

------------------------------------------------------------------------

## 2. Syntax of a function

Write this general syntax on the board:

``` python
def function_name():
    statements
```

Explain each part:

  Component             Meaning
  --------------------- -----------------------------------------------
  `def`                 Keyword used to define a function.
  `function_name`       Name given to the function.
  `()`                  Parentheses written after the function name.
  `:`                   Indicates the beginning of the function body.
  Indented statements   Instructions that belong to the function.

### First example

``` python
def message():
    print("Hello Student")

message()
```

Output:

``` text
Hello Student
```

### Explain what Python does

1.  Python encounters `def message():`.
2.  It defines the function. The statements inside it do not run yet.
3.  Python reaches `message()`.
4.  The function is called.
5.  The statement inside the function executes.

**Teacher says:** "Defining a function means creating it. Calling a
function means asking Python to execute it."

**Ask:** What happens if we remove `message()` from the end?

**Expected answer:** The function is defined, but it is never called, so
its statement does not execute and nothing is printed.

**Ask:** Can we rename the function to `my_message()`?

**Expected answer:** Yes. We can choose a valid function name, provided
we use the same name when calling it.

------------------------------------------------------------------------

## 3. Types of functions

For this introductory lesson, explain two broad categories.

### A. Built-in functions

These are functions already provided by Python.

Examples:

``` python
print()
input()
len()
int()
type()
```

### B. User-defined functions

These are functions created by the programmer using the `def` keyword.

Example:

``` python
def add():
    print(5 + 3)

add()
```

**Check:** `print()` is a built-in function. `add()` is a user-defined
function.

**Keep the focus:** Today's main topic is user-defined functions.

------------------------------------------------------------------------

# Part B --- Three solved questions

Use the same four-step method for every question:

1.  Understand the question.
2.  Identify the input, process, and output.
3.  Write the algorithm.
4.  Convert the algorithm into Python code.

## Question 1 --- Display a name

**Question:** Write a Python program using a function to display your
name.

`<badge>`{=html}Level 1 --- Easy`</badge>`{=html}

### Step 1: Understand

We need to create a function that displays a name. No user input or
calculation is required.

### Step 2: Identify the requirements

-   **Input:** None.
-   **Process:** Call a function.
-   **Output:** Display a name.

### Step 3: Algorithm

1.  Start.
2.  Define a function named `display()`.
3.  Display the name inside the function.
4.  Call the function.
5.  Stop.

### Step 4: Python code

``` python
def display():
    print("Sita")

display()
```

Output:

``` text
Sita
```

### Ask the student

-   Why did we use `def`?
-   Why did we write `display()` again at the end?
-   What happens if we remove the function call?
-   Can we change the function name to `myname()`?

**Expected understanding:** `def` defines the function. `display()`
calls it. The function name can be changed if the call uses the new name
too.

------------------------------------------------------------------------

## Question 2 --- Add two numbers

**Question:** Write a Python program using a function to add two
numbers.

`<badge>`{=html}Level 2 --- Easy to Medium`</badge>`{=html}

### Step 1: Understand

We need to take two numbers from the user, calculate their sum, and
display the result using a function.

### Step 2: Identify the requirements

-   **Input:** Two numbers.
-   **Process:** Add the numbers.
-   **Output:** Display their sum.

### Step 3: Algorithm

1.  Start.
2.  Define a function named `add()`.
3.  Input the first number.
4.  Input the second number.
5.  Calculate the sum of both numbers.
6.  Display the sum.
7.  Call the function.
8.  Stop.

### Step 4: Python code

``` python
def add():
    a = int(input("Enter first number: "))
    b = int(input("Enter second number: "))

    s = a + b

    print("Sum =", s)

add()
```

Sample output:

``` text
Enter first number: 10
Enter second number: 20
Sum = 30
```

### Explain the code

  Code                    Explanation
  ----------------------- ----------------------------------------
  `def add():`            Defines a function named `add`.
  `a = int(input(...))`   Takes the first integer from the user.
  `b = int(input(...))`   Takes the second integer.
  `s = a + b`             Calculates the sum.
  `print()`               Displays the result.
  `add()`                 Calls the function.

**Important:** `input()` returns text (a string). `int()` converts that
text into an integer so arithmetic can be performed.

### Ask the student

"How would you change this program to calculate the difference instead?"

**Expected answer:** Change `s = a + b` to `s = a - b`.

------------------------------------------------------------------------

## Question 3 --- Check even or odd

**Question:** Write a Python program using a function to check whether a
number is even or odd.

`<badge>`{=html}Level 3 --- Medium`</badge>`{=html}

### Step 1: Understand

A number is even if it is completely divisible by 2. Otherwise, it is
odd.

The modulus operator `%` gives the remainder after division.

-   If `n % 2 == 0`, the number is even.
-   Otherwise, the number is odd.

### Step 2: Identify the requirements

-   **Input:** One integer.
-   **Process:** Check the remainder after division by 2.
-   **Output:** Display whether the number is even or odd.

### Step 3: Algorithm

1.  Start.
2.  Define a function named `check()`.
3.  Input a number `n`.
4.  Check whether `n % 2 == 0`.
5.  If the condition is true, display "Even number".
6.  Otherwise, display "Odd number".
7.  Call the function.
8.  Stop.

### Step 4: Python code

``` python
def check():
    n = int(input("Enter a number: "))

    if n % 2 == 0:
        print("Even number")
    else:
        print("Odd number")

check()
```

Sample output:

``` text
Enter a number: 7
Odd number
```

### Check understanding

-   What does `7 % 2` return? **1**
-   What does `8 % 2` return? **0**
-   Why do we use `%`? **It gives the remainder.**

**Teaching point:** A function does not replace `if-else`, loops, or
other programming concepts. It provides a structure in which those
statements can be written and executed.

------------------------------------------------------------------------

# Part C --- Special solved question: Factorial

**Question:** Write a Python program using a user-defined function to
calculate the factorial of a number entered by the user.

`<badge>`{=html}Important NEB practice question`</badge>`{=html}

**Teacher note:** Spend extra time here. The objective is not merely to
teach the factorial code. The student should see how a mathematical
pattern becomes an algorithm and then becomes Python code.

## Step 1 --- Explain factorial mathematically first

Do not show the Python code yet. Start with the mathematics on the
board.

The factorial of a positive integer is the product of all positive
integers from 1 up to that number.

For example:

\[ 5! = 5 `\times 4`{=tex} `\times 3`{=tex} `\times 2`{=tex}
`\times 1`{=tex} = 120 \]

Similarly:

\[ 4! = 4 `\times 3`{=tex} `\times 2`{=tex} `\times 1`{=tex} = 24 \]

\[ 3! = 3 `\times 2`{=tex} `\times 1`{=tex} = 6 \]

\[ 2! = 2 `\times 1`{=tex} = 2 \]

\[ 1! = 1 \]

Now ask:

**"What do you notice when we move from 5! to 4!, or from 4! to 3!?"**

Expected answer: Each time, we remove the largest number from the
multiplication.

Write the pattern:

\[ 5! = 5 `\times 4`{=tex}! \]

\[ 4! = 4 `\times 3`{=tex}! \]

\[ 3! = 3 `\times 2`{=tex}! \]

\[ 2! = 2 `\times 1`{=tex}! \]

\[ 1! = 1 `\times 0`{=tex}! \]

This gives the general relationship:

\[ n! = n `\times `{=tex}(n-1)! \]

### Now explain why 0! = 1

This is the important mathematical explanation.

Start with the relationship:

\[ n! = n `\times `{=tex}(n-1)! \]

Put (n=1):

\[ 1! = 1 `\times `{=tex}(1-1)! \]

Simplify:

\[ 1! = 1 `\times 0`{=tex}! \]

We already know that:

\[ 1! = 1 \]

Therefore:

\[ 1 = 1 `\times 0`{=tex}! \]

Divide both sides by 1:

\[ `\boxed{0! = 1}`{=tex} \]

**Teacher says:**

"Zero factorial is defined as 1 because this keeps the factorial pattern
mathematically consistent. If 0! were 0, the relationship between
consecutive factorials would not work."

You can also give her this table:

  Factorial     Value
  ----------- -------
  5!              120
  4!               24
  3!                6
  2!                2
  1!                1
  0!                1

**Make sure she understands:** Zero factorial does not mean multiplying
zero numbers and getting zero. It is defined as 1, and this agrees with
the mathematical factorial relationship.

------------------------------------------------------------------------

## Step 2 --- Break down the mathematical problem

Now move from mathematics to programming.

Ask her:

1.  What do we need from the user?\
    **A number.**

2.  What calculation must we perform?\
    **Multiply all integers from 1 up to that number.**

3.  Which programming concept helps us repeat multiplication?\
    **A loop.**

4.  Which variable stores the multiplication result?\
    **A variable named `fact`.**

5.  What should its initial value be?\
    **1.**

### Why initialize `fact = 1`?

Explain that we are performing multiplication, so we start with the
multiplicative identity, 1.

For any number (a):

\[ a `\times 1`{=tex} = a \]

If we started with 0:

\[ 0 `\times 1`{=tex} `\times 2`{=tex} `\times 3`{=tex} = 0 \]

The answer would always remain zero.

Therefore, we use:

``` python
fact = 1
```

------------------------------------------------------------------------

## Step 3 --- Write the algorithm

1.  Start.
2.  Define a function named `factorial()`.
3.  Input a number `n`.
4.  Initialize `fact = 1`.
5.  Repeat the loop from 1 to `n`.
6.  Multiply `fact` by the loop variable.
7.  Store the result in `fact`.
8.  Display the factorial.
9.  Call the function.
10. Stop.

------------------------------------------------------------------------

## Step 4 --- Convert the algorithm into Python code

Only now show the code.

``` python
def factorial():
    n = int(input("Enter a number: "))

    fact = 1

    for i in range(1, n + 1):
        fact = fact * i

    print("Factorial =", fact)

factorial()
```

Sample output:

``` text
Enter a number: 5
Factorial = 120
```

### Explain the code line by line

  Code                          Explanation
  ----------------------------- ---------------------------------------
  `def factorial():`            Defines the function.
  `n = int(input(...))`         Takes a number from the user.
  `fact = 1`                    Initializes the result variable.
  `for i in range(1, n + 1):`   Repeats from 1 up to `n`.
  `fact = fact * i`             Multiplies the current result by `i`.
  `print()`                     Displays the factorial.
  `factorial()`                 Calls the function.

### Explain `range(1, n + 1)`

If `n = 5`, the statement becomes:

``` python
range(1, 6)
```

Python generates:

``` text
1, 2, 3, 4, 5
```

The ending value is excluded in Python's `range()`, which is why we
write `n + 1`.

------------------------------------------------------------------------

## Step 5 --- Dry run the factorial program

**Teacher instruction:** Do not skip this. Ask the student to calculate
each row herself before revealing the next row.

Suppose the user enters `5`.

Initially:

``` python
fact = 1
```

  Iteration     `i` Calculation     New `fact`
  ----------- ----- ------------- ------------
  1               1 1 × 1                    1
  2               2 1 × 2                    2
  3               3 2 × 3                    6
  4               4 6 × 4                   24
  5               5 24 × 5                 120

Final answer:

``` text
Factorial = 120
```

### Check the special case: 0!

Ask:

"What happens if the user enters 0?"

-   `fact` is initialized to 1.
-   `range(1, 1)` produces no values.
-   The loop does not execute.
-   `fact` remains 1.
-   The program displays `Factorial = 1`.

This is why the code correctly handles zero factorial without needing a
separate `if` statement.

**Scope note:** Factorial is defined for non-negative integers. In a
more complete program, negative input should be rejected. For the
introductory version, focus first on understanding the algorithm and the
special case of zero.

------------------------------------------------------------------------

# Part D --- Recap before practice

Ask the student these questions orally:

1.  What is a function?
2.  Which keyword is used to define a function?
3.  What is the difference between defining and calling a function?
4.  What is a built-in function? Give two examples.
5.  What is a user-defined function?
6.  Why do we use indentation inside a function?
7.  What is the purpose of the modulus operator?
8.  Why is `fact` initialized to 1?
9.  Why does `range(1, n + 1)` use `n + 1`?
10. Why is 0! equal to 1?

If she cannot explain a concept in her own words, revisit that part
before moving on.
