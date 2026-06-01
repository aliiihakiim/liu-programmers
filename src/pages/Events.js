import React from 'react';
import PageHeader from '../components/PageHeader';

const events = [
    {date: 'July 10', name: 'Web Programming Workshop', time: '2:00 PM', location: 'Lab 3'},
    {date: 'July 25', name: 'Career Fair Prep', time: '10:00 AM', location: 'Main Hall'},
    {date: 'July 29', name: 'Project Submission Party', time: '4:00 PM', location: 'Cafeteria'}
];

const categories = ['Academic Workshops', 'Social Gatherings', 'Career Events', 'Sports Activities'];

const Events = () => {
    return (
        <>
            <PageHeader title='Upcoming Events' />

            <div style={{textAlign: 'center', backgroundColor: 'rgba(84, 72, 84, 0.56)', padding: '20px', margin: '20px'}}>
                <h2>Summer 2026/2027 Calendar</h2>
                <table style={{backgroundColor: 'rgb(105, 53, 53)'}} border="2" width="80%" cellPadding="10" cellSpacing="5" align="center">
                    <thead>
                        <tr style={{backgroundColor: 'black', color: 'white'}}>
                            <th>Date</th>
                            <th>Event</th>
                            <th>Time</th>
                            <th>Location</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map((event, index) => (
                            <tr key={index}>
                                <td>{event.date}</td>
                                <td>{event.name}</td>
                                <td>{event.time}</td>
                                <td>{event.location}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <h2>Event Categories</h2>
                <ol type="I" style={{display: 'inline-block', textAlign: 'left'}}>
                    {categories.map((category, index) => (
                        <li key={index}>{category}</li>
                    ))}
                </ol>
            </div>
        </>
    )
}

export default Events;