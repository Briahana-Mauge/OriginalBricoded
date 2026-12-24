import React, { useState } from 'react'
import '../CSS/Home2.css';
import emptyYellow from '../empty_yellow.PNG';
import Nav2 from './NavBar2';
import Contact from './Contact';
import About from './About';
import Skills from './Skills';
// import { Img } from 'react-image'
import ImageLoad from './ImageLoader';
import CrownSwitch from './CrownSwitch';
import TouchSwitch from './TouchSwitch';


const Home2 = (props) => {
    const [isShown, setIsShown] = useState(false);
    const [filler, setFiller] = useState(false);
    console.log(props.src);
    return (
        <div className='home-split'>
            <div id='right'>
                <div id='info'>
                    <div id='white_box'>
                        <div id='white_text'>
                            <About />
                            <Skills />

                        </div>
                    </div>
                </div>
            </div>

            <div id='left'>
                <Nav2 />

                <div id='blue_text'>
                    <div className='filler'>

                        {
                            filler ?
                                <p>{filler}</p> :
                                (<>{setFiller('www.')},
                                <p>{filler}</p> </>)
                        }
                    </div>
                    <div className='crown-wrap'>
                        <ImageLoad src={emptyYellow} placeholder={emptyYellow} alt="BriCoded" />
                        <CrownSwitch label='Back to the new look' hint='new?' onClick={props.onSwitch} setFiller={setFiller} />
                    </div>
                </div>

                <br />
                <Contact className='home' setIsShown={setIsShown} isShown={isShown}
                    setFiller={setFiller} />
                <p className='retro-note'>A throwback to my style from 2020, my newbie engineer days.</p>
                <p className='retro-note retro-hint'>psst... click the crown to go back to the future</p>
            </div>

            <TouchSwitch label='Back to the future' onClick={props.onSwitch} />
        </div>
    )
}

export default Home2;




