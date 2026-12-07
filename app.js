(function applySavedTheme() {
  try {
    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  } catch (e) { }
})();

window.BOOKS = [
  { title: "Learning Web Design (6th Edition)", author: "Jennifer Niederst Robbins", category: "Web Development", year: 2018, pages: 778, chapters: 28, image: "images/book01.jpg", isbn: "978-1-10000-100-5", copies: 5, available: 3, status: "Available" },
  { title: "CSS Secrets", author: "Lea Verou", category: "Web Development", year: 2015, pages: 312, chapters: 7, image: "images/book02.jpg", isbn: "978-1-11733-137-9", copies: 5, available: 5, status: "Available" },
  { title: "Software Engineering (10th Edition)", author: "Ian Sommerville", category: "Software Engineering", year: 2015, pages: 816, chapters: 24, image: "images/book03.jpg", isbn: "978-1-13466-174-9", copies: 2, available: 2, status: "Available" },
  { title: "Head First Design Patterns (2nd Edition)", author: "Eric Freeman & Elisabeth Robson", category: "Software Engineering", year: 2020, pages: 672, chapters: 15, image: "images/book04.jpg", isbn: "978-1-15199-211-6", copies: 4, available: 2, status: "Available" },
  { title: "Introduction to the Theory of Computation (3rd Edition)", author: "Michael Sipser", category: "Computer Science", year: 2012, pages: 504, chapters: 11, image: "images/book05.jpg", isbn: "978-1-16932-248-6", copies: 4, available: 0, status: "Borrowed" },
  { title: "Computer Networks (5th Edition)", author: "Andrew S. Tanenbaum & David J. Wetherall", category: "Networking", year: 2010, pages: 960, chapters: 8, image: "images/book06.jpg", isbn: "978-1-18665-285-6", copies: 2, available: 0, status: "Borrowed" },
  { title: "Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow (3rd Edition)", author: "Aurélien Géron", category: "Artificial Intelligence", year: 2022, pages: 834, chapters: 19, image: "images/book07.jpg", isbn: "978-1-20398-322-2", copies: 1, available: 0, status: "Lost" },
  { title: "Artificial Intelligence: A Modern Approach (4th Edition)", author: "Stuart Russell & Peter Norvig", category: "Artificial Intelligence", year: 2020, pages: 1136, chapters: 28, image: "images/book08.jpg", isbn: "978-1-22131-359-9", copies: 2, available: 2, status: "Available" },
  { title: "Modern Operating Systems (5th Edition)", author: "Andrew S. Tanenbaum & Herbert Bos", category: "Operating Systems", year: 2022, pages: 1136, chapters: 13, image: "images/book09.jpg", isbn: "978-1-23864-396-2", copies: 2, available: 2, status: "Available" },
  { title: "Computer Networking: A Top-Down Approach (7th Edition)", author: "James F. Kurose & Keith W. Ross", category: "Networking", year: 2016, pages: 864, chapters: 8, image: "images/book10.jpg", isbn: "978-1-25597-433-9", copies: 5, available: 1, status: "Available" },
  { title: "Operating System Concepts (10th Edition)", author: "Abraham Silberschatz, Peter Baer Galvin & Greg Gagne", category: "Operating Systems", year: 2018, pages: 1278, chapters: 21, image: "images/book11.jpg", isbn: "978-1-27330-470-5", copies: 2, available: 0, status: "Borrowed" },
  { title: "Learning SQL (3rd Edition)", author: "Alan Beaulieu", category: "Databases", year: 2020, pages: 372, chapters: 15, image: "images/book12.jpg", isbn: "978-1-29063-507-3", copies: 2, available: 1, status: "Available" },
  { title: "Fundamentals of Database Systems (6th Edition)", author: "Ramez Elmasri & Shamkant B. Navathe", category: "Databases", year: 2010, pages: 1172, chapters: 27, image: "images/book13.jpg", isbn: "978-1-30796-544-5", copies: 3, available: 1, status: "Available" },
  { title: "JavaScript & jQuery: Interactive Front-End Web Development", author: "Jon Duckett", category: "Web Development", year: 2014, pages: 640, chapters: 13, image: "images/book14.jpg", isbn: "978-1-32529-581-4", copies: 5, available: 4, status: "Available" },
  { title: "Database System Concepts (6th Edition)", author: "Abraham Silberschatz, Henry F. Korth & S. Sudarshan", category: "Databases", year: 2010, pages: 1376, chapters: 28, image: "images/book15.jpg", isbn: "978-1-34262-618-9", copies: 5, available: 0, status: "Reserved" },
  { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", category: "Databases", year: 2017, pages: 616, chapters: 12, image: "images/book16.jpg", isbn: "978-1-35995-655-2", copies: 5, available: 1, status: "Available" },
  { title: "Learning React (2nd Edition)", author: "Alex Banks & Eve Porcello", category: "Web Development", year: 2020, pages: 310, chapters: 12, image: "images/book17.jpg", isbn: "978-1-37728-692-1", copies: 3, available: 3, status: "Available" },
  { title: "You Don't Know JavaScript (Book Series)", author: "Kyle Simpson", category: "JavaScript", year: "2014 – 2015", pages: "≈ 1,090 (6 books)", chapters: "6 books", image: "images/book18.jpg", isbn: "978-1-39461-729-6", copies: 4, available: 0, status: "Reserved" },
  { title: "You Don't Know JS Yet: Get Started (2nd Edition)", author: "Kyle Simpson", category: "JavaScript", year: 2020, pages: 143, chapters: 2, image: "images/book19.jpg", isbn: "978-1-41194-766-5", copies: 4, available: 1, status: "Available" },
  { title: "JavaScript: The Good Parts", author: "Douglas Crockford", category: "JavaScript", year: 2008, pages: 176, chapters: 10, image: "images/book20.jpg", isbn: "978-1-42927-803-4", copies: 4, available: 3, status: "Available" },
  { title: "Fluent Python (2nd Edition)", author: "Luciano Ramalho", category: "Python", year: 2022, pages: 1012, chapters: 24, image: "images/book21.jpg", isbn: "978-1-44660-840-1", copies: 2, available: 0, status: "Reserved" },
  { title: "Programming: Principles and Practice Using C++ (3rd Edition)", author: "Bjarne Stroustrup", category: "C & C++", year: 2024, pages: "≈ 1,300", chapters: "≈ 27", image: "images/book22.jpg", isbn: "978-1-46393-877-2", copies: 5, available: 1, status: "Available" },
  { title: "C++ Primer (5th Edition)", author: "Stanley B. Lippman, Josée Lajoie & Barbara E. Moo", category: "C & C++", year: 2012, pages: 976, chapters: 19, image: "images/book23.jpg", isbn: "978-1-48126-914-8", copies: 3, available: 1, status: "Available" },
  { title: "Java: The Complete Reference (13th Edition)", author: "Herbert Schildt & Danny Coward", category: "Java", year: 2024, pages: "≈ 1,300", chapters: "≈ 40", image: "images/book24.jpg", isbn: "978-1-49859-951-1", copies: 2, available: 1, status: "Available" },
  { title: "Effective Modern C++", author: "Scott Meyers", category: "C & C++", year: 2014, pages: 334, chapters: 8, image: "images/book25.jpg", isbn: "978-1-51592-988-8", copies: 2, available: 0, status: "Borrowed" },
  { title: "Head First Java (3rd Edition)", author: "Kathy Sierra, Bert Bates & Trisha Gee", category: "Java", year: 2022, pages: "≈ 750", chapters: "≈ 17", image: "images/book26.jpg", isbn: "978-1-53325-126-8", copies: 5, available: 0, status: "Borrowed" },
  { title: "Effective Java (2nd Edition)", author: "Joshua Bloch", category: "Java", year: 2008, pages: 346, chapters: 11, image: "images/book27.jpg", isbn: "978-1-55058-163-8", copies: 2, available: 0, status: "Lost" },
  { title: "Clean Code (2nd Edition)", author: "Robert C. Martin", category: "Software Engineering", year: 2025, pages: 672, chapters: 37, image: "images/book28.jpg", isbn: "978-1-56791-200-5", copies: 3, available: 3, status: "Available" },
  { title: "The C Programming Language (2nd Edition)", author: "Brian W. Kernighan & Dennis M. Ritchie", category: "C & C++", year: 1988, pages: 272, chapters: 8, image: "images/book29.jpg", isbn: "978-1-58524-237-5", copies: 3, available: 2, status: "Available" },
  { title: "Data Structures & Algorithms in Java (2nd Edition)", author: "Robert Lafore", category: "Algorithms & Data Structures", year: 2002, pages: 800, chapters: 15, image: "images/book30.jpg", isbn: "978-1-60257-274-4", copies: 3, available: 3, status: "Available" },
  { title: "Grokking Algorithms", author: "Aditya Y. Bhargava", category: "Algorithms & Data Structures", year: 2016, pages: 256, chapters: 10, image: "images/book31.jpg", isbn: "978-1-61990-311-1", copies: 3, available: 0, status: "Reserved" },
  { title: "C Primer Plus (4th Edition)", author: "Stephen Prata", category: "C & C++", year: 2001, pages: "≈ 900", chapters: "≈ 17", image: "images/book32.jpg", isbn: "978-1-63723-348-1", copies: 5, available: 4, status: "Available" },
  { title: "Effective C++ (3rd Edition)", author: "Scott Meyers", category: "C & C++", year: 2005, pages: 320, chapters: 9, image: "images/book33.jpg", isbn: "978-1-65456-385-1", copies: 2, available: 2, status: "Available" },
  { title: "CSS: The Definitive Guide (5th Edition)", author: "Eric A. Meyer & Estelle Weyl", category: "Web Development", year: 2023, pages: "≈ 1,100", chapters: "≈ 25", image: "images/book34.jpg", isbn: "978-1-67189-422-8", copies: 5, available: 2, status: "Available" },
  { title: "HTML & CSS: Design and Build Websites", author: "Jon Duckett", category: "Web Development", year: 2011, pages: 490, chapters: 18, image: "images/book35.jpg", isbn: "978-1-68922-459-8", copies: 2, available: 2, status: "Available" },
  { title: "Core Java, Volume I: Fundamentals (14th Edition)", author: "Cay S. Horstmann", category: "Java", year: 2025, pages: "≈ 1,000", chapters: 13, image: "images/book36.jpg", isbn: "978-1-70655-496-7", copies: 4, available: 1, status: "Available" },
  { title: "Automate the Boring Stuff with Python (2nd Edition)", author: "Al Sweigart", category: "Python", year: 2019, pages: 592, chapters: 18, image: "images/book37.jpg", isbn: "978-1-72388-533-4", copies: 1, available: 0, status: "Lost" },
  { title: "Python Crash Course (3rd Edition)", author: "Eric Matthes", category: "Python", year: 2023, pages: 552, chapters: 20, image: "images/book38.jpg", isbn: "978-1-74121-570-0", copies: 3, available: 2, status: "Available" },
  { title: "Learning Python (6th Edition)", author: "Mark Lutz", category: "Python", year: 2025, pages: 1169, chapters: "≈ 41", image: "images/book39.jpg", isbn: "978-1-75854-607-1", copies: 2, available: 0, status: "Reserved" },
  { title: "Eloquent JavaScript (4th Edition)", author: "Marijn Haverbeke", category: "JavaScript", year: 2024, pages: "≈ 450", chapters: 21, image: "images/book40.jpg", isbn: "978-1-77587-644-1", copies: 2, available: 0, status: "Borrowed" },
  { title: "Algorithms (4th Edition)", author: "Robert Sedgewick & Kevin Wayne", category: "Algorithms & Data Structures", year: 2011, pages: 976, chapters: 6, image: "images/book41.jpg", isbn: "978-1-79320-681-7", copies: 3, available: 1, status: "Available" },
  { title: "Code Complete: A Practical Handbook of Software Construction (1st Edition)", author: "Steve McConnell", category: "Software Engineering", year: 1993, pages: 857, chapters: "≈ 35", image: "images/book42.jpg", isbn: "978-1-81053-718-4", copies: 5, available: 0, status: "Reserved" },
  { title: "The Mythical Man-Month (Anniversary Edition)", author: "Frederick P. Brooks, Jr.", category: "Software Engineering", year: 1995, pages: 322, chapters: 19, image: "images/book43.jpg", isbn: "978-1-82786-755-7", copies: 4, available: 1, status: "Available" },
  { title: "Structure and Interpretation of Computer Programs (2nd Edition)", author: "Harold Abelson, Gerald Jay Sussman & Julie Sussman", category: "Computer Science", year: 1996, pages: 657, chapters: 5, image: "images/book44.jpg", isbn: "978-1-84519-792-6", copies: 4, available: 3, status: "Available" },
  { title: "The Pragmatic Programmer (20th Anniversary Edition)", author: "David Thomas & Andrew Hunt", category: "Software Engineering", year: 2019, pages: 352, chapters: 9, image: "images/book45.jpg", isbn: "978-1-86252-829-1", copies: 5, available: 0, status: "Borrowed" },
  { title: "Design Patterns: Elements of Reusable Object-Oriented Software", author: "Erich Gamma, Richard Helm, Ralph Johnson & John Vlissides", category: "Software Engineering", year: 1994, pages: 395, chapters: 5, image: "images/book46.jpg", isbn: "978-1-87985-866-4", copies: 2, available: 0, status: "Borrowed" },
  { title: "Refactoring: Improving the Design of Existing Code (1st Edition)", author: "Martin Fowler", category: "Software Engineering", year: 1999, pages: 431, chapters: "≈ 15", image: "images/book47.jpg", isbn: "978-1-89718-903-0", copies: 1, available: 0, status: "Lost" },
  { title: "Introduction to Algorithms (3rd Edition)", author: "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest & Clifford Stein", category: "Algorithms & Data Structures", year: 2009, pages: 1312, chapters: 35, image: "images/book48.jpg", isbn: "978-1-91451-940-6", copies: 2, available: 1, status: "Available" },
  { title: "The Clean Coder", author: "Robert C. Martin", category: "Software Engineering", year: 2011, pages: 256, chapters: 14, image: "images/book49.jpg", isbn: "978-1-93184-977-7", copies: 3, available: 0, status: "Borrowed" },
  { title: "Clean Architecture", author: "Robert C. Martin", category: "Software Engineering", year: 2017, pages: 432, chapters: 34, image: "images/book50.jpg", isbn: "978-1-94917-115-0", copies: 2, available: 2, status: "Available" }
];

window.books = [
  {
    id: "1",
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Software Engineering",
    isbn: "9780132350884",
    publisher: "Prentice Hall",
    year: 2008,
    pages: 464,
    availability: "Available",
    description: "A practical guide to writing clean, readable, maintainable, and well-structured code."
  },
  {
    id: "2",
    title: "The Clean Coder",
    author: "Robert C. Martin",
    category: "Software Engineering",
    isbn: "9780137081073",
    publisher: "Prentice Hall",
    year: 2011,
    pages: 256,
    availability: "Borrowed",
    description: "Explains the professional habits, discipline, and responsibilities needed to become a professional software developer."
  },
  {
    id: "3",
    title: "Clean Architecture",
    author: "Robert C. Martin",
    category: "Software Architecture",
    isbn: "9780134494166",
    publisher: "Prentice Hall",
    year: 2017,
    pages: 432,
    availability: "Available",
    description: "Explores software architecture principles and techniques for building flexible and maintainable systems."
  },
  {
    id: "4",
    title: "Refactoring",
    author: "Martin Fowler",
    category: "Software Engineering",
    isbn: "9780134757599",
    publisher: "Addison-Wesley Professional",
    year: 2018,
    pages: 448,
    availability: "Available",
    description: "Introduces techniques for improving existing code while preserving its external behavior."
  },
  {
    id: "5",
    title: "Design Patterns",
    author: "Erich Gamma et al.",
    category: "Software Design",
    isbn: "9780201633610",
    publisher: "Addison-Wesley Professional",
    year: 1994,
    pages: 395,
    availability: "Borrowed",
    description: "Presents reusable object-oriented design solutions to common software development problems."
  },
  {
    id: "6",
    title: "Head First Design Patterns",
    author: "Eric Freeman et al.",
    category: "Software Design",
    isbn: "9780596007126",
    publisher: "O'Reilly Media",
    year: 2004,
    pages: 694,
    availability: "Available",
    description: "Teaches important software design patterns through visual explanations and practical examples."
  },
  {
    id: "7",
    title: "The Pragmatic Programmer",
    author: "David Thomas, Andrew Hunt",
    category: "Software Engineering",
    isbn: "9780135957059",
    publisher: "Addison-Wesley Professional",
    year: 2019,
    pages: 352,
    availability: "Available",
    description: "Provides practical advice and techniques for becoming a more effective and professional programmer."
  },
  {
    id: "8",
    title: "Code Complete",
    author: "Steve McConnell",
    category: "Software Engineering",
    isbn: "9780735619678",
    publisher: "Microsoft Press",
    year: 2004,
    pages: 960,
    availability: "Borrowed",
    description: "A comprehensive guide to software construction, coding practices, debugging, and code quality."
  },
  {
    id: "9",
    title: "The Mythical Man-Month",
    author: "Frederick P. Brooks Jr.",
    category: "Software Management",
    isbn: "9780201835953",
    publisher: "Addison-Wesley",
    year: 1995,
    pages: 322,
    availability: "Available",
    description: "Discusses software project management and the challenges of organizing large development teams."
  },
  {
    id: "10",
    title: "Structure and Interpretation of Computer Programs",
    author: "Harold Abelson, Gerald Jay Sussman",
    category: "Computer Science",
    isbn: "9780262510875",
    publisher: "MIT Press",
    year: 1996,
    pages: 657,
    availability: "Available",
    description: "Introduces fundamental computer science concepts through programming languages and computational processes."
  },

  {
    id: "11",
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen et al.",
    category: "Algorithms",
    isbn: "9780262046305",
    publisher: "MIT Press",
    year: 2022,
    pages: 1312,
    availability: "Borrowed",
    description: "A comprehensive textbook covering algorithm design, analysis, data structures, and computational techniques."
  },
  {
    id: "12",
    title: "Algorithms",
    author: "Robert Sedgewick, Kevin Wayne",
    category: "Algorithms",
    isbn: "9780321573513",
    publisher: "Addison-Wesley Professional",
    year: 2011,
    pages: 976,
    availability: "Available",
    description: "Explains essential algorithms and data structures with practical implementations and performance analysis."
  },
  {
    id: "13",
    title: "Grokking Algorithms",
    author: "Aditya Bhargava",
    category: "Algorithms",
    isbn: "9781617292231",
    publisher: "Manning Publications",
    year: 2016,
    pages: 256,
    availability: "Available",
    description: "An illustrated beginner-friendly introduction to searching, sorting, recursion, and other algorithms."
  },
  {
    id: "14",
    title: "Data Structures and Algorithms in Java",
    author: "Robert Lafore",
    category: "Data Structures",
    isbn: "9780672324536",
    publisher: "Sams Publishing",
    year: 2002,
    pages: 800,
    availability: "Borrowed",
    description: "Explains fundamental data structures and algorithms using Java programming examples."
  },
  {
    id: "15",
    title: "The C Programming Language",
    author: "Brian W. Kernighan, Dennis M. Ritchie",
    category: "C Programming",
    isbn: "9780131103627",
    publisher: "Prentice Hall",
    year: 1988,
    pages: 272,
    availability: "Available",
    description: "The classic reference introducing the C programming language, its syntax, functions, and programming techniques."
  },
  {
    id: "16",
    title: "C Primer Plus",
    author: "Stephen Prata",
    category: "C Programming",
    isbn: "9780321928429",
    publisher: "Addison-Wesley",
    year: 2013,
    pages: 1080,
    availability: "Available",
    description: "A detailed introduction to C programming covering fundamentals, functions, pointers, and advanced concepts."
  },
  {
    id: "17",
    title: "Effective C++",
    author: "Scott Meyers",
    category: "C++ Programming",
    isbn: "9780321334879",
    publisher: "Addison-Wesley Professional",
    year: 2005,
    pages: 320,
    availability: "Borrowed",
    description: "Provides practical guidelines for writing safer, more efficient, and better-designed C++ programs."
  },
  {
    id: "18",
    title: "C++ Primer",
    author: "Stanley B. Lippman et al.",
    category: "C++ Programming",
    isbn: "9780321714114",
    publisher: "Addison-Wesley Professional",
    year: 2012,
    pages: 976,
    availability: "Available",
    description: "A comprehensive introduction to C++ programming, including language fundamentals and object-oriented programming."
  },
  {
    id: "19",
    title: "Programming: Principles and Practice Using C++",
    author: "Bjarne Stroustrup",
    category: "C++ Programming",
    isbn: "9780321992789",
    publisher: "Addison-Wesley",
    year: 2014,
    pages: 1312,
    availability: "Available",
    description: "Teaches programming principles and problem-solving techniques using the C++ language."
  },
  {
    id: "20",
    title: "Effective Modern C++",
    author: "Scott Meyers",
    category: "C++ Programming",
    isbn: "9781491903995",
    publisher: "O'Reilly Media",
    year: 2014,
    pages: 334,
    availability: "Borrowed",
    description: "Explains modern C++ features and techniques for writing efficient and maintainable code."
  },

  {
    id: "21",
    title: "Java: The Complete Reference",
    author: "Herbert Schildt",
    category: "Java Programming",
    isbn: "9781265058432",
    publisher: "McGraw Hill",
    year: 2024,
    pages: 1248,
    availability: "Available",
    description: "A detailed reference covering Java language fundamentals, object-oriented programming, APIs, and advanced features."
  },
  {
    id: "22",
    title: "Effective Java",
    author: "Joshua Bloch",
    category: "Java Programming",
    isbn: "9780134685991",
    publisher: "Addison-Wesley Professional",
    year: 2018,
    pages: 416,
    availability: "Available",
    description: "Presents best practices and practical techniques for writing robust and efficient Java applications."
  },
  {
    id: "23",
    title: "Head First Java",
    author: "Kathy Sierra, Bert Bates",
    category: "Java Programming",
    isbn: "9780596009205",
    publisher: "O'Reilly Media",
    year: 2005,
    pages: 688,
    availability: "Borrowed",
    description: "Introduces Java programming and object-oriented concepts through visual explanations and exercises."
  },
  {
    id: "24",
    title: "Core Java Volume I",
    author: "Cay S. Horstmann",
    category: "Java Programming",
    isbn: "9780134177304",
    publisher: "Pearson",
    year: 2016,
    pages: 928,
    availability: "Available",
    description: "Covers the foundations of Java, including classes, objects, collections, interfaces, and programming techniques."
  },
  {
    id: "25",
    title: "Python Crash Course",
    author: "Eric Matthes",
    category: "Python Programming",
    isbn: "9781593279288",
    publisher: "No Starch Press",
    year: 2023,
    pages: 552,
    availability: "Available",
    description: "A hands-on introduction to Python programming through practical examples and programming projects."
  },
  {
    id: "26",
    title: "Automate the Boring Stuff with Python",
    author: "Al Sweigart",
    category: "Python Programming",
    isbn: "9781593279929",
    publisher: "No Starch Press",
    year: 2019,
    pages: 592,
    availability: "Borrowed",
    description: "Shows how to use Python to automate repetitive tasks involving files, spreadsheets, websites, and more."
  },
  {
    id: "27",
    title: "Fluent Python",
    author: "Luciano Ramalho",
    category: "Python Programming",
    isbn: "9781492056355",
    publisher: "O'Reilly Media",
    year: 2022,
    pages: 1012,
    availability: "Available",
    description: "Explores advanced Python features and techniques for writing expressive and efficient Python code."
  },
  {
    id: "28",
    title: "Learning Python",
    author: "Mark Lutz",
    category: "Python Programming",
    isbn: "9781449355739",
    publisher: "O'Reilly Media",
    year: 2013,
    pages: 1600,
    availability: "Available",
    description: "A comprehensive guide to Python programming, covering language basics and advanced programming concepts."
  },
  {
    id: "29",
    title: "Eloquent JavaScript",
    author: "Marijn Haverbeke",
    category: "JavaScript",
    isbn: "9781593279509",
    publisher: "No Starch Press",
    year: 2018,
    pages: 472,
    availability: "Borrowed",
    description: "Introduces JavaScript programming, problem-solving, browser interaction, and modern web development."
  },
  {
    id: "30",
    title: "You Don't Know JS Yet",
    author: "Kyle Simpson",
    category: "JavaScript",
    isbn: "9781098113102",
    publisher: "O'Reilly Media",
    year: 2020,
    pages: 143,
    availability: "Available",
    description: "Explores the deeper mechanisms of JavaScript, including scope, closures, and the language's core behavior."
  },

  {
    id: "31",
    title: "JavaScript: The Good Parts",
    author: "Douglas Crockford",
    category: "JavaScript",
    isbn: "9780596517748",
    publisher: "O'Reilly Media",
    year: 2008,
    pages: 176,
    availability: "Available",
    description: "Highlights useful JavaScript language features and techniques for writing cleaner and more reliable code."
  },
  {
    id: "32",
    title: "You Don't Know JS",
    author: "Kyle Simpson",
    category: "JavaScript",
    isbn: "9781491904244",
    publisher: "O'Reilly Media",
    year: 2015,
    pages: 88,
    availability: "Borrowed",
    description: "A series exploring important JavaScript concepts such as scope, closures, types, and asynchronous programming."
  },
  {
    id: "33",
    title: "HTML and CSS: Design and Build Websites",
    author: "Jon Duckett",
    category: "Web Development",
    isbn: "9781118008188",
    publisher: "Wiley",
    year: 2011,
    pages: 512,
    availability: "Available",
    description: "Introduces HTML and CSS through visual examples for building and styling modern websites."
  },
  {
    id: "34",
    title: "Learning Web Design",
    author: "Jennifer Niederst Robbins",
    category: "Web Development",
    isbn: "9781491960202",
    publisher: "O'Reilly Media",
    year: 2018,
    pages: 808,
    availability: "Available",
    description: "A beginner-friendly guide to HTML, CSS, responsive design, and the fundamentals of web development."
  },
  {
    id: "35",
    title: "CSS Secrets",
    author: "Lea Verou",
    category: "Web Development",
    isbn: "9781449372637",
    publisher: "O'Reilly Media",
    year: 2015,
    pages: 392,
    availability: "Borrowed",
    description: "Presents creative CSS techniques and practical solutions for building attractive web interfaces."
  },
  {
    id: "36",
    title: "JavaScript and JQuery",
    author: "Jon Duckett",
    category: "Web Development",
    isbn: "9781118531648",
    publisher: "Wiley",
    year: 2014,
    pages: 640,
    availability: "Available",
    description: "Explains JavaScript and jQuery through practical examples for creating interactive websites."
  },
  {
    id: "37",
    title: "PHP and MySQL Web Development",
    author: "Luke Welling, Laura Thomson",
    category: "Web Development",
    isbn: "9780321833891",
    publisher: "Addison-Wesley",
    year: 2016,
    pages: 688,
    availability: "Available",
    description: "Teaches server-side web development using PHP and MySQL databases."
  },
  {
    id: "38",
    title: "Learning PHP, MySQL & JavaScript",
    author: "Robin Nixon",
    category: "Web Development",
    isbn: "9781491978917",
    publisher: "O'Reilly Media",
    year: 2018,
    pages: 832,
    availability: "Borrowed",
    description: "Combines PHP, MySQL, JavaScript, HTML, and CSS to explain full-stack web application development."
  },
  {
    id: "39",
    title: "SQL in 10 Minutes, Sams Teach Yourself",
    author: "Ben Forta",
    category: "Database",
    isbn: "9780672336072",
    publisher: "Sams Publishing",
    year: 2012,
    pages: 288,
    availability: "Available",
    description: "A concise practical introduction to SQL queries, filtering, sorting, joins, and database operations."
  },
  {
    id: "40",
    title: "Learning SQL",
    author: "Alan Beaulieu",
    category: "Database",
    isbn: "9781492057611",
    publisher: "O'Reilly Media",
    year: 2020,
    pages: 380,
    availability: "Available",
    description: "Explains SQL fundamentals and database querying through practical examples and exercises."
  },

  {
    id: "41",
    title: "Database System Concepts",
    author: "Abraham Silberschatz et al.",
    category: "Database",
    isbn: "9780073523323",
    publisher: "McGraw Hill",
    year: 2010,
    pages: 1376,
    availability: "Borrowed",
    description: "A comprehensive textbook covering database architecture, relational models, SQL, transactions, and database design."
  },
  {
    id: "42",
    title: "Fundamentals of Database Systems",
    author: "Ramez Elmasri, Shamkant B. Navathe",
    category: "Database",
    isbn: "9780133970777",
    publisher: "Pearson",
    year: 2016,
    pages: 1272,
    availability: "Available",
    description: "Introduces database concepts, relational models, SQL, database design, and database management systems."
  },
  {
    id: "43",
    title: "Computer Networking: A Top-Down Approach",
    author: "James Kurose, Keith Ross",
    category: "Networking",
    isbn: "9780136681557",
    publisher: "Pearson",
    year: 2021,
    pages: 864,
    availability: "Available",
    description: "Explains computer networking through an application-first approach, covering protocols and network architecture."
  },
  {
    id: "44",
    title: "Operating System Concepts",
    author: "Abraham Silberschatz et al.",
    category: "Operating Systems",
    isbn: "9781119800361",
    publisher: "Wiley",
    year: 2021,
    pages: 976,
    availability: "Borrowed",
    description: "Covers operating system principles, processes, memory management, file systems, and security."
  },
  {
    id: "45",
    title: "Modern Operating Systems",
    author: "Andrew S. Tanenbaum, Herbert Bos",
    category: "Operating Systems",
    isbn: "9780133591620",
    publisher: "Pearson",
    year: 2014,
    pages: 1136,
    availability: "Available",
    description: "Explores modern operating system design, process management, memory, storage, and distributed systems."
  },
  {
    id: "46",
    title: "The Linux Command Line",
    author: "William Shotts",
    category: "Linux",
    isbn: "9781593279523",
    publisher: "No Starch Press",
    year: 2019,
    pages: 504,
    availability: "Available",
    description: "Introduces the Linux command line, shell commands, file management, scripting, and system administration."
  },
  {
    id: "47",
    title: "Grokking Simplicity",
    author: "Eric Normand",
    category: "Functional Programming",
    isbn: "9781617296208",
    publisher: "Manning Publications",
    year: 2021,
    pages: 400,
    availability: "Borrowed",
    description: "Introduces functional programming principles and techniques for simplifying software systems."
  },
  {
    id: "48",
    title: "Think Python",
    author: "Allen B. Downey",
    category: "Python Programming",
    isbn: "9781491939369",
    publisher: "O'Reilly Media",
    year: 2015,
    pages: 292,
    availability: "Available",
    description: "Teaches computer science fundamentals and programming problem-solving through Python."
  },
  {
    id: "49",
    title: "Programming in Lua",
    author: "Roberto Ierusalimschy",
    category: "Lua Programming",
    isbn: "9788590379867",
    publisher: "Lua.org",
    year: 2016,
    pages: 368,
    availability: "Available",
    description: "A guide to the Lua programming language, covering its syntax, tables, functions, and advanced features."
  },
  {
    id: "50",
    title: "The Art of Computer Programming, Volume 1",
    author: "Donald E. Knuth",
    category: "Computer Science",
    isbn: "9780201896831",
    publisher: "Addison-Wesley",
    year: 1997,
    pages: 672,
    availability: "Borrowed",
    description: "A foundational computer science reference covering fundamental algorithms, mathematical concepts, and programming techniques."
  }
];

if (document.getElementById("loginForm") && document.getElementById("signupForm")) {
  (function () {
document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  if (!loginForm || !signupForm) return;

  const tabLogin = document.getElementById("tabLogin");
  const tabSignup = document.getElementById("tabSignup");

  function showTab(name) {
    const isLogin = name === "login";
    loginForm.hidden = !isLogin;
    signupForm.hidden = isLogin;
    tabLogin.classList.toggle("active", isLogin);
    tabSignup.classList.toggle("active", !isLogin);
    tabLogin.setAttribute("aria-selected", isLogin ? "true" : "false");
    tabSignup.setAttribute("aria-selected", isLogin ? "false" : "true");
  }
  tabLogin.addEventListener("click", function () { showTab("login"); });
  tabSignup.addEventListener("click", function () { showTab("signup"); });
  document.querySelectorAll("[data-goto]").forEach(function (b) {
    b.addEventListener("click", function () { showTab(b.dataset.goto); });
  });
  if (location.hash === "#signup") showTab("signup");

  const interestChips = document.getElementById("interestChips");
  const categories = typeof BOOKS !== "undefined"
    ? Array.from(new Set(BOOKS.map(function (b) { return b.category; }))).sort()
    : [];
  categories.forEach(function (name) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = name;
    const text = document.createElement("span");
    text.textContent = name;
    label.appendChild(input);
    label.appendChild(text);
    interestChips.appendChild(label);
  });

  function readUsers() {
    try { return JSON.parse(localStorage.getItem("libraryUsers") || "[]"); } catch (e) { return []; }
  }
  function writeUsers(users) { localStorage.setItem("libraryUsers", JSON.stringify(users)); }

  async function hashPassword(text) {
    if (window.crypto && crypto.subtle) {
      const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      return Array.from(new Uint8Array(bytes)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    }
    return text;
  }

  function setError(input, message) {
    const box = input.closest(".field");
    box.querySelector(".error").textContent = message || "";
    input.classList.toggle("invalid", !!message);
  }
  function clearErrors(form) {
    form.querySelectorAll(".field").forEach(function (f) {
      f.querySelector(".error").textContent = "";
      f.querySelectorAll(".invalid").forEach(function (i) { i.classList.remove("invalid"); });
    });
  }
  [loginForm, signupForm].forEach(function (form) {
    form.addEventListener("input", function (event) {
      const field = event.target.closest(".field");
      if (!field) return;
      field.querySelector(".error").textContent = "";
      event.target.classList.remove("invalid");
    });
  });

  function digitsOnly(value) { return value.replace(/\D/g, ""); }
  function normalizeDigits(value) {
    return value.replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); });
  }

  const photoInput = document.getElementById("photoInput");
  const photoPreview = document.getElementById("photoPreview");
  let photoData = "";

  photoInput.addEventListener("change", function () {
    const file = photoInput.files[0];
    const errorBox = photoInput.closest(".field").querySelector(".error");
    errorBox.textContent = "";
    photoData = "";
    photoPreview.style.backgroundImage = "";
    photoPreview.classList.remove("has-photo");
    if (!file) return;

    if (!file.type.startsWith("image/")) { errorBox.textContent = "Please choose an image file."; return; }
    if (file.size > 8 * 1024 * 1024) { errorBox.textContent = "Image is too large (max 8 MB)."; return; }

    const reader = new FileReader();
    reader.onload = function () {
      const img = new Image();
      img.onload = function () {
        const size = 240;
        const canvas = document.createElement("canvas");
        canvas.width = size; canvas.height = size;
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2, sy = (img.height - side) / 2;
        canvas.getContext("2d").drawImage(img, sx, sy, side, side, 0, 0, size, size);
        photoData = canvas.toDataURL("image/jpeg", 0.85);
        photoPreview.style.backgroundImage = "url(" + photoData + ")";
        photoPreview.classList.add("has-photo");
      };
      img.onerror = function () { errorBox.textContent = "Could not read this image."; };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  signupForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    clearErrors(signupForm);
    const msg = document.getElementById("signupMsg");
    msg.textContent = ""; msg.className = "form-msg";

    const name = document.getElementById("suName");
    const age = document.getElementById("suAge");
    const phone = document.getElementById("suPhone");
    const email = document.getElementById("suEmail");
    const memberType = document.getElementById("suType");
    const address = document.getElementById("suAddress");
    const nid = document.getElementById("suNid");
    const pass = document.getElementById("suPass");

    const phoneValue = digitsOnly(normalizeDigits(phone.value));
    const nidValue = digitsOnly(normalizeDigits(nid.value));
    const ageValue = parseInt(normalizeDigits(age.value), 10);
    let ok = true;

    if (name.value.trim().length < 3) { setError(name, "Enter your full name."); ok = false; }
    if (!(ageValue >= 5 && ageValue <= 120)) { setError(age, "Enter a valid age (5–120)."); ok = false; }
    const emailValue = email.value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) { setError(email, "Enter a valid email address."); ok = false; }
    if (!/^01[0125]\d{8}$/.test(phoneValue)) { setError(phone, "Enter an Egyptian mobile number (11 digits)."); ok = false; }
    if (address.value.trim().length < 5) { setError(address, "Enter your address."); ok = false; }
    if (!/^\d{14}$/.test(nidValue)) { setError(nid, "National ID must be exactly 14 digits."); ok = false; }
    if (pass.value.length < 6) { setError(pass, "Password must be at least 6 characters."); ok = false; }

    const interests = Array.from(interestChips.querySelectorAll("input:checked")).map(function (i) { return i.value; });
    if (interests.length === 0) {
      interestChips.closest(".field").querySelector(".error").textContent = "Pick at least one interest.";
      ok = false;
    }
    if (!ok) return;

    const users = readUsers();
    const user = {
      name: name.value.trim(),
      age: ageValue,
      email: emailValue,
      memberType: memberType ? memberType.value : "Student",
      phone: phoneValue,
      address: address.value.trim(),
      nationalId: nidValue,
      interests: interests,
      photo: photoData,
      passwordHash: LibraryStore.hash(pass.value)
    };

    try {
      const result = LibraryStore.registerMember(user);
      if (!result.ok) {
        msg.textContent = result.message;
        msg.classList.add("bad");
        return;
      }
      users.push(user);
      writeUsers(users);
    } catch (e) {
      msg.textContent = "Could not save the account (browser storage is full or blocked).";
      msg.classList.add("bad");
      return;
    }

    msg.textContent = "Account created! You can log in once a librarian approves it.";
    msg.classList.add("ok");
    signupForm.reset();
    photoData = "";
    photoPreview.style.backgroundImage = "";
    photoPreview.classList.remove("has-photo");
    document.getElementById("loginId").value = emailValue;
    setTimeout(function () { showTab("login"); document.getElementById("loginPass").focus(); }, 900);
  });

  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    clearErrors(loginForm);
    const msg = document.getElementById("loginMsg");
    msg.textContent = ""; msg.className = "form-msg";

    const idInput = document.getElementById("loginId");
    const passInput = document.getElementById("loginPass");
    const rawLoginValue = idInput.value.trim().toLowerCase();
    const id = digitsOnly(normalizeDigits(idInput.value));
    let ok = true;

    if (!rawLoginValue) { setError(idInput, "Enter your email, phone number or National ID."); ok = false; }
    if (!passInput.value) { setError(passInput, "Enter your password."); ok = false; }
    if (!ok) return;

    const account = LibraryStore.verifyLogin(rawLoginValue, passInput.value, id);
    if (!account) {
      msg.textContent = "Wrong email / username or password.";
      msg.classList.add("bad");
      return;
    }

    if (account.kind === "admin" || account.kind === "librarian") {
      if (account.record.status === "Inactive") {
        msg.textContent = "This staff account is inactive. Contact the administrator.";
        msg.classList.add("bad");
        return;
      }
      const isAdmin = account.kind === "admin";
      localStorage.setItem("libraryCurrentUser", JSON.stringify({
        name: account.record.name, username: account.record.username || account.record.email,
        email: account.record.email, role: isAdmin ? "Administrator" : "Librarian"
      }));
      msg.textContent = "Welcome, " + account.record.name + "!";
      msg.classList.add("ok");
      setTimeout(function () { location.href = isAdmin ? "admin.html" : "librarian.html"; }, 500);
      return;
    }

    const member = account.record;
    if (member.status !== "Approved") {
      const reasons = {
        Pending: "Your registration is waiting for librarian approval.",
        Rejected: "Your registration was not approved. Please contact the library.",
        Inactive: "Your account is inactive. Please contact the library."
      };
      msg.textContent = reasons[member.status] || reasons.Pending;
      msg.classList.add("bad");
      return;
    }
    localStorage.setItem("libraryCurrentUser", JSON.stringify({
      name: member.name, username: member.username, email: member.email, memberId: member.id,
      role: "member", photo: member.photo || ""
    }));
    msg.textContent = "Welcome back, " + member.name + "!";
    msg.classList.add("ok");
    var requestedPage = new URLSearchParams(location.search).get("next");
    var requestedFile = requestedPage ? requestedPage.split(/[?#]/)[0] : "";
    var allowedNext = ["member-dashboard.html", "home.html", "catalog.html", "book_details.html", "borrowing-history.html"];
    setTimeout(function () { location.href = allowedNext.indexOf(requestedFile) >= 0 ? requestedPage : "home.html"; }, 500);
  });

  /* ---------- Forgot password (FR-02): email -> reset code from the Notification Service -> new password ---------- */
  const forgotForm = document.getElementById("forgotForm");
  const resetForm = document.getElementById("resetForm");
  if (forgotForm && resetForm) {
    const forgotMsg = document.getElementById("forgotMsg");
    const resetMsg = document.getElementById("resetMsg");
    const resetInbox = document.getElementById("resetInbox");
    let resetEmail = "";
    function showPanel(name) {
      loginForm.hidden = name !== "login";
      signupForm.hidden = true;
      forgotForm.hidden = name !== "forgot";
      resetForm.hidden = name !== "reset";
      document.querySelector(".tabs") && (document.querySelector(".tabs").hidden = name !== "login");
    }
    const forgotLink = document.getElementById("forgotLink");
    if (forgotLink) forgotLink.addEventListener("click", function () { showPanel("forgot"); });
    document.querySelectorAll("[data-back-login]").forEach(function (b) {
      b.addEventListener("click", function () { showPanel("login"); showTab("login"); });
    });
    forgotForm.addEventListener("submit", function (event) {
      event.preventDefault();
      forgotMsg.className = "form-msg";
      const value = document.getElementById("forgotEmail").value.trim().toLowerCase();
      const code = LibraryStore.requestReset(value);
      if (!code) {
        forgotMsg.textContent = "No account is registered with this email.";
        forgotMsg.classList.add("bad");
        return;
      }
      resetEmail = value;
      resetInbox.textContent = "Demo email to " + value + ": your reset code is " + code + " (valid for 15 minutes).";
      showPanel("reset");
    });
    resetForm.addEventListener("submit", function (event) {
      event.preventDefault();
      resetMsg.className = "form-msg";
      const code = document.getElementById("resetCode").value;
      const p1 = document.getElementById("resetPass").value;
      const p2 = document.getElementById("resetPass2").value;
      if (p1 !== p2) { resetMsg.textContent = "The two passwords do not match."; resetMsg.classList.add("bad"); return; }
      const result = LibraryStore.resetPassword(resetEmail, code, p1);
      if (!result.ok) { resetMsg.textContent = result.message; resetMsg.classList.add("bad"); return; }
      resetForm.reset();
      showPanel("login");
      showTab("login");
      document.getElementById("loginId").value = resetEmail;
      const loginMsg = document.getElementById("loginMsg");
      loginMsg.textContent = "Password changed. You can log in now.";
      loginMsg.className = "form-msg ok";
    });
  }
});
  })();
}

