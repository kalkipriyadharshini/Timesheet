import React from 'react';

function InputBox({type,placeholder}){
    return(
        <>
        <input type={type}
        placeholder={placeholder}
        className='input-box'></input>
        </>
    );
}

export default InputBox;