// const heading = React.createElement("h1", {id:"heading1", xyz:"abc"}, "Hello World From React");
// console.log(heading);//Returns an object
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);

// First Example
// <div id="parent">
//   <div id="child">
//     <h1>I am an H1 Tag</h1>
//   </div>
// </div>

// ReactElement(object) => HTML(Browser Understands)

// const parent = React.createElement(
//   "div",
//   { id: "parent" },
//   React.createElement(
//     "div",
//     { id: "child" },
//     React.createElement("h1", {}, "I am an h1 tag"),
//   ),
// );

// console.log(parent);
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(parent);

// Second Example
/* <div id="paremt">
    <div id="child">
        <h1>I am h1 tag</h1>
        <h2>I am h2 tag</h2>
    </div>
</div> */

// const parent = React.createElement(
//   "div",
//   { id: "parent" },
//   React.createElement("div", { id: "child" }, [
//     React.createElement("h1", {}, "I am h1 tag"),
//     React.createElement("h2", {}, "I am h2 tag"),
//   ]),
// );

// console.log(parent);
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(parent);

//Third Example
{
  /* <div id="parent">
    <div id="child">
       <h1>I am an h1 tag</h1>
       <h2>I am an h2 tag</h2>
    </div>
    <div id="child2">
        <h1>I am an h1 tag</h1>
        <h2>I am an h2 tag</h2>
    </div>
</div> */
}

const parent = React.createElement("div", { id: "parent" }, [
  React.createElement(
    "div",
    { id: "child" },
    [
      React.createElement("h1", {}, "I am an h1 tag"),
      React.createElement("h2", {}, "I am an h2 tag"),
    ],
    React.createElement("div", { id: "child2" }, [
      React.createElement("h1", {}, "I am an h1 tag"),
      React.createElement("h2", {}, "I am an h2 tag"),
    ]),
  ),
]);

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(parent);