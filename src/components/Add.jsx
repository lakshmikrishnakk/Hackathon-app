import axios from 'axios'
import React, { useState } from 'react'
import NavigationBar from './NavigationBar'


const Add = () => {


    const [input, changeInput] = useState(


        {
            teamId: "",
            teamName: "",
            teamLeader: "",
            leaderEmail: "",
            leaderPhone: "",
            collegeName: "",
            NumberOfMembers: "",
            projectTitle: "",
            problemStatementTrack: "",
            technologyStack: "",
            mentorName: "",
            registrationDate: "",
            table: ""
        }


    )
    const inputHandeler = (event) => {

        changeInput({ ...input, [event.target.name]: event.target.value })

    }

    const readValue = () => {


        console.log(input)
        axios.post("http://localhost:3000/add-hackathon", input).then(

            (response) => {

                console.log(response.data)
                alert("Project added suceessfully")
            }
        ).catch((error) => {
            console.log(error.response);
            console.log(error.response?.data);
            console.log(error.response?.status);
            alert("Failed to add Student");
        });


    }
    return (
        <div>
            <NavigationBar/>
            <div className="container">
                <div className="row">
                    <div className="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12" />
                    <div className="row g-3">



                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                            <label htmlFor="" className="form-label">Team ID</label>
                            <input type="text" className="form-control" name="teamId" value={input.teamId} onChange={inputHandeler} />
                        </div>
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                            <label htmlFor="" className="form-label">Team Name</label>
                            <input type="text" className="form-control" name="teamName" value={input.teamName} onChange={inputHandeler} />
                        </div>
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                            <label htmlFor="" className="form-label">Team Leader</label><br></br>
                            <input type="text" className="form-control" name="teamLeader" value={input.teamLeader} onChange={inputHandeler} />

                        </div>
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                            <label htmlFor="" className="form-label">Leader Email</label>
                            <input type="text" className="form-control" name="leaderEmail" value={input.leaderEmail} onChange={inputHandeler} />
                        </div>
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                            <label htmlFor="" className="form-label">Leader Phone</label>
                            <input type="text" className="form-control" name="leaderPhone" value={input.leaderPhone} onChange={inputHandeler} />
                        </div>
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                            <label htmlFor="" className="form-label">College Name</label>
                            <input type="text" className="form-control" name="collegeName" value={input.collegeName} onChange={inputHandeler} />
                        </div>

                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                            <label htmlFor="" className="form-label">Number Of Members</label>
                            <input type="text" className="form-control " name="NumberOfMembers" value={input.NumberOfMembers} onChange={inputHandeler} />
                        </div>


                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                            <label htmlFor="" className="form-label">Project Title</label>
                            <input type="text" className="form-control" name="projectTitle" value={input.projectTitle} onChange={inputHandeler} />
                        </div>
                         <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                            <label htmlFor="" className="form-label">Problem Statement Track</label>
                            <input type="text" className="form-control" name="problemStatementTrack" value={input.problemStatementTrack} onChange={inputHandeler} />
                        </div>
                         <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                            <label htmlFor="" className="form-label">Technology Stack</label>
                            <input type="text" className="form-control" name="technologyStack" value={input.technologyStack} onChange={inputHandeler} />
                        </div>
                         <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                            <label htmlFor="" className="form-label">Mentor Name</label>
                            <input type="text" className="form-control" name="mentorName" value={input.mentorName} onChange={inputHandeler} />
                        </div>
                         <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                            <label htmlFor="" className="form-label">Registration Date</label>
                            <input type="text" className="form-control" name="registrationDate" value={input.registrationDate} onChange={inputHandeler} />
                        </div>
                         <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                            <label htmlFor="" className="form-label">Table</label>
                            <input type="text" className="form-control" name="table" value={input.table} onChange={inputHandeler} />
                        </div>


                        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                            <button className="btn btn-success" onClick={readValue}>SUBMIT</button>
                        </div>
                    </div>




                </div>
            </div>


        </div>
    )
}

export default Add