import React from 'react'

function Footer() {
    return (

        <footer className="footer">

            <div className="footer_container">

                {/* LEFT */}

                <div className="footer_logo">

                    <h1>PRODESK</h1>

                    <p>
                        Helping businesses grow through
                        smart digital strategies, modern web
                        experiences, and performance-driven marketing.
                    </p>

                </div>

                {/* CENTER */}

                <div className="footer_links">

                    <h2>Quick Links</h2>

                    <a href="/">Home</a>
                    <a href="#about">About</a>
                    <a href="#services">Services</a>
                    <a href="#contact">Contact</a>

                </div>

                {/* RIGHT */}

                <div className="footer_contact">

                    <h2>Contact</h2>

                    <p>Email: hello@prodesk.com</p>

                    <p>Phone: +91 12345 67890</p>

                    <p>Location: India</p>

                </div> 

            </div>

            {/* BOTTOM */}

            <div className="footer_bottom">

                <p>
                    © 2025 PRODESK. All rights reserved.
                </p>

            </div>

        </footer>
    )
}

export default Footer