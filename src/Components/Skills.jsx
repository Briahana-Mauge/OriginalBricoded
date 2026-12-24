import React from 'react'
import { FaReact } from 'react-icons/fa';
// Add back if you restore a commented-out icon: FaHtml5, FaCss3Alt, FaNode, FaGitAlt, FaGithub
import { FaGolang } from 'react-icons/fa6'
import { IoLogoJavascript } from 'react-icons/io'
import { DiPostgresql } from 'react-icons/di'
import { SiMui, SiTypescript, SiRedis, SiGooglecloud } from 'react-icons/si'
// import logoBlack from '../logoBlack.svg';
// import Contact from './Contact';

const Skills = () => {
    return (
        <div>
            <h5>Here is a peek at some of my full stack developer skills: </h5>



            <div className='skills'>
                <label className='skill'><FaGolang className='icon ' role='img' aria-label='Golang' title='Golang' /><p>Golang</p></label>
                <label className='skill'><SiTypescript className='icon ' role='img' aria-label='TypeScript' title='TypeScript' /><p>TypeScript</p></label>
                <label className='skill'><FaReact className='icon ' role='img' aria-label='React' title='React' /><p>React</p></label>
                <label className='skill'><IoLogoJavascript className='icon ' role='img' aria-label='JavaScript' title='JavaScript' /><p>JavaScript</p></label>
                <label className='skill'><DiPostgresql className='icon ' role='img' aria-label='PostgreSQL' title='PostgreSQL' /><p>PostgreSQL</p></label>
                <label className='skill'><SiRedis className='icon ' role='img' aria-label='Redis' title='Redis' /><p>Redis</p></label>
                <label className='skill'><SiGooglecloud className='icon ' role='img' aria-label='Google Cloud' title='Google Cloud' /><p>Google Cloud</p></label>
                <label className='skill'><SiMui className='icon ' role='img' aria-label='Material UI' title='Material UI' /><p>Material UI</p></label>
                {/* <label className='skill'><FaNode className='icon ' /><p>NodeJS</p></label> */}
                {/* <label className='skill'><FaHtml5 className='icon ' /><p>HTML 5</p></label> */}
                {/* <label className='skill'><FaCss3Alt className='icon ' /><p>CSS 3</p></label> */}
                {/* <label className='skill'><FaGithub className='icon ' /><p>GitHub</p></label> */}
                {/* <label className='skill'><FaGitAlt className='icon ' /><p>Git</p></label> */}
            </div>
        </div>
    )
}
export default Skills;