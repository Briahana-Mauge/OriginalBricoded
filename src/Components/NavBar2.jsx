import React from 'react';
import { Link } from "react-router-dom";
// import Button from './Button';
import '../CSS/NavBar.css';
import { connect } from 'react-redux';
// import Contact from './Contact';
import logoBlack from '../logoBlack.svg';
import crownYellow from '../crown_yellow.PNG';
import crownBlack from '../crown_black.PNG';
const NavBar = (props) => {

  if (props.contact) {
    console.log(props)
    return (
      <div className="nav">
        <header className={`nav2 ${props.links}`}>

          {/* <div className='new-nav'> */}
          <Link to="/" aria-label="Home"><img className='crown' src={crownBlack} alt=''></img><p>Home</p></Link> {' '}
          <Link to="/Projects" aria-label="Projects"><img className='crown' src={crownBlack} alt=''></img><p>Projects</p></Link>{' '}
          <Link to="/days-of-code" aria-label="Days of Code"><img className='crown' src={crownBlack} alt=''></img><p>Days Of Code</p></Link>{' '}
          {/* <Button /> */}
          {/* </div> */}
          
        </header>

        <div className='small_div'>
         <img src={logoBlack} alt="BriCoded" className='blackLogo' />
         {/* <Contact className={`main ${props.contact}`} /> */}

        </div>


      </div>
    );
  } else {
    return (

      <div className="nav">
        <header className='nav2 main-nav2'>

          <Link to="/" aria-label="Home"><img className='crown' src={crownYellow} alt=''></img><p>Home</p></Link> {' '}
          <Link to="/Projects" aria-label="Projects"><img className='crown' src={crownYellow} alt=''></img><p>Projects</p></Link>{' '}
          <Link to="/days-of-code" aria-label="Days of Code"><img className='crown' src={crownYellow} alt=''></img><p>Days Of Code</p></Link>{' '}
          {/* <Button /> */}
        </header>


      </div>
    );
  }
};
// export default NavBar;
const mapStateToProps = (state) => {
  return state;

}

export default connect(mapStateToProps)(NavBar)
