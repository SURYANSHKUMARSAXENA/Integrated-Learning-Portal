/**
 * Mock AI Service for generating exam papers from natural language prompts.
 * Uses built-in question banks organized by subject/topic/Bloom level.
 * No external API key required.
 */

// -- Question Bank --------------------------------------------------------------
const questionBank = {
  "DBMS": {
    "Normalization": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Normalization in the context of DBMS? (Generated Q1)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Normalization in the context of DBMS? (Generated Q2)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Normalization in the context of DBMS? (Generated Q3)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K1."
        },
        {
          "q": "What is Normalization in DBMS?",
          "opts": [
            "Process of organizing data to reduce redundancy",
            "Process of adding data to database",
            "Process of deleting tables",
            "Process of creating indexes"
          ],
          "correct": 0,
          "explanation": "Normalization is the process of organizing a relational database to reduce data redundancy and improve data integrity."
        },
        {
          "q": "Which normal form eliminates partial dependency?",
          "opts": [
            "1NF",
            "2NF",
            "3NF",
            "BCNF"
          ],
          "correct": 1,
          "explanation": "Second Normal Form (2NF) eliminates partial dependencies."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Normalization in the context of DBMS? (Generated Q4)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Normalization in the context of DBMS? (Generated Q5)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Normalization in the context of DBMS? (Generated Q6)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Normalization in the context of DBMS? (Generated Q7)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Normalization in the context of DBMS? (Generated Q8)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Normalization in the context of DBMS? (Generated Q9)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Normalization in the context of DBMS? (Generated Q10)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Normalization in the context of DBMS? (Generated Q11)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Normalization in the context of DBMS? (Generated Q12)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Normalization in the context of DBMS? (Generated Q13)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Normalization in the context of DBMS? (Generated Q14)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Normalization in the context of DBMS? (Generated Q15)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Normalization in the context of DBMS? (Generated Q16)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Normalization in the context of DBMS? (Generated Q17)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Normalization in the context of DBMS? (Generated Q18)",
          "opts": [
            "The correct application or definition regarding Normalization",
            "An incorrect application regarding Normalization",
            "A common misconception about Normalization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Normalization at Bloom level K6."
        }
      ]
    },
    "SQL Queries": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q19)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q20)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q21)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q22)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q23)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q24)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q25)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q26)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q27)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q28)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q29)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q30)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q31)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q32)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q33)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q34)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q35)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of SQL Queries in the context of DBMS? (Generated Q36)",
          "opts": [
            "The correct application or definition regarding SQL Queries",
            "An incorrect application regarding SQL Queries",
            "A common misconception about SQL Queries",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for SQL Queries at Bloom level K6."
        }
      ]
    },
    "ER Model": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of ER Model in the context of DBMS? (Generated Q37)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of ER Model in the context of DBMS? (Generated Q38)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of ER Model in the context of DBMS? (Generated Q39)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of ER Model in the context of DBMS? (Generated Q40)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of ER Model in the context of DBMS? (Generated Q41)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of ER Model in the context of DBMS? (Generated Q42)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of ER Model in the context of DBMS? (Generated Q43)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of ER Model in the context of DBMS? (Generated Q44)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of ER Model in the context of DBMS? (Generated Q45)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of ER Model in the context of DBMS? (Generated Q46)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of ER Model in the context of DBMS? (Generated Q47)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of ER Model in the context of DBMS? (Generated Q48)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of ER Model in the context of DBMS? (Generated Q49)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of ER Model in the context of DBMS? (Generated Q50)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of ER Model in the context of DBMS? (Generated Q51)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of ER Model in the context of DBMS? (Generated Q52)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of ER Model in the context of DBMS? (Generated Q53)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of ER Model in the context of DBMS? (Generated Q54)",
          "opts": [
            "The correct application or definition regarding ER Model",
            "An incorrect application regarding ER Model",
            "A common misconception about ER Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for ER Model at Bloom level K6."
        }
      ]
    },
    "Transactions": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Transactions in the context of DBMS? (Generated Q55)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Transactions in the context of DBMS? (Generated Q56)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Transactions in the context of DBMS? (Generated Q57)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Transactions in the context of DBMS? (Generated Q58)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Transactions in the context of DBMS? (Generated Q59)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Transactions in the context of DBMS? (Generated Q60)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Transactions in the context of DBMS? (Generated Q61)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Transactions in the context of DBMS? (Generated Q62)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Transactions in the context of DBMS? (Generated Q63)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Transactions in the context of DBMS? (Generated Q64)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Transactions in the context of DBMS? (Generated Q65)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Transactions in the context of DBMS? (Generated Q66)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Transactions in the context of DBMS? (Generated Q67)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Transactions in the context of DBMS? (Generated Q68)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Transactions in the context of DBMS? (Generated Q69)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Transactions in the context of DBMS? (Generated Q70)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Transactions in the context of DBMS? (Generated Q71)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Transactions in the context of DBMS? (Generated Q72)",
          "opts": [
            "The correct application or definition regarding Transactions",
            "An incorrect application regarding Transactions",
            "A common misconception about Transactions",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Transactions at Bloom level K6."
        }
      ]
    },
    "Indexing": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Indexing in the context of DBMS? (Generated Q73)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Indexing in the context of DBMS? (Generated Q74)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Indexing in the context of DBMS? (Generated Q75)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Indexing in the context of DBMS? (Generated Q76)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Indexing in the context of DBMS? (Generated Q77)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Indexing in the context of DBMS? (Generated Q78)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Indexing in the context of DBMS? (Generated Q79)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Indexing in the context of DBMS? (Generated Q80)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Indexing in the context of DBMS? (Generated Q81)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Indexing in the context of DBMS? (Generated Q82)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Indexing in the context of DBMS? (Generated Q83)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Indexing in the context of DBMS? (Generated Q84)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Indexing in the context of DBMS? (Generated Q85)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Indexing in the context of DBMS? (Generated Q86)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Indexing in the context of DBMS? (Generated Q87)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Indexing in the context of DBMS? (Generated Q88)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Indexing in the context of DBMS? (Generated Q89)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Indexing in the context of DBMS? (Generated Q90)",
          "opts": [
            "The correct application or definition regarding Indexing",
            "An incorrect application regarding Indexing",
            "A common misconception about Indexing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Indexing at Bloom level K6."
        }
      ]
    },
    "Relational Algebra": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q91)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q92)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q93)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q94)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q95)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q96)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q97)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q98)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q99)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q100)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q101)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q102)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q103)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q104)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q105)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q106)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q107)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Relational Algebra in the context of DBMS? (Generated Q108)",
          "opts": [
            "The correct application or definition regarding Relational Algebra",
            "An incorrect application regarding Relational Algebra",
            "A common misconception about Relational Algebra",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Relational Algebra at Bloom level K6."
        }
      ]
    },
    "Concurrency Control": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q109)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q110)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q111)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q112)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q113)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q114)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q115)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q116)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q117)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q118)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q119)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q120)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q121)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q122)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q123)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q124)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q125)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Concurrency Control in the context of DBMS? (Generated Q126)",
          "opts": [
            "The correct application or definition regarding Concurrency Control",
            "An incorrect application regarding Concurrency Control",
            "A common misconception about Concurrency Control",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Concurrency Control at Bloom level K6."
        }
      ]
    },
    "File Organization": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of File Organization in the context of DBMS? (Generated Q127)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of File Organization in the context of DBMS? (Generated Q128)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of File Organization in the context of DBMS? (Generated Q129)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of File Organization in the context of DBMS? (Generated Q130)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of File Organization in the context of DBMS? (Generated Q131)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of File Organization in the context of DBMS? (Generated Q132)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of File Organization in the context of DBMS? (Generated Q133)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of File Organization in the context of DBMS? (Generated Q134)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of File Organization in the context of DBMS? (Generated Q135)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of File Organization in the context of DBMS? (Generated Q136)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of File Organization in the context of DBMS? (Generated Q137)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of File Organization in the context of DBMS? (Generated Q138)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of File Organization in the context of DBMS? (Generated Q139)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of File Organization in the context of DBMS? (Generated Q140)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of File Organization in the context of DBMS? (Generated Q141)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of File Organization in the context of DBMS? (Generated Q142)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of File Organization in the context of DBMS? (Generated Q143)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of File Organization in the context of DBMS? (Generated Q144)",
          "opts": [
            "The correct application or definition regarding File Organization",
            "An incorrect application regarding File Organization",
            "A common misconception about File Organization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Organization at Bloom level K6."
        }
      ]
    }
  },
  "Data Structures": {
    "Arrays": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q145)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q146)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q147)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K1."
        },
        {
          "q": "What is an array?",
          "opts": [
            "A collection of elements stored in contiguous memory locations",
            "A linked list of nodes",
            "A tree structure",
            "A hash table"
          ],
          "correct": 0,
          "explanation": "An array is a linear data structure that stores elements of the same type in contiguous locations."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q148)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q149)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q150)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q151)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q152)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q153)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q154)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q155)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q156)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q157)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q158)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q159)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q160)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q161)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Arrays in the context of Data Structures? (Generated Q162)",
          "opts": [
            "The correct application or definition regarding Arrays",
            "An incorrect application regarding Arrays",
            "A common misconception about Arrays",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Arrays at Bloom level K6."
        }
      ]
    },
    "Linked Lists": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q163)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q164)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q165)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q166)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q167)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q168)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q169)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q170)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q171)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q172)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q173)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q174)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q175)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q176)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q177)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q178)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q179)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Linked Lists in the context of Data Structures? (Generated Q180)",
          "opts": [
            "The correct application or definition regarding Linked Lists",
            "An incorrect application regarding Linked Lists",
            "A common misconception about Linked Lists",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Linked Lists at Bloom level K6."
        }
      ]
    },
    "Stacks and Queues": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q181)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q182)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q183)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q184)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q185)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q186)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q187)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q188)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q189)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q190)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q191)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q192)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q193)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q194)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q195)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q196)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q197)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Stacks and Queues in the context of Data Structures? (Generated Q198)",
          "opts": [
            "The correct application or definition regarding Stacks and Queues",
            "An incorrect application regarding Stacks and Queues",
            "A common misconception about Stacks and Queues",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Stacks and Queues at Bloom level K6."
        }
      ]
    },
    "Trees": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Trees in the context of Data Structures? (Generated Q199)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Trees in the context of Data Structures? (Generated Q200)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Trees in the context of Data Structures? (Generated Q201)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Trees in the context of Data Structures? (Generated Q202)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Trees in the context of Data Structures? (Generated Q203)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Trees in the context of Data Structures? (Generated Q204)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Trees in the context of Data Structures? (Generated Q205)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Trees in the context of Data Structures? (Generated Q206)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Trees in the context of Data Structures? (Generated Q207)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Trees in the context of Data Structures? (Generated Q208)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Trees in the context of Data Structures? (Generated Q209)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Trees in the context of Data Structures? (Generated Q210)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Trees in the context of Data Structures? (Generated Q211)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Trees in the context of Data Structures? (Generated Q212)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Trees in the context of Data Structures? (Generated Q213)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Trees in the context of Data Structures? (Generated Q214)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Trees in the context of Data Structures? (Generated Q215)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Trees in the context of Data Structures? (Generated Q216)",
          "opts": [
            "The correct application or definition regarding Trees",
            "An incorrect application regarding Trees",
            "A common misconception about Trees",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Trees at Bloom level K6."
        }
      ]
    },
    "Sorting": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q217)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q218)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q219)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q220)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q221)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q222)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q223)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q224)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q225)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q226)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q227)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q228)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q229)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q230)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q231)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q232)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q233)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Sorting in the context of Data Structures? (Generated Q234)",
          "opts": [
            "The correct application or definition regarding Sorting",
            "An incorrect application regarding Sorting",
            "A common misconception about Sorting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Sorting at Bloom level K6."
        }
      ]
    },
    "Graphs": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q235)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q236)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q237)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q238)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q239)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q240)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q241)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q242)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q243)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q244)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q245)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q246)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q247)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q248)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q249)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q250)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q251)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Graphs in the context of Data Structures? (Generated Q252)",
          "opts": [
            "The correct application or definition regarding Graphs",
            "An incorrect application regarding Graphs",
            "A common misconception about Graphs",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Graphs at Bloom level K6."
        }
      ]
    },
    "Hashing": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q253)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q254)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q255)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q256)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q257)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q258)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q259)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q260)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q261)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q262)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q263)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q264)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q265)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q266)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q267)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q268)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q269)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Hashing in the context of Data Structures? (Generated Q270)",
          "opts": [
            "The correct application or definition regarding Hashing",
            "An incorrect application regarding Hashing",
            "A common misconception about Hashing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Hashing at Bloom level K6."
        }
      ]
    },
    "Heaps": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q271)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q272)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q273)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q274)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q275)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q276)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q277)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q278)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q279)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q280)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q281)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q282)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q283)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q284)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q285)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q286)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q287)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Heaps in the context of Data Structures? (Generated Q288)",
          "opts": [
            "The correct application or definition regarding Heaps",
            "An incorrect application regarding Heaps",
            "A common misconception about Heaps",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Heaps at Bloom level K6."
        }
      ]
    },
    "Searching": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Searching in the context of Data Structures? (Generated Q289)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Searching in the context of Data Structures? (Generated Q290)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Searching in the context of Data Structures? (Generated Q291)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Searching in the context of Data Structures? (Generated Q292)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Searching in the context of Data Structures? (Generated Q293)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Searching in the context of Data Structures? (Generated Q294)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Searching in the context of Data Structures? (Generated Q295)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Searching in the context of Data Structures? (Generated Q296)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Searching in the context of Data Structures? (Generated Q297)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Searching in the context of Data Structures? (Generated Q298)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Searching in the context of Data Structures? (Generated Q299)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Searching in the context of Data Structures? (Generated Q300)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Searching in the context of Data Structures? (Generated Q301)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Searching in the context of Data Structures? (Generated Q302)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Searching in the context of Data Structures? (Generated Q303)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Searching in the context of Data Structures? (Generated Q304)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Searching in the context of Data Structures? (Generated Q305)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Searching in the context of Data Structures? (Generated Q306)",
          "opts": [
            "The correct application or definition regarding Searching",
            "An incorrect application regarding Searching",
            "A common misconception about Searching",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Searching at Bloom level K6."
        }
      ]
    },
    "Dynamic Programming": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q307)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q308)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q309)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q310)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q311)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q312)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q313)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q314)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q315)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q316)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q317)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q318)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q319)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q320)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q321)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q322)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q323)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Dynamic Programming in the context of Data Structures? (Generated Q324)",
          "opts": [
            "The correct application or definition regarding Dynamic Programming",
            "An incorrect application regarding Dynamic Programming",
            "A common misconception about Dynamic Programming",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Dynamic Programming at Bloom level K6."
        }
      ]
    }
  },
  "Operating Systems": {
    "Process Management": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q325)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q326)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q327)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K1."
        },
        {
          "q": "What is a process in an operating system?",
          "opts": [
            "A program in execution with its own memory space and resources",
            "A file stored on disk",
            "A type of hardware",
            "A user interface element"
          ],
          "correct": 0,
          "explanation": "A process is a program in execution."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q328)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q329)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q330)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q331)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q332)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q333)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q334)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q335)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q336)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q337)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q338)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q339)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q340)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q341)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Process Management in the context of Operating Systems? (Generated Q342)",
          "opts": [
            "The correct application or definition regarding Process Management",
            "An incorrect application regarding Process Management",
            "A common misconception about Process Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Process Management at Bloom level K6."
        }
      ]
    },
    "Memory Management": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q343)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q344)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q345)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q346)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q347)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q348)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q349)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q350)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q351)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q352)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q353)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q354)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q355)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q356)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q357)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q358)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q359)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Memory Management in the context of Operating Systems? (Generated Q360)",
          "opts": [
            "The correct application or definition regarding Memory Management",
            "An incorrect application regarding Memory Management",
            "A common misconception about Memory Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Memory Management at Bloom level K6."
        }
      ]
    },
    "Deadlocks": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q361)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q362)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q363)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q364)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q365)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q366)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q367)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q368)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q369)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q370)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q371)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q372)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q373)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q374)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q375)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q376)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q377)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Deadlocks in the context of Operating Systems? (Generated Q378)",
          "opts": [
            "The correct application or definition regarding Deadlocks",
            "An incorrect application regarding Deadlocks",
            "A common misconception about Deadlocks",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Deadlocks at Bloom level K6."
        }
      ]
    },
    "CPU Scheduling": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q379)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q380)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q381)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q382)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q383)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q384)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q385)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q386)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q387)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q388)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q389)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q390)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q391)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q392)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q393)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q394)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q395)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of CPU Scheduling in the context of Operating Systems? (Generated Q396)",
          "opts": [
            "The correct application or definition regarding CPU Scheduling",
            "An incorrect application regarding CPU Scheduling",
            "A common misconception about CPU Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for CPU Scheduling at Bloom level K6."
        }
      ]
    },
    "File Systems": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q397)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q398)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q399)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q400)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q401)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q402)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q403)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q404)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q405)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q406)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q407)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q408)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q409)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q410)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q411)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q412)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q413)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of File Systems in the context of Operating Systems? (Generated Q414)",
          "opts": [
            "The correct application or definition regarding File Systems",
            "An incorrect application regarding File Systems",
            "A common misconception about File Systems",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for File Systems at Bloom level K6."
        }
      ]
    },
    "Disk Scheduling": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q415)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q416)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q417)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q418)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q419)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q420)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q421)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q422)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q423)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q424)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q425)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q426)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q427)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q428)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q429)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q430)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q431)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Disk Scheduling in the context of Operating Systems? (Generated Q432)",
          "opts": [
            "The correct application or definition regarding Disk Scheduling",
            "An incorrect application regarding Disk Scheduling",
            "A common misconception about Disk Scheduling",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Disk Scheduling at Bloom level K6."
        }
      ]
    },
    "Synchronization": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q433)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q434)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q435)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q436)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q437)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q438)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q439)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q440)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q441)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q442)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q443)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q444)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q445)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q446)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q447)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q448)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q449)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Synchronization in the context of Operating Systems? (Generated Q450)",
          "opts": [
            "The correct application or definition regarding Synchronization",
            "An incorrect application regarding Synchronization",
            "A common misconception about Synchronization",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Synchronization at Bloom level K6."
        }
      ]
    },
    "I/O Management": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q451)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q452)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q453)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q454)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q455)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q456)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q457)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q458)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q459)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q460)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q461)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q462)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q463)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q464)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q465)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q466)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q467)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of I/O Management in the context of Operating Systems? (Generated Q468)",
          "opts": [
            "The correct application or definition regarding I/O Management",
            "An incorrect application regarding I/O Management",
            "A common misconception about I/O Management",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for I/O Management at Bloom level K6."
        }
      ]
    }
  },
  "Computer Networks": {
    "OSI Model": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q469)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q470)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q471)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K1."
        },
        {
          "q": "How many layers does the OSI model have?",
          "opts": [
            "7",
            "5",
            "4",
            "6"
          ],
          "correct": 0,
          "explanation": "The OSI model has 7 layers."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q472)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q473)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q474)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q475)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q476)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q477)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q478)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q479)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q480)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q481)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q482)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q483)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q484)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q485)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of OSI Model in the context of Computer Networks? (Generated Q486)",
          "opts": [
            "The correct application or definition regarding OSI Model",
            "An incorrect application regarding OSI Model",
            "A common misconception about OSI Model",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for OSI Model at Bloom level K6."
        }
      ]
    },
    "IP Addressing": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q487)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q488)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q489)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q490)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q491)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q492)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q493)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q494)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q495)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q496)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q497)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q498)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q499)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q500)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q501)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q502)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q503)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of IP Addressing in the context of Computer Networks? (Generated Q504)",
          "opts": [
            "The correct application or definition regarding IP Addressing",
            "An incorrect application regarding IP Addressing",
            "A common misconception about IP Addressing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for IP Addressing at Bloom level K6."
        }
      ]
    },
    "TCP/UDP": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q505)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q506)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q507)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q508)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q509)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q510)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q511)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q512)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q513)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q514)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q515)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q516)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q517)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q518)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q519)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q520)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q521)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of TCP/UDP in the context of Computer Networks? (Generated Q522)",
          "opts": [
            "The correct application or definition regarding TCP/UDP",
            "An incorrect application regarding TCP/UDP",
            "A common misconception about TCP/UDP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for TCP/UDP at Bloom level K6."
        }
      ]
    },
    "Routing": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q523)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q524)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q525)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q526)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q527)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q528)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q529)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q530)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q531)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q532)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q533)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q534)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q535)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q536)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q537)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q538)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q539)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Routing in the context of Computer Networks? (Generated Q540)",
          "opts": [
            "The correct application or definition regarding Routing",
            "An incorrect application regarding Routing",
            "A common misconception about Routing",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Routing at Bloom level K6."
        }
      ]
    },
    "DNS": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q541)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q542)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q543)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q544)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q545)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q546)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q547)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q548)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q549)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q550)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q551)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q552)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q553)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q554)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q555)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q556)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q557)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of DNS in the context of Computer Networks? (Generated Q558)",
          "opts": [
            "The correct application or definition regarding DNS",
            "An incorrect application regarding DNS",
            "A common misconception about DNS",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for DNS at Bloom level K6."
        }
      ]
    },
    "HTTP": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q559)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q560)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q561)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q562)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q563)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q564)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q565)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q566)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q567)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q568)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q569)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q570)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q571)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q572)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q573)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q574)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q575)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of HTTP in the context of Computer Networks? (Generated Q576)",
          "opts": [
            "The correct application or definition regarding HTTP",
            "An incorrect application regarding HTTP",
            "A common misconception about HTTP",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for HTTP at Bloom level K6."
        }
      ]
    },
    "Network Security": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q577)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q578)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q579)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q580)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q581)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q582)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q583)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q584)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q585)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q586)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q587)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q588)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q589)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q590)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q591)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q592)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q593)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Network Security in the context of Computer Networks? (Generated Q594)",
          "opts": [
            "The correct application or definition regarding Network Security",
            "An incorrect application regarding Network Security",
            "A common misconception about Network Security",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Network Security at Bloom level K6."
        }
      ]
    },
    "Data Link Layer": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q595)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q596)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q597)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q598)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q599)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q600)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q601)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q602)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q603)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q604)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q605)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q606)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q607)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q608)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q609)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q610)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q611)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Data Link Layer in the context of Computer Networks? (Generated Q612)",
          "opts": [
            "The correct application or definition regarding Data Link Layer",
            "An incorrect application regarding Data Link Layer",
            "A common misconception about Data Link Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Data Link Layer at Bloom level K6."
        }
      ]
    },
    "Subnetting": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q613)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q614)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q615)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q616)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q617)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q618)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q619)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q620)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q621)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q622)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q623)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q624)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q625)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q626)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q627)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q628)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q629)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Subnetting in the context of Computer Networks? (Generated Q630)",
          "opts": [
            "The correct application or definition regarding Subnetting",
            "An incorrect application regarding Subnetting",
            "A common misconception about Subnetting",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Subnetting at Bloom level K6."
        }
      ]
    },
    "Application Layer": {
      "K1": [
        {
          "q": "Identify the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q631)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q632)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K1."
        },
        {
          "q": "Identify the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q633)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K1."
        }
      ],
      "K2": [
        {
          "q": "Explain the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q634)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q635)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K2."
        },
        {
          "q": "Explain the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q636)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K2."
        }
      ],
      "K3": [
        {
          "q": "Apply the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q637)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q638)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K3."
        },
        {
          "q": "Apply the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q639)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K3."
        }
      ],
      "K4": [
        {
          "q": "Analyze the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q640)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q641)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K4."
        },
        {
          "q": "Analyze the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q642)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K4."
        }
      ],
      "K5": [
        {
          "q": "Evaluate the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q643)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q644)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K5."
        },
        {
          "q": "Evaluate the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q645)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K5."
        }
      ],
      "K6": [
        {
          "q": "Design the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q646)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q647)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K6."
        },
        {
          "q": "Design the core principle or mechanism of Application Layer in the context of Computer Networks? (Generated Q648)",
          "opts": [
            "The correct application or definition regarding Application Layer",
            "An incorrect application regarding Application Layer",
            "A common misconception about Application Layer",
            "An unrelated concept from another topic"
          ],
          "correct": 0,
          "explanation": "This is a generated explanation for Application Layer at Bloom level K6."
        }
      ]
    }
  }
};

