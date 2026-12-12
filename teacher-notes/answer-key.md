# Teacher Answer Key --- Python Functions

Use this file after the student has attempted the practice worksheet.

## Question 1 --- Area of a rectangle

### Algorithm

1.  Start.
2.  Define a function named `area()`.
3.  Input length.
4.  Input breadth.
5.  Calculate `a = length * breadth`.
6.  Display the area.
7.  Call the function.
8.  Stop.

### Python code

``` python
def area():
    length = float(input("Enter length: "))
    breadth = float(input("Enter breadth: "))

    a = length * breadth

    print("Area =", a)

area()
```

Sample output:

``` text
Enter length: 5
Enter breadth: 3
Area = 15.0
```

## Question 2 --- Largest of two numbers

### Algorithm

1.  Start.
2.  Define a function named `largest()`.
3.  Input two numbers, `a` and `b`.
4.  If `a > b`, display `a`.
5.  Else if `b > a`, display `b`.
6.  Otherwise, display that both numbers are equal.
7.  Call the function.
8.  Stop.

### Python code

``` python
def largest():
    a = int(input("Enter first number: "))
    b = int(input("Enter second number: "))

    if a > b:
        print("Largest =", a)
    elif b > a:
        print("Largest =", b)
    else:
        print("Both numbers are equal")

largest()
```

Sample output:

``` text
Enter first number: 12
Enter second number: 8
Largest = 12
```

## Question 3 --- Sum of natural numbers

### Algorithm

1.  Start.
2.  Define a function named `sum_n()`.
3.  Input a number `n`.
4.  Initialize `total = 0`.
5.  Repeat the loop from 1 to `n`.
6.  Add the loop variable to `total`.
7.  Display `total`.
8.  Call the function.
9.  Stop.

### Python code

``` python
def sum_n():
    n = int(input("Enter a number: "))

    total = 0

    for i in range(1, n + 1):
        total = total + i

    print("Sum =", total)

sum_n()
```

Sample output:

``` text
Enter a number: 5
Sum = 15
```

## Suggested marking scheme

Each question is worth 7 marks.

  Assessment criteria                  Marks
  ---------------------------------- -------
  Correct algorithm                        2
  Correct function syntax                  1
  Correct input and variables              1
  Correct logic/calculation                2
  Correct output and function call         1
  **Total per question**               **7**

Total for all three questions: **21 marks**.

## What to look for when marking

Do not award full marks based only on a correct final output. Check
whether the student can explain:

-   why the function is defined with `def`;
-   where the function is called;
-   why variables are initialized with the chosen values;
-   why a loop or condition is needed;
-   how the algorithm maps to the Python statements.
