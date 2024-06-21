# Structured Query Language

Structured Query Language(SQL)) is the standard language for managing and manipulating relational databases. In this chapter, we'll explore SQL using a financial example of a banking system. We'll start with creating tables using DDL statements and then move on to querying, inserting, updating, and deleting data using DML (Data Manipulation Language) statements.

## Data Definition Language 

Database administrators use data definition language(DDL) statements are used to manipulate the schema of a database.  WHAT OPEARTIONS DOES THIS INCLUDE

CREATE TABLES
ADD/Remove columns
Create indices

need to show syntax.  

Link to a postgresql database page to show different datatypes that are possible.

https://www.postgresql.org/docs/current/datatype.html#DATATYPE-TABLE

Let's begin by creating two tables for a banking system:


```sql

-- Create the Account table
CREATE TABLE account (
    account_number INT PRIMARY KEY,
    account_type VARCHAR(20) NOT NULL,
    account_holder_name VARCHAR(100) NOT NULL,
    balance DECIMAL(10, 2) NOT NULL,
);

-- Create the Transaction table
CREATE TABLE transaction (
    transaction_id INT PRIMARY KEY,
    transaction_date DATE NOT NULL,
    transaction_type VARCHAR(20) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    account_number INT FOREIGN KEY REFERENCES account(account_number)
);
```

In the above DDL statements, we've created two tables: `Account` and `Transaction`. Each table has a primary key and a foreign keys are used to establish relationships between the two tables. 

NEED TO DISCUSS Indexes.  Create an index on the customer last name.

ONE OF THE TRANSACTION TYPES USED AS AN EXAMPLE IS TRASNFER, BUT THIS NEEDS TWO ACCOUNTS.  GOOD OPPORTUNITY TO DISCUSS NULL

## Data Manipulation Language
The Data Manipulation Language (DML) of SQL allows us to manipulate data in the DBMS by creating records, retrieving records,
updating records, and deleting records.  Colloquially, these operations are referred to as "CRUD". DBMS implement these operations
with INSERT, RETRIEVE, UPDATE, and DELETE SQL statements.

### Inserting Data with INSERT

Now that we have our tables set up, let's insert some sample data using the `INSERT` statement:

```sql
-- Insert data into the Account table
INSERT INTO account (account_number, account_type, balance, account_holder_name)
VALUES (123456, 'Checking', 5000.00, 1, "Clark Kent"),
       (789012, 'Savings', 10000.00, 2, "Bruce Wayne"),
       (345678, 'Checking', 2500.00, 3, "Bruce Banner");

-- Insert data into the Transaction table
INSERT INTO transaction (transaction_id, transaction_date, transaction_type, amount, account_number)
VALUES (1, '2023-05-01', 'Deposit', 1000.00, 123456),
       (2, '2023-05-05', 'Withdrawal', 500.00, 789012),
       (3, '2023-05-10', 'Deposit', 2000.00, 345678);
```

With the `INSERT` statements, we've populated our tables with sample data for accounts and transactions.

#### INSERT Syntax
INSERT statements follow this syntax:
```sql
INSERT INTO table_name (column1, column2, column3, ...)
    VALUES (value1, value2, value3, ...);
```
- *table_name*: The name of the table into which you want to insert the data.
- *column1, column2, column3, ...*: The list of columns in the table where you want to insert values. 
  This part is optional; if omitted, you must supply values for all columns in the table in the correct order.
- *value1, value2, value3, ...*: The corresponding values to be inserted into the specified columns.

You can also insert into a table the results of a *select* statement (presented in the next section.)
```sql
INSERT INTO table_name (column1, column2, column3, ...)
    SELECT column1, column2, column3, ...
        FROM another_table
        WHERE condition;
```

### Querying Data with SELECT

Now that we have data in our tables, let's explore different ways to query the data using the `SELECT` statement.

#### Single Table Queries

Let's start with a simple query to retrieve all accounts:

```sql
SELECT * FROM Account;
```

This query will return all rows and columns from the `Account` table.

We can also select specific columns:

```sql
SELECT account_number, account_type, balance
FROM account;
```

This query will return only the `account_number`, `account_type`, and `balance` columns from the `account` table.

Rather than using the `*` operator to retrieve all of the columns, you should specify the columns desired from the query.
- Reduces the amount of data transferred from the DBMS
- Explicitly lists the columns needed and in which order. This approach improves the maintainability of the system 
  in that other developers can see which columns are needed as well as deals with changes in the database schema.

