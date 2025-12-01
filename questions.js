// questions.js
// Global QUESTIONS object — now 10 questions per category

const QUESTIONS = {

  tech: [
    { question: "What does CPU stand for?", options: ["Central Processing Unit","Computer Personal Unit","Central Program Unit","Control Processing Unit"], answer: 0, explanation: "CPU = Central Processing Unit." },
    { question: "Which is non-volatile memory?", options: ["RAM","ROM","Cache","Register"], answer: 1, explanation: "ROM is non-volatile." },
    { question: "What does HTTP stand for?", options: ["HyperText Transfer Protocol","Hyperlink Text Transfer Protocol","HyperTransfer Text Protocol","High Transfer Text Protocol"], answer: 0, explanation: "HTTP means HyperText Transfer Protocol." },
    { question: "Which of these is a version control system?", options: ["Git","Docker","Jenkins","Webpack"], answer: 0, explanation: "Git is a VCS." },
    { question: "What does SSD stand for?", options: ["Solid State Drive","Secure Storage Device","Standard Storage Disk","System State Drive"], answer: 0, explanation: "SSD = Solid State Drive." },
    { question: "Which protocol secures HTTP traffic?", options: ["HTTPS","FTP","SSH","SMTP"], answer: 0, explanation: "HTTPS uses TLS/SSL." },
    { question: "Common port for HTTPS?", options: ["80","443","21","22"], answer: 1, explanation: "HTTPS = 443." },
    { question: "DNS is used for?", options: ["Mapping domains to IPs","Hosting websites","Encrypting traffic","User authentication"], answer: 0, explanation: "DNS resolves domain names." },
    { question: "Which company created Android?", options: ["Apple","Microsoft","Google","Samsung"], answer: 2, explanation: "Google acquired Android Inc." },
    { question: "What is BIOS?", options: ["Basic Input Output System","Binary Operation System","Base Internal Output Setup","Basic Internet Operating Software"], answer: 0, explanation: "BIOS boots the computer." }
  ],

  cse: [
    { question: "Which DS uses FIFO?", options:["Stack","Queue","Tree","Graph"], answer:1, explanation:"Queue follows FIFO." },
    { question: "Average time of Quick Sort?", options:["O(n²)","O(n log n)","O(log n)","O(n)"], answer:1, explanation:"Quick sort avg O(n log n)." },
    { question: "Which is non-linear DS?", options:["Array","Stack","Queue","Tree"], answer:3, explanation:"Tree is non-linear." },
    { question: "Which finds shortest path?", options:["Dijkstra","Prim","Kruskal","Floyd"], answer:0, explanation:"Dijkstra algorithm." },
    { question: "Primary function of OS?", options:["Manage hardware","Compile code","Manage DB","Debug apps"], answer:0, explanation:"OS manages resources." },
    { question: "Non-comparison sort?", options:["Merge","Quick","Counting","Heap"], answer:2, explanation:"Counting is non-comparison." },
    { question: "Example of Balanced BST?", options:["AVL","Binary Tree","BST","Heap"], answer:0, explanation:"AVL maintains height." },
    { question: "Full form of DBMS?", options:["Data Base Management System","Data Binary Main Storage","Disk Based Memory Storage","Digital Base Management System"], answer:0, explanation:"DBMS manages databases." },
    { question: "Which layer is TCP in OSI?", options:["Network","Transport","Session","Data Link"], answer:1, explanation:"TCP works in transport layer." },
    { question: "Which is NOT an OOP principle?", options:["Encapsulation","Polymorphism","Recursion","Abstraction"], answer:2, explanation:"Recursion is not OOP principle." }
  ],

  programming: [
    { question: "Equality operator in C++?", options:["=","==","===","!="], answer:1, explanation:"== compares values." },
    { question: "Which loop runs at least once?", options:["for","while","do-while","foreach"], answer:2, explanation:"do-while runs first then checks." },
    { question: "Keyword for constant?", options:["final","const","let","static"], answer:1, explanation:"const is used." },
    { question: "Single-line comment?", options:["/* */","//","#","<!-- -->"], answer:1, explanation:"// is single-line comment." },
    { question: "Memory allocation in C++?", options:["malloc","alloc","new","calloc"], answer:2, explanation:"new is C++ keyword." },
    { question: "Which is NOT a loop?", options:["for","while","repeat","do-while"], answer:2, explanation:"repeat is not in C++." },
    { question: "Which header defines cout?", options:["<stdio.h>","<iostream>","<fstream>","<stdlib.h>"], answer:1, explanation:"cout is in iostream." },
    { question: "OOP stands for?", options:["Object Oriented Programming","Open Object Protocol","Object Oriented Process","Optimal Operation Process"], answer:0, explanation:"OOP = Object Oriented Programming." },
    { question: "Which is a valid data type?", options:["real","num","float","decimal"], answer:2, explanation:"float is valid type." },
    { question: "Which symbol denotes pointer?", options:["&","@","*","%"], answer:2, explanation:"* denotes pointers." }
  ],

  gk: [
    { question:"UN Secretary-General (2017–present)?", options:["Ban Ki-moon","Antonio Guterres","Kofi Annan","Boutros-Ghali"], answer:1, explanation:"Guterres since 2017." },
    { question:"Land of Rising Sun?", options:["China","Japan","Korea","Thailand"], answer:1, explanation:"Japan." },
    { question:"Capital of Australia?", options:["Sydney","Canberra","Melbourne","Perth"], answer:1, explanation:"Canberra." },
    { question:"Red Planet?", options:["Mars","Venus","Jupiter","Mercury"], answer:0, explanation:"Mars." },
    { question:"Currency of Japan?", options:["Yuan","Yen","Won","Dollar"], answer:1, explanation:"Yen." },
    { question:"Largest ocean?", options:["Indian","Atlantic","Pacific","Arctic"], answer:2, explanation:"Pacific is largest." },
    { question:"Taj Mahal built by?", options:["Akbar","Shah Jahan","Aurangzeb","Humayun"], answer:1, explanation:"Shah Jahan." },
    { question:"Father of Computer?", options:["Newton","Charles Babbage","Edison","Gutenberg"], answer:1, explanation:"Babbage." },
    { question:"Largest continent?", options:["Africa","Asia","Europe","America"], answer:1, explanation:"Asia." },
    { question:"Which is a prime number?", options:["21","25","29","27"], answer:2, explanation:"29 is prime." }
  ],

  aptitude: [
    { question:"If 5x+3=23, x?", options:["2","4","5","6"], answer:1, explanation:"x=4." },
    { question:"Series 2,4,8,16?", options:["18","32","24","30"], answer:1, explanation:"×2 pattern." },
    { question:"Average of 5,10,15,20,25?", options:["15","12","10","20"], answer:0, explanation:"Avg=15." },
    { question:"Square root of 144?", options:["10","11","12","13"], answer:2, explanation:"12×12=144." },
    { question:"HCF of 8 & 12?", options:["2","4","6","8"], answer:1, explanation:"HCF=4." },
    { question:"Solve: 60% of 200?", options:["100","120","140","160"], answer:1, explanation:"0.6×200=120." },
    { question:"What comes next: 1,1,2,3,5,?", options:["6","7","8","9"], answer:2, explanation:"Fibonacci: 5+3=8." },
    { question:"15×15?", options:["205","220","225","245"], answer:2, explanation:"225." },
    { question:"Ratio of 2:4 simplified?", options:["1:2","2:3","2:1","3:4"], answer:0, explanation:"2:4 = 1:2." },
    { question:"Value of π?", options:["3.12","3.14","3.15","3.18"], answer:1, explanation:"Pi=3.14 approx." }
  ],

  architecture: [
    { question:"Style during Gupta?", options:["Dravidian","Nagara","Vesara","Islamic"], answer:1, explanation:"Nagara." },
    { question:"Who designed Chandigarh?", options:["Wright","Le Corbusier","Louis Kahn","Hadid"], answer:1, explanation:"Corbusier." },
    { question:"Taj Mahal is example of?", options:["Gothic","Mughal","Romanesque","Dravidian"], answer:1, explanation:"Mughal architecture." },
    { question:"Famous Egyptian structure?", options:["Pagoda","Pyramid","Ziggurat","Stupa"], answer:1, explanation:"Pyramids." },
    { question:"Parthenon located in?", options:["Rome","Athens","Paris","Berlin"], answer:1, explanation:"Athens." },
    { question:"Material used in Roman aqueducts?", options:["Concrete","Glass","Steel","Wood"], answer:0, explanation:"Romans invented concrete." },
    { question:"Who designed Fallingwater?", options:["Wright","Corbusier","Gaudi","Kahn"], answer:0, explanation:"Frank Lloyd Wright." },
    { question:"Gothic architecture is known for?", options:["Thick walls","Pointed arches","Flat roofs","Low windows"], answer:1, explanation:"Pointed arches." },
    { question:"Which is a modernist architect?", options:["Corbusier","Michelangelo","Brunelleschi","Bernini"], answer:0, explanation:"Modernist." },
    { question:"Indian Vastu inspired by?", options:["Physics","Astronomy","Ayurveda","Sacred geometry"], answer:3, explanation:"Sacred geometry." }
  ],

  reasoning: [
    { question:"Next: 2,4,8,16?", options:["20","32","30","24"], answer:1, explanation:"×2 pattern." },
    { question:"▲ ▼ ▲ ▼ ?", options:["▲","▼","■","●"], answer:0, explanation:"Alternating shapes." },
    { question:"Which is odd?", options:["2","4","8","9"], answer:3, explanation:"9 is odd man out." },
    { question:"Mirror image of E?", options:["Ǝ","3","∃","F"], answer:0, explanation:"Ǝ." },
    { question:"If A=1, C=3 → F=?", options:["5","6","7","4"], answer:1, explanation:"F is 6th letter." },
    { question:"Find missing: 5, 10, 20, 40?", options:["80","60","50","70"], answer:0, explanation:"×2." },
    { question:"Odd one: Dog, Cat, Tiger, Car?", options:["Dog","Cat","Tiger","Car"], answer:3, explanation:"Car is non-living." },
    { question:"Next vowel: A, E, I, O?", options:["U","A","E","O"], answer:0, explanation:"Next vowel is U." },
    { question:"Clockwise next after North?", options:["East","West","South","North-East"], answer:0, explanation:"North → East." },
    { question:"If 1=One, 2=Two → 3?", options:["Tree","Three","Thera","Third"], answer:1, explanation:"Three." }
  ],

  ai: [
    { question:"AI stands for?", options:["Artificial Integration","Artificial Intelligence","Automated Interface","Applied Informatics"], answer:1, explanation:"AI = Artificial Intelligence." },
    { question:"Types of ML?", options:["Supervised","Unsupervised","Reinforcement","All"], answer:3, explanation:"All types." },
    { question:"AI goal?", options:["Mimic human intelligence","Replace coding","Replace internet","Make games"], answer:0, explanation:"AI mimics human intelligence." },
    { question:"Neural networks inspired by?", options:["Brain neurons","CPU","MOSFETs","Solar cells"], answer:0, explanation:"Biological neurons." },
    { question:"Face unlock uses?", options:["ML","HR","NLP","DBMS"], answer:0, explanation:"Machine learning." },
    { question:"ChatGPT uses?", options:["RNN","CNN","Transformer","SVM"], answer:2, explanation:"Transformer architecture." },
    { question:"Self-driving cars use?", options:["AI","ML","DL","All of these"], answer:3, explanation:"All three." },
    { question:"Vision-based AI field?", options:["NLP","Computer Vision","Robotics","Networking"], answer:1, explanation:"CV." },
    { question:"Data used for training called?", options:["Input data","Dataset","Compiler","Object"], answer:1, explanation:"Dataset." },
    { question:"Language for AI?", options:["Python","HTML","Bootstrap","CSS"], answer:0, explanation:"Python mainly used." }
  ],

  webdev: [
    { question:"HTML stands for?", options:["Hyper Text Markup Language","High Text Markup Language","Hyperlinks Text Mark Language","Text Hyper Market Language"], answer:0, explanation:"HTML." },
    { question:"Tag to link CSS?", options:["<style>","<css>","<link>","<script>"], answer:2, explanation:"<link> stylesheet." },
    { question:"CSS stands for?", options:["Cascade Style Sheets","Cascading Style Sheets","Color Style Sheet","Creative Style Setup"], answer:1, explanation:"CSS." },
    { question:"JS is?", options:["Programming language","Markup","Database","Design tool"], answer:0, explanation:"JS = programming language." },
    { question:"React is a?", options:["Library","Language","Database","OS"], answer:0, explanation:"React is JS library." },
    { question:"HTTP status OK?", options:["200","300","404","500"], answer:0, explanation:"200 OK." },
    { question:"SQL used for?", options:["Frontend","Backend","Database","Graphics"], answer:2, explanation:"SQL manages DB." },
    { question:"Which is not browser?", options:["Chrome","Edge","Firefox","Linux"], answer:3, explanation:"Linux is OS." },
    { question:"CSS flexbox used for?", options:["Layout","Database","Animation","API"], answer:0, explanation:"For layout." },
    { question:"Bootstrap is?", options:["CSS framework","DBMS","OS","Compiler"], answer:0, explanation:"CSS framework." }
  ],

  web3: [
    { question:"Web3 is based on?", options:["Centralized servers","Blockchain","Static websites","Email"], answer:1, explanation:"Blockchain tech." },
    { question:"Which is cryptocurrency?", options:["Bitcoin","HTML","CSS","PHP"], answer:0, explanation:"Bitcoin." },
    { question:"Ethereum founder?", options:["Satoshi","Vitalik Buterin","Elon Musk","Nakamoto"], answer:1, explanation:"Vitalik." },
    { question:"NFT stands for?", options:["Non-Funded Token","Non-Fungible Token","New Fund Token","Network File Transfer"], answer:1, explanation:"NFT." },
    { question:"Blockchain is a?", options:["Database","Spreadsheet","Image format","Protocol"], answer:0, explanation:"Distributed database." },
    { question:"Wallet used for?", options:["Store coins","Design UX","Write code","Run OS"], answer:0, explanation:"Wallet stores crypto." },
    { question:"Smart contracts run on?", options:["Blockchain","Excel","Cloudflare","SQL"], answer:0, explanation:"Smart contracts on blockchain." },
    { question:"Which is Web3 browser?", options:["Brave","Chrome","Edge","Safari"], answer:0, explanation:"Brave supports Web3." },
    { question:"DAO stands for?", options:["Digital Admin Org","Decentralized Autonomous Organization","Data Access Object","Domain Admin Office"], answer:1, explanation:"DAO." },
    { question:"IPFS used for?", options:["Decentralized storage","Online banking","Cloud gaming","Video editing"], answer:0, explanation:"IPFS stores files in Web3." }
  ]

};
