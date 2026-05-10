import React from 'react'


function Services() {
    return (
        <section id='services' className="services_section">

            <div className="services_heading">
                <h1>Our Premium Services</h1>
                <p>
                    We help businesses grow with strategic digital solutions
                    designed for visibility, performance, and long-term success.
                </p>
            </div>

            <div className="services_container">

                {/* SEO CARD */}
                <div className="service_card">
                    <div className="service_icon">📈</div>

                    <h2>SEO Optimization</h2>

                    <ul>
                        <li>Improve your brand visibility online.</li>
                        <li>Technical SEO audits & competitor research.</li>
                        <li>Strategic keyword planning for growth.</li>
                        <li>On-page SEO optimization.</li>
                        <li>Higher rankings & long-term traffic.</li>
                    </ul>

                    <div className="tags-container">
                        <span className="tag purple">Technical Audit</span>
                        <span className="tag blue">On-Page SEO</span>
                        <span className="tag green">Keyword Strategy</span>
                    </div>
                </div>

                {/* WEB DEV CARD */}
                <div className="service_card">
                    <div className="service_icon">💻</div>

                    <h2>Web Development</h2>

                    <ul>
                        <li>Fast & responsive website development.</li>
                        <li>Modern UI/UX focused experiences.</li>
                        <li>Custom landing pages & web apps.</li>
                        <li>Mobile-friendly optimized layouts.</li>
                        <li>Scalable websites built for growth.</li>
                    </ul>

                    <div className="tags-container">
                        <span className="tag purple">UX Design</span>
                        <span className="tag green">Responsive</span>
                        <span className="tag blue">Scalable</span>
                    </div>
                </div>

                {/* MARKETING CARD */}
                <div className="service_card">
                    <div className="service_icon">🚀</div>

                    <h2>Digital Marketing</h2>

                    <ul>
                        <li>ROI-focused marketing campaigns.</li>
                        <li>Social media & paid advertising.</li>
                        <li>Email and content marketing.</li>
                        <li>Real-time analytics & optimization.</li>
                        <li>Audience-focused growth strategies.</li>
                    </ul>

                    <div className="tags-container">
                        <span className="tag purple">Paid Ads</span>
                        <span className="tag green">Social Media</span>
                        <span className="tag blue">Analytics</span>
                    </div>
                </div>

            </div>

        </section>
    )
}

export default Services