We can add conditions (i.e., filter the results) using the `WHERE` clause:
```sql
SELECT account_number, balance
FROM account
WHERE account_type = 'Checking';
```

This query will return the `account_number` and `balance` for all checking accounts.

#### Joins

Joins are used to combine data from multiple tables based on related columns. Let's look at an example of an *inner join*:

```sql
-- Inner join between Accounts and Transactions
SELECT account.account_holder_name, transaction.transaction_date, transaction.amount
    FROM account
    INNER JOIN transaction ON account.account_number = transaction.account_number;
```

This query performs an inner join between the `account` and `transactions` tables, matching rows where the `account_number` values are the same in both tables. It returns the account holder's name, along with their transaction details.

We can also perform outer joins to include rows from one table that don't have matching rows in the other table. In our current example, this would
be useful when someone has an account but has not made any transactions.

Here's an example of a left outer join:

```sql
SELECT account.account_holder_name, transaction.transaction_date, transaction.amount
    FROM account
    LEFT JOIN transaction ON account.account_number = transaction.account_number;
```

This query performs a left outer join, returning all rows from the `account` table and matching rows from the `transaction` table. 
The results include accounts that don't have any transactions, with `NULL` values for the transaction details.

#### Aggregate Functions
Aggregate functions compute the result of a specific function against a set of data.  Typical aggregate functions include `count()`, `max()`, 
`min()`, `avg()`, and `sum()`

For example, to the average transaction amount for all accounts, we can execute:
```sql
SELECT avg(amount) 
    FROM transaction
```
This returns a single record containing the average transaction amount.

We can also use a "GROUP BY" clause to apply aggregate functions to specific sets of data.

The following query computes the average transaction amount by each account:
```sql
SELECT avg(amount) 
    FROM transaction
    GROUP BY account_number
```


#### Complete Syntax
The following image shows the different parts that make up a SELECT statement.  As we saw in the above examples, not all of the parts
need to be included.

![SELECT SYNTAX](images/query.png)
Source: https://learnsql.com/blog/sql-query-basic-elements/

### Updating Data with UPDATE

The `UPDATE` statement is used to modify existing data in a table. For example, let's update the balance of an account:

```sql
UPDATE account
SET balance = balance + 500.00
WHERE account_number = 123456;
```

This statement updates the `account` table by adding 500.00 to the `balance` column for the account with the account number 123456.

### Deleting Data with DELETE

The `DELETE` statement is used to remove rows from a table. For example, let's delete a transaction:

```sql
DELETE FROM transaction
WHERE transaction_id = 3;
```

This statement deletes the row from the `Transaction` table where the `transaction_id` is 3.

In this chapter, we've covered the basics of SQL, including creating tables with DDL statements, inserting data with `INSERT`, querying data with `SELECT` (including single table queries, joins, and outer joins), updating data with `UPDATE`, and deleting data with `DELETE`. By mastering these SQL statements and concepts, you'll be able to effectively manage and manipulate data in relational databases.



-----
ChatGPT -


# Chapter: SQL Fundamentals for Financial Data Management

SQL (Structured Query Language) is a powerful tool for managing and manipulating relational databases. In this chapter, we'll explore SQL basics using financial data as our example. We'll start with Data Definition Language (DDL) statements to create the structure of our database, and then we'll move on to Data Manipulation Language (DML) statements to handle the data within those structures. By the end of this chapter, you'll understand how to use SQL to create tables, insert data, update records, delete records, and retrieve data using various types of queries.

## 1. Data Definition Language (DDL)

DDL statements are used to define the structure of the database. We'll start by creating tables for a financial database.

### Creating Tables

Let's create a simple financial database with two tables: `Accounts` and `Transactions`.

```sql
-- Create Accounts table
CREATE TABLE Accounts (
    AccountID INT PRIMARY KEY,
    AccountHolderName VARCHAR(100),
    AccountType VARCHAR(50),
    Balance DECIMAL(15, 2)
);

-- Create Transactions table
CREATE TABLE Transactions (
    TransactionID INT PRIMARY KEY,
    AccountID INT,
    TransactionDate DATE,
    TransactionAmount DECIMAL(15, 2),
    TransactionType VARCHAR(50),
    FOREIGN KEY (AccountID) REFERENCES Accounts(AccountID)
);
```

