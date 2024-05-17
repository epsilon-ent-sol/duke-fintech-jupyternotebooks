# Core Python / Misc. Topics

1. *Provide the O() runtime for the following operations:*
   <ol type="a">
     <li> checking if a value exists in a list: O(n)
     <li> inserting an element at the start of a list: O(n)
     <li> removing an element at the start of a list: O(n)
     <li> removing an element at the end of a list: O(1)
     <li> checking if a key exists in a dictionary: O(1)
     <li> checking if a value exists in a dictionary: O(n)
   </ol>

2. *Which of those operations executes the fastest?*

   The operations with O(1). However, this does ignore "constant" factors that may exist such 
   as computing the hash of a key.