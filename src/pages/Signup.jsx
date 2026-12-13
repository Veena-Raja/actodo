import { useState } from "react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"


function Signup(props)
{
    const navigate=useNavigate()
    const users=props.users
    const setusers=props.setusers

    const[eusername,setEusername]=useState()
    const[epassword,setEpassword]=useState()

    function handleUinput(evt)
{
    setEusername(evt.target.value)
}



function handlePinput(evt)
{
    setEpassword(evt.target.value)
}

function addUser()
{
    setusers([...users,{username:eusername,password:epassword}])
    navigate("/")
}

    return(
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-10 border round-md">
                <h1 className="text-3xl font-medium">Hey Hi</h1>
                <p>sign up here</p>
               
                <div className="flex flex-col gap-2 my-2">

                    <input 
                    type="text" 
                    className="w-52 border-black p-1 bg-transparent border rounded-md"
                    placeholder="User Name"
                    onChange={handleUinput}/>

                    <input 
                    type="text" 
                    className="w-52 border-black p-1 bg-transparent border rounded-md"
                    placeholder="Password"
                    onChange={handlePinput}/>

                    
                    <input 
                    type="text" 
                    className="w-52 border-black p-1 bg-transparent border rounded-md"
                    placeholder="Confirm Password"/>

                    <button className="bg-[#8272DA] w-24 p-1 rounded-md" onClick={addUser}> Sign up</button>
                    <p>Already have an Account?<Link to={'/'} className="underline">Log in</Link></p>

                </div>
            </div>
        </div>

    )
} 
export default Signup
