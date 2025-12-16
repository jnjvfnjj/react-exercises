import React from 'react';

export default function Clicker() {
    function handleClick() {
        console.log("Clicked!");
    }

    return <button onClick={handleClick}>Click me</button>;
}
