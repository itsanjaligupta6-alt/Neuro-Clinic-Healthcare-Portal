 import { useState } from "react";

export default function Contact() {

    const [counter, setCounter] = useState(100);
    //let counter = 100;

    const counterAdd = ()=>{
        //counter = counter+1;
        setCounter(counter + 1);
        console.log(counter);
    }

    return (
        <>
            <div className="container mt-4">
                <div className="row shadow border rounded p-5">
                    <div className="col-md-12">
                        <h1>Contact</h1>
                        <p>Welcome to our contact</p>
                        <button className="btn btn-success" onClick={counterAdd}>
                            Add
                        </button>

                        <h1>Counter: {counter}</h1>
                    </div>
                </div>
            </div>        
        </>
    );
} 