import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const Links = [
    { to: '/services', text: 'Academic Support'},
    { to: '/events', text: 'Upcoming Events'},
    { to: '/join', text: 'Become a Member'}
]

const Home = () => {
    return (
        <>
            <PageHeader title="LIU Programmers" />
            <p style={{textAlign: 'center'}}>Your Gateway to Student Life at LIU</p>

            <div style={{textAlign: 'center', backgroundColor: 'rgba(84, 72, 84, 0.56)', padding: '20px', margin: '20px'}}>
                <h2>Welcome!</h2>
                <p>This is the official student hub designed to help you navigate student life.</p>
                <br />
                <h3>Summer 2026/2027 Semester is Here!</h3>
                <p>Check out our new workshops and study groups!</p>
                <h2>Quick Links</h2>
                <ul type='square' style={{display: 'inline-block', textAlign: 'left'}}>
                    {Links.map((link, index) => (
                        <li key={index}><Link to={link.to}>{link.text}</Link></li>
                    ))}
                </ul>
                <br />
                <h2>Latest News</h2>
                <h4>NEW COMPUTER LAB OPENED</h4>
                <p>The university has opened a new state-of-the-art computer lab in Building C</p>
            </div>
        </>
    )
}

export default Home;