import React from 'react';

function Button({text,type="button",onClick,className=""}){
    return(
        <button 
        type={type}
        onClick={onClick}
        className={`login-btn ${className}`}>{text}</button>
    );
}

export default Button;