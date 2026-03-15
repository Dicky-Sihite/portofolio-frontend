"use client"

import { useState } from "react"

export default function SocialMedia() {

    const [open, setOpen] = useState(false)

    return (

        <div className={`radial-menu ${open ? "open" : ""}`}>

            <button
                className="menu-btn"
                onClick={() => setOpen(!open)}
                aria-label="social menu"
            >
             <img src="https://cdn.iconsax.io/icons/pro/straight/users/broken/profile-add_user-account-new-addition-profile-access-temp.webp" />
            </button>

            <a href="https://github.com/Dicky-Sihite" target="_blank" rel="noopener noreferrer" className="menu-item item1">
                <img src="https://www.svgrepo.com/show/512317/github-142.svg" />
            </a>

            <a href="https://www.linkedin.com/in/dickysihite/" target="_blank" rel="noopener noreferrer" className="menu-item item2">
                <img src="https://www.svgrepo.com/show/157006/linkedin.svg" />
            </a>

            <a href="https://www.instagram.com/dicky_sihite.02/" target="_blank" rel="noopener noreferrer" className="menu-item item3">
                <img src="https://www.svgrepo.com/show/521711/instagram.svg" />
            </a>

            <a href="https://www.tiktok.com/@dickysht/" target="_blank" rel="noopener noreferrer" className="menu-item item4">
                <img src="https://www.svgrepo.com/show/473806/tiktok.svg" />
            </a>

        </div>

    )
}