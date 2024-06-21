# Introduction to Databases

Databases are a ubitiqous technology in information technology as they facilitate the storage and retrieval of data.  
Under the covers, databases implement many of the key ideas within computer science such as resource managment, scheduling, parsing, concurrency, etc.

The concept of databases has been around for decades, with early implementations dating back to the 1950s. 
Early on, flat files were used to manage data, but people quickly discovered those limitations as amount and variety of data quickly outgrew
what could be accomplished with just a file.  Programmers discovered the lack of abstraction in loading and saving data. Flat files can also
be highly inefficient.

Before the advent of relational databases in the 1970's, several other database systems were in use, primarily hierarchical and network databases. 
In hierarchical databases, data was organized in a tree-like structure, with a single root node representing the entire database. 
Data records were connected through parent-child relationships, forming a hierarchy. Navigating and accessing data required traversing 
the hierarchical structure from the root node down to the desired record. 
Network databases were an extension of hierarchical databases, allowing more complex relationships between data records.
In addition to parent-child relationships, network databases supported many-to-many relationships, forming a network-like structure. 
Data records were connected through pointers, allowing more flexibility in data navigation and access.

While hierarchical and network databases were widely used in the past, especially in large organizations and mainframe environments, 
they had several limitations:
- Rigid data structures: The hierarchical and network models imposed fixed data structures, making it difficult to adapt to changing data requirements.
- Complex data navigation: Accessing and manipulating data often required traversing complex paths and understanding the underlying data structure.
- Limited data independence: Changes to the data structure or relationships required modifying application programs, leading to increased maintenance costs.

Despite their limitations, some legacy systems and applications still use hierarchical and network databases, especially in industries with legacy systems or specialized requirements such as banking.

The 1970s marked a significant turning point with the introduction of the relational database model by E.F. Codd, an IBM researcher. Codd’s relational model provided a more logical, structured way to organize data using tables (relations) and set theory. This model became the foundation for the SQL (Structured Query Language), which revolutionized data management and became the standard for relational database management systems (RDBMS) to present times.

The 1980s and 1990s saw the commercialization of RDBMS with systems like IBM’s DB2, Oracle, Sybase's SQL Server, and MySQL. These systems introduced robust features for transaction management, concurrency control, and data integrity, making them the backbone of enterprise data management.

Howerver, the rise of web applications, big data, and distributed computing in the 2000s highlighted the limitations of traditional RDBMS, 
particularly in terms of scalability and flexibility. This led to the development of NoSQL (Not Only SQL) databases, which provide more 
flexible data models and are designed to scale horizontally across distributed systems.

Presently, one can notice how both SQL and NoSQL databases continue to push each other forward and the underlying ideas in each 
technology continue to inform the next versions of these systems.

## Database Management Systems (DBMS) Functionality

A Database Management System (DBMS) is software that provides a systematic way to create, retrieve, update, and manage data. 
Key functionalities of a DBMS include:
- **Data Definition**: Creating, modifying, and deleting database schemas using Data Definition Language (DDL). The schema 
  includes the tables, columns, data types, and relationships between tables.
- **Data Manipulation**: Inserting, updating, deleting, and retrieving data using Data Manipulation Language (DML).
- **Query Processing**: Optimizing and executing queries to efficiently retrieve data.
- **Integrity**: Enforcing data integrity rules, preventing inconsistent or invalid data from being stored.
- **Transactions**: Ensuring transactions are processed reliably and adhere to ACID properties.
- **Concurrency Control**: Managing simultaneous data access to ensure consistency and isolation.
- **Backup and Recovery**: Supporting backup and recovery mechanisms to protect data from accidental loss or corruption, 
  enabling the restoration of data to a previous consistent state.
- **Security Management**: Protecting data from unauthorized access through authentication and authorization mechanisms.


## Relational Databases and Their Impact
Relational databases transformed how data was stored, retrieved, and manipulated. The key features of relational databases include:

- **Structured Data Storage**: Data is stored in tables with predefined schemas, ensuring consistency and easy querying.
- **SQL**: A powerful and expressive language for querying and manipulating data.
- **ACID Properties**: Ensuring reliable transactions (Atomicity, Consistency, Isolation, Durability).
- **Data Integrity**: Constraints and rules to maintain accuracy and consistency of data.
- **Normalization**: Techniques to reduce data redundancy and improve data integrity.

The impact of relational databases cannot be overstated. They have become the backbone of many mission-critical applications across various industries, from finance and healthcare to e-commerce and government systems. Relational databases have enabled organizations to store and manage vast amounts of data efficiently, ensuring data consistency and reliability. Even with the emergence of NoSQL databases, their use is ubiqituos in computing.

## Hiearchical, Network, and Relational Comparison

THOUGHTS:  keep this section?  HOW DO HIERARCHICAL AND NETWORK DATABASES DO AGGREGATE QUERIES?

