import React from 'react'
import '../CSS/CrownSwitch.css';

// Easter egg: an invisible button over the laptop's crown that swaps home page themes.
// Hovering or focusing it puts a hint on the laptop screen.
const CrownSwitch = ({ label, hint, onClick, setFiller }) => (
    <button
        type='button'
        className='crown-switch'
        aria-label={label}
        onClick={onClick}
        onMouseEnter={() => setFiller(hint)}
        onMouseLeave={() => setFiller('')}
        onFocus={() => setFiller(hint)}
        onBlur={() => setFiller('')}
    />
)

export default CrownSwitch;
