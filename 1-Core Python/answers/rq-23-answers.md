# Core Python / Testing

1. *What is the goal of testing?*

   To increase confidence that programs work correctly and that those programs meet our customer's expectations. It is impossible to verify the absence all defects in a program.

2. *Summarize the primary structure of test cases*

   The structure consists of defining the inputs and then the expected outputs. We will also need to perform preparation for the test (setting up the environment/program state), execute the test, validate the expected results, and then perform any necessary clean-up activities.

3. *What are assertions? How do we utilize assertions in test? What does an assert statement do?*

   Asserions are statements of fact. We use assert statements to validate the program state is valid. In other words, does a computation match
   the expected value.

4. *How do equivalence partitions and boundary value analysis help us create effective test cases?*

   We use these approaches to identify representative values (equalivence) to minimize the number of cases and values (boundaries) where issues often occur.  
   
5. *How do reviews lead to high quality software?*
   
   By having another developer examine source code directly, that developer may be able to find issues missed by the original developer or suggest alternative improvements. 
   Additionally, reviewers become familiar with the changes, increasing their knowledge of the system. 
   Reviewers can also act as mentors to the original programmer.

6. *Why is coverage important in testing? What weaknesses does coverage have?*

7. *How does the number of paths through a control flow graph grow?*

   Exponentially with the number of conditionals.

8. *Why is it important for tests to be repeatable and automated?*

   If a test is not repeatable, no guarantee exists as to whether or not the correct results occur - verification is impossible.
   With automation, we can execute test cases whenever changes occur.