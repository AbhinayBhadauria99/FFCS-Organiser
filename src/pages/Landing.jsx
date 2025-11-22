import React from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';
import { TypeAnimation } from 'react-type-animation';
import Footer from '../components/Footer';

const Landing = () => {
    return (

        <>
            <div className="landing">
                <header>
                    <h1 id='heading'>Welcome to <span className='in' id='in'>
                        <TypeAnimation
                            sequence={[
                                'FFCS Organizer',
                                1000,
                            ]}
                            wrapper="span"
                            speed={{type: 'keyStrokeDelayInMs', value: 250}}
                            style={{ fontSize: '1em', display: 'inline-block' }}
                            repeat={Infinity}
                        /></span></h1>
                    <p>This is a one-stop destination for all your Needs.<br></br>(Academic needs)</p>
                </header>

                <section>
                    <h2 className="offer-heading">What You can do</h2>
                    <div className="timeline">
                        <Link to="https://ffcs-time-table-maker.vercel.app/" className="milestone" target="_blank">
                            <div className="circle">1</div>
                            <h3>FFCS Time Table Planner</h3>
                            <p>FFCS Planner is a website for VIT students to create, customize, and export timetables by selecting slots and teachers.</p>
                        </Link>
                        <Link to="/clubs" className="milestone">
                            <div className="circle">2</div>
                            <h3>Explore the cool clubs.</h3>
                            <p>Explore the best of the best clubs of VIT Bhopal. Explore them and Join your favouraties :)</p>
                        </Link>
                        <Link to="https://docs.google.com/forms/d/e/1FAIpQLSeEV_efg8Dm8SLDF4wP45WxUzdjJ0h-aQZWb10mCOn6_GgV8Q/viewform?usp=publish-editor" target="_blank" className="milestone">
                            <div className="circle">3</div>
                            <h3>Contact Us</h3>
                            <p>For any queries contact me. And a follow on my socials will give me huge bost to work harder</p>
                        </Link>
                    </div>
                </section>

                <footer className='footers'>
                    <Footer/>
                </footer>
            </div>
        </>
    );
};

export default Landing;