if (document.getElementById("book-title") && document.getElementById("menuBtn")) {
  (function () {
document.getElementById("menuBtn").onclick = function () {

    var sidebar = document.getElementById("sidebar");

    if (window.innerWidth <= 768) {

        sidebar.classList.toggle("show");

    } else {

        sidebar.classList.toggle("hide");

    }

};

const bookTitle = document.getElementById("book-title");
const bookAuthor = document.getElementById("book-author");
const bookCategory = document.getElementById("book-category");
const bookISBN = document.getElementById("book-isbn");
const bookPublisher = document.getElementById("book-publisher");
const bookYear = document.getElementById("book-year");
const bookPages = document.getElementById("book-pages");
const bookDescription = document.getElementById("book-description");
const bookStatus = document.getElementById("book-status");
const bookCover = document.getElementById("book-cover");
const borrowBtn = document.getElementById("borrow-btn");
const searchInput = document.getElementById("book-search");

const urlParams = new URLSearchParams(window.location.search);
const bookId = urlParams.get("id") || "1";

let borrowingRecords = JSON.parse(
    localStorage.getItem("borrowingRecords") || "[]"
);

// Keep the detail page on the same copy inventory used to build the catalog.
if (window.LibraryStore) LibraryStore.applyToCatalog();

const catalogIndex = Number(bookId) - 1;
const catalogBook = Number.isInteger(catalogIndex) && catalogIndex >= 0
    ? (window.BOOKS || [])[catalogIndex]
    : null;

function normalizeBookTitle(title) {
    return String(title || "")
        .toLowerCase()
        .replace(/\band\b/g, " ")
        .replace(/\b\d+(?:st|nd|rd|th) edition\b/g, "")
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
}

const normalizedCatalogTitle = normalizeBookTitle(catalogBook && catalogBook.title);
const detailedBook = (window.books || []).find(function (candidate) {
    const normalizedTitle = normalizeBookTitle(candidate.title);
    return normalizedTitle === normalizedCatalogTitle ||
        normalizedTitle.startsWith(normalizedCatalogTitle) ||
        normalizedCatalogTitle.startsWith(normalizedTitle);
});

// Catalog links use their array position as the ID. Resolve the richer detail
// record by title so the text and cover always describe the same catalog entry.
let selectedBook = catalogBook
    ? Object.assign({}, detailedBook || {}, catalogBook, {
        id: detailedBook ? detailedBook.id : bookId,
        availability: catalogBook.status
    })
    : books.find(book => book.id === bookId);

function displayBook(book) {

    if (!book) {
        bookTitle.textContent = "Book Not Found";
        return;
    }

    bookTitle.textContent = book.title;
    bookAuthor.textContent = book.author;
    bookCategory.textContent = book.category;

    bookISBN.textContent = book.isbn || "Not available";
    bookPublisher.textContent = book.publisher || "Not available";
    bookYear.textContent = book.year || "Not available";
    bookPages.textContent = book.pages || "Not available";
    bookDescription.textContent = book.description ||
        "A reference on " + book.title + " by " + book.author + ", with information related to " + book.category + ".";

    const coverPath = catalogBook && catalogBook.image
        ? new URL(catalogBook.image, window.location.href).href
        : new URL("images/cover-placeholder.svg", window.location.href).href;

    bookCover.onerror = function () {
        this.onerror = null;
        this.src = new URL("images/cover-placeholder.svg", window.location.href).href;
    };
    bookCover.src = coverPath;
    bookCover.alt = `Cover of ${catalogBook ? catalogBook.title : book.title}`;

    updateBookStatus();

}

function updateBookStatus() {

    if (catalogBook && window.LibraryStore) {
        selectedBook.availability = LibraryStore.stats(catalogBook.isbn).status;
    }

    bookStatus.textContent = selectedBook.availability;

    bookStatus.className = "";

    if (selectedBook.availability === "Available") {
        bookStatus.classList.add("available");
        borrowBtn.disabled = false;
        borrowBtn.textContent = "Request to borrow";
    } else if (selectedBook.availability === "Lost") {
        bookStatus.classList.add("borrowed");
        borrowBtn.disabled = true;
        borrowBtn.textContent = "Unavailable";
    } else {
        bookStatus.classList.add("borrowed");
        borrowBtn.disabled = false;
        borrowBtn.textContent = "Reserve this book";
    }

}

borrowBtn.addEventListener("click", function () {

    var activeUser = null;
    try { activeUser = JSON.parse(localStorage.getItem("libraryCurrentUser") || "null"); } catch (e) {}
    if (!activeUser || String(activeUser.role).toLowerCase() !== "member") {
        if (activeUser && (activeUser.role === "Administrator" || activeUser.role === "Librarian")) {
            alert("Only members can request or reserve books.");
            return;
        }
        location.href = "login.html?next=" + encodeURIComponent(location.pathname.split("/").pop() + location.search);
        return;
    }
    if (!catalogBook || !window.LibraryStore) return;

    if (selectedBook.availability === "Available") {
        /* A member only sends a request; the librarian issues the copy (FR-07, FR-08). */
        var requested = LibraryStore.requestBorrow(Number(activeUser.memberId), catalogBook.isbn);
        alert(requested.message);
        return;
    }

    window.reserveLibraryBook(catalogBook.isbn, selectedBook.title, activeUser.name);
    updateBookStatus();
});

const searchResults = document.getElementById("search-results");

if (searchInput && searchResults) {

    searchInput.addEventListener("input", function () {

        const searchValue = searchInput.value.toLowerCase().trim();

        searchResults.innerHTML = "";

        if (searchValue === "") return;

        const matchedBooks = (window.BOOKS || []).filter(book =>
            book.title.toLowerCase().startsWith(searchValue)
        );

        if (matchedBooks.length === 0) {
            searchResults.innerHTML = "<p>No books found</p>";
            return;
        }

        matchedBooks.forEach(book => {
            const result = document.createElement("div");

            result.className = "search-result";
            result.textContent = book.title;

            result.addEventListener("click", function () {
                window.location.href = `book_details.html?id=${(window.BOOKS || []).indexOf(book) + 1}`;
            });

            searchResults.appendChild(result);
        });
    });
}

displayBook(selectedBook);
  })();
}