Let's consider a financial example of managing customer accounts and transactions in a bank.

**Hierarchical Database**:
In a hierarchical database, the data would be organized in a tree-like structure. For example, the root node could represent the bank itself, and the child nodes could represent branches. Under each branch, there would be customer accounts, and under each customer account, there would be transaction records.

Storage:
- The bank would be the root node.
- Each branch of the bank would be a child node under the root.
- Customer accounts would be child nodes under their respective branch nodes.
- Transactions would be child nodes under their respective customer account nodes.

Querying:
To retrieve data in a hierarchical database, you would need to navigate the tree structure from the root node down to the desired child nodes. For example, to retrieve a customer's transactions, you would need to start at the bank node, traverse to the specific branch node, then to the customer account node, and finally to the transaction nodes.

**Network Database**:
In a network database, data would be organized in a more flexible structure, allowing many-to-many relationships between different record types.

Storage:
- The bank, branches, customer accounts, and transactions could be stored as separate record types.
- Relationships between these record types would be established using pointers or links.
- For example, a customer account record could have pointers to the branch record it belongs to and pointers to multiple transaction records.

Querying:
Querying in a network database would involve following the pointers or links between different record types. To retrieve a customer's transactions, you could start with the customer account record and follow the pointers to the related transaction records.

**Relational Database**:
In a relational database, data would be organized into tables with rows (records) and columns (fields). Tables would be related to each other using keys and foreign keys.

Storage:
- There could be separate tables for banks, branches, customer accounts, and transactions.
- The bank table would have columns like bank_id and bank_name.
- The branch table would have columns like branch_id, branch_name, and a foreign key bank_id linking it to the bank table.
- The customer account table would have columns like account_number, customer_name, and a foreign key branch_id linking it to the branch table.
- The transaction table would have columns like transaction_id, transaction_date, transaction_amount, and a foreign key account_number linking it to the customer account table.

Querying:
Querying in a relational database would involve using SQL (Structured Query Language) to join tables based on their related keys and filter or aggregate data as needed. For example, to retrieve a customer's transactions, you could join the customer account, branch, and transaction tables based on the foreign key relationships, and filter the results by the desired customer account number.

The key differences lie in the data organization and querying approaches:
- Hierarchical databases enforce a rigid tree structure, making data navigation and querying complex for certain relationships.
- Network databases offer more flexibility with many-to-many relationships but still require navigating through pointers or links.
- Relational databases provide a tabular structure with well-defined relationships using keys, allowing for more flexible querying and data manipulation using SQL.


## ACID Properties and Transactions

Transactions in a database are sequences of operations performed as a single logical unit of work. 

As an example, transfering money from one banking account to another requires multiple steps:
1. The originating account must be verified to ensure that sufficient funds exist to transfer the funds.
2. The originating account is then debitted the amount of the transfer.
3. The receiving account is then creditted the amount.

Imagine what would occur if the database system failed for whatever reason just after the second step? The funds would simple disappear.
To ensure reliability and consistency, transactions must adhere to the ACID properties:
- **Atomicity**: Ensures that all operations within a transaction are completed; if any part of the transaction fails, the entire transaction is rolled back.
- **Consistency**: Guarantees that a transaction brings the database from one valid state to another, maintaining all predefined rules and constraints.
- **Isolation**: Ensures that transactions are executed in isolation from one another, preventing concurrent transactions from interfering with each other’s operations.
- **Durability**: Ensures that once a transaction has been committed, it remains so, even in the event of a system failure.


## NoSQL Databases

TODO: INTRO PARAGRAPH.  DISCUSS Big V's

NoSQL databases can be broadly categorized into four types:

- **Key-Value Stores**: Store data as key-value pairs (e.g., Redis, DynamoDB).
- **Document Stores**: Store data in JSON-like documents (e.g., MongoDB, CouchDB).
- **Column-Family Stores**: Store data in columns rather than rows (e.g., Cassandra, HBase).
- **Graph Databases**: Store data in graph structures for relationship-intensive queries (e.g., Neo4j).

## BASE Properties
Rather than strict adherence to the ACID properties of relational databases, NoSQL databases often adhere to the BASE properties:

- **Basically Available**: The system guarantees availability of the data, even in the event of partial system failures.
- **Soft State**: The state of the system may change over time, even without input, due to eventual consistency.
- **Eventually Consistent**: The system will become consistent over time, given that no new updates are made to the data.

Note: In terms of the ACID properties, the underlying semantics differ from relational databases. Often, transactional capabilities
with multiple queries are typically not implemented, but each operation alone satisfies the ACID properties.

## Conclusion
Databases have evolved significantly from their inception, with relational databases setting the foundation for structured data management and transactional integrity. The emergence of NoSQL databases addressed the need for flexibility, scalability, and performance in handling unstructured and semi-structured data. Understanding the principles and functionalities of both relational and NoSQL databases is crucial for designing and managing modern data-driven applications.



