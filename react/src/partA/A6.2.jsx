import React from "react";

function App() {
    return React.createElement(
        "div",
        { className: "app" },
        React.createElement("h1", null, "My App"),
        React.createElement(Button, { label: "Click me" })
    );
}