if (document.querySelector(".history-table tbody")) {
  (function () {
let borrowingHistoryUser = null;
try { borrowingHistoryUser = JSON.parse(localStorage.getItem("libraryCurrentUser") || "null"); } catch (e) {}
let borrowingRecords = [];
if (window.LibraryStore) {
    const historyState = LibraryStore.load();
    borrowingRecords = historyState.loans.map(function (loan) {
        const copy = historyState.copies.find(function (item) { return item.id === loan.copyId; });
        const historyBook = copy && historyState.books.find(function (item) { return item.isbn === copy.isbn; });
        const member = historyState.members.find(function (item) { return item.id === loan.memberId; });
        if (!historyBook) return null;
        const catalogIndex = (window.BOOKS || []).findIndex(function (item) { return item.isbn === historyBook.isbn; });
        const historyBookForDisplay = Object.assign({}, historyBook, { id: String(catalogIndex + 1) });
        return {
            bookId: String(catalogIndex + 1),
            borrowDate: loan.issueDate,
            dueDate: loan.dueDate,
            returnDate: loan.returnDate,
            lost: !!loan.lost,
            memberId: loan.memberId,
            memberName: member ? member.name : "Unknown member",
            historyBook: historyBookForDisplay
        };
    }).filter(function (record) {
        return record && borrowingHistoryUser && (
            ["administrator", "librarian"].includes(String(borrowingHistoryUser.role).toLowerCase()) ||
            (String(borrowingHistoryUser.role).toLowerCase() === "member" && record.memberId === Number(borrowingHistoryUser.memberId))
        );
    });
}

const historyTable = document.querySelector(".history-table tbody");
const historySearch = document.getElementById("history-search");
const statusFilter = document.getElementById("status-filter");

function formatDate(date) {
    if (!date) {
        return "--";
    }

    return new Date(date + "T00:00:00").toLocaleDateString("en-GB");
}

function getBookStatus(record) {

    if (record.lost) {
        return "Lost";
    }

    if (record.returnDate) {
        return "Returned";
    }

    const now = new Date();
    const today = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");

    if (record.dueDate < today) {
        return "Overdue";
    }

    return "Borrowed";
}

function calculateFine(record) {

    const endDate = record.returnDate
        ? new Date(record.returnDate + "T00:00:00")
        : new Date();

    const dueDate = new Date(record.dueDate + "T00:00:00");

    const lateDays = Math.max(
        0,
        Math.floor((endDate - dueDate) / (1000 * 60 * 60 * 24))
    );

    return lateDays * (window.LibraryStore ? window.LibraryStore.finePerDay : 5);
}

function displayHistory(records) {

    historyTable.innerHTML = "";

    if (records.length === 0) {
        historyTable.innerHTML = `
            <tr>
                <td colspan="9" style="text-align:center; padding:25px;">
                    No borrowing records found.
                </td>
            </tr>
        `;
        return;
    }

    records.forEach(function(record) {

        const book = record.historyBook || books.find(function(item) {
            return item.id === record.bookId;
        });

        if (!book) {
            return;
        }

        const status = getBookStatus(record);

        const row = document.createElement("tr");
        const fineAmount = calculateFine(record);
        const memberCell = document.createElement("td"); memberCell.textContent = record.memberName || "—";
        const titleCell = document.createElement("td"); titleCell.textContent = book.title;
        const authorCell = document.createElement("td"); authorCell.textContent = book.author;
        const borrowCell = document.createElement("td"); borrowCell.textContent = formatDate(record.borrowDate);
        const dueCell = document.createElement("td"); dueCell.textContent = formatDate(record.dueDate);
        const returnedCell = document.createElement("td"); returnedCell.textContent = formatDate(record.returnDate);
        const fineCell = document.createElement("td"); fineCell.textContent = fineAmount + " EGP";
        const statusCell = document.createElement("td");
        const statusBadge = document.createElement("span"); statusBadge.className = "history-status " + status.toLowerCase(); statusBadge.textContent = status;
        statusCell.appendChild(statusBadge);
        const actionCell = document.createElement("td");
        const detailsLink = document.createElement("a"); detailsLink.href = "book_details.html?id=" + book.id; detailsLink.className = "view-details"; detailsLink.textContent = "View Details";
        actionCell.appendChild(detailsLink);
        row.append(memberCell, titleCell, authorCell, borrowCell, dueCell, returnedCell, fineCell, statusCell, actionCell);

        historyTable.appendChild(row);
    });
}

function updateSummary() {

    let borrowed = 0;
    let returned = 0;
    let overdue = 0;

    borrowingRecords.forEach(function(record) {

        const status = getBookStatus(record);

        if (status === "Borrowed") {
            borrowed++;
        } else if (status === "Returned") {
            returned++;
        } else if (status === "Overdue") {
            overdue++;
        }
    });

    const summaryNumbers =
        document.querySelectorAll(".summary-card h2");

    summaryNumbers[0].textContent = borrowed + overdue;
    summaryNumbers[1].textContent = returned;
    summaryNumbers[2].textContent = overdue;
}

function filterHistory() {

    const searchValue =
        historySearch.value.toLowerCase().trim();

    const selectedStatus = statusFilter.value;

    const filteredRecords = borrowingRecords.filter(function(record) {

        const book = record.historyBook || books.find(function(item) {
            return item.id === record.bookId;
        });

        if (!book) {
            return false;
        }

        const matchesSearch =
            book.title.toLowerCase().includes(searchValue) ||
            book.author.toLowerCase().includes(searchValue);

        const matchesStatus =
            selectedStatus === "all" ||
            getBookStatus(record) === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    displayHistory(filteredRecords);
}

historySearch.addEventListener("input", filterHistory);

statusFilter.addEventListener("change", filterHistory);

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", function() {

    if (window.matchMedia("(max-width: 768px)").matches) {

        sidebar.classList.remove("hide");
        sidebar.classList.toggle("show");

    } else {

        sidebar.classList.toggle("hide");

    }

});

displayHistory(borrowingRecords);
updateSummary();

const headerSearch = document.getElementById("book-search");
const searchResults = document.getElementById("search-results");

if (headerSearch && searchResults) {

    headerSearch.addEventListener("input", function() {

        const value = headerSearch.value.toLowerCase().trim();

        searchResults.innerHTML = "";

        if (value === "") return;

        const matchedBooks = books.filter(function(book) {
            return book.title.toLowerCase().startsWith(value);
        });

        if (matchedBooks.length === 0) {
            searchResults.innerHTML = "<p>No books found</p>";
            return;
        }

        matchedBooks.forEach(function(book) {

            const result = document.createElement("div");

            result.className = "search-result";
            result.textContent = book.title;

            result.addEventListener("click", function() {
                window.location.href =
                    "book_details.html?id=" + (BOOKS.indexOf(book) + 1);
            });

            searchResults.appendChild(result);

        });

    });

}
  })();
}

