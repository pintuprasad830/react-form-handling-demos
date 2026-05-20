import { useState } from "react";

export function FormDemo(){

    const [username, setUserName] = useState('');
    const [mobile, setMobile] = useState('');

    function handleNameChange(e){

        setUserName(e.target.value);

    }

    function handleMobileChange(e){

        setMobile(e.target.value);

    }

    function handleSubmit(e){

        e.preventDefault();

        console.log({username:username, mobile:mobile});

    }   

    return(

        <div className="container-fluid">

            <form onSubmit={handleSubmit}>

                <h2>Register</h2>

                <dl>

                    <dt>Name</dt>

                    <dd><input type="text" onChange={handleNameChange} /></dd>

                    <dt>Mobile</dt>

                    <dd><input type="text" onChange={handleMobileChange} /></dd>

                </dl>

                <button type="submit">Submit</button>

            </form>

        </div>

    )

}


