import React from 'react'
import profile from '../profile.jpg';
const About = () => {
    return (
        <div className='about'>
            <div className='about-header'>
                <img className='about-photo' src={profile} alt='Briahana smiling' />
                <div>
                    <h1>Hi, I'm Briahana!</h1>
                    <p><strong>Math teacher turned engineer.</strong></p>
                </div>
            </div>
            <p>I used to help students solve tough problems. Now I build internal tools that help teams do the same.</p>
            <p>My code has worked behind the scenes of trust and safety, helping protect real people when it mattered most. Today I build reliability engineering tools, including dashboards and AI agents that turn a flood of data into &quot;here's what's wrong, and here's where to look.&quot;</p>
            <p><em>I care about the person on the other side of the screen. A tool should save them time, not give them homework.</em></p>
            <p>Off the clock, I'm happiest seeing my favorite artists perform live, cooking up something new (or recreating a restaurant favorite), and exploring places I've never been.</p>
        </div>
    )
}

export default About;