// -- Prompt Parsing -------------------------------------------------------------

function parsePrompt(prompt) {
  const lower = prompt.toLowerCase();

  // Detect subject
  let subject = 'DBMS';
  if (lower.includes('data structure') || lower.includes('ds ') || lower.includes('dsa')) subject = 'Data Structures';
  else if (lower.includes('operating system') || lower.includes(' os ') || lower.includes('os,')) subject = 'Operating Systems';
  else if (lower.includes('computer network') || lower.includes(' cn ') || lower.includes('networking')) subject = 'Computer Networks';
  else if (lower.includes('dbms') || lower.includes('database')) subject = 'DBMS';

  // Detect number of questions
  const numMatch = lower.match(/(\d+)\s*(question|mcq|ques|q\b)/);
  let numQuestions = numMatch ? parseInt(numMatch[1]) : 10;
  if (numQuestions > 30) numQuestions = 30;
  if (numQuestions < 1) numQuestions = 5;

  // Detect marks per question
  const marksMatch = lower.match(/(\d+)\s*marks?\s*(each|per)/);
  let marksPerQuestion = marksMatch ? parseInt(marksMatch[1]) : 4;

  // Detect Bloom's levels
  let bloomsLevels = [];
  const bloomsPatterns = [
    /k([1-6])\s*(?:to|[-–])\s*k([1-6])/i,
    /k([1-6])/gi
  ];
  
  const rangeMatch = lower.match(/k([1-6])\s*(?:to|[-–])\s*k([1-6])/i);
  if (rangeMatch) {
    const start = parseInt(rangeMatch[1]);
    const end = parseInt(rangeMatch[2]);
    for (let i = start; i <= end; i++) bloomsLevels.push(`K${i}`);
  } else {
    const singleMatches = lower.matchAll(/k([1-6])/gi);
    for (const m of singleMatches) bloomsLevels.push(`K${m[1]}`);
  }
  if (bloomsLevels.length === 0) bloomsLevels = ['K1', 'K2', 'K3'];

  // Detect specific topics
  let requestedTopics = [];
  const subjectBank = questionBank[subject] || {};
  for (const topic of Object.keys(subjectBank)) {
    if (lower.includes(topic.toLowerCase())) {
      requestedTopics.push(topic);
    }
  }
  if (requestedTopics.length === 0) {
    requestedTopics = Object.keys(subjectBank);
  }

  // Detect negative marking
  const negMatch = lower.match(/negative\s*(?:marking)?\s*(\d+)/);
  let negativeMarking = negMatch ? parseInt(negMatch[1]) : 1;

  // Detect duration
  const durMatch = lower.match(/(\d+)\s*(?:min|minute)/);
  let duration = durMatch ? parseInt(durMatch[1]) : 60;

  // Detect title
  let title = `${subject} Assessment`;
  const titleMatch = prompt.match(/(?:title|name|paper)\s*[:\-]?\s*["']?([^"'\n,]+)["']?/i);
  if (titleMatch) title = titleMatch[1].trim();

  return { subject, numQuestions, marksPerQuestion, bloomsLevels, requestedTopics, negativeMarking, duration, title };
}

