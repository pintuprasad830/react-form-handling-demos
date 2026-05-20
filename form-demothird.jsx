   import { useRef, useState } from "react";

export function FormDemo(){

    let nameRef = useRef(null);

    let mobileRef = useRef(null);



    function handleSubmit(e){

        e.preventDefault();

        console.log({username:nameRef.current.value, mobile:mobileRef.current.value});

    }   

    return(

        <div className="container-fluid">

            <form onSubmit={handleSubmit}>

                <h2>Register</h2>

                <dl>

                    <dt>Name</dt>

                    <dd><input type="text" ref={nameRef} name="username" /></dd>

                    <dt>Mobile</dt>

                    <dd><input type="text" ref={mobileRef} name="mobile" /></dd>

                </dl>

                <button type="submit">Submit</button>

            </form>

        </div>

    )

}
