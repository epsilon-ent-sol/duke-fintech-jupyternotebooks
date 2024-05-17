# Core Python / Strings

## Review Questions
1. *How are strings represented in Python?*

   Strings are order sequences of Unicode characters in Python.

2. *Compare and constrast ASCII versus Unicode representations. Does Python 3 offer a choice of which representation can be used?*


   No. Python 3 only uses Unicode.  (discuss raw and byte? strings)

3. *Can strings be changed once they are created? What advantages and disadvantages does this have?*

   No, strings are immutable. Anytime a change appears to be made to a string, a new string is actually created

   This increases safet

   disadvantage speed.

4. *How are strings indexed in Python? Provide examples for a single character, starting from the start, middle, and end of a string.*

   Strings are indexed using the square brackets operator `[]`. With that operator, we can extract a single character (which is just 
   a string in Python) or another substring. Positions start at zero.

   ```python
   p = "Financial Technology"
   p[0]    # F
   p[10]   # T
   p[19]   # y
   p[-1]   # y
   p[10:14]  # Tech
   p[10:]    # Technology
   ```

5. *What advantages does negative indexing provide? Provide an example.*

6. *What function returns the length of the string?*

   `len()`

7. *How would you remove leading and trailing whitespace from a string representing a company's address?*

   `strip()`

8. *Given a string representing a company's financial report, how would you replace all occurrences of the word "profit" with "revenue"?*

   `s.replace("profit","revenue")`


## Drill Steps
```python
u = "Duke University"
len(u)
u[0:4]   or u[:4]
u.find("U")
u[5:]  or u[5:15]
u[-10:]
u[3:6]
u[8]
"fintech" in u x = "   finance  "
x.strip()
x.lstrip()
x.replace(" ","X")
u.upper()
u.rfind("e")
u+x
u[::2]
```
