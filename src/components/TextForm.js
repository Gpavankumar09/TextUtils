import React ,{useState}from 'react'


export default function TextForm(props) {
    const handleUpClick = () => {
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to uppercase", "success");
        // console.log("Uppercase was clicked" + newText);
    }
    const handledownClick = () => {
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to lowercase", "success");
        // console.log("Lowercase was clicked" + newText);
    }
    const handleOnChange = (event) => {
        setText(event.target.value);
    }
    const removeExtraSpaces = () => {
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "));
        // console.log("Remove Extra Spaces was clicked" + newText);
    }
    const clearText = () => {
        setText(""); 
    }
        // console.log("Clear was clicked");
     const [text, setText] = useState("");
    return (
        <>
        <div className="container" style={{color: props.mode==='dark'?'white':'#042743'}}> 
            <h1 >{props.heading}</h1>
            <div className="form-group">
                <label htmlFor="myBox">Example textarea</label>
                <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'#13466e':'white', color: props.mode==='dark'?'white':'#042743'}} id="myBox" rows="8"></textarea>
            </div>
            <button className="btn btn-primary my-3 mr-3" onClick={handleUpClick}>Convert to Uppercase</button>
            <button className="btn btn-primary my-3 mr-3" onClick={handledownClick}>Convert to Lowercase</button>
            <button className="btn btn-primary my-3 mr-3" onClick={removeExtraSpaces}>Remove Extra Spaces</button>
            <button className="btn btn-primary my-3 mr-3" onClick={clearText}>Clear</button>
        </div>
        <div className='container my-3' style={{color: props.mode==='dark'?'white':'#042743'}}>
            <h2>Your text summary</h2>
            <p>{text.split(" ").length}words, {text.length} characters</p>
            <p>{0.008*text.length}Minutes to read</p>
            <h2>Preview</h2>
            <p>{text}</p>
        </div>
        </>
    )
}
