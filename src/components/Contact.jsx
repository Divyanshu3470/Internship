import React from 'react'

function Contact() {
    return (

        <section className="contact_section" id='contact'>

            <div className="contact_undersection">
                <div className="contact_heading">
                    <h1>Contact Us</h1>
                </div>

                <div className="contact_container">

                    <div className="contact_info">

                        <div className="info_card">
                            <h2>✉ Email</h2>
                            <p>hello@prodesk.com</p>
                        </div>

                        <div className="info_card">
                            <h2>📞Phone</h2>
                            <p>+91 12345 67890</p>
                        </div>

                        <div className="info_card">
                            <h2>📍Location</h2>
                            <p>Noida</p>
                        </div>

                    </div>

                    <form className="contact_form">

                        <input
                            type="text"
                            placeholder='Your Name'
                        />

                        <input
                            type="email"
                            placeholder='Your Email'
                        />

                        <textarea
                            placeholder='Your Message'
                        ></textarea>

                        <button type='submit'>
                            Send Message
                        </button>

                    </form>

                </div>
            </div>

        </section>
    )
}

export default Contact