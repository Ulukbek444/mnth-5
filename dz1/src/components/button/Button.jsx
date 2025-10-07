import React from 'react';
import "./Button.scss"

function Button(props) {
    return (
        <div className="ButtonWrapper">
            <button className="Button">Click me</button>
        </div>
    );
}

export default Button;