Here, we've created two tables:
- `Accounts` stores information about bank accounts.
- `Transactions` stores details about financial transactions, with a foreign key reference to `Accounts`.

## 2. Data Manipulation Language (DML)

DML statements are used to manage data within the database. We'll cover `INSERT`, `UPDATE`, `DELETE`, and `SELECT` statements.

### Inserting Data

First, let's insert some data into our tables.

```sql
-- Insert data into Accounts
INSERT INTO Accounts (AccountID, AccountHolderName, AccountType, Balance)
VALUES 
(1, 'John Doe', 'Checking', 1000.00),
(2, 'Jane Smith', 'Savings', 5000.00);

-- Insert data into Transactions
INSERT INTO Transactions (TransactionID, AccountID, TransactionDate, TransactionAmount, TransactionType)
VALUES
(1, 1, '2023-01-15', 200.00, 'Deposit'),
(2, 1, '2023-01-20', 50.00, 'Withdrawal'),
(3, 2, '2023-01-25', 500.00, 'Deposit');
```

### Updating Data

Next, we'll update an account's balance.

```sql
-- Update account balance
UPDATE Accounts
SET Balance = Balance + 100.00
WHERE AccountID = 1;
```

This statement adds $100 to John Doe's account balance.

### Deleting Data

To remove a transaction, use the `DELETE` statement.

```sql
-- Delete a transaction
DELETE FROM Transactions
WHERE TransactionID = 2;
```

This statement deletes the transaction with ID 2.

### Retrieving Data

Now, let's explore how to retrieve data using `SELECT` statements.

#### Basic Select

```sql
-- Select all columns from Accounts
SELECT * FROM Accounts;

-- Select specific columns from Accounts
SELECT AccountHolderName, Balance FROM Accounts;
```

#### Filtering with WHERE

```sql
-- Select accounts with a balance greater than 1000
SELECT * FROM Accounts
WHERE Balance > 1000.00;
```

#### Using Joins

Joins allow us to combine data from multiple tables.

##### Inner Join

```sql
-- Inner join between Accounts and Transactions
SELECT Accounts.AccountHolderName, Transactions.TransactionDate, Transactions.TransactionAmount
FROM Accounts
INNER JOIN Transactions ON Accounts.AccountID = Transactions.AccountID;
```

This query retrieves the account holder's name along with their transaction details.

##### Left Join

```sql
-- Left join to include accounts without transactions
SELECT Accounts.AccountHolderName, Transactions.TransactionDate, Transactions.TransactionAmount
FROM Accounts
LEFT JOIN Transactions ON Accounts.AccountID = Transactions.AccountID;
```

The left join ensures that all accounts are included, even those without transactions.

##### Right Join

```sql
-- Right join to include transactions without matching accounts (rare in this context)
SELECT Accounts.AccountHolderName, Transactions.TransactionDate, Transactions.TransactionAmount
FROM Accounts
RIGHT JOIN Transactions ON Accounts.AccountID = Transactions.AccountID;
```

A right join is less common in this context but can be used to include all transactions, even those without matching accounts.

##### Outer Join

```sql
-- Full outer join to include all accounts and all transactions
SELECT Accounts.AccountHolderName, Transactions.TransactionDate, Transactions.TransactionAmount
FROM Accounts
FULL OUTER JOIN Transactions ON Accounts.AccountID = Transactions.AccountID;
```

The full outer join combines the results of both left and right joins, including all records from both tables.

### Using Aggregate Functions

Aggregate functions provide useful summaries of data.

```sql
-- Total balance of all accounts
SELECT SUM(Balance) AS TotalBalance FROM Accounts;

-- Average transaction amount
SELECT AVG(TransactionAmount) AS AverageTransaction FROM Transactions;
```

### Grouping Data

Grouping data can help analyze data in more detail.

```sql
-- Total balance per account type
SELECT AccountType, SUM(Balance) AS TotalBalance
FROM Accounts
GROUP BY AccountType;

-- Count transactions per account
SELECT AccountID, COUNT(*) AS TransactionCount
FROM Transactions
GROUP BY AccountID;
```

## Conclusion

In this chapter, we've covered the fundamentals of SQL using financial data examples. We started with DDL statements to create the database structure and moved on to DML statements for managing data. We've explored how to insert, update, and delete data, as well as how to retrieve data using various types of `SELECT` queries, including joins and aggregate functions. With these skills, you're well-equipped to handle basic SQL operations in a financial context.

