import React, { useState } from "react";

export default function TextForm({ Heading, mode,showAlert}) {
  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    showAlert("Converted to Upper Case", "success")
  };
  const handleLowClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    showAlert("Converted to Lower Case", "success")

  };
  const handleClearClick = () => {
    let newText = "";
    setText(newText);
    showAlert("Text Cleared", "success")
  };
  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  const toCapitalizedCase = (str) => {
    if (!str) return "";
    return str
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };
  const handleCapClick = () => { 
    let newText = toCapitalizedCase(text)
    setText(newText)
    showAlert("Converted to Capitalized Case", "success")
}

  const handleCopy = ()=>{
    let text = document.getElementById("myBox")
    text.select();
    navigator.clipboard.writeText(text.value)
    showAlert("Copied to Clipboard", "success")
  }

  const handleExtraSpace = ()=>{
    let newText = text.split(/[ ]+/);
    setText(newText.join(' '))
    showAlert("Removed Extra Spaces", "success")
  }

  const [text, setText] = useState("");
  return (
    <>
      <div className="container" style={{color: mode === "dark" ? "white" : "#042740"}}>
        <h1>{Heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            id="myBox"
            rows="7"
            value={text}
            onChange={handleOnChange}
            style={{backgroundColor: mode==='dark'?'grey':'white',
               color: mode === "dark" ? "white" : "#042740"
            }}
          ></textarea>
        </div>
        <button className="btn btn-primary mx-1" onClick={handleUpClick}>
          Convert to UpperCase
        </button>
        <button className="btn btn-primary mx-1" onClick={handleLowClick}>
          Convert to LowerCase
        </button>
        <button className="btn btn-primary mx-1" onClick={handleCapClick}>
          Capitalized Case
        </button>
        <button className="btn btn-primary mx-1" onClick={handleCopy}>
          Copy Text
        </button>
        <button className="btn btn-primary mx-1" onClick={handleExtraSpace}>
          Remove Extra Space
        </button>
        <button className="btn btn-danger mx-1" onClick={handleClearClick}>
          Clear
        </button>
      </div>
      <div className="container my-3 " style={{color: mode === "dark" ? "white" : "#042740"}}>
        <h2>Your text summary</h2>
        <p>
          {text.split(" ").length} words and {text.length} characters
        </p>
        <p> {0.008 * text.split(" ").length - 0.008} Minutes to read</p>
        <h2>Preview</h2>
        <p>{text.length>0?text:"Enter something in the textbox above to preview it here"}</p>
      </div>
    </>
  );
}
