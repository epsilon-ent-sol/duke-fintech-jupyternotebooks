# Core Python / Classes and Objects

1. *What is a class in Python, and what is its purpose?*

   A class in Python is a blueprint or a template for creating objects. It defines a set of properties (attributes) and methods (functions) that the objects created from that class will have. The purpose of a class is to encapsulate data and behavior into a single entity, promoting code reusability, modularity, and organization. Classes are the fundamental building blocks of object-oriented programming in Python.

2. *How do you define a class in Python?*

   To define a class in Python, you use the class keyword followed by the name of the class, and then a colon (:) to start the class block.
   ```python
   class ClassName:
       # Class attributes and methods go here
       pass
   ```

   Within the class block, you can define attributes (variables) and methods (functions) that belong to the class.
   ```python
   class Dog:
       # Class attribute
       species = "Canis familiaris"

       # Constructor method
       def __init__(self, name, breed):
           self.name = name
           self.breed = breed

       # Instance method
       def bark(self):
            print("{} says: Woof!".format(self.name))
   ```
   In this example, `Dog` is the name of the class. It has a class attribute `species`, 
   a constructor method `__init__` to initialize object attributes, and an instance method `bark` that prints a message.   

3. *What is an object in Python, and how is it related to a class? Explain how an object has state, behavior, and an identity.*

   In Python, an object is an instance of a class. It is a concrete realization of the blueprint defined by the class. 
   The class defines the structure and behavior, while the object represents a specific instance or entity within that structure.

   An object has the following three characteristics:
   - State: The state of an object refers to its attributes or properties, which are defined in the class and hold data or values. These attributes represent the current state or condition of the object. For example, in a BankAccount class, the account_holder, account_number, and balance would be attributes representing the state of a particular bank account object.
   - Behavior: The behavior of an object is determined by its methods, which are functions defined within the class. These methods define how the object can interact with its data or perform specific operations. In the BankAccount class, deposit(), withdraw(), and check_balance() are methods that define the behavior of a bank account object.
   - Identity: Every object in Python has a unique identity, which is represented by its memory address. Even if two objects have the same state (attribute values), they are still distinct objects with different identities. The id() function in Python can be used to get the unique identity of an object.
   The object may posses attributes that provide a unique identifier as well.

   ```python
   class BankAccount:
       def __init__(self, account_holder, account_number, balance=0):
           self.account_holder = account_holder  # State
           self.account_number = account_number  # State
           self.balance = balance  # State

       def deposit(self, amount):  # Behavior
           self.balance += amount
           print(f"Deposit of ${amount} successful. New balance: ${self.balance}")

       def withdraw(self, amount):  # Behavior
           if self.balance >= amount:
               self.balance -= amount
               print(f"Withdrawal of ${amount} successful. Remaining balance: ${self.balance}")
           else:
               print(f"Insufficient funds. Your balance is ${self.balance}")

    # Creating two objects
    account1 = BankAccount("John Doe", "12345", 1000)
    account2 = BankAccount("Jane Smith", "67890", 500)

    # Accessing state and behavior
    print(account1.account_holder)  # State
    account1.deposit(500)  # Behavior
    print(id(account1), id(account2))  # Identity
    ```

4. *How do you create an instance of a class (an object)?*

   Call the object's `__init___` method by using the class name as demonstrated in the code example of the previous question. 

5. *What is the purpose of the `__init__` method in a Python class?*

   In Python, constructing an object actually consists of two special methods: `__new__` and `__init__`.

   *`__new__`:*
   - The `__new__` method is a static method that is called before the object is created.
   - It is responsible for creating and returning the new instance of the class.
   - The `__new__` method is typically used for custom object creation, such as creating immutable objects or implementing custom memory allocation strategies.
   - If the `__new__` method is not overridden, Python's default `__new__` implementation is used, which creates and returns a new instance of the class.

   *`__init__`:*
   - The `__init__` method is an instance method that is called after the object is created by `__new__`.
   - It is responsible for initializing the attributes of the newly created object.
   - The `__init__` method is where you typically set the initial state of the object by assigning values to its attributes.
   - If the `__init__` method is not defined in a class, the object will be created without any initial attribute values.

   In most cases, you don't need to override the `__new__` method unless you have specific requirements for custom object creation or memory management. However, defining the `__init__` method is a common practice to initialize the object's attributes and set up its initial state.

