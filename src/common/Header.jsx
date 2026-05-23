import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <>
            <div>
                {/* Header Area Start */}
                <header className="large-screens">
                    <div className="container-fluid">
                        <nav className="navbar navbar-expand-lg p-0">
                            <div className="collapse navbar-collapse" id="mynavbar">
                                <a href="index.html" className="navbar-brand m-0 p-0"><img alt src="../assets/media/logo.png" /></a>
                                <ul className="navbar-nav m-0">
                                    <li className="menu-item"><Link to="/" >Home</Link></li>
                                    <li className="menu-item"><Link to="/animes">Animes</Link></li>
                                    <li className="menu-item"><Link to="/mangas">Mangas</Link></li>
                                   
                                </ul>
                                <div className="right-nav">
                                    <div className="search-block">
                                        <form action="https://uiparadox.co.uk/templates/vivid/v3/anime-listing.html" className="input-group search-bar">
                                            <button className="search" type="submit"><i className="far fa-search search-icon" /></button>
                                            <input type="text" placeholder="Search..." required />
                                        </form>
                                    </div>
                                  
                                </div>
                            </div>
                        </nav>
                    </div>
                </header>
                <header className="small-screen">
                    <div className="container-fluid">
                        <div className="mobile-menu">
                            <div>
                                <a className="navbar-brand" href="index.html"><img alt src="../assets/media/logo.png" /></a>
                            </div>
                            <div className="hamburger-menu">
                                <div className="bar" />
                            </div>
                        </div>
                        <nav className="mobile-navar d-xl-none">
                            <ul>
                                <li><a href="index.html" className="active">Home</a></li>
                                <li><a href="anime-listing.html">Listing</a></li>
                                <li className="has-children">Detail <span className="icon-arrow" />
                                    <ul className="children">
                                        <li><a href="anime-detail.html">Anime Detail</a></li>
                                        <li><a href="movie-detail.html">Movie Detail</a></li>
                                    </ul>
                                </li>
                                <li className="has-children">Pages <span className="icon-arrow" />
                                    <ul className="children">
                                        <li><a href="blog.html">Blog</a></li>
                                        <li><a href="blog-detail.html">Blog Detail</a></li>
                                        <li><a href="404.html">404</a></li>
                                        <li><a href="coming-soon.html">Coming Soon</a></li>
                                        <li><a href="sign-up.html">Sign Up</a></li>
                                        <li><a href="login.html">Login</a></li>
                                    </ul>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </header>
                {/* Header Area end */}
            </div>

        </>
    )
}

export default Header
