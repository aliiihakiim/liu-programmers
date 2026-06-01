import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';

const Join = () => {
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        email: '',
        studentid: '',
        phone: '',
        major: '',
        year: '1',
        interests: [],
        comments: '',
        joindate: '',
        jointime: ''
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (type === 'checkbox') {
            if (checked) {
                setFormData({
                    ...formData, interests: [...formData.interests, value]
                })
            } else {
                setFormData({
                    ...formData, interests: formData.interests.filter((item) => item !== value)
                })
            }
        } else {
            setFormData({
                ...formData, [name]: value
            })
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(JSON.stringify(formData));
    }

    const clearForm = () => {
        setFormData({
            firstname: '',
            lastname: '',
            email: '',
            studentid: '',
            phone: '',
            major: '',
            year: '1',
            interests: [],
            comments: '',
            joindate: '',
            jointime: ''
        })
    }

    return (
        <>
            <PageHeader title="Become a Member" />

            <div style={{textAlign: 'center', backgroundColor: 'rgba(84, 72, 84, 0.56)', padding: '20px', margin: '20px'}}>
                <h2>Membership Form</h2>
                <p>Fill out the form below to join LIU Programmers.</p>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="aa">First Name:</label><br />
                    <input
                        type="text" id="aa" name="firstname"
                        placeholder="Enter first name" size="30" required
                        value={formData.firstname} onChange={handleChange}
                    /><br /><br />

                    <label htmlFor="bb">Last Name:</label><br />
                    <input
                        type="text" id="bb" name="lastname"
                        placeholder="Enter last name" size="30" required
                        value={formData.lastname} onChange={handleChange}
                    /><br /><br />

                    <label htmlFor="cc">Email:</label><br />
                    <input
                        type="email" id="cc" name="email"
                        placeholder="yourname@liu.edu.lb" required
                        value={formData.email} onChange={handleChange}
                    /><br /><br />

                    <label htmlFor="dd">Student ID:</label><br />
                    <input
                        type="text" id="dd" name="studentid"
                        size="15" maxLength="9" required
                        value={formData.studentid} onChange={handleChange}
                    /><br /><br />

                    <label htmlFor="ee">Phone Number:</label><br />
                    <input
                        type="number" id="ee" name="phone"
                        value={formData.phone} onChange={handleChange}
                    /><br /><br />

                    <label htmlFor="ff">Major:</label><br />
                    <select name="major" id="ff" value={formData.major} onChange={handleChange}>
                        <option value="">Select your major</option>
                        <option value="csci">Computer Science</option>
                        <option value="csit">Information Technology</option>
                        <option value="math">Mathematics</option>
                        <option value="eng">Engineering</option>
                        <option value="business">Business</option>
                        <option value="other">Other</option>
                    </select><br /><br />

                    <label>Year of Study:</label><br />
                    <input type="radio" name="year" value="1" checked={formData.year === '1'} onChange={handleChange} /> First Year<br />
                    <input type="radio" name="year" value="2" checked={formData.year === '2'} onChange={handleChange} /> Second Year<br />
                    <input type="radio" name="year" value="3" checked={formData.year === '3'} onChange={handleChange} /> Third Year<br />
                    <input type="radio" name="year" value="4" checked={formData.year === '4'} onChange={handleChange} /> Fourth Year<br /><br />

                    <label>Areas of Interest:</label><br />
                    <input type="checkbox" name="interest" value="programming" checked={formData.interests.includes('programming')} onChange={handleChange} /> Programming<br />
                    <input type="checkbox" name="interest" value="web" checked={formData.interests.includes('web')} onChange={handleChange} /> Web Development<br />
                    <input type="checkbox" name="interest" value="networking" checked={formData.interests.includes('networking')} onChange={handleChange} /> Networking<br />
                    <input type="checkbox" name="interest" value="database" checked={formData.interests.includes('database')} onChange={handleChange} /> Database Management<br /><br />

                    <label htmlFor="gg">Why do you want to join?</label><br />
                    <textarea
                        name="comments" id="gg" rows="5" cols="50"
                        placeholder="Tell us about yourself..."
                        value={formData.comments} onChange={handleChange}
                    ></textarea><br /><br />

                    <label htmlFor="hh">Preferred Join Date:</label><br />
                    <input type="date" id="hh" name="joindate" value={formData.joindate} onChange={handleChange} /><br /><br />

                    <label htmlFor="ii">Best Time to Contact:</label><br />
                    <input type="time" id="ii" name="jointime" value={formData.jointime} onChange={handleChange} /><br /><br />

                    <input type="submit" value="Submit Application" />
                    <input type="reset" value="Clear Form" onClick={clearForm} style={{marginLeft: '10px'}} />
                </form>
            </div>
        </>
    )
}

export default Join;