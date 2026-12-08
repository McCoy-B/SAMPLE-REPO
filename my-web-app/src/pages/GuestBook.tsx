import { useState } from "react";
function GuestBook(){
    const [waves, setWaves] = useState(0); 
    const [name, setName] = useState("");

    let greeting = "Hi!, Visitor. ";
    if(name != ""){
        greeting = "Hi!, " + name + ". Thank you for visiting my portfolio :)";
    }
    return (
        <main>
            <h1>Guest Book</h1>
            <p>Hello!, Thanks for dropping by. Say hi, before you go.</p>

            <div className="card">
                <button onClick={() => setWaves(waves + 1)}>Leave a Hi 👋</button>
                <p>Total Guest Wave: {waves}</p>
            </div>
            
            <div className="card">
                <label>Your name: </label>
                <input type="text"
                        value={name} 
                        onChange={(e) => setName(e.target.value)}
                    />
                    <p>{greeting}</p>
            </div>
        </main>
    )
}

export default GuestBook;