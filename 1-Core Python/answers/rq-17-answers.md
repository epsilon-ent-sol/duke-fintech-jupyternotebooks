# Core Python / Files

1. *What is the purpose of the `open()` function in Python, and what are the different modes you can use with that function? What is the default mode?*

   The `open()` function is used to open a file. The function provides a way to interact with 
   files on the file system, allowing you to read from or write to them.

   The open() function takes two arguments:
   - *file_path*: This is a string representing the path to the file you want to open. It can be a relative path 
     (e.g., 'data.txt') or an absolute path (e.g., '/path/to/data.txt').
   - mode (optional): This is a string that specifies the mode in which the file should be opened. 
     If not provided, the default mode is 'rt' (read text file).

   The different modes you can use with the open() function are:
   - `'r'` (read mode): This mode is used to read the contents of a file. It is the default mode.
   - `'w'` (write mode): This mode is used to write to a file. If the file already exists, 
      its contents will be truncated (i.e., removed). If the file does not exist, a new file will be created.
   - `'a'` (append mode): This mode is used to append data to the end of an existing file. If the file does not exist, a new file will be created.
   - `'x'` (exclusive creation mode): This mode is used to create a new file but raises a FileExistsError if the file already exists.
   - `'b'` (binary mode): This mode is used for reading or writing binary data (such as images or executable files). 
      It can be combined with other modes (e.g., 'rb' for reading binary data, 'wb' for writing binary data).
   - `'t'` (text mode): This mode is used for reading or writing text data (such as plain text files or 
      Python source code files). It is the default mode and can be omitted.
   
   You can also combine read and write:
   - `'r+’` (read and write mode): This mode is used to read from and write to a file. It doesn’t truncate the file, preserving its existing contents.
   - `'w+'` (write and read mode): This mode is similar to ‘r+’, but truncates the file, removing existing contents.

2. *What is the difference between the read(), readline(), and readlines() methods when reading a file?*
   - `read()` reads the entire file as a single string.
   - `readline()` reads one line at a time, retaining the newline character.
   - `readlines()` reads all lines and returns them as a list of strings, where each string 
     represents a line from the file, including the newline character.

3. *Explain how to use the file object as an iterator to read data from a text file.*

    You can use the file object as an iterator to read data from a text file line by line. 
    This can be particularly useful when dealing with large files, as it allows you to process 
    the data in smaller chunks rather than loading the entire file into memory at once.

    1. Open the file: First, open the file using the open() function in read mode ('r').
   
       ```python
       codefile = open('file.txt', 'r')
       ```
    2. Iterate over the file object: Once the file is open, you can iterate over the file object directly 
       using a `for` loop. Each iteration will yield the next line of the file (including the newline character `\n`).
 
       ```pthon
       for line in codefile:
           print(line)
       ```
       
    3. Close the file: After you've finished reading from the file, it's important to close the file to free up system resources.
       ```python
       codefile.close()
       ```

4. *Which reading method(s) should be used to read large files?*

   You should either use `readline()` or iterate through the file. Using `read()` or `readlines()` could lead to 
   memory issues with extremely large files.

5. *How do you write data to a file in Python? Explain the steps.*
 
   You first need to open the file for writing, then output the data to the file, and, finally, close the file when you
   are complete.  You can output data by using the `write()` method on the file object or using `print()` and specifying
   the file object parameter. See question 9 for more details.

6. *What is the purpose of the `with` statement when working with files, and how does it help with resource management?*
7. *Should resources be left open to optimize execution speed? Discuss possible tradeoffs.*
8. *How do you open a file in append mode, and what does it allow you to do?*
9. *Compare and contrast the `print()` and `write()` functions.*
10. *How do you read and write binary data to a file in Python?*