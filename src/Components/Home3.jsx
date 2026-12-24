import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import '../CSS/Home3.css';
import logo from '../logo_home.png';
import About from './About';
import Contact from './Contact';
import Skills from './Skills';
import CrownSwitch from './CrownSwitch';
import TouchSwitch from './TouchSwitch';

// White home page with blue and yellow accents. Home2 is the split screen version.
const noop = () => {};

const Home3 = ({ onSwitch }) => {
    // Text in the laptop screen; hovering a contact icon changes it
    const [filler, setFiller] = useState('');

    return (
    <div className='home-accent'>
        <div className='accent accent-top-left' aria-hidden='true' />
        <div className='accent accent-top-right' aria-hidden='true' />
        <div className='accent accent-bottom-left' aria-hidden='true' />
        <div className='accent accent-bottom-right' aria-hidden='true' />
        <div className='accent accent-side accent-side-left' aria-hidden='true'>
            <i className='shape-line' /><i className='shape-navy' /><i className='shape-light' /><i className='shape-yellow' /><i className='shape-line-yellow' />
        </div>
        <div className='accent accent-side accent-side-right' aria-hidden='true'>
            <i className='shape-line' /><i className='shape-navy' /><i className='shape-light' /><i className='shape-yellow' /><i className='shape-line-yellow' />
        </div>

        {/* Wide screens only; smaller screens use the side menu */}
        <nav className='accent-nav'>
            {[['/', 'Home'], ['/projects', 'Projects'], ['/days-of-code', 'Days of Code']].map(([path, name]) => (
                <Link key={path} to={path}>
                    <i className='accent-crown' aria-hidden='true' />
                    <span>{name}</span>
                </Link>
            ))}
        </nav>

        <div className='accent-brand'>
            <div className='accent-laptop crown-wrap'>
                <p className='accent-filler' aria-hidden='true'>{filler || 'www.'}</p>
                <img src={logo} alt='BriCoded' />
                <CrownSwitch label='View retro theme' hint='retro?' onClick={onSwitch} setFiller={setFiller} />
            </div>
            <Contact className='accent-links' setIsShown={noop} setFiller={setFiller} />
            <p className='accent-hint'>psst... click the crown to switch to my 2020 throwback theme</p>
        </div>

        <div className='accent-story'>
            <About />
            <Skills />
        </div>

        <TouchSwitch label='Throwback to 2020' onClick={onSwitch} />
    </div>
    )
}

export default Home3;