if (document.getElementById("themeToggle") || document.getElementById("bookGrid")) {
  (function () {
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;

  function showIcon() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    toggle.textContent = dark ? "☀️" : "🌙";
    toggle.setAttribute("aria-pressed", dark ? "true" : "false");
  }
  showIcon();

  toggle.addEventListener("click", function () {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (dark) document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", "dark");
    try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch (e) { }
    showIcon();
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.getElementById("menuBtn");
  const sidebar = document.getElementById("sidebar");

  if (!menuBtn || !sidebar) return;
  if (document.querySelector(".member-box, .return-record, #book-title, .history-table")) return;

  if (window.innerWidth <= 760) {
    sidebar.style.display = "none";
  }

  menuBtn.onclick = function () {
    if (sidebar.style.display == "none") {
      sidebar.style.display = "block";
    } else {
      sidebar.style.display = "none";
    }
  };

  function closeOnSmallScreen() {
    if (window.innerWidth <= 760) sidebar.style.display = "none";
  }
  const closeBtn = document.getElementById("sidebarClose");
  if (closeBtn) closeBtn.addEventListener("click", closeOnSmallScreen);
  document.addEventListener("click", function (event) {
    if (!sidebar.contains(event.target) && !menuBtn.contains(event.target)) closeOnSmallScreen();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeOnSmallScreen();
  });
  sidebar.querySelectorAll(".side-menu a").forEach(function (a) { a.addEventListener("click", closeOnSmallScreen); });
});

document.addEventListener("DOMContentLoaded", function () {
  const grid = document.getElementById("bookGrid");
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");
  const resultsCount = document.getElementById("resultsCount");
  const emptyMessage = document.getElementById("emptyMessage");
  const chipsBox = document.getElementById("categoryChips");
  const statusBox = document.getElementById("statusChips");

  if (!grid || !searchForm || !searchInput || typeof BOOKS === "undefined") return;

  LibraryStore.applyToCatalog();

  function copiesText(book) {
    return book.available + " of " + book.copies + " cop" + (book.copies === 1 ? "y" : "ies") + " available";
  }

  BOOKS.forEach(function (book, index) {
    const card = document.createElement("article");
    card.className = "book-card";
    card.dataset.search = (book.title + " " + book.author + " " + book.category + " " + book.isbn + " " + book.isbn.replace(/-/g, "")).toLowerCase();
    card.dataset.category = book.category;
    card.dataset.status = book.status;
    card.style.animationDelay = Math.min(index, 12) * 0.04 + "s";

    card.innerHTML =
      '<div class="cover"><img src="' + book.image + '" alt="Cover of ' + book.title + '" loading="lazy"></div>' +
      '<div class="book-info">' +
        "<h2></h2><p></p>" +
        '<span class="category"></span>' +
        '<div class="stock"><span class="status-badge"></span><span class="copies"></span></div>' +
        '<button type="button" class="show-btn" data-index="' + index + '">Show</button>' +
      "</div>";

    card.querySelector("h2").textContent = book.title;
    card.querySelector("p").textContent = book.author;
    card.querySelector(".category").textContent = book.category;
    const badge = card.querySelector(".status-badge");
    badge.textContent = book.status;
    badge.classList.add("status-" + book.status.toLowerCase());
    card.querySelector(".copies").textContent = copiesText(book);
    grid.appendChild(card);
  });

  const bookCards = grid.querySelectorAll(".book-card");
  const totalCount = document.getElementById("totalCount");
  if (totalCount) totalCount.textContent = BOOKS.length + " books in the collection";

  let activeCategory = "All";

  const counts = {};
  BOOKS.forEach(function (b) { counts[b.category] = (counts[b.category] || 0) + 1; });
  const categoryNames = Object.keys(counts).sort();

  function addChip(name, count, box) {
    box = box || chipsBox;
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip" + (name === "All" ? " active" : "");
    chip.dataset.category = name;
    chip.setAttribute("aria-pressed", name === "All" ? "true" : "false");
    chip.innerHTML = '<span class="name"></span><span class="count"></span>';
    chip.querySelector(".name").textContent = name;
    chip.querySelector(".count").textContent = count;
    box.appendChild(chip);
  }

  function wireChips(box, onPick) {
    box.addEventListener("click", function (event) {
      const chip = event.target.closest(".chip");
      if (!chip) return;
      onPick(chip.dataset.category);
      box.querySelectorAll(".chip").forEach(function (c) {
        const on = c === chip;
        c.classList.toggle("active", on);
        c.setAttribute("aria-pressed", on ? "true" : "false");
      });
      searchBooks();
    });
  }

  if (chipsBox) {
    addChip("All", BOOKS.length);
    categoryNames.forEach(function (name) { addChip(name, counts[name]); });

    wireChips(chipsBox, function (name) { activeCategory = name; });
  }

  let activeStatus = "All";
  if (statusBox) {
    const statusCounts = {};
    BOOKS.forEach(function (b) { statusCounts[b.status] = (statusCounts[b.status] || 0) + 1; });
    addChip("All", BOOKS.length, statusBox);
    ["Available", "Borrowed", "Reserved", "Lost"].forEach(function (name) {
      addChip(name, statusCounts[name] || 0, statusBox);
    });
    wireChips(statusBox, function (name) { activeStatus = name; });
  }

  function searchBooks() {
    const words = searchInput.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visibleBooks = 0;

    bookCards.forEach(function (card) {
      const bookDetails = card.dataset.search;
      const matchesText = words.every(function (w) {
        const noDashes = w.replace(/-/g, "");
        return bookDetails.includes(w) || (/^[\d-]+$/.test(w) && noDashes !== "" && bookDetails.includes(noDashes));
      });
      const matchesCategory = activeCategory === "All" || card.dataset.category === activeCategory;
      const matchesStatus = activeStatus === "All" || card.dataset.status === activeStatus;
      const matches = matchesText && matchesCategory && matchesStatus;

      card.style.display = matches ? "flex" : "none";
      if (matches) visibleBooks++;
    });

    resultsCount.textContent = "Showing " + visibleBooks + " book(s)";
    emptyMessage.style.display = visibleBooks === 0 ? "block" : "none";
  }

  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    searchBooks();
  });

  searchInput.addEventListener("input", searchBooks);

  const modal = document.getElementById("bookModal");

  function openDetails(book) {
    document.getElementById("modalCover").src = book.image;
    document.getElementById("modalCover").alt = "Cover of " + book.title;
    document.getElementById("modalTitle").textContent = book.title;
    document.getElementById("mdAuthor").textContent = book.author;
    document.getElementById("mdPages").textContent = book.pages;
    document.getElementById("mdChapters").textContent = book.chapters;
    document.getElementById("mdYear").textContent = book.year;
    document.getElementById("mdCategory").textContent = book.category;
    document.getElementById("mdIsbn").textContent = book.isbn;
    const mdStatus = document.getElementById("mdStatus");
    mdStatus.textContent = book.status;
    mdStatus.className = "status-badge status-" + book.status.toLowerCase();
    document.getElementById("mdCopies").textContent = copiesText(book);
    modal.hidden = false;
  }

  function closeDetails() { modal.hidden = true; }

  grid.addEventListener("click", function (event) {
    const card = event.target.closest(".book-card");
    if (!card) return;
    const index = Array.prototype.indexOf.call(bookCards, card);
    const book = BOOKS[index];
    if (book) window.location.href = "book_details.html?id=" + encodeURIComponent(BOOKS.indexOf(book) + 1);
  });

  bookCards.forEach(function (card) {
    card.style.cursor = "pointer";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "link");
    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        const index = Array.prototype.indexOf.call(bookCards, card);
        if (BOOKS[index]) window.location.href = "book_details.html?id=" + encodeURIComponent(index + 1);
      }
    });
  });

  document.getElementById("modalClose").addEventListener("click", closeDetails);
  modal.addEventListener("click", function (event) {
    if (event.target === modal) closeDetails();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeDetails();
  });
});
  })();
}

