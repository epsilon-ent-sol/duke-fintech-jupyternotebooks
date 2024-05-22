# Core Python / Classes and Objects

1. What is a class in Python, and what is its purpose?
2. How do you define a class in Python?
3. What is an object in Python, and how is it related to a class? Explain how an object has state, behavior, and an identity.
4. How do you create an instance of a class (an object)?
5. What is the purpose of the `__init__` method in a Python class?
6. How do you define instance attributes in a class?
7. What is the difference between instance attributes and class attributes?
8. How do you define methods in a Python class? What is the purpose of the self parameter in Python class methods?
9. How do you access and modify instance attributes from within a class method?
10. What are class methods in Python, and how do they differ from instance methods?
11. What are static methods in Python, and when would you use them?
12. What is encapsulation in object-oriented programming, and how is it achieved in Python?
13. How do you define and use getters and setters in Python classes? Focus on the appropriate decorators.
14. Explain how it is not possible in Python to prevent code outside the class definition from directly accessing attributes. How do programmers signify
to avoid doing this, though?
15. What name pattern is used in Python to override various operators such as `==` and `<`? What are these methods called?
16. What will be the output of the following Python code:

    ```python
    class test:
        def __init__(self,a="Hello World"):
            self.a=a
   
        def display():
            print(self.a)

    obj=test()
    obj.display()

    <ol type="a">
      <li> The program has an error because constructor can’t have default arguments
      <li> Nothing is displayed
      <li> “Hello World” is displayed
      <li> The program contains an error and a stack trace appears
    </ol>
   
17. What does built-in function type do in context of classes? 
18. How do you create an empty class in Python? Why is creating an empty class useful?
19. What is the output of the following code?

    ```python
    class demo():
        def __repr__(self):
           return '__repr__ built-in function called'
        def __str__(self):
           return '__str__ built-in function called'
      
    s=demo()
    print(s)
    ```
    <ol type="a">
      <li> __str__ built-in function called
      <li> __repr__ built-in function called
      <li> An exception occurs as demo does not have an __init__ method
      <li> Nothing is printed.
    </ol>
20. What is the `__del__` method used for in Python? Explain when it is invoked? Can programmers rely upon it being invoked?
