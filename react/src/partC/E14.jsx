import React from 'react';

function handleSelect(id) {
    console.log("Selected id:", id);
}

export default function SelectButton() {
    return <button onClick={() => handleSelect(5)}>Select student</button>;
}