document.addEventListener("DOMContentLoaded", function () {
  var user = null;
  try { user = JSON.parse(localStorage.getItem("libraryCurrentUser") || "null"); } catch (e) {}

  document.querySelectorAll(".header .profile:not([data-static]) p").forEach(function (p) {
    p.textContent = user && user.name ? user.name : "Guest";
  });

  var loginLink = document.querySelector(".header .login-link");
  if (loginLink && user) {
    loginLink.textContent = "Log out";
    loginLink.addEventListener("click", function (event) {
      event.preventDefault();
      localStorage.removeItem("libraryCurrentUser");
      location.href = "home.html";
    });
  }
});

/* Header book search for all other pages */
document.addEventListener("DOMContentLoaded", function () {
  // book_details and borrowing-history already have their own search handler
  if (document.getElementById("book-cover") || document.querySelector(".history-table tbody")) return;
  var input = document.getElementById("book-search");
  var results = document.getElementById("search-results");
  if (!input || !results) return;

  input.addEventListener("input", function () {
    var value = input.value.toLowerCase().trim();
    results.innerHTML = "";
    if (value === "") return;

    var matched = (window.BOOKS || []).filter(function (book) {
      return book.title.toLowerCase().startsWith(value);
    });

    if (matched.length === 0) {
      results.innerHTML = "<p>No books found</p>";
      return;
    }

    matched.forEach(function (book) {
      var item = document.createElement("div");
      item.className = "search-result";
      item.textContent = book.title;
      item.addEventListener("click", function () {
        window.location.href = "book_details.html?id=" + (BOOKS.indexOf(book) + 1);
      });
      results.appendChild(item);
    });
  });
});


