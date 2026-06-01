import React from 'react';
import PageHeader from '../components/PageHeader';

const team = [
    {name: 'Ali Hakim', role: 'President', dept: 'CSCI', email: 'alihakim@liu.edu.lb'},
    {name: 'Mohammad Ali', role: 'Vice President', dept: 'CSIT', email: 'mohammadali@liu.edu.lb'},
    {name: 'Mohammad Attieh', role: 'Event Coordinator', dept: 'CSCI', email: 'mohammadattieh@liu.edu.lb'},
    {name: 'Ali Ghandour', role: 'Web Master', dept: 'CSCI', email: 'alighandour@liu.edu.lb'}
]

const About = () => {
    return (
        <>
            <PageHeader title="About LIU Programmers" />

            <div style={{textAlign: 'center', backgroundColor: 'rgba(84, 72, 84, 0.56)', padding: '20px', margin: '20px'}}>
                <h2>Our Mission</h2>
                <p>LIU Programmers aims to build a vibrant student community.</p>

                <h2>Meet the Team</h2>
                <table border="2" align="center" width="80%" cellPadding="10" cellSpacing="5" style={{backgroundColor: 'rgb(105, 53, 53)'}}>
                    <thead>
                        <tr>
                            <th style={{color: 'white'}}>Name</th>
                            <th style={{color: 'white'}}>Role</th>
                            <th style={{color: 'white'}}>Department</th>
                            <th style={{color: 'white'}}>Email</th>
                        </tr>
                    </thead>
                    <tbody>
                        {team.map((member, index) => (
                            <tr key={index}>
                                <td>{member.name}</td>
                                <td>{member.role}</td>
                                <td>{member.dept}</td>
                                <td><a href={'mailto:${member.email}'}>{member.email}</a></td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <h2>Our History</h2>
                <blockquote>
                    Founded in 2026, LIU Programmers started as a small study group for computer science students and has grown into a university-wide organization.
                </blockquote>
            </div>
        </>
    )
}

export default About;