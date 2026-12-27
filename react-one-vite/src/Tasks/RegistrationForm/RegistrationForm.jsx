// ----------- class component ---------------

import React,{Component} from 'react'
import './Registration.css'

export default class RegistrationClass extends Component {
    constructor(props){
        super(props);
        this.state = {
        name: "", 
        email: "", 
        password: "", 
        gender: "",
        skills: [], 
        course: "", 
        city: ""
    }
    }
    handleName=(e)=>{
        this.setState({name: e.target.value})
    }
    handleEmail=(e)=>{
        this.setState({email: e.target.value})
    }
    handlePassword=(e)=>{
        this.setState({password: e.target.value})
    }
    handleGender=(e)=>{
        this.setState({gender: e.target.value})
    }
    handleSkills=(e)=>{
        if (e.target.checked){
            this.setState({skills: [...this.state.skills, e.target.value]});
        }else{
            this.setState({skills: this.state.skills.filter(skill=>skill!==e.target.value)})
        }
    }
    handleCourse=(e)=>{
        this.setState({course: e.target.value})
    }
    handleCity=(e)=>{
        this.setState({city: e.target.value})
    }
    handleSubmit=(e)=>{
        e.preventDefault()
        console.log("User Name: ",this.state.name);
        console.log("Email:", this.state.email);
        console.log("Password:", this.state.password);
        console.log("Gender:", this.state.gender);
        console.log("Skills:", this.state.skills);
        console.log("Course:", this.state.course);
        console.log("City: ",this.state.city);
        
    }

    render(){
    return (
    <div className="main">
        <div className="card">
            <h1>Registration Form</h1>
            <form onSubmit={this.handleSubmit}>
                <label>Full Name</label>
                <input type="text" name="name" onChange={this.handleName} /><br/><br/>
                <label>Email</label>
                <input type="email" name="email" onChange={this.handleEmail} /><br/><br/>
                <label>Password</label>
                <input type="password" name="password" onChange={this.handlePassword} /><br/><br/>
                <label>Gender</label>
                <div className="Gender">
                    <label>
                        <input type="radio" name="gender" value="Male" onChange={this.handleGender} />Male
                    </label>
                    <label>
                        <input type="radio" name="gender" value="Female" onChange={this.handleGender} />Female
                    </label>
                </div><br/>
                <label>Skills</label>
                <div className="Skills">
                    <label>
                        <input type="checkbox" value="HTML" onChange={this.handleSkills} />HTML
                    </label>
                    <label>
                        <input type="checkbox" value="CSS" onChange={this.handleSkills} />CSS
                    </label>
                    <label>
                        <input type="checkbox" value="JavaScript" onChange={this.handleSkills} />JavaScript
                    </label>
                </div><br/>
                <label>Course</label>
                <select name="course" onChange={this.handleCourse}>
                    <option value="">Select Course</option>
                    <option value="Python FullStack">Python FullStack</option>
                    <option value="Java FullStack">Java FullStack</option>
                    <option value="MERN FullStack">MERN FullStack</option>
                    <option value="Data Science">Data Science</option>
                </select>
                <br/><br/>
                <label>City</label>
                <input type="text" onChange={this.handleCity} /><br/><br/>
                <button type="submit" id="submit">Register
                </button>
            </form>
        </div>
    </div>
    )
    }
}

// ---------------- functional component -----------------

// import React, { useState } from 'react'
// import './Registration.css'

// export default function RegistrationForm() {
//     let [name,setName]=useState("");
//     let [email,setEmail]=useState("");
//     let [password,setPassword]=useState("");
//     let [gender,setGender]=useState("");
//     let [skills,setSkills]=useState([]);
//     let [course,setCourse]=useState("");
//     let [city,setCity]=useState("");


//     let handleName=(e)=>{
//         setName(e.target.value)
//     }
//     let handleEmail=(e)=>{
//         setEmail(e.target.value)
//     }
//     let handlePassword=(e)=>{
//         setPassword(e.target.value)
//     }
//     let handleGender=(e)=>{
//         setGender(e.target.value)
//     }
//     let handleSkills=(e)=>{
//         if (e.target.checked){
//             setSkills(prev=>[...prev,e.target.value]);
//         }else{
//             setSkills(prev=>prev.filter(skill=>skill!==e.target.value))
//         }
//     }
//     let handleCourse=(e)=>{
//         setCourse(e.target.value)
//     }
//     let handleCity=(e)=>{
//         setCity(e.target.value)
//     }
//     let handleSubmit=(e)=>{
//         e.preventDefault()
//         console.log("User Name: ",name);
//         console.log("Email:", email);
//         console.log("Password:", password);
//         console.log("Gender:", gender);
//         console.log("Skills:", skills);
//         console.log("Course:", course);
//         console.log("City: ",city);
        
//     }
//   return (
//     <div className="main">
//         <div className="card">
//             <h1>Registration Form</h1>
//             <form onSubmit={handleSubmit}>
//                 <label>Full Name</label>
//                 <input type="text" name="name" onChange={handleName} /><br/><br/>
//                 <label>Email</label>
//                 <input type="email" name="email" onChange={handleEmail} /><br/><br/>
//                 <label>Password</label>
//                 <input type="password" name="password" onChange={handlePassword} /><br/><br/>
//                 <label>Gender</label>
//                 <div className="Gender">
//                     <label>
//                         <input type="radio" name="gender" value="Male" onChange={handleGender} />Male
//                     </label>
//                     <label>
//                         <input type="radio" name="gender" value="Female" onChange={handleGender} />Female
//                     </label>
//                 </div><br/>
//                 <label>Skills</label>
//                 <div className="Skills">
//                     <label>
//                         <input type="checkbox" value="HTML" onChange={handleSkills} />HTML
//                     </label>
//                     <label>
//                         <input type="checkbox" value="CSS" onChange={handleSkills} />CSS
//                     </label>
//                     <label>
//                         <input type="checkbox" value="JavaScript" onChange={handleSkills} />JavaScript
//                     </label>
//                 </div><br/>
//                 <label>Course</label>
//                 <select name="course" onChange={handleCourse}>
//                     <option value="">Select Course</option>
//                     <option value="Python FullStack">Python FullStack</option>
//                     <option value="Java FullStack">Java FullStack</option>
//                     <option value="MERN FullStack">MERN FullStack</option>
//                     <option value="Data Science">Data Science</option>
//                 </select>
//                 <br/><br/>
//                 <label>City</label>
//                 <input type="text" onChange={handleCity} /><br/><br/>
//                 <button type="submit" id="submit">Register
//                 </button>
//             </form>
//         </div>
//     </div>
//   )
// }



