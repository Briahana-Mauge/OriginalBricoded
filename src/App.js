import React from 'react';
import { Route, Switch } from 'react-router-dom';
import Projects from './Components/Projects';
import Home from './Components/Home';
import HomeSwitch from './Components/HomeSwitch';
import About from './Components/About';
import Contact from './Components/Contact';
import Thread from './Components/Thread'
import Sidebar from './Components/Sidebar';
// import NavBar2 from './Components/NavBar2';
import './App.css';
import { connect } from 'react-redux';

const App = (props) => {
   
  console.log(props)
  return (
    <>
      {props.themeState.isThemeChanged ?
        (
          <>
            {/* <NavBar2  /> */}
            <Sidebar  />

            <main>
            <Switch>
              <Route exact path="/" component={HomeSwitch} />
              <Route path="/projects" component={Projects} />
              <Route path="/about" component={About} />
              <Route path="/contact" component={Contact} />
              <Route path="/days-of-code" component={Thread} />
            </Switch>
            </main>

          </>
        )
        :
        (<div className="app">
          {/* <NavBar /> */}
          <Sidebar   />

          <main>
          <Switch>
            <Route exact path="/" component={Home} />
            <Route path="/projects" component={Projects} />
            <Route path="/about" component={About} />
            <Route path="/contact" component={Contact} />
            <Route path="/days-of-code" component={Thread} />
          </Switch>
          </main>
        </div>)
      }

    </>
  )

}

const mapStateToProps = (state) => {
  return state;

}

export default connect(mapStateToProps)(App)
