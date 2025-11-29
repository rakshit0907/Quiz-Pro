// questions.js
// Simple global QUESTIONS object used by script.js
const QUESTIONS = {
  tech: [
    { question: "What does CPU stand for?", options: ["Central Processing Unit","Computer Personal Unit","Central Program Unit","Control Processing Unit"], answer: 0, explanation: "CPU = Central Processing Unit." },
    { question: "Which is non-volatile memory?", options: ["RAM","ROM","Cache","Register"], answer: 1, explanation: "ROM is non-volatile." },
    { question: "What does HTTP stand for?", options: ["HyperText Transfer Protocol","Hyperlink Text Transfer Protocol","HyperTransfer Text Protocol","High Transfer Text Protocol"], answer: 0, explanation: "HTTP = HyperText Transfer Protocol." },
    { question: "Which of these is a version control system?", options: ["Git","Docker","Jenkins","Webpack"], answer: 0, explanation: "Git is a VCS." },
    { question: "What does SSD stand for?", options: ["Solid State Drive","Secure Storage Device","Standard Storage Disk","System State Drive"], answer: 0, explanation: "SSD = Solid State Drive." },
    { question: "Which protocol secures HTTP traffic?", options: ["HTTPS","FTP","SSH","SMTP"], answer: 0, explanation: "HTTPS uses TLS/SSL to secure HTTP." },
    { question: "What is the common port for HTTPS?", options: ["80","443","21","22"], answer: 1, explanation: "HTTPS default port is 443." },
    { question: "What does DNS do?", options: ["Maps domain names to IPs","Encrypts traffic","Hosts websites","Monitors performance"], answer: 0, explanation: "DNS resolves domain names to IP addresses." },
    { question: "Which is a cloud provider?", options: ["AWS","Apache","Linux","React"], answer: 0, explanation: "AWS is a cloud provider." },
    { question: "What is a GPU used for?", options: ["Graphics and parallel compute","Storing files","Routing traffic","Crawling web"], answer: 0, explanation: "GPU accelerates graphics and parallel tasks." }
  ],

  cse: [
    { question: "Which data structure uses FIFO order?", options:["Stack","Queue","Tree","Graph"], answer:1, explanation:"Queue follows FIFO." },
    { question: "Which sorting algorithm has average O(n log n)?", options:["Bubble","Quick","Selection","Insertion"], answer:1, explanation:"Quick Sort average is O(n log n)." },
    { question: "Which is a non-linear data structure?", options:["Array","Stack","Queue","Tree"], answer:3, explanation:"Tree is hierarchical (non-linear)." },
    { question: "Algorithm for shortest path?", options:["Dijkstra","Prim","Kruskal","Bubble"], answer:0, explanation:"Dijkstra finds shortest paths from source." },
    { question: "Primary function of OS?", options:["Manage hardware & software","Compile code","Design algorithms","Create DBs"], answer:0, explanation:"OS manages resources." },
    { question: "Non-comparison sort?", options:["Merge","Quick","Counting","Heap"], answer:2, explanation:"Counting Sort is non-comparison." },
    { question: "Balanced BST example?", options:["AVL","Binary Tree","BST","Heap"], answer:0, explanation:"AVL maintains balance." }
  ],

  programming: [
    { question: "Which operator checks equality in C++?", options:["=","==","!=","==="], answer:1, explanation:"'==' compares values; '=' assigns." },
    { question: "Which loop executes at least once?", options:["for","while","do-while","foreach"], answer:2, explanation:"do-while checks condition after body." },
    { question: "Keyword to define constant in C++?", options:["final","const","let","var"], answer:1, explanation:"const declares constants." },
    { question: "Single-line comment in C++?", options:["/* */","//","#","<!-- -->"], answer:1, explanation:"'//' is for single-line comment." },
    { question: "Allocate memory in C++?", options:["malloc","new","alloc","create"], answer:1, explanation:"new allocates memory and constructs objects." }
  ],

  gk: [
    { question:"Who is the UN Secretary-General (as of 2017 onward)?", options:["Ban Ki-moon","Antonio Guterres","Kofi Annan","Boutros Boutros-Ghali"], answer:1, explanation:"Antonio Guterres became SG in 2017." },
    { question:"Which country is the Land of the Rising Sun?", options:["China","Japan","South Korea","Thailand"], answer:1, explanation:"Japan is known as the Land of the Rising Sun." },
    { question:"Capital of Australia?", options:["Sydney","Melbourne","Canberra","Brisbane"], answer:2, explanation:"Canberra is the capital." },
    { question:"Which planet is called Red Planet?", options:["Venus","Mars","Jupiter","Mercury"], answer:1, explanation:"Mars appears red due to iron oxide." }
  ],

  aptitude: [
    { question:"If 5x + 3 = 23, x = ?", options:["2","4","5","6"], answer:1, explanation:"5x=20 → x=4." },
    { question:"Series 2,4,8,16 — next?", options:["18","24","32","30"], answer:2, explanation:"Each term ×2 → 16×2=32." },
    { question:"Average of 5,10,15,20,25?", options:["15","12","10","20"], answer:0, explanation:"Sum 75 / 5 = 15." }
  ],

  architecture: [
    { question:"Which style flourished during Gupta period?", options:["Dravidian","Nagara","Vesara","Indo-Islamic"], answer:1, explanation:"Nagara style evolved in North India." },
    { question:"Who designed Chandigarh?", options:["Frank Lloyd Wright","Le Corbusier","Louis Kahn","Zaha Hadid"], answer:1, explanation:"Le Corbusier designed Chandigarh." }
  ],

  reasoning: [
    { question:"Next number: 2,4,8,16, ?", options:["20","24","32","30"], answer:2, explanation:"×2 series." },
    { question:"Sequence ▲, ▼, ▲, ▼ — next?", options:["▲","▼","■","●"], answer:0, explanation:"Alternating shapes." }
  ],

  ai: [
    { question:"What does AI stand for?", options:["Artificial Integration","Artificial Intelligence","Automated Interface","Applied Informatics"], answer:1, explanation:"AI = Artificial Intelligence." },
    { question:"Types of machine learning?", options:["Supervised","Unsupervised","Reinforcement","All of the above"], answer:3, explanation:"All are ML types." }
  ],

  webdev: [
    { question:"What does HTML stand for?", options:["Hyper Text Markup Language","High Text Markup Language","Hyperlinks Text Mark Language","Hyperlinking Text Mark Language"], answer:0, explanation:"HTML = Hyper Text Markup Language." },
    { question:"Tag to link external CSS?", options:["<css>","<style>","<link>","<script>"], answer:2, explanation:"<link rel='stylesheet' href='...'> links CSS." }
  ],

  web3: [
    { question:"Web 3 is primarily based on?", options:["Centralized servers","Blockchain technology","Static websites","Email systems"], answer:1, explanation:"Web3 aims for decentralization using blockchains." },
    { question:"Which is a cryptocurrency?", options:["Bitcoin","HTML","CSS","HTTP"], answer:0, explanation:"Bitcoin is a crypto." }
  ]
};