/* Member notification centre: reminders and overdue alerts are generated from local demo data. */
document.addEventListener("DOMContentLoaded", function () {
  var host = document.getElementById("memberNotificationList");
  if (!host || !window.LibraryStore) return;
  var state = LibraryStore.load();
  var signedInUser = null;
  try { signedInUser = JSON.parse(localStorage.getItem("libraryCurrentUser") || "null"); } catch (e) {}
  var selectedId = signedInUser && String(signedInUser.role).toLowerCase() === "member"
    ? Number(signedInUser.memberId)
    : 1;
  var today = LibraryStore.todayISO();
  var notices = [];
  state.loans.filter(function (l) { return l.memberId === selectedId && !l.returnDate; }).forEach(function (l) {
    var left = LibraryStore.daysBetween(today, l.dueDate);
    var copy = state.copies.find(function (c) { return c.id === l.copyId; });
    var book = copy && state.books.find(function (b) { return b.isbn === copy.isbn; });
    if (left < 0) notices.push({ type: "Overdue", text: (book ? book.title : "A borrowed book") + " is overdue by " + Math.abs(left) + " day(s)." });
    else if (left <= 2) notices.push({ type: "Due soon", text: (book ? book.title : "A borrowed book") + " is due in " + left + " day(s)." });
  });
  var reservations = [];
  try { reservations = JSON.parse(localStorage.getItem("libraryReservations") || "[]"); } catch (e) {}
  var selectedMember = state.members.find(function (m) { return m.id === selectedId; });
  reservations.filter(function (r) { return r.memberId === selectedId && r.status === "Reserved"; }).forEach(function (r) {
    notices.push({ type: "Reservation", text: r.title + " is now available for you. Ask a librarian to issue it." });
  });
  host.innerHTML = notices.length ? notices.map(function (n) { return '<div class="member-notice"><strong>' + n.type + '</strong><span>' + n.text + '</span></div>'; }).join("") : "<p>No new notifications.</p>";
});