// ── Question Generation ────────────────────────────────────────────────────────

function generatePaper(prompt) {
  const config = parsePrompt(prompt);
  const subjectBank = questionBank[config.subject] || questionBank['DBMS'];
  
  const questions = [];
  let coCounter = 1;

  // Gather all matching questions
  const pool = [];
  for (const topic of config.requestedTopics) {
    const topicBank = subjectBank[topic];
    if (!topicBank) continue;
    for (const level of config.bloomsLevels) {
      const levelQuestions = topicBank[level];
      if (!levelQuestions) continue;
      for (const q of levelQuestions) {
        pool.push({ ...q, topic, bloomsLevel: level });
      }
    }
  }

  // Shuffle the pool
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  // Pick questions up to the requested count
  const selected = pool.slice(0, config.numQuestions);

  // If we don't have enough, repeat from pool
  while (selected.length < config.numQuestions && pool.length > 0) {
    selected.push({ ...pool[selected.length % pool.length] });
  }

  // Format into exam question schema
  for (const q of selected) {
    const co = `CO${coCounter}`;
    coCounter = coCounter >= 4 ? 1 : coCounter + 1;

    questions.push({
      questionText: q.q,
      options: q.opts,
      correctOptionIndex: q.correct,
      co,
      poBloomsLevel: q.bloomsLevel,
      marks: config.marksPerQuestion,
      topic: q.topic,
      explanation: q.explanation
    });
  }

  return {
    title: config.title,
    description: `AI-generated ${config.subject} assessment with ${questions.length} questions covering ${config.requestedTopics.join(', ')} at Bloom's levels ${config.bloomsLevels.join(', ')}.`,
    subject: config.subject,
    duration: config.duration,
    negativeMarking: config.negativeMarking,
    questions,
    meta: {
      subject: config.subject,
      requestedTopics: config.requestedTopics,
      bloomsLevels: config.bloomsLevels,
      totalMarks: questions.length * config.marksPerQuestion,
      questionCount: questions.length
    }
  };
}

// ── Chat-style refinement ──────────────────────────────────────────────────────

function refinePaper(existingPaper, instruction) {
  const lower = instruction.toLowerCase();

  // Clone the paper
  const paper = JSON.parse(JSON.stringify(existingPaper));

  // "Make Q3 harder" — change bloom's level
  const harderMatch = lower.match(/(?:make|change)\s*(?:q|question)\s*(\d+)\s*(?:harder|difficult)/i);
  if (harderMatch) {
    const qIdx = parseInt(harderMatch[1]) - 1;
    if (paper.questions[qIdx]) {
      const currentLevel = parseInt(paper.questions[qIdx].poBloomsLevel.replace('K', ''));
      const newLevel = Math.min(currentLevel + 1, 6);
      paper.questions[qIdx].poBloomsLevel = `K${newLevel}`;
    }
    return paper;
  }

  // "Make Q2 easier"
  const easierMatch = lower.match(/(?:make|change)\s*(?:q|question)\s*(\d+)\s*(?:easier|easy|simple)/i);
  if (easierMatch) {
    const qIdx = parseInt(easierMatch[1]) - 1;
    if (paper.questions[qIdx]) {
      const currentLevel = parseInt(paper.questions[qIdx].poBloomsLevel.replace('K', ''));
      const newLevel = Math.max(currentLevel - 1, 1);
      paper.questions[qIdx].poBloomsLevel = `K${newLevel}`;
    }
    return paper;
  }

  // "Change marks to X"
  const marksMatch = lower.match(/(?:change|set|make)\s*(?:all\s*)?marks?\s*(?:to|=)\s*(\d+)/i);
  if (marksMatch) {
    const newMarks = parseInt(marksMatch[1]);
    paper.questions.forEach(q => q.marks = newMarks);
    return paper;
  }

  // "Remove Q5" or "Delete question 5"
  const removeMatch = lower.match(/(?:remove|delete)\s*(?:q|question)\s*(\d+)/i);
  if (removeMatch) {
    const qIdx = parseInt(removeMatch[1]) - 1;
    if (qIdx >= 0 && qIdx < paper.questions.length) {
      paper.questions.splice(qIdx, 1);
    }
    return paper;
  }

  // "Add 2 more questions on indexing"
  const addMatch = lower.match(/add\s*(\d+)\s*(?:more\s*)?(?:question|mcq)/i);
  if (addMatch) {
    const count = parseInt(addMatch[1]);
    const subjectBank = questionBank[paper.subject] || questionBank['DBMS'];
    const existingTexts = new Set(paper.questions.map(q => q.questionText));
    
    let added = 0;
    for (const topic of Object.keys(subjectBank)) {
      if (added >= count) break;
      for (const level of Object.keys(subjectBank[topic])) {
        if (added >= count) break;
        for (const q of subjectBank[topic][level]) {
          if (added >= count) break;
          if (!existingTexts.has(q.q)) {
            paper.questions.push({
              questionText: q.q,
              options: q.opts,
              correctOptionIndex: q.correct,
              co: `CO${(paper.questions.length % 4) + 1}`,
              poBloomsLevel: level,
              marks: paper.questions[0]?.marks || 4,
              topic,
              explanation: q.explanation
            });
            existingTexts.add(q.q);
            added++;
          }
        }
      }
    }
    return paper;
  }

  // "Change duration to 90 minutes"
  const durationMatch = lower.match(/(?:change|set)\s*(?:duration|time)\s*(?:to)?\s*(\d+)/i);
  if (durationMatch) {
    paper.duration = parseInt(durationMatch[1]);
    return paper;
  }

  return paper;
}

