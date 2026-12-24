import React from 'react'
import '../CSS/HomeSwitch.css';

const TouchSwitch = ({ label, onClick }) => (
    <button type='button' className='theme-switch' onClick={onClick}>{label}</button>
)

export default TouchSwitch;
