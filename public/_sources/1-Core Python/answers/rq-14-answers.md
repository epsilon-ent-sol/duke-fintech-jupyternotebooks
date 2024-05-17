# Core Python / Dictionaries

1. *What function returns the number of elements in a dictionary? 

   `len()`
2. *For a given key, how many entries may exist for that key in a Python dictionary?

   Just one. If multiple values are needed, then the value needs to be a container (e.g., list) that can hold the multiple values.

3. *What are the requirements(limitations) for a dictionary key?

   Keys can be any Python object (remember, everthing in Python is an object) that is immutable.

4. *Provide the O() runtime for the following operations:*
   <ol type="a">
     <li> checking if a value exists in a list: O(n)
     <li> inserting an element at the start of a list: O(n)
     <li> removing an element at the start of a list: O(n)
     <li> removing an element at the end of a list: O(1)
     <li> checking if a key exists in a dictionary: O(1)
     <li> checking if a value exists in a dictionary: O(n)
   </ol>

5. *Which of those operations executes the fastest?*

   The operations with O(1). However, this does ignore "constant" factors that may exist such 
   as computing the hash of a key.

6. *Are dictionary entries unique?*

   No.  Only keys are guaranteed to be unique.
