const subjects = {
  html: [
    { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks Text Markup", "Hyper Transfer Markup Language"], answer: "Hyper Text Markup Language" },
    { question: "HTML uses?", options: ["User defined tags", "Pre-specified tags", "Fixed tags", "None"], answer: "Pre-specified tags" },
    { question: "Choose correct HTML element for largest heading.", options: ["<heading>", "<h1>", "<h6>", "<head>"], answer: "<h1>" },
    { question: "Which tag inserts a line break?", options: ["<lb>", "<break>", "<br>", "<hr>"], answer: "<br>" },
    { question: "HTML comments start with?", options: ["//", "/*", "<!--", "**"], answer: "<!--" },
    { question: "Which tag defines a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answer: "<a>" },
    { question: "Which attribute is used for image source?", options: ["src", "href", "link", "img"], answer: "src" }
  ],

  css: [
    { question: "What does CSS stand for?", options: ["Colorful Style Sheets", "Cascading Style Sheets", "Creative Style System", "Computer Style Sheets"], answer: "Cascading Style Sheets" },
    { question: "Which property is used for text color?", options: ["background-color", "color", "font-color", "text-color"], answer: "color" },
    { question: "Which symbol is used for ID selector?", options: [".", "#", "*", "&"], answer: "#" },
    { question: "Which property controls the font size?", options: ["font-style", "text-size", "font-size", "text-style"], answer: "font-size" },
    { question: "How do you make text bold?", options: ["font:bold", "font-weight:bold", "text:bold", "weight:bold"], answer: "font-weight:bold" },
    { question: "Which property adds space inside element border?", options: ["margin", "padding", "border", "gap"], answer: "padding" },
    { question: "Which CSS property changes background color?", options: ["color", "background-color", "bgcolor", "fill-color"], answer: "background-color" }
  ],

  js: [
    { question: "Which language runs in a web browser?", options: ["Python", "Java", "C", "JavaScript"], answer: "JavaScript" },
    { question: "Which year was JavaScript launched?", options: ["1995", "1996", "1997", "1998"], answer: "1995" },
    { question: "Inside which HTML element do we put JS?", options: ["<javascript>", "<js>", "<scripting>", "<script>"], answer: "<script>" },
    { question: "Which symbol is used for comments?", options: ["//", "<!--", "#", "/*"], answer: "//" },
    { question: "Which company developed JavaScript?", options: ["Netscape", "Microsoft", "Sun", "IBM"], answer: "Netscape" },
    { question: "Which method writes to the console?", options: ["console.log()", "print()", "echo()", "document.write()"], answer: "console.log()" },
    { question: "What is typeof null?", options: ["object", "null", "undefined", "number"], answer: "object" }
  ],

  react: [
    { question: "React is developed by?", options: ["Google", "Facebook", "Twitter", "Microsoft"], answer: "Facebook" },
    { question: "JSX stands for?", options: ["Java Syntax Extension", "JavaScript XML", "JSON XML", "JavaScript Extension"], answer: "JavaScript XML" },
    { question: "Which hook is used for state?", options: ["useState", "useEffect", "useContext", "useRef"], answer: "useState" },
    { question: "Which function is used to render React elements?", options: ["ReactDOM.create()", "ReactDOM.render()", "React.createElement()", "ReactDOM.append()"], answer: "ReactDOM.render()" },
    { question: "Which hook runs after every render?", options: ["useAfter()", "useMount()", "useEffect()", "useUpdate()"], answer: "useEffect()" },
    { question: "Which is used for navigation?", options: ["React Route", "React Router", "React Link", "React Nav"], answer: "React Router" },
    { question: "React components should start with?", options: ["lowercase", "uppercase", "underscore", "any"], answer: "uppercase" }
  ]
};
