import React from 'react';
import PageHeader from '../components/PageHeader';

const Services = () => {
    return (
        <>
            <PageHeader title="Our Services" />

            <div style={{textAlign: 'center', backgroundColor: 'rgba(84, 72, 84, 0.56)', padding: '20px', margin: '20px'}}>
                <h2>What We Offer</h2>
                <p>LIU Programmers provides a wide range of services.</p>

                <table style={{backgroundColor: 'rgb(105, 53, 53)'}} border="2" width="70%" cellPadding="8" cellSpacing="2" align="center">
                    <thead>
                        <tr>
                            <th>Service</th>
                            <th>Description</th>
                            <th colSpan="2">Details</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td rowSpan="2">Academic Support</td>
                            <td>Tutoring for programming courses</td>
                            <td>Free</td>
                            <td>Mon-Thu</td>
                        </tr>
                        <tr>
                            <td>Study groups for CSCI390</td>
                            <td>Free</td>
                            <td>Fri</td>
                        </tr>
                        <tr>
                            <td>Career Guidance</td>
                            <td>Resume reviews and mock interviews</td>
                            <td colSpan="2">By Appointment</td>
                        </tr>
                    </tbody>
                </table>

                <h2>Service Locations</h2>
                <ul type="square" style={{display: 'inline-block', textAlign: 'left'}}>
                    <li>Main Office: Building A, Room 302</li>
                    <li>Study Rooms: Library, 2nd Floor
                        <ul type="circle">
                            <li>Room 201: Quiet Study</li>
                            <li>Room 202: Group Study</li>
                        </ul>
                    </li>
                    <li>Event Hall: Student Center</li>
                </ul>
            </div>
        </>
    )
}

export default Services;