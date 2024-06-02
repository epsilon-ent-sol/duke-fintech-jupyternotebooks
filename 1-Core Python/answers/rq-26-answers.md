# Core Python / Inheritance

1. *What is inheritance in the context of object-oriented programming, why is it useful, and how is it implemented in Python?*
2. *How do you create a subclass that inherits from a parent class in Python?  Explain the difference.*
3. *What is the purpose of the super() function when working with inheritance in Python?*
4. *What is method overriding, and how is it achieved in Python?*
5. *What is the difference between single inheritance, multiple inheritance, and multilevel inheritance?*
6. *What is polymorphism in object-oriented programming, and how is it implemented in Python?*
7. *What is an abstract class, and how do you define one in Python?*
8. *What is the purpose of abstract methods in abstract classes?*
9. *What is the diamond problem in multiple inheritance, and how is it resolved in Python?*
10. **What are mixins in Python, and how are they used in inheritance?*
11. *How can you check if an instance is an instance of a particular class or its subclasses?*
12. *Which of these is a common tool that software engineers use to describe the design of their classes?*
    
    UML diagrams.

13. *What will be the output of the following Python code?*
    ```python
    class Test:
        def __init__(self):
            self.x = 0

    class Derived_Test(Test):
        def __init__(self):
            Test.__init__(self)
            self.y = 1

    b = Derived_Test()
    print(b.x,b.y)
    ```
    0 1


14. *What will be the output of the following Python code?*
    ```python
    class A:
        def one(self):
            return self.two()
   
        def two(self):
            return 'A'
   
    class B(A):
        def two(self):
            return 'B'

    obj1=A()
    obj2=B()
    print(obj1.two(),obj2.two())
    ```
    A B

15. *Within an initializer methods (`__init__`), is it necessary to call the parent's initializer method?*
    
    Strictly speaking, no. However, any required behavior performed by the parent's initiliazer method would not be executed.

16. *Which of the following statements is not true about inheritance?*

    Inheritance allows us to inherit attributes from a child class.
