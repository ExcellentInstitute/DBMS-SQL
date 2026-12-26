// dbms-deep-data.js
// Excellent Institute - Interactive SQL & MySQL Deep Mode (10 Modules • 32 Lessons)

const dbmsDeepData = [
    // =========================================================================
    // MODULE 1: SQL & MYSQL BASICS
    // =========================================================================
    {
        moduleTitle: "1. SQL & MySQL Basics",
        track: "SQL",
        lessons: [
            {
                id: "sql_intro",
                title: "SQL & MySQL Introduction",
                track: "SQL",
                intro: "<strong>SQL (Structured Query Language)</strong> is the standard language for storing, searching, updating, and managing data inside Relational Databases (RDBMS). <strong>MySQL</strong> is one of the world's most popular open-source RDBMS software engines that runs SQL.",
                analogy: "Think of <strong>MySQL</strong> as the smartphone hardware (like a Samsung or Pixel phone), and <strong>SQL</strong> as the language you speak to give it commands.",
                sections: [
                    {
                        heading: "Our Practice Table: Students",
                        text: "Throughout these interactive labs, we will run queries on a realistic <code>Students</code> table at Excellent Institute:",
                        table: {
                            headers: ["Roll_No", "Name", "Course", "City", "Marks", "Fee_Paid"],
                            rows: [
                                ["101", "Aarav Das", "PGDCA", "Surada", "92", "4500"],
                                ["102", "Priya Sahu", "BCA", "Bhanjanagar", "85", "6000"],
                                ["103", "Rohan Panda", "PGDCA", "Berhampur", "74", "4500"],
                                ["104", "Sneha Nayak", "DCA", "Surada", "88", "3000"],
                                ["105", "Bikash Swain", "BCA", "Bhubaneswar", "61", "NULL"]
                            ]
                        }
                    },
                    {
                        heading: "Your First SQL Query",
                        text: "Tap <strong>▶ Run &amp; Output</strong> to fetch every row and column from the <code>Students</code> table.",
                        codeTitle: "first_query.sql",
                        code: `SELECT * FROM Students;`,
                        output: `+---------+--------------+--------+-------------+-------+----------+
| Roll_No | Name         | Course | City        | Marks | Fee_Paid |
+---------+--------------+--------+-------------+-------+----------+
| 101     | Aarav Das    | PGDCA  | Surada      | 92    | 4500     |
| 102     | Priya Sahu   | BCA    | Bhanjanagar | 85    | 6000     |
| 103     | Rohan Panda  | PGDCA  | Berhampur   | 74    | 4500     |
| 104     | Sneha Nayak  | DCA    | Surada      | 88    | 3000     |
| 105     | Bikash Swain | BCA    | Bhubaneswar | 61    | NULL     |
+---------+--------------+--------+-------------+-------+----------+
5 rows in set (0.00 sec)`,
                        dryRun: "1. <code>SELECT</code> tells MySQL you want to read data.<br>2. <code>*</code> (asterisk) means <em>all columns</em>.<br>3. <code>FROM Students</code> names the table.<br>4. <code>;</code> marks the end of the SQL command."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Select ALL columns from the 'Courses' table:",
                    template: `___0___ * ___1___ Courses;`,
                    answers: ["SELECT", "FROM"],
                    hint: "Use SELECT to choose columns and FROM to specify the table."
                }
            },
            {
                id: "sql_select_distinct",
                title: "SELECT Columns & SELECT DISTINCT",
                track: "SQL",
                intro: "Instead of grabbing every column with <code>*</code>, you can pick only the columns you need. Adding <code>DISTINCT</code> removes duplicate values so each unique item appears only once.",
                sections: [
                    {
                        heading: "Selecting Specific Columns & Unique Values",
                        codeTitle: "select_distinct.sql",
                        code: `-- 1. Pick only Name and Marks
SELECT Name, Marks FROM Students;

-- 2. List each unique Course only once (no duplicates!)
SELECT DISTINCT Course FROM Students;`,
                        output: `-- Result 2 (DISTINCT Course):
+--------+
| Course |
+--------+
| PGDCA  |
| BCA    |
| DCA    |
+--------+
3 rows in set`,
                        dryRun: "Even though 5 students exist, PGDCA and BCA appear twice. <code>SELECT DISTINCT</code> collapses duplicates and returns the 3 unique courses.",
                        tip: "You can also count unique values using <code>SELECT COUNT(DISTINCT City) FROM Students;</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Fetch only the unique (non-duplicate) cities from Students:",
                    template: `SELECT ___0___ City FROM ___1___;`,
                    answers: ["DISTINCT", "Students"],
                    hint: "Use the DISTINCT keyword right after SELECT."
                }
            },
            {
                id: "sql_where",
                title: "Filtering Rows with WHERE",
                track: "SQL",
                intro: "The <code>WHERE</code> clause acts like a sieve—it returns only rows that satisfy your exact condition.",
                sections: [
                    {
                        heading: "Common WHERE Comparison Operators",
                        table: {
                            headers: ["Operator", "Meaning", "Example"],
                            rows: [
                                ["<code>=</code>", "Equal to (single equals in SQL!)", "<code>City = 'Surada'</code>"],
                                ["<code>&lt;&gt;</code> or <code>!=</code>", "Not equal to", "<code>Course != 'DCA'</code>"],
                                ["<code>&gt;</code> / <code>&lt;</code>", "Greater than / Less than", "<code>Marks &gt; 80</code>"],
                                ["<code>&gt;=</code> / <code>&lt;=</code>", "Greater/Less than or equal", "<code>Marks &gt;= 85</code>"]
                            ]
                        },
                        codeTitle: "where_filter.sql",
                        code: `SELECT Roll_No, Name, Marks
FROM Students
WHERE Marks >= 85;`,
                        output: `+---------+-------------+-------+
| Roll_No | Name        | Marks |
+---------+-------------+-------+
| 101     | Aarav Das   | 92    |
| 102     | Priya Sahu  | 85    |
| 104     | Sneha Nayak | 88    |
+---------+-------------+-------+`,
                        dryRun: "MySQL checks every row's <code>Marks</code>. Rows 101 (92), 102 (85), and 104 (88) pass <code>&gt;= 85</code>, while 74 and 61 are filtered out.",
                        tip: "Wrap text values in single quotes (<code>'Surada'</code>), and write numbers WITHOUT quotes (<code>85</code>)."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Select all students whose City is 'Surada':",
                    template: `SELECT * FROM Students\n___0___ City ___1___ 'Surada';`,
                    answers: ["WHERE", "="],
                    hint: "SQL uses WHERE for filtering and a single = for equality."
                }
            },
            {
                id: "sql_and_or_not",
                title: "Logical Operators: AND, OR & NOT",
                track: "SQL",
                intro: "Combine multiple conditions inside <code>WHERE</code> using <code>AND</code> (all must be true), <code>OR</code> (at least one must be true), and <code>NOT</code> (reverses a condition).",
                sections: [
                    {
                        heading: "Combining Conditions with Parentheses",
                        codeTitle: "and_or_not.sql",
                        code: `SELECT Name, Course, City, Marks
FROM Students
WHERE (Course = 'PGDCA' OR Course = 'BCA')
  AND Marks >= 80
  AND NOT City = 'Bhubaneswar';`,
                        output: `+------------+--------+-------------+-------+
| Name       | Course | City        | Marks |
+------------+--------+-------------+-------+
| Aarav Das  | PGDCA  | Surada      | 92    |
| Priya Sahu | BCA    | Bhanjanagar | 85    |
+------------+--------+-------------+-------+`,
                        dryRun: "Parentheses ensure the <code>OR</code> group is evaluated first. Only Aarav and Priya are in PGDCA/BCA, scored at least 80, and are not from Bhubaneswar.",
                        tip: "Always use parentheses <code>( )</code> when mixing <code>AND</code> and <code>OR</code> in the same query so you never get unexpected rows!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which operator returns a row ONLY when BOTH conditions are true?",
                    options: ["OR", "AND", "NOT", "DISTINCT"],
                    correctIndex: 1,
                    explanation: "AND requires every connected condition to evaluate to true."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 2: SORTING, LIMITING & NULL VALUES
    // =========================================================================
    {
        moduleTitle: "2. Sorting, Limits & NULLs",
        track: "SQL",
        lessons: [
            {
                id: "sql_orderby",
                title: "Sorting Results with ORDER BY",
                track: "SQL",
                intro: "By default, tables can return rows in any order. Use <code>ORDER BY</code> to sort results alphabetically (A–Z) or numerically using <code>ASC</code> (ascending, default) or <code>DESC</code> (descending, highest first).",
                sections: [
                    {
                        heading: "Sorting by Top Marks & Multiple Columns",
                        codeTitle: "order_by.sql",
                        code: `SELECT Name, Course, Marks
FROM Students
ORDER BY Marks DESC, Name ASC;`,
                        output: `+--------------+--------+-------+
| Name         | Course | Marks |
+--------------+--------+-------+
| Aarav Das    | PGDCA  | 92    |
| Sneha Nayak  | DCA    | 88    |
| Priya Sahu   | BCA    | 85    |
| Rohan Panda  | PGDCA  | 74    |
| Bikash Swain | BCA    | 61    |
+--------------+--------+-------+`,
                        dryRun: "Rows sort from highest marks (92) down to lowest (61). If two students tie on the same marks, <code>Name ASC</code> sorts them A–Z."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Sort Students so the highest Marks appear at the top:",
                    template: `SELECT Name, Marks FROM Students\n___0___ Marks ___1___;`,
                    answers: ["ORDER BY", "DESC"],
                    hint: "Use ORDER BY followed by DESC for highest-to-lowest."
                }
            },
            {
                id: "sql_limit",
                title: "Top Results: LIMIT (MySQL) & OFFSET",
                track: "MYSQL",
                intro: "When a table has 10 lakh rows, showing all of them at once slows down your app. In <strong>MySQL</strong>, <code>LIMIT</code> restricts how many rows are returned—ideal for Top-3 leaderboards and pagination.",
                sections: [
                    {
                        heading: "Finding Top 3 Scorers & Pagination",
                        codeTitle: "mysql_limit.sql",
                        code: `-- Top 3 students by Marks
SELECT Name, Marks
FROM Students
ORDER BY Marks DESC
LIMIT 3;

-- Page 2: Skip first 2 rows, show next 2 rows
SELECT Name, Marks
FROM Students
ORDER BY Marks DESC
LIMIT 2 OFFSET 2;`,
                        output: `-- Result 1 (LIMIT 3):
+-------------+-------+
| Name        | Marks |
+-------------+-------+
| Aarav Das   | 92    |
| Sneha Nayak | 88    |
| Priya Sahu  | 85    |
+-------------+-------+`,
                        dryRun: "First <code>ORDER BY Marks DESC</code> puts toppers at the top, then <code>LIMIT 3</code> slices only the first 3 rows.",
                        tip: "<strong>Dialect Note:</strong> MySQL &amp; PostgreSQL use <code>LIMIT 3</code> at the end, whereas Microsoft SQL Server uses <code>SELECT TOP 3 ...</code> at the start."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Return only the top 5 rows in MySQL:",
                    template: `SELECT * FROM Students\nORDER BY Marks DESC\n___0___ 5;`,
                    answers: ["LIMIT"],
                    hint: "MySQL uses a 5-letter keyword at the end of the query."
                }
            },
            {
                id: "sql_null",
                title: "Checking Empty Cells: IS NULL & IS NOT NULL",
                track: "SQL",
                intro: "In SQL, <code>NULL</code> does NOT mean zero (<code>0</code>) or an empty space—it means <strong>missing / unknown data</strong>. Because unknown cannot equal unknown, you can NEVER write <code>= NULL</code>!",
                sections: [
                    {
                        heading: "Finding Students With Pending Fees",
                        codeTitle: "null_check.sql",
                        code: `-- Correct way to find NULL rows:
SELECT Roll_No, Name, Fee_Paid
FROM Students
WHERE Fee_Paid IS NULL;`,
                        output: `+---------+--------------+----------+
| Roll_No | Name         | Fee_Paid |
+---------+--------------+----------+
| 105     | Bikash Swain | NULL     |
+---------+--------------+----------+`,
                        dryRun: "Bikash's <code>Fee_Paid</code> cell is empty (<code>NULL</code>). Using <code>IS NULL</code> catches it cleanly; writing <code>Fee_Paid = NULL</code> would wrongly return 0 rows!",
                        tip: "Use <code>IS NOT NULL</code> to list only rows where a value has been filled in."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which WHERE clause correctly finds rows where the Phone column is empty?",
                    options: ["WHERE Phone = NULL", "WHERE Phone == NULL", "WHERE Phone IS NULL", "WHERE Phone = ''"],
                    correctIndex: 2,
                    explanation: "NULL values must always be tested with IS NULL or IS NOT NULL."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 3: MODIFYING DATA (DML)
    // =========================================================================
    {
        moduleTitle: "3. INSERT, UPDATE & DELETE",
        track: "SQL",
        lessons: [
            {
                id: "sql_insert",
                title: "Adding Rows with INSERT INTO",
                track: "SQL",
                intro: "<code>INSERT INTO</code> adds one or more brand-new rows into a table. Naming the columns explicitly is best practice because it works even if you leave optional columns blank.",
                sections: [
                    {
                        heading: "Inserting Single & Multiple Records",
                        codeTitle: "insert_rows.sql",
                        code: `-- Insert a single student
INSERT INTO Students (Roll_No, Name, Course, City, Marks, Fee_Paid)
VALUES (106, 'Ananya Mohanty', 'PGDCA', 'Cuttack', 95, 4500);

-- Insert multiple students in one fast statement
INSERT INTO Students (Roll_No, Name, Course, City, Marks)
VALUES
  (107, 'Deepak Behera', 'DCA', 'Surada', 81),
  (108, 'Kiran Patra', 'BCA', 'Berhampur', 79);`,
                        output: `Query OK, 1 row affected (0.01 sec)
Query OK, 2 rows affected (0.01 sec)
Records: 2  Duplicates: 0  Warnings: 0`,
                        dryRun: "In the second query, <code>Fee_Paid</code> was omitted, so MySQL automatically stores <code>NULL</code> (or the column's <code>DEFAULT</code> value) for rows 107 and 108."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Insert a new course ('C04', 'Python AI') into the Courses table:",
                    template: `___0___ INTO Courses (Course_ID, Course_Name)\n___1___ ('C04', 'Python AI');`,
                    answers: ["INSERT", "VALUES"],
                    hint: "Use INSERT INTO ... VALUES (...)."
                }
            },
            {
                id: "sql_update",
                title: "Editing Rows Safely with UPDATE",
                track: "SQL",
                intro: "<code>UPDATE</code> modifies existing rows in a table. You can update one column or several columns separated by commas.",
                sections: [
                    {
                        heading: "Updating a Student's Fee & Marks",
                        codeTitle: "update_row.sql",
                        code: `UPDATE Students
SET Fee_Paid = 6000, Marks = 75
WHERE Roll_No = 105;`,
                        output: `Query OK, 1 row affected (0.01 sec)
Rows matched: 1  Changed: 1  Warnings: 0`,
                        dryRun: "MySQL locates Roll_No 105 (Bikash Swain) and updates both <code>Fee_Paid</code> and <code>Marks</code> in that single row.",
                        tip: "<strong>Danger Alert:</strong> If you omit the <code>WHERE</code> clause, <code>UPDATE</code> overwrites EVERY SINGLE ROW in the entire table! Always double-check <code>WHERE</code> first."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Change the City to 'Bhubaneswar' for Roll_No 103:",
                    template: `___0___ Students\n___1___ City = 'Bhubaneswar'\nWHERE Roll_No = 103;`,
                    answers: ["UPDATE", "SET"],
                    hint: "The syntax is UPDATE table_name SET column = value WHERE condition."
                }
            },
            {
                id: "sql_delete",
                title: "Deleting Rows with DELETE FROM",
                track: "SQL",
                intro: "<code>DELETE FROM</code> permanently removes matching rows from a table while leaving the table structure intact.",
                sections: [
                    {
                        heading: "Removing a Specific Record",
                        codeTitle: "delete_row.sql",
                        code: `-- Always preview with SELECT first before deleting!
DELETE FROM Students
WHERE Roll_No = 108;`,
                        output: `Query OK, 1 row affected (0.01 sec)`,
                        dryRun: "Only row 108 is deleted. Running <code>DELETE FROM Students;</code> without <code>WHERE</code> wipes ALL rows from the table (keeping the empty table structure).",
                        tip: "In production databases, run <code>SELECT * FROM Students WHERE ...</code> first to verify exact rows before turning <code>SELECT *</code> into <code>DELETE</code>."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What happens if you run: DELETE FROM Students; (without a WHERE clause)?",
                    options: [
                        "Nothing happens",
                        "Only the first row is deleted",
                        "All rows are deleted, but the table structure remains",
                        "The entire database is deleted"
                    ],
                    correctIndex: 2,
                    explanation: "DELETE without WHERE removes every row in the table while keeping its columns and structure."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 4: PATTERN SEARCH, RANGES & ALIASES
    // =========================================================================
    {
        moduleTitle: "4. LIKE, IN, BETWEEN & Aliases",
        track: "SQL",
        lessons: [
            {
                id: "sql_like",
                title: "Wildcard Pattern Matching (LIKE)",
                track: "SQL",
                intro: "Use <code>LIKE</code> inside <code>WHERE</code> to search partial text patterns—exactly how search bars work on Amazon, Flipkart, or your college portal!",
                sections: [
                    {
                        heading: "The Two Essential SQL Wildcards",
                        table: {
                            headers: ["Wildcard", "Matches", "Example Pattern", "Matches Examples"],
                            rows: [
                                ["<code>%</code>", "Zero, one, or many characters", "<code>'S%'</code>", "Surada, Sneha, Subham"],
                                ["<code>%</code>", "Contains anywhere", "<code>'%pur%'</code>", "Berhampur, Sambalpur"],
                                ["<code>_</code>", "Exactly ONE single character", "<code>'_ri%'</code>", "Priya, Srikant"]
                            ]
                        },
                        codeTitle: "like_search.sql",
                        code: `SELECT Name, City
FROM Students
WHERE Name LIKE '%a%'
  AND City LIKE 'B%';`,
                        output: `+--------------+-------------+
| Name         | City        |
+--------------+-------------+
| Priya Sahu   | Bhanjanagar |
| Rohan Panda  | Berhampur   |
| Bikash Swain | Bhubaneswar |
+--------------+-------------+`,
                        dryRun: "<code>Name LIKE '%a%'</code> finds names containing 'a' anywhere; <code>City LIKE 'B%'</code> keeps only cities starting with 'B'."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Find all students whose Name starts with 'A':",
                    template: `SELECT Name FROM Students\nWHERE Name ___0___ '___1___';`,
                    answers: ["LIKE", "A%"],
                    hint: "Use LIKE with A% to match any string starting with A."
                }
            },
            {
                id: "sql_in_between",
                title: "Lists (IN) & Ranges (BETWEEN)",
                track: "SQL",
                intro: "<code>IN</code> lets you match against a clean list of values instead of writing many <code>OR</code> clauses. <code>BETWEEN</code> checks an inclusive range (both start and end values are included!).",
                sections: [
                    {
                        heading: "Clean Filtering with IN and BETWEEN",
                        codeTitle: "in_between.sql",
                        code: `SELECT Name, City, Marks
FROM Students
WHERE City IN ('Surada', 'Berhampur')
  AND Marks BETWEEN 70 AND 95;`,
                        output: `+-------------+-----------+-------+
| Name        | City      | Marks |
+-------------+-----------+-------+
| Aarav Das   | Surada    | 92    |
| Rohan Panda | Berhampur | 74    |
| Sneha Nayak | Surada    | 88    |
+-------------+-----------+-------+`,
                        dryRun: "<code>City IN ('Surada', 'Berhampur')</code> matches either city, and <code>BETWEEN 70 AND 95</code> includes 70, 95, and every number in between.",
                        tip: "<code>BETWEEN</code> also works great on dates: <code>WHERE Admission_Date BETWEEN '2026-01-01' AND '2026-06-30'</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Find students with Marks from 80 to 90 inclusive:",
                    template: `SELECT Name, Marks FROM Students\nWHERE Marks ___0___ 80 ___1___ 90;`,
                    answers: ["BETWEEN", "AND"],
                    hint: "Range checks use BETWEEN low AND high."
                }
            },
            {
                id: "sql_aliases",
                title: "SQL Aliases (AS)",
                track: "SQL",
                intro: "Aliases give a table or column a temporary, cleaner display name for the duration of a query using the <code>AS</code> keyword.",
                sections: [
                    {
                        heading: "Column Aliases & Table Aliases",
                        codeTitle: "aliases.sql",
                        code: `SELECT
    s.Name AS Student_Name,
    s.Marks AS Score,
    (100 - s.Marks) AS Marks_Needed_For_100
FROM Students AS s
ORDER BY Score DESC;`,
                        output: `+--------------+-------+----------------------+
| Student_Name | Score | Marks_Needed_For_100 |
+--------------+-------+----------------------+
| Aarav Das    | 92    | 8                    |
| Sneha Nayak  | 88    | 12                   |
| Priya Sahu   | 85    | 15                   |
| Rohan Panda  | 74    | 26                   |
| Bikash Swain | 61    | 39                   |
+--------------+-------+----------------------+`,
                        dryRun: "<code>Students AS s</code> lets us write short prefixes like <code>s.Name</code>, while <code>AS Student_Name</code> renames the result column header cleanly."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Display the Name column with the header 'Topper':",
                    template: `SELECT Name ___0___ Topper FROM Students;`,
                    answers: ["AS"],
                    hint: "Use the 2-letter keyword AS to create an alias."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 5: AGGREGATE FUNCTIONS, GROUP BY & HAVING
    // =========================================================================
    {
        moduleTitle: "5. Aggregates, GROUP BY & HAVING",
        track: "SQL",
        lessons: [
            {
                id: "sql_aggregates",
                title: "Aggregate Functions: COUNT, SUM, AVG, MIN & MAX",
                track: "SQL",
                intro: "Aggregate functions crunch an entire column of values down into a single summary statistic—essential for dashboards, exam reports, and billing totals.",
                sections: [
                    {
                        heading: "Institute Summary Report in One Query",
                        codeTitle: "aggregates.sql",
                        code: `SELECT
    COUNT(*) AS Total_Students,
    SUM(Fee_Paid) AS Total_Fees_Collected,
    ROUND(AVG(Marks), 2) AS Class_Average,
    MAX(Marks) AS Top_Score,
    MIN(Marks) AS Lowest_Score
FROM Students;`,
                        output: `+----------------+----------------------+---------------+-----------+--------------+
| Total_Students | Total_Fees_Collected | Class_Average | Top_Score | Lowest_Score |
+----------------+----------------------+---------------+-----------+--------------+
| 5              | 18000                | 80.00         | 92        | 61           |
+----------------+----------------------+---------------+-----------+--------------+`,
                        dryRun: "<code>COUNT(*)</code> counts all 5 rows (even NULLs), whereas <code>SUM(Fee_Paid)</code> automatically ignores Bikash's <code>NULL</code> and sums 4500+6000+4500+3000 = 18000.",
                        tip: "<code>COUNT(*)</code> counts every row, while <code>COUNT(Fee_Paid)</code> counts only non-NULL rows (which would return 4 here)."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Calculate the highest and average Marks from Students:",
                    template: `SELECT ___0___(Marks), ___1___(Marks) FROM Students;`,
                    answers: ["MAX", "AVG"],
                    hint: "Use MAX() for highest and AVG() for average."
                }
            },
            {
                id: "sql_groupby",
                title: "Grouping Data with GROUP BY",
                track: "SQL",
                intro: "<code>GROUP BY</code> splits rows that share the same value (like the same <code>Course</code> or <code>City</code>) into buckets, then runs aggregate math separately on each bucket.",
                analogy: "Like sorting exam answer sheets into separate piles for PGDCA, BCA, and DCA, and then calculating the average mark for each pile.",
                sections: [
                    {
                        heading: "Course-Wise Student Count & Average Marks",
                        codeTitle: "group_by.sql",
                        code: `SELECT
    Course,
    COUNT(*) AS Student_Count,
    ROUND(AVG(Marks), 1) AS Avg_Marks
FROM Students
GROUP BY Course
ORDER BY Avg_Marks DESC;`,
                        output: `+--------+---------------+-----------+
| Course | Student_Count | Avg_Marks |
+--------+---------------+-----------+
| DCA    | 1             | 88.0      |
| PGDCA  | 2             | 83.0      |
| BCA    | 2             | 73.0      |
+--------+---------------+-----------+`,
                        dryRun: "PGDCA groups Aarav (92) + Rohan (74) → avg 83.0. BCA groups Priya (85) + Bikash (61) → avg 73.0. DCA has Sneha (88) → avg 88.0."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Count how many students live in each City:",
                    template: `SELECT City, COUNT(*) FROM Students\n___0___ City;`,
                    answers: ["GROUP BY"],
                    hint: "Use the two-word clause GROUP BY."
                }
            },
            {
                id: "sql_having",
                title: "Filtering Groups with HAVING (vs WHERE)",
                track: "SQL",
                intro: "You CANNOT use aggregate functions like <code>COUNT(*)</code> or <code>AVG(Marks)</code> inside a <code>WHERE</code> clause! SQL created <code>HAVING</code> specifically to filter grouped summaries.",
                sections: [
                    {
                        heading: "WHERE vs HAVING",
                        table: {
                            headers: ["Clause", "When It Runs", "Filters What?"],
                            rows: [
                                ["<code>WHERE</code>", "BEFORE <code>GROUP BY</code>", "Individual rows (e.g., <code>Marks &gt; 60</code>)"],
                                ["<code>HAVING</code>", "AFTER <code>GROUP BY</code>", "Grouped summaries (e.g., <code>COUNT(*) &gt;= 2</code>)"]
                            ]
                        },
                        codeTitle: "having_demo.sql",
                        code: `SELECT Course, COUNT(*) AS Total, ROUND(AVG(Marks), 1) AS Avg_Marks
FROM Students
GROUP BY Course
HAVING COUNT(*) >= 2 AND AVG(Marks) > 75;`,
                        output: `+--------+-------+-----------+
| Course | Total | Avg_Marks |
+--------+-------+-----------+
| PGDCA  | 2     | 83.0      |
+--------+-------+-----------+`,
                        dryRun: "DCA fails <code>COUNT(*) &gt;= 2</code> (only 1 student). BCA fails <code>AVG(Marks) &gt; 75</code> (avg is 73.0). Only PGDCA passes both group checks!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Show only cities that have more than 1 student:",
                    template: `SELECT City, COUNT(*) FROM Students\nGROUP BY City\n___0___ COUNT(*) > 1;`,
                    answers: ["HAVING"],
                    hint: "Use HAVING to filter after GROUP BY."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 6: SQL JOINS & UNION
    // =========================================================================
    {
        moduleTitle: "6. SQL JOINs & UNION",
        track: "SQL",
        lessons: [
            {
                id: "sql_inner_join",
                title: "INNER JOIN (Matching Rows Across Tables)",
                track: "SQL",
                intro: "In normalized databases, data is split across clean tables—for example <code>Students</code> and <code>Courses</code>. <code>INNER JOIN</code> stitches rows together where both tables share a matching key.",
                sections: [
                    {
                        heading: "Joining Students with Courses",
                        codeTitle: "inner_join.sql",
                        code: `SELECT s.Roll_No, s.Name, c.Course_Name, c.Duration_Months
FROM Students s
INNER JOIN Courses c
  ON s.Course = c.Course_Code;`,
                        output: `+---------+-------------+------------------------+-----------------+
| Roll_No | Name        | Course_Name            | Duration_Months |
+---------+-------------+------------------------+-----------------+
| 101     | Aarav Das   | Post Grad Diploma Comp | 12              |
| 102     | Priya Sahu  | Bachelor of Comp App   | 36              |
| 103     | Rohan Panda | Post Grad Diploma Comp | 12              |
| 104     | Sneha Nayak | Diploma in Comp App    | 6               |
+---------+-------------+------------------------+-----------------+`,
                        dryRun: "For every student row, MySQL looks up the matching <code>Course_Code</code> in <code>Courses</code> and attaches its full title and duration. Non-matching rows are excluded."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Join Orders and Customers where their CustomerID matches:",
                    template: `SELECT Orders.OrderID, Customers.Name\nFROM Orders\n___0___ Customers\n___1___ Orders.CustomerID = Customers.CustomerID;`,
                    answers: ["INNER JOIN", "ON"],
                    hint: "Use INNER JOIN followed by the ON matching condition."
                }
            },
            {
                id: "sql_left_right_join",
                title: "LEFT JOIN, RIGHT JOIN & CROSS JOIN",
                track: "SQL",
                intro: "What if you want to keep ALL rows from one table even when there is no match in the second table? That's where <code>LEFT JOIN</code> and <code>RIGHT JOIN</code> shine!",
                sections: [
                    {
                        heading: "Quick Guide to All Join Types",
                        table: {
                            headers: ["Join Type", "What It Returns"],
                            rows: [
                                ["<code>INNER JOIN</code>", "Only rows that match in BOTH tables."],
                                ["<code>LEFT JOIN</code>", "ALL rows from Left table + matching Right rows (or <code>NULL</code> if none)."],
                                ["<code>RIGHT JOIN</code>", "ALL rows from Right table + matching Left rows (or <code>NULL</code> if none)."],
                                ["<code>CROSS JOIN</code>", "Every possible combination of Left × Right rows (Cartesian product)."]
                            ]
                        },
                        codeTitle: "left_join.sql",
                        code: `-- Show ALL Students, even if they have zero exam submissions yet
SELECT s.Name, e.Exam_Score
FROM Students s
LEFT JOIN Exam_Results e
  ON s.Roll_No = e.Roll_No;`,
                        output: `+--------------+------------+
| Name         | Exam_Score |
+--------------+------------+
| Aarav Das    | 92         |
| Priya Sahu   | 85         |
| Bikash Swain | NULL       |
+--------------+------------+`,
                        dryRun: "Bikash hasn't taken the exam yet, so <code>INNER JOIN</code> would hide him—but <code>LEFT JOIN</code> keeps him in the report with <code>NULL</code> for <code>Exam_Score</code>.",
                        tip: "MySQL does not have a built-in <code>FULL OUTER JOIN</code> keyword—simulate it by combining a <code>LEFT JOIN</code> and <code>RIGHT JOIN</code> with <code>UNION</code>!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which join returns ALL rows from the left table even when no matching row exists in the right table?",
                    options: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "SELF JOIN"],
                    correctIndex: 1,
                    explanation: "LEFT JOIN preserves every row from the left table and fills unmatched right columns with NULL."
                }
            },
            {
                id: "sql_self_join_union",
                title: "SELF JOIN & UNION / UNION ALL",
                track: "SQL",
                intro: "A <strong>SELF JOIN</strong> joins a table to itself (useful for finding classmates from the same city, or employees and their managers). <strong>UNION</strong> stacks the results of two separate <code>SELECT</code> queries vertically into one combined list.",
                sections: [
                    {
                        heading: "Combining Two Tables Vertically with UNION",
                        codeTitle: "union_demo.sql",
                        code: `-- Combine unique cities from both Students and Teachers tables
SELECT City FROM Students
UNION
SELECT City FROM Teachers
ORDER BY City;`,
                        output: `+-------------+
| City        |
+-------------+
| Berhampur   |
| Bhanjanagar |
| Bhubaneswar |
| Cuttack     |
| Surada      |
+-------------+`,
                        dryRun: "<code>UNION</code> automatically removes duplicate cities. If you want to keep duplicates (which is also faster!), use <code>UNION ALL</code>.",
                        tip: "For <code>UNION</code> to work, both <code>SELECT</code> statements must return the exact same number of columns with compatible data types."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What is the difference between UNION and UNION ALL?",
                    options: [
                        "UNION removes duplicate rows; UNION ALL keeps all duplicates",
                        "UNION ALL only works on numbers",
                        "UNION joins columns horizontally",
                        "There is no difference"
                    ],
                    correctIndex: 0,
                    explanation: "UNION deduplicates the combined rows, whereas UNION ALL returns every row from both queries including duplicates."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 7: ADVANCED QUERIES (SUBQUERIES, CASE & NULL FUNCTIONS)
    // =========================================================================
    {
        moduleTitle: "7. Subqueries, CASE & NULL Math",
        track: "SQL",
        lessons: [
            {
                id: "sql_subqueries",
                title: "Subqueries, EXISTS, ANY & ALL",
                track: "SQL",
                intro: "A <strong>Subquery</strong> is a <code>SELECT</code> query nested inside parentheses <code>( )</code> of another query. The inner query runs first, and its answer feeds directly into the outer query.",
                sections: [
                    {
                        heading: "Finding Above-Average Scorers & Using EXISTS",
                        codeTitle: "subquery_exists.sql",
                        code: `-- 1. Students who scored strictly above the class average (80.0)
SELECT Name, Marks
FROM Students
WHERE Marks > (SELECT AVG(Marks) FROM Students);

-- 2. EXISTS: List courses that have at least 1 student enrolled
SELECT Course_Name
FROM Courses c
WHERE EXISTS (
    SELECT 1 FROM Students s WHERE s.Course = c.Course_Code
);`,
                        output: `-- Result 1 (Above Average):
+-------------+-------+
| Name        | Marks |
+-------------+-------+
| Aarav Das   | 92    |
| Priya Sahu  | 85    |
| Sneha Nayak | 88    |
+-------------+-------+`,
                        dryRun: "The inner query <code>(SELECT AVG(Marks) FROM Students)</code> computes <code>80.0</code>. The outer query then runs <code>WHERE Marks &gt; 80.0</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Complete the subquery to find the student with the highest Marks:",
                    template: `SELECT Name, Marks FROM Students\nWHERE Marks = (SELECT ___0___(Marks) FROM ___1___);`,
                    answers: ["MAX", "Students"],
                    hint: "Use MAX(Marks) inside the subquery on Students."
                }
            },
            {
                id: "sql_case",
                title: "Conditional Logic with CASE WHEN",
                track: "SQL",
                intro: "The <code>CASE</code> expression brings <code>if / else if / else</code> logic right inside your SQL query! It checks conditions top-to-bottom and returns the first matching label.",
                sections: [
                    {
                        heading: "Auto-Generating Exam Grades in SQL",
                        codeTitle: "case_grades.sql",
                        code: `SELECT
    Name,
    Marks,
    CASE
        WHEN Marks >= 90 THEN 'A+ Distinction'
        WHEN Marks >= 75 THEN 'A First Class'
        WHEN Marks >= 60 THEN 'B Second Class'
        ELSE 'Needs Practice'
    END AS Result_Grade
FROM Students
ORDER BY Marks DESC;`,
                        output: `+--------------+-------+----------------+
| Name         | Marks | Result_Grade   |
+--------------+-------+----------------+
| Aarav Das    | 92    | A+ Distinction |
| Sneha Nayak  | 88    | A First Class  |
| Priya Sahu   | 85    | A First Class  |
| Rohan Panda  | 74    | B Second Class |
| Bikash Swain | 61    | B Second Class |
+--------------+-------+----------------+`,
                        dryRun: "Each row is tested against the <code>WHEN</code> rules in order. Don't forget to close every <code>CASE</code> block with <code>END</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Label students with Marks >= 33 as 'Pass' and others as 'Fail':",
                    template: `SELECT Name,\n  ___0___ WHEN Marks >= 33 THEN 'Pass' ELSE 'Fail' ___1___ AS Status\nFROM Students;`,
                    answers: ["CASE", "END"],
                    hint: "Conditional expressions start with CASE and close with END."
                }
            },
            {
                id: "sql_ifnull_coalesce",
                title: "Safe Math with NULL: IFNULL() & COALESCE()",
                track: "MYSQL",
                intro: "In SQL, <code>500 + NULL</code> equals <code>NULL</code>! Whenever a column might contain <code>NULL</code>, wrap it in <code>IFNULL(col, 0)</code> (MySQL) or standard SQL <code>COALESCE(col, 0)</code> so your totals never break.",
                sections: [
                    {
                        heading: "Calculating Pending Balance Safely",
                        codeTitle: "ifnull_coalesce.sql",
                        code: `SELECT
    Name,
    IFNULL(Fee_Paid, 0) AS Paid_Amount,
    (6000 - COALESCE(Fee_Paid, 0)) AS Balance_Due
FROM Students
WHERE Course = 'BCA';`,
                        output: `+--------------+-------------+-------------+
| Name         | Paid_Amount | Balance_Due |
+--------------+-------------+-------------+
| Priya Sahu   | 6000        | 0           |
| Bikash Swain | 0           | 6000        |
+--------------+-------------+-------------+`,
                        dryRun: "Without <code>IFNULL/COALESCE</code>, Bikash's <code>6000 - NULL</code> would display <code>NULL</code> instead of <code>6000</code>! <code>COALESCE(a, b, c)</code> returns the very first non-NULL value in the list."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Replace NULL values in Fee_Paid with 0 using standard SQL COALESCE:",
                    template: `SELECT Name, ___0___(Fee_Paid, 0) FROM Students;`,
                    answers: ["COALESCE"],
                    hint: "COALESCE returns the first non-NULL value."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 8: MYSQL DATABASE & TABLE MANAGEMENT (DDL)
    // =========================================================================
    {
        moduleTitle: "8. MySQL Databases & Tables (DDL)",
        track: "MYSQL",
        lessons: [
            {
                id: "mysql_db",
                title: "CREATE, USE, SHOW & DROP DATABASE",
                track: "MYSQL",
                intro: "Before creating tables in MySQL, you create a container database and switch into it with <code>USE</code>.",
                sections: [
                    {
                        heading: "Managing Databases in MySQL",
                        codeTitle: "manage_db.sql",
                        code: `-- 1. Create a new database safely
CREATE DATABASE IF NOT EXISTS ExcellentInstitute;

-- 2. List all databases on the server
SHOW DATABASES;

-- 3. Select the database to work inside
USE ExcellentInstitute;

-- 4. Delete a test database permanently (be careful!)
DROP DATABASE IF EXISTS OldTestDB;`,
                        output: `Query OK, 1 row affected
Database changed`,
                        dryRun: "Adding <code>IF NOT EXISTS</code> prevents an error if the database already exists, and <code>USE</code> tells MySQL where your upcoming tables should be created."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Create a database named 'SchoolDB' and switch into it:",
                    template: `CREATE ___0___ SchoolDB;\n___1___ SchoolDB;`,
                    answers: ["DATABASE", "USE"],
                    hint: "Use CREATE DATABASE to create it, and USE to activate it."
                }
            },
            {
                id: "mysql_create_table",
                title: "CREATE TABLE, Data Types & AUTO_INCREMENT",
                track: "MYSQL",
                intro: "<code>CREATE TABLE</code> builds a table's permanent schema. In MySQL, adding <code>AUTO_INCREMENT</code> to an integer primary key automatically numbers every new record 1, 2, 3... without you typing IDs manually.",
                sections: [
                    {
                        heading: "Most Used MySQL Data Types",
                        table: {
                            headers: ["Type", "Stores", "Best Used For"],
                            rows: [
                                ["<code>INT</code>", "Whole numbers", "IDs, Roll_No, Quantity"],
                                ["<code>DECIMAL(10,2)</code>", "Exact decimals (no rounding drift)", "Fees, ₹ Prices, Salaries"],
                                ["<code>VARCHAR(n)</code>", "Variable-length text (up to n chars)", "Names, Emails, Cities"],
                                ["<code>DATE</code> / <code>DATETIME</code>", "<code>'YYYY-MM-DD'</code>", "DOB, Admission Date"],
                                ["<code>BOOLEAN</code>", "<code>TRUE</code> (1) / <code>FALSE</code> (0)", "Is_Active, Fee_Cleared"]
                            ]
                        },
                        codeTitle: "create_table.sql",
                        code: `CREATE TABLE Admissions (
    Student_ID INT AUTO_INCREMENT PRIMARY KEY,
    Full_Name VARCHAR(60) NOT NULL,
    Course VARCHAR(20) NOT NULL,
    Fee DECIMAL(8, 2) DEFAULT 4500.00,
    Joined_On DATE
);`,
                        output: `Query OK, 0 rows affected (0.02 sec)`,
                        dryRun: "Whenever you insert a student into <code>Admissions</code>, MySQL auto-generates <code>Student_ID</code> (1, 2, 3...) and defaults <code>Fee</code> to <code>4500.00</code> if left blank."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Make Student_ID auto-number itself as the Primary Key in MySQL:",
                    template: `Student_ID INT ___0___ ___1___,`,
                    answers: ["AUTO_INCREMENT", "PRIMARY KEY"],
                    hint: "MySQL uses AUTO_INCREMENT followed by PRIMARY KEY."
                }
            },
            {
                id: "mysql_alter_drop",
                title: "ALTER TABLE, TRUNCATE & DROP TABLE",
                track: "MYSQL",
                intro: "Need to add an <code>Email</code> column to an existing live table without losing data? Use <code>ALTER TABLE</code>. Want to empty all rows or remove a table completely? Know the exact difference between <code>TRUNCATE</code> and <code>DROP</code>.",
                sections: [
                    {
                        heading: "Modifying Table Schema Safely",
                        codeTitle: "alter_table.sql",
                        code: `-- 1. Add a new column
ALTER TABLE Students ADD Email VARCHAR(80);

-- 2. Resize an existing column (MySQL uses MODIFY COLUMN)
ALTER TABLE Students MODIFY COLUMN Name VARCHAR(100) NOT NULL;

-- 3. Remove an unused column
ALTER TABLE Students DROP COLUMN Email;

-- 4. Empty all rows fast, keep table structure
TRUNCATE TABLE Temp_Logs;

-- 5. Delete table & structure permanently
DROP TABLE IF EXISTS Temp_Logs;`,
                        output: `Query OK, 0 rows affected (0.03 sec)`,
                        dryRun: "<code>ALTER TABLE</code> edits the blueprint without deleting student rows. <code>TRUNCATE</code> resets the table to 0 rows (and resets <code>AUTO_INCREMENT</code> back to 1!), while <code>DROP TABLE</code> erases the table itself."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Add a 'Phone' column of type VARCHAR(15) to the Students table:",
                    template: `___0___ TABLE Students ___1___ Phone VARCHAR(15);`,
                    answers: ["ALTER", "ADD"],
                    hint: "Use ALTER TABLE ... ADD column_name datatype."
                }
            },
            {
                id: "mysql_constraints",
                title: "Constraints: PRIMARY KEY, FOREIGN KEY, UNIQUE & CHECK",
                track: "MYSQL",
                intro: "Constraints act as automatic bouncers at the database door—blocking duplicate IDs, missing names, negative fees, or invalid course links before bad data ever enters your tables.",
                sections: [
                    {
                        heading: "Linking Child Table to Parent Table with FOREIGN KEY",
                        codeTitle: "constraints_fk.sql",
                        code: `CREATE TABLE Fee_Receipts (
    Receipt_No INT PRIMARY KEY,
    Roll_No INT NOT NULL,
    Amount DECIMAL(8,2) CHECK (Amount > 0),
    UPI_Ref VARCHAR(40) UNIQUE,
    FOREIGN KEY (Roll_No) REFERENCES Students(Roll_No)
);`,
                        output: `Query OK, 0 rows affected (0.02 sec)`,
                        dryRun: "1. <code>Amount &gt; 0</code> blocks negative or ₹0 receipts.<br>2. <code>UNIQUE</code> prevents entering the same UPI reference twice.<br>3. <code>FOREIGN KEY (Roll_No) REFERENCES Students(Roll_No)</code> guarantees you cannot create a fee receipt for a non-existent Roll Number!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which constraint ensures a column in Table B must match an existing Primary Key in Table A?",
                    options: ["CHECK", "DEFAULT", "FOREIGN KEY", "UNIQUE"],
                    correctIndex: 2,
                    explanation: "A FOREIGN KEY enforces referential integrity between a child table and a parent table."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 9: MYSQL VIEWS, INDEXES & BUILT-IN FUNCTIONS
    // =========================================================================
    {
        moduleTitle: "9. Views, Indexes & MySQL Functions",
        track: "MYSQL",
        lessons: [
            {
                id: "mysql_views",
                title: "Virtual Tables with CREATE VIEW",
                track: "MYSQL",
                intro: "A <strong>VIEW</strong> is a saved SQL query that behaves like a virtual table! It does not duplicate data—every time you query the View, it pulls fresh, up-to-date rows while hiding sensitive columns (like staff salaries or phone numbers).",
                sections: [
                    {
                        heading: "Creating & Querying a Topper View",
                        codeTitle: "create_view.sql",
                        code: `CREATE OR REPLACE VIEW Top_Students AS
SELECT Roll_No, Name, Course, Marks
FROM Students
WHERE Marks >= 85;

-- Now query the View just like a real table!
SELECT * FROM Top_Students;`,
                        output: `+---------+-------------+--------+-------+
| Roll_No | Name        | Course | Marks |
+---------+-------------+--------+-------+
| 101     | Aarav Das   | PGDCA  | 92    |
| 102     | Priya Sahu  | BCA    | 85    |
| 104     | Sneha Nayak | DCA    | 88    |
+---------+-------------+--------+-------+`,
                        dryRun: "<code>Fee_Paid</code> is completely hidden from anyone querying <code>Top_Students</code>, and whenever a student's marks change in <code>Students</code>, the View updates automatically."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Create a view named 'PGDCA_List' showing PGDCA students:",
                    template: `CREATE ___0___ PGDCA_List ___1___\nSELECT Name, Marks FROM Students WHERE Course = 'PGDCA';`,
                    answers: ["VIEW", "AS"],
                    hint: "Syntax is CREATE VIEW view_name AS SELECT ..."
                }
            },
            {
                id: "mysql_indexes",
                title: "Turbocharging Searches with CREATE INDEX",
                track: "MYSQL",
                intro: "Without an index, MySQL scans every single row from top to bottom (Full Table Scan). Creating a <strong>B-Tree Index</strong> on frequently searched columns (like <code>City</code> or <code>Phone</code>) turns slow searches into millisecond lookups.",
                sections: [
                    {
                        heading: "Creating & Dropping Indexes in MySQL",
                        codeTitle: "mysql_index.sql",
                        code: `-- Create an index on City for instant filtering
CREATE INDEX idx_student_city
ON Students (City);

-- View all indexes on a table
SHOW INDEX FROM Students;

-- Drop an index in MySQL
ALTER TABLE Students DROP INDEX idx_student_city;`,
                        output: `Query OK, 0 rows affected (0.02 sec)`,
                        dryRun: "MySQL automatically indexes every <code>PRIMARY KEY</code> and <code>UNIQUE</code> column. Add manual indexes only on columns heavily used in <code>WHERE</code>, <code>JOIN</code>, or <code>ORDER BY</code>—too many indexes slow down <code>INSERT</code> and <code>UPDATE</code>."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What is the main trade-off of creating too many Indexes on a table?",
                    options: [
                        "SELECT queries stop working",
                        "INSERT, UPDATE, and DELETE operations become slower and use more disk space",
                        "Rows get deleted automatically",
                        "Primary keys stop being unique"
                    ],
                    correctIndex: 1,
                    explanation: "Every write (INSERT/UPDATE/DELETE) must also update every index on that table."
                }
            },
            {
                id: "mysql_dates_funcs",
                title: "Essential MySQL String, Math & Date Functions",
                track: "MYSQL",
                intro: "MySQL ships with handy built-in functions to format text, round rupee amounts, and calculate dates right inside your query.",
                sections: [
                    {
                        heading: "Everyday MySQL Functions Cheat Sheet",
                        table: {
                            headers: ["Function", "Category", "Example → Output"],
                            rows: [
                                ["<code>CONCAT(a, b)</code>", "String", "<code>CONCAT('Roll-', 101)</code> → <code>'Roll-101'</code>"],
                                ["<code>UPPER(s)</code> / <code>LOWER(s)</code>", "String", "<code>UPPER('pgdca')</code> → <code>'PGDCA'</code>"],
                                ["<code>LENGTH(s)</code>", "String", "<code>LENGTH('Odisha')</code> → <code>6</code>"],
                                ["<code>ROUND(n, d)</code>", "Math", "<code>ROUND(84.567, 2)</code> → <code>84.57</code>"],
                                ["<code>NOW()</code> / <code>CURDATE()</code>", "Date", "Current date &amp; time (<code>'2026-12-26'</code>)"],
                                ["<code>DATEDIFF(d1, d2)</code>", "Date", "Days between two dates"]
                            ]
                        },
                        codeTitle: "mysql_functions.sql",
                        code: `SELECT
    CONCAT(UPPER(Name), ' (', Course, ')') AS Profile,
    LENGTH(Name) AS Name_Chars,
    CURDATE() AS Report_Date
FROM Students
LIMIT 2;`,
                        output: `+--------------------+------------+-------------+
| Profile            | Name_Chars | Report_Date |
+--------------------+------------+-------------+
| AARAV DAS (PGDCA)  | 9          | 2026-12-26  |
| PRIYA SAHU (BCA)   | 10         | 2026-12-26  |
+--------------------+------------+-------------+`,
                        dryRun: "<code>UPPER(Name)</code> capitalizes the name, <code>CONCAT()</code> joins the strings neatly, and <code>CURDATE()</code> stamps today's server date."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Convert the City column to uppercase in MySQL:",
                    template: `SELECT ___0___(City) FROM Students;`,
                    answers: ["UPPER"],
                    hint: "Use the 5-letter function UPPER()."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 10: SECURITY, TRANSACTIONS & MINI-PROJECT
    // =========================================================================
    {
        moduleTitle: "10. Security, Transactions & Capstone",
        track: "MYSQL",
        lessons: [
            {
                id: "sql_injection",
                title: "SQL Injection & How to Prevent It",
                track: "SQL",
                intro: "<strong>SQL Injection</strong> is one of the most dangerous web security attacks. It happens when a developer glues raw user input directly into an SQL string, letting an attacker hijack the query.",
                sections: [
                    {
                        heading: "Vulnerable Code vs Safe Parameterized Query",
                        codeTitle: "sql_injection_fix.sql",
                        code: `-- ❌ DANGEROUS (Attacker types:  105 OR 1=1 )
SELECT * FROM Students WHERE Roll_No = 105 OR 1=1;
-- Because 1=1 is ALWAYS TRUE, this leaks EVERY student's private data!

-- ✅ SAFE (Parameterized / Prepared Statement)
PREPARE stmt FROM 'SELECT * FROM Students WHERE Roll_No = ?';
SET @id = 105;
EXECUTE stmt USING @id;`,
                        output: `Safe query returns ONLY Roll_No 105 (1 row).
Injected 'OR 1=1' text is treated strictly as data, NEVER as executable SQL!`,
                        dryRun: "Parameterized queries (placeholders like <code>?</code>) separate SQL code from user input so hackers can never inject extra clauses like <code>OR 1=1</code> or <code>; DROP TABLE Students;</code>.",
                        tip: "Whether you code in Android/Kotlin (Room/SQLite), Python, PHP, or Node.js, ALWAYS use <strong>Parameterized Queries / Prepared Statements</strong>!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What is the #1 best defence against SQL Injection attacks?",
                    options: [
                        "Writing SQL keywords in lowercase",
                        "Using Parameterized Queries / Prepared Statements",
                        "Removing the Primary Key",
                        "Using SELECT * everywhere"
                    ],
                    correctIndex: 1,
                    explanation: "Parameterized queries keep user input completely separate from the SQL command structure."
                }
            },
            {
                id: "sql_transactions",
                title: "Safe Transactions: COMMIT, ROLLBACK & SAVEPOINT",
                track: "MYSQL",
                intro: "In MySQL (InnoDB engine), wrapping critical multi-step updates inside a <strong>Transaction</strong> guarantees <strong>ACID Atomicity</strong>: either every step succeeds together, or everything rolls back safely.",
                sections: [
                    {
                        heading: "Atomic Fee Transfer with Rollback Safety",
                        codeTitle: "transactions.sql",
                        code: `START TRANSACTION;

UPDATE Accounts SET Balance = Balance - 1500 WHERE Acc_No = 101;
SAVEPOINT after_debit;

-- Suppose an error occurs before crediting the institute account:
ROLLBACK TO after_debit;

-- Retry credit to correct institute account:
UPDATE Accounts SET Balance = Balance + 1500 WHERE Acc_No = 900;

COMMIT; -- Permanently saves both steps together!`,
                        output: `Query OK, 0 rows affected (Transaction Committed Safely)`,
                        dryRun: "Until <code>COMMIT;</code> runs, changes stay temporary. <code>ROLLBACK TO after_debit;</code> undoes only steps after that bookmark, and <code>COMMIT;</code> locks the final state to disk."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Permanently save a transaction, or undo it if an error happens:",
                    template: `-- Save permanently:\n___0___;\n-- Undo changes:\n___1___;`,
                    answers: ["COMMIT", "ROLLBACK"],
                    hint: "COMMIT saves permanently; ROLLBACK undoes uncommitted changes."
                }
            },
            {
                id: "sql_institute_lab",
                title: "Capstone Lab: Institute Topper & Fee Report",
                track: "MYSQL",
                intro: "Put everything you learned together! This single real-world query combines <code>INNER JOIN</code>, <code>IFNULL</code>, <code>CASE</code>, <code>GROUP BY</code>, <code>HAVING</code>, and <code>ORDER BY</code>.",
                sections: [
                    {
                        heading: "Complete Course Performance Dashboard Query",
                        codeTitle: "capstone_report.sql",
                        code: `SELECT
    c.Course_Name,
    COUNT(s.Roll_No) AS Enrolled,
    ROUND(AVG(s.Marks), 1) AS Avg_Score,
    SUM(IFNULL(s.Fee_Paid, 0)) AS Total_Fee_INR,
    CASE
        WHEN AVG(s.Marks) >= 80 THEN 'Top Performing'
        ELSE 'Needs Coaching'
    END AS Batch_Status
FROM Courses c
LEFT JOIN Students s ON c.Course_Code = s.Course
GROUP BY c.Course_Name
HAVING COUNT(s.Roll_No) >= 1
ORDER BY Avg_Score DESC;`,
                        output: `+------------------------+----------+-----------+---------------+----------------+
| Course_Name            | Enrolled | Avg_Score | Total_Fee_INR | Batch_Status   |
+------------------------+----------+-----------+---------------+----------------+
| Diploma in Comp App    | 1        | 88.0      | 3000          | Top Performing |
| Post Grad Diploma Comp | 2        | 83.0      | 9000          | Top Performing |
| Bachelor of Comp App   | 2        | 73.0      | 6000          | Needs Coaching |
+------------------------+----------+-----------+---------------+----------------+`,
                        dryRun: "1. <code>LEFT JOIN</code> links each course to its students.<br>2. <code>GROUP BY c.Course_Name</code> buckets metrics per course.<br>3. <code>IFNULL</code> safely converts empty fees to ₹0 before summing.<br>4. <code>CASE</code> tags batch performance and <code>ORDER BY</code> ranks the top batch first!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which clause runs LAST when SQL executes a query?",
                    options: ["FROM", "WHERE", "GROUP BY", "ORDER BY / LIMIT"],
                    correctIndex: 3,
                    explanation: "SQL reads tables (FROM), filters rows (WHERE), groups (GROUP BY/HAVING), selects columns (SELECT), and sorts/slices last (ORDER BY / LIMIT)."
                }
            }
        ]
    }
];
