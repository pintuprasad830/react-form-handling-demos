import { useState } from "react";

export function FormDemo(){

    function handleSubmit(e){

        e.preventDefault();

        let formdata = new FormData(e.target)

        console.log({username:formdata.get('username'), mobile:formdata.get('mobile')});

    }   

    return(

        <div className="container-fluid">

            <form onSubmit={handleSubmit}>

                <h2>Register</h2>

                <dl>

                    <dt>Name</dt>

                    <dd><input type="text" name="username" /></dd>

                    <dt>Mobile</dt>

                    <dd><input type="text" name="mobile" /></dd>

                </dl>

                <button type="submit">Submit</button>

            </form>

        </div>

    )

}

 

