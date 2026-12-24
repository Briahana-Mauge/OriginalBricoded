import React, { useState } from 'react'
import Home2 from './Home2';
import Home3 from './Home3';

// The new white page is the default. Visitors can flip to the older split screen,
// and their choice is remembered in their browser.
const KEY = 'bricoded-home-theme';

export const readChoice = () => {
    try { return window.localStorage.getItem(KEY) === 'retro'; }
    catch (e) { return false; }
};

const HomeSwitch = () => {
    const [retro, setRetro] = useState(readChoice);

    const toggle = () => {
        const next = !retro;
        try { window.localStorage.setItem(KEY, next ? 'retro' : 'new'); }
        catch (e) { /* storage blocked: the switch still works for this visit */ }
        setRetro(next);
        window.scrollTo(0, 0);
    };

    return (
        retro ? <Home2 onSwitch={toggle} /> : <Home3 onSwitch={toggle} />
    )
}

export default HomeSwitch;