window.getActiveLibraryMemberName = function () {
  var user = null;
  try {
    user = JSON.parse(localStorage.getItem("libraryCurrentUser") || "null");
  } catch (e) {}

  if (user && String(user.role).toLowerCase() === "member" && user.name) return user.name;

  if (user && user.name) return user.name;

  return "Guest";
};

window.addLibraryNotification = function (memberName, title, text) {
  if (!memberName) return;

  var notifications = [];
  try {
    notifications = JSON.parse(localStorage.getItem("libraryNotifications") || "[]");
    if (!Array.isArray(notifications)) notifications = [];
  } catch (e) {
    notifications = [];
  }

  notifications.unshift({
    memberName: memberName,
    title: title,
    text: text,
    time: new Date().toLocaleString()
  });

  try {
    localStorage.setItem("libraryNotifications", JSON.stringify(notifications.slice(0, 100)));
  } catch (e) {}
};

/* Clickable notification centre for every page header. */
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".notification").forEach(function (button) {
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", function (event) {
      event.preventDefault();
      var existing = document.getElementById("globalNotificationPanel");
      if (existing) { existing.remove(); button.setAttribute("aria-expanded", "false"); return; }
      var panel = document.createElement("section");
      panel.id = "globalNotificationPanel";
      panel.className = "global-notification-panel";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-label", "Notifications");
      var memberName = window.getActiveLibraryMemberName();
      var activeUser = null;
      try { activeUser = JSON.parse(localStorage.getItem("libraryCurrentUser") || "null"); } catch (e) {}
      var filterForMember = !!(activeUser && activeUser.role === "member");
      var notices = [];
      try {
        var saved = JSON.parse(localStorage.getItem("libraryNotifications") || "[]");
        if (Array.isArray(saved)) {
          notices = saved.filter(function (notice) {
            return !filterForMember || notice.memberName === memberName;
          }).slice(0, 8);
        }
      } catch (e) {}

      if (window.LibraryStore) {
        var state = LibraryStore.load();
        var member = state.members.find(function (item) {
          return item.name === memberName;
        });
        var todayISO = LibraryStore.todayISO();

        if (member && filterForMember) {
          state.loans.filter(function (loan) {
            return loan.memberId === member.id && !loan.returnDate && loan.dueDate < todayISO;
          }).forEach(function (loan) {
            var copy = state.copies.find(function (item) { return item.id === loan.copyId; });
            var book = copy && state.books.find(function (item) { return item.isbn === copy.isbn; });
            var lateDays = LibraryStore.daysBetween(loan.dueDate, todayISO);
            notices.unshift({
              title: "Overdue book",
              text: (book ? book.title : "A borrowed book") + " is overdue by " + lateDays + " day(s).",
              time: "Due: " + loan.dueDate
            });
          });
        }
      }

      panel.innerHTML = '<div class="global-notification-head"><strong>Notifications</strong><button type="button" class="notification-close" aria-label="Close notifications">×</button></div><div class="global-notification-list"></div><button type="button" class="notification-clear">Clear saved notifications</button>';
      var list = panel.querySelector(".global-notification-list");
      notices.forEach(function (n) {
        var item = document.createElement("article"); item.className = "global-notification-item";
        var title = document.createElement("strong"); title.textContent = n.title || n.type || "Library notification";
        var text = document.createElement("p"); text.textContent = n.text || n.message || "You have a library update.";
        var time = document.createElement("small"); time.textContent = n.time || n.date || "";
        item.append(title, text, time); list.appendChild(item);
      });
      if (!notices.length) list.textContent = "No new notifications.";
      button.parentElement.style.position = "relative";
      button.parentElement.appendChild(panel);
      button.setAttribute("aria-expanded", "true");
      panel.querySelector(".notification-close").addEventListener("click", function () { panel.remove(); button.setAttribute("aria-expanded", "false"); });
      panel.querySelector(".notification-clear").addEventListener("click", function () {
        var saved = [];
        try { saved = JSON.parse(localStorage.getItem("libraryNotifications") || "[]"); } catch (e) {}
        if (!Array.isArray(saved)) saved = [];
        localStorage.setItem("libraryNotifications", JSON.stringify(saved.filter(function (notice) {
          return filterForMember && notice.memberName !== memberName;
        })));
        panel.remove();
        button.setAttribute("aria-expanded", "false");
      });
      document.addEventListener("click", function closeOutside(e) {
        if (!panel.contains(e.target) && e.target !== button) { panel.remove(); button.setAttribute("aria-expanded", "false"); document.removeEventListener("click", closeOutside); }
      });
    });
  });
});