// ── Chat Response Generator ────────────────────────────────────────────────────

function generateChatResponse(prompt, existingPaper) {
  const lower = prompt.toLowerCase();

  if (!existingPaper) {
    // First message — generate a new paper
    const paper = generatePaper(prompt);
    return {
      message: `✅ I've generated a **${paper.meta.subject}** assessment with **${paper.meta.questionCount} questions** (${paper.meta.totalMarks} total marks).\n\n📋 **Topics covered:** ${paper.meta.requestedTopics.join(', ')}\n🎯 **Bloom's Levels:** ${paper.meta.bloomsLevels.join(', ')}\n⏱️ **Duration:** ${paper.duration} minutes\n\nYou can now review and edit each question below. To refine, try:\n• "Make Q3 harder"\n• "Remove question 5"\n• "Add 2 more questions"\n• "Change all marks to 5"`,
      paper
    };
  }

  // Refinement message
  const refined = refinePaper(existingPaper, prompt);
  const totalMarks = refined.questions.reduce((s, q) => s + q.marks, 0);

  return {
    message: `✅ Paper updated! Now has **${refined.questions.length} questions** (${totalMarks} total marks).\n\nContinue editing or click **Publish** when ready.`,
    paper: refined
  };
}

module.exports = { generatePaper, refinePaper, generateChatResponse, questionBank };
