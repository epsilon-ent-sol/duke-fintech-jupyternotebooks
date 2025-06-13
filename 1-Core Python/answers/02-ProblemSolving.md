# Problems Solving By Programming - Exercise Answers

![](../images/sevensteps.png)

For the following problems, perform steps 1 to 4 of the Seven Steps:
1. Work an instance yourself
2. Write down exactly what you did
3. Generalize your steps
4. Test your steps


## Even Instances
Given a list of integers, how many of them are even numbers?

**Step 1:**<br>
Example list: 3, 4, 7, 10, 2, 5, 8

What I do mentally: 
- Look at each number.
- 3 → odd
- 4 → even → count 1
- 7 → odd
- 10 → even → count 2
- 2 → even → count 3
- 5 → odd
- 8 → even → count 4

**Step 2:**<br>
1. I looked at each number in the list, one at a time.
2. For each number, I checked if it could be divided by 2 with no remainder.
3. If it could, I kept track by increasing a counter.
4. After going through all the numbers, I used the counter as the answer.

**Step 3:**<br>
1. Create a box/counter value to keep count of even numbers, set it to 0
2. For each number in the list:
   - If the number is evenly divisible by 2, add 1 to the counter value
3. After all numbers are checked, report the counter value

**Step 4:**<br>
* given a different list 1,2,3,4,5 answer 2
* an empty list answers 0
* 1,3,5,7,9 answers 0
* 2,4,6,8,10 answers 5

## Longest Word
Given a list of words, find the longest word. If multiple words are tied for the longest length, answer with the first word that appears

**Step 1:**<br>
Example list: cat, giraffe, elephant, dog, tiger, hippo

What I do mentally:
- I look at each word and think about how many letters it has.
  - "cat" → 3 letters → currently the longest
  - "giraffe" → 7 letters → this is longer than "cat" → now the longest
  - "elephant" → 8 letters → longer than "giraffe" → now the longest
  - "dog" → 3 letters → not longer than "elephant"
  - "tiger" → 5 letters → not longer
  - "hippo" → 5 letters → not longer
- answer "elephant".

**Step 2:**<br>
I started by looking at the first word and thought of it as the longest so far.

Then I looked at the next word, and counted how many letters it had.

If it had more letters than the one I was thinking of, I started thinking of that one as the new longest.

I kept doing that for every word in the list.

If a word had the same number of letters as the current longest, I ignored it — I only cared about longer ones.

At the end, I remembered the one I had picked as longest.

**Step 3:**<br>
1. Start by picking the first word as the longest so far
2. Go through each of the other words, one at a time:
   1. Count how many letters it has
   2. If it has more letters than the longest-so-far:
      - Update your answer to this new word
   3. If it has the same or fewer letters, keep the one you already had
3. When all words are checked, give the longest word you found

**Step 4:**<br>
- "ant", "cow", "horse", "bat", "donkey" → answers "donkey"
- "ant", "cow", "bat" → answers "ant"
- empty list → causes some sort of an error (we don't know how to handle this yet, but that's ok)
  

## Sum Numbers
Given a list of numbers, sum the numbers up until the first negative number. If there are no negative numbers, return the sum of the entire list.

**Step 1:**<br>
Example list: 4, 7, 10, -2, 6, 1

What I do mentally:
- 4 → add it → total is 4
- 7 → add it → total is 11
- 10 → add it → total is 21
- -2 → stop here (don’t add it or anything after it)
- Final result: 21

**Step 2:**<br>
- I looked at each number one by one, starting from the beginning.
- For each number, I added it to my total.
- But the moment I saw a number that was less than zero, I stopped — I didn’t include that number or any that came after.
- Whatever total I had at that point became my final answer.

**Step 3:**<br>
1. Start with a total of zero
2. Go through the numbers one at a time:
   1. If the number is not negative, add it to the total
   2. If the number is negative, stop immediately
3. Give back the total you’ve built up so far

**Step 4:**<br>
- 2, 5, 3, -4, 6 → answer 10
- -5, 1, 2, 3, 4 → answer 0
- 1, 2, 3, 4, 5 → answer 15
- empty list → answer 0

## Divisible 3 or 5
For a given integer, determine whether or not it is divisible by 3 or 5.

**Step 1:**<br>
Example number: 15

What I do mentally:
- Can 15 be split into equal parts of 3? Yes → 5 groups
- Can 15 be split into equal parts of 5? Yes → 3 groups
- It works for both, so the answer is yes — it is divisible by 3 or 5.
  
**Step 2:**<br>
- I first checked whether 3 fits into the number exactly, without anything left over.
- Then I checked the same with 5.
- If either one worked — 3 or 5 — then I decided the number counts as divisible by 3 or 5.
- If neither worked, then I said it wasn’t divisible.
  
**Step 3:**<br>
1. Look at the number and ask:
   1. Can it be divided into equal parts of 3 with nothing left over?
   2. Can it be divided into equal parts of 5 with nothing left over?
2. If either one of those is true, then say “yes”
3. If both are false, then say “no”


**Step 4:**<br>
Test case 1: 9
- Can it be split evenly by 3? → Yes
- Can it be split evenly by 5? → No
- Result: Yes

Test case 2: 10
- By 3? → No
- By 5? → Yes
- Result: Yes

Test case 3: 7
- By 3? → No
- By 5? → No
- Result: No

## Prime Numbers
For a given integer, is it prime?

**Step 1:**<br>
Example number: 11

What I do mentally:
- I try to divide 11 by smaller numbers (other than 1 and 11) to see if anything fits exactly.
  - Try 2 → doesn’t fit
  - Try 3 → doesn’t fit
  - Try 4 → doesn’t fit
- No number fits evenly.
- So 11 can only be divided by 1 and 11 → it’s a prime number.

**Step 2:**<br>
- I thought about smaller whole numbers starting from 2.
- For each one, I tried to see if it could divide the number with nothing left over.
- If I found even one number that could do that, I knew it wasn’t prime.
- But if nothing worked, I decided it was prime.

**Step 3:**<br>
1. Think about all whole numbers starting from 2 up to one less than the number you’re testing.  Alternatively, half of the number you are testing.
2. For each of those numbers:
   1. Check if it fits evenly into the number
   2. If it does, then stop and say the number is not prime
3. If none of them fit evenly, say the number is prime

**Step 4:**<br>
- Test case 1: 9
  - Try dividing by 2 → doesn’t work
  - Try dividing by 3 → works! → stop
  - Result: Not prime

- Test case 2: 7
  - Try 2 → no
  - Try 3 → no
  - Try 4, 5, 6 → all no
  - Result: Prime

