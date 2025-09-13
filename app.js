//const heading= React.createElement("h1", {id: "heading"}, "Hello World from React");

const heading= React.createElement("h1", {id: "heading"}, 
        React.createElement("h2", {id: "title"}, "Hello World from React")
);
const root = ReactDOM.createRoot(document.getElementById("root"));


root.render(heading);