/* Reserve a book that is currently on loan; the member is notified when it is returned (FR-13). */
window.reserveLibraryBook = function (isbn, title, memberName) {
  if (!window.LibraryStore) return false;
  var user = null;
  try { user = JSON.parse(localStorage.getItem("libraryCurrentUser") || "null"); } catch (e) {}
  if (!user || String(user.role).toLowerCase() !== "member" || !user.memberId) {
    location.href = "login.html?next=" + encodeURIComponent(location.pathname.split("/").pop() + location.search);
    return false;
  }
  var result = LibraryStore.reserve(Number(user.memberId), isbn);
  alert(result.message);
  return result.ok;
};

/* Role based navigation and page access for this front-end demo. */
document.addEventListener("DOMContentLoaded", function () {
  var user = null;
  try { user = JSON.parse(localStorage.getItem("libraryCurrentUser") || "null"); } catch (e) {}
  var role = user && user.role ? String(user.role).toLowerCase() : "guest";
  var page = location.pathname.split("/").pop().toLowerCase() || "home.html";
  if (role === "member" && window.LibraryStore) {
    var sessionState = LibraryStore.load();
    var sessionMember = sessionState.members.find(function (item) { return item.id === Number(user.memberId); });
    if (!sessionMember || sessionMember.status !== "Approved") {
      localStorage.removeItem("libraryCurrentUser");
      location.replace("login.html");
      return;
    }
  }
  var sharedPages = ["home.html", "catalog.html", "book_details.html", "borrowing-history.html"];
  var memberPages = ["member-dashboard.html"];
  var librarianPages = ["librarian.html", "return.html"];
  var rolePage = role === "administrator" ? "admin.html" : (role === "librarian" ? "librarian.html" : "");
  var permitted = sharedPages.indexOf(page) >= 0 || (role === "member" && memberPages.indexOf(page) >= 0) ||
    page === rolePage || (role === "librarian" && librarianPages.indexOf(page) >= 0);
  if (role === "guest" && (memberPages.indexOf(page) >= 0 || page === "borrowing-history.html" || page === "return.html")) {
    var next = page + location.search + location.hash;
    location.replace("login.html?next=" + encodeURIComponent(next));
    return;
  }
  if (!permitted && page !== "login.html") {
    location.replace(role === "member" ? "member-dashboard.html" : "home.html");
    return;
  }
  document.querySelectorAll(".side-menu a[href]").forEach(function (link) {
    var href = link.getAttribute("href");
    if (!href || href.charAt(0) === "#") return;
    var target = href.split("/").pop().toLowerCase();
    var allow = sharedPages.indexOf(target) >= 0 || ((role === "member" || role === "guest") && memberPages.indexOf(target) >= 0) ||
      target === rolePage || (role === "librarian" && librarianPages.indexOf(target) >= 0);
    link.hidden = !allow;
  });

});