6. *How do you define instance attributes in a class?*

   In Python, instance attributes are defined within the `__init__` method of a class. 
   These attributes are specific to each instance (object) of the class and can have different values for different instances.
   There are two ways to define instance attributes:

   **Inside the `__init__` method**

   Instance attributes are typically initialized inside the `__init__` method.
   The `self` parameter is used to refer to the instance being created (technically, it is the position that matters, `self` is 
   the expected convention used.), and instance attributes are assigned values using the dot notation (`self.attribute_name = value`).

   ```python
   class Circle:
       def __init__(self, radius):
           self.radius = radius  # Instance attribute
           self.area = 3.14 * self.radius ** 2  # Instance attribute

   circle1 = Circle(5)
   print(circle1.radius)  # Output: 5
   print(circle1.area)    # Output: 78.5
   ```

   **Outside the `__init__` method**

   Instance attributes can also be defined directly inside the class body, outside of any method.
   These attributes will be shared among all instances of the class, and their values can be overridden 
   within the __init__ method or other instance methods.

   ```python
   class Rectangle:
       color = "blue"  # Class attribute

       def __init__(self, length, width):
           self.length = length     # Instance attribute
           self.width = width       # Instance attribute

   rect1 = Rectangle(5, 3)
   print(rect1.length)      # Output: 5
   print(rect1.width)       # Output: 3
   print(rect1.color)       # Output: blue.  Note, accessing the class attribute via the object

   rect2 = Rectangle(2, 4)
   print(rect2.color)       # Output: blue, Note, accessing the class attribute via the object 
   rect2.color = "red"      # Assigning a specific instance attribute 
   print(rect2.color)       # Output: red   
   print(rect1.color)       # Output: blue
   print(Rectangle.color)   # Output: blue
   ```
   In this example, `color` became an instance attribute with `rect2.color = "red"`. Generally, it is preferred to 
   establish instance attributes in the initializer to avoid any confusion.

7. *What is the difference between instance attributes and class attributes?*

   The main difference between instance attributes and class attributes in Python lies in how they are associated with objects and classes.
 
   **Instance Attributes**
   - Instance attributes are specific to each instance (object) of a class.
   - Defined within the `__init__` method or other instance methods.
   - Since Python is dynamic, can also be defined outside of the overall class definition. However, this should be avoided
     due to understandability concerns.
   - Each instance of the class has its own copy of the instance attributes, and their values can be different for different instances.
   - Instance attributes are accessed using the instance itself or the `self` reference within instance methods.

   Example: `self.name`, `self.age`, etc.

   **Class Attributes**
   - Class attributes are associated with the class itself, rather than any specific instance.
   - Defined directly within the class body, outside any method.
   - All instances of the class share the same copy of the class attribute.
   - Class attributes are usually used to store data or behavior that is common to all instances of the class.
   - Class attributes are accessed using the class name or an instance of the class.

   Example: `ClassName.class_attribute` or `instance.class_attribute`

   Class attributes are useful for storing constants or default values that should be shared among all instances of the class. Instance attributes, on the other hand, are used to store data that is specific to each object.

   Instance attributes take precedence over class attributes when accessed through an instance. If an instance attribute has the same name as a class attribute, the instance attribute will be used.

8. *How do you define methods in a Python class? What is the purpose of the `self` parameter in Python class methods?*
9. *How do you access and modify instance attributes from within a class method?*
10. *What are class methods in Python, and how do they differ from instance methods?*
11. *What are static methods in Python, and when would you use them?*
12. *What is encapsulation in object-oriented programming, and how is it achieved in Python?*
13. *How do you define and use getters and setters in Python classes? Focus on the appropriate decorators.*
14. *Explain how it is not possible in Python to prevent code outside the class definition from directly accessing attributes. How do programmers signify
to avoid doing this, though?*
15. *What name pattern is used in Python to override various operators such as `==` and `<`? What are these methods called?*
16. What will be the output of the following Python code:

    ```python
    class test:
        def __init__(self,a="Hello World"):
            self.a=a
   
        def display():
            print(self.a)

    obj=test()
    obj.display()
    ```
   The program contains an error and a stack trace appears - the `self` argument needs to be defined in the parameter list for `display()`.

   
17. *What does built-in function `type*()` do in the context of classes?*
18. *How do you create an empty class in Python? Why is creating an empty class useful?*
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

    __str__ built-in function called

20. *What is the `__del__` method used for in Python? Explain when it is invoked. Can programmers rely upon it being invoked?*
