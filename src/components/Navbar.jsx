import React, { useEffect, useState } from 'react'
import { GiHamburgerMenu } from "react-icons/gi";

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false)

    const handleMenu = () => {
        setMenuOpen(!menuOpen)
    }

    const closeMenu = () => {
        setMenuOpen(false)
    }

    useEffect(() => {
        const toggle = document.getElementById("checkbox")

        // Load saved theme on page load
        const savedTheme = localStorage.getItem("theme")

        if (savedTheme === "dark") {
            document.body.classList.add("dark-mode")
            toggle.checked = true
        }

        const handleThemeToggle = () => {
            if (toggle.checked) {
                document.body.classList.add("dark-mode")

                // Save theme
                localStorage.setItem("theme", "dark")
            } else {
                document.body.classList.remove("dark-mode")

                // Save theme
                localStorage.setItem("theme", "light")
            }
        }

        toggle.addEventListener("click", handleThemeToggle)

        return () => {
            toggle.removeEventListener("click", handleThemeToggle)
        }
    }, [])


    return (
        <div className="header">

            <div className='Navbar'>

                <div className="logo">
                    <h1>PRODESK IT</h1>
                </div>

                <div className="navigation_btn">
                    <div className={menuOpen ? "mobile-menu" : "web-menu"}>
                        <a href='#' className="nav_button" onClick={closeMenu}>
                            Home
                        </a>
                        <a href='#about' className="nav_button" onClick={closeMenu}>
                            About
                        </a>
                        <a href='#services' className="nav_button" onClick={closeMenu}>
                            Services
                        </a>
                        <a href='#contact' className="nav_button" onClick={closeMenu}>
                            Contact
                        </a>
                    </div>
                    <div className="toggle-btn">
                        <input type='checkbox' id='checkbox' />
                        <label htmlFor="checkbox" className='toggle-label'>
                            <span className="toggle-ball"></span>
                        </label>
                    </div>
                </div>


                <div className="ham-menu">

                    <button onClick={handleMenu}>

                        {
                            menuOpen
                                ?
                                <span className='closeIcon'>✕</span>
                                :
                                <GiHamburgerMenu className='hamburger' />
                        }

                    </button>

                </div>

            </div>

        </div>
    )
}

export default Navbar