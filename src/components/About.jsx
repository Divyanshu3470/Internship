import React from 'react'

function About() {
    return (
        <>
            <div id='about' className="about_box">
                <div className='about_section'>
                    <div className="heading">
                        <h1>About Us</h1>
                    </div>
                    <div className="tagline">
                        <h1>We help businesses grow online — with strategy, creativity, and a little obsession.</h1>
                    </div>
                    <div className="">
                        <p>At PRODESK, we believe great marketing is equal parts art and science. We work with brands that want more than a good-looking campaign — they want results they can measure. From search to social, we build digital strategies that actually move the needle, backed by real data and shaped by sharp creative thinking. <br />
                            <b>Our Mission: </b>
                            To make digital growth accessible and sustainable — for businesses of every size. We cut through the noise with strategies that are honest, intentional, and built to last beyond the next quarter. <br />
                            <b>What Makes Us Different: </b>
                            We don't chase trends — we follow what your audience actually does. Our team combines analytical thinking with creative execution, and we treat every client relationship like a long-term partnership, not a one-time project.</p>
                    </div>
                    <div className="about_boxes">
                        <div className="mission_box">
                            <p><b>- <u>Our mission</u></b> <br /> To make digital growth accessible and sustainable — for businesses of every size. We cut through the noise with strategies that are honest, intentional, and built to last beyond the next quarter.</p>
                        </div>
                        <div className="mission_box">
                            <p><b>- <u>What makes us different</u></b> <br /> We follow what your audience actually does. Our team combines analytical thinking with creative execution, and we treat every client relationship like a long-term partnership, not a one-time project.</p>
                        </div>
                        <div className="mission_box">
                            <p><b>- <u>Why Clients Stay With Us</u></b> <br /> We're transparent about what's working and honest about what isn't. Our clients don't just see better numbers — they feel like they finally have a team that truly gets their business. That's the partnership we're proud to build.</p>
                        </div>
                    </div>
                    <div className="tags-container">
                        <span className="tag purple">Data-driven</span>
                        <span className="tag green">Creative strategy</span>
                        <span className="tag blue">Long-term partnerships</span>
                        <span className="tag gold">Measurable results</span>
                        <span className="tag brown">Transparent communication</span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default About
