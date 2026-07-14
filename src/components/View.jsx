import axios from 'axios'
import React, { useEffect, useState } from 'react'
import NavigationBar from './NavigationBar'



const View = () => {

    const [data, changeData] = useState([])

    const fetchData = () => {
        axios.post("http://localhost:3000/view-hackathon").then(
            (response) => {
                
                changeData(response.data)
            }
        ).catch(

            (error) => {
                console.log(error)

            }

        )
    }

    useEffect(
        () => {
            fetchData()
        }, []
    )


    return (
        <div>
            
            <NavigationBar/>
            
            <table class="table">
                <thead>
                    <tr>
                        <th scope="col">Team ID</th>
                        <th scope="col">Team Name</th>
                        <th scope="col">Team Leader</th>
                        <th scope="col">Leader Email</th>
                        <th scope="col">Leader Phone</th>
                        <th scope="col">College Name</th>
                        <th scope="col">Number Of Members</th>
                        <th scope="col">Project Title</th>
                        <th scope="col">Problem Statement Track</th>
                        <th scope="col">Technologu Stack</th>
                        <th scope="col">Mentor Name</th>
                        <th scope="col">Registration Date</th>
                        <th scope="col">Table</th>


                    </tr>
                </thead>
                <tbody>

                    {data.map(

                        (data, index) => {
                            return (
                                <tr>
                                    <td>{data.teamId}</td>
                                    <td>{data.teamName}</td>
                                    <td>{data.teamLeader}</td>
                                    <td>{data.leaderEmail}</td>
                                    <td>{data.leaderPhone}</td>
                                    <td>{data.collegeName}</td>
                                    <td>{data.NumberOfMembers}</td>
                                    <td>{data.projectTitle}</td>
                                    <td>{data.problemStatementTrack}</td>
                                    <td>{data.technologyStack}</td>
                                    <td>{data.mentorName}</td>
                                    <td>{data.registrationDate}</td>
                                    <td>{data.table}</td>


                                </tr>
                            )
                        }

                    )}

                </tbody>
            </table>

        </div>
    )
}

export default View