import React from 'react'
import { NavLink , Link} from 'react-router-dom'
import style from './Navbar.module.css'


export default function Navbar() {
    return <>

        <nav id='navbar' className={`${style.nav} navbar w-100 position-fixed z-3 navbar-expand-lg py-4 mb-5`}>
            <div className='container'>
                <Link className='navbar-brand fs-2  text-white  fw-bolder' to='/'>START FRAMEWORK</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" />
                    </button>
                <div className='collapse navbar-collapse' id="navbarSupportedContent">
                    <ul className="navbar-nav ms-auto gap-5 mb-2 mb-lg-0" role="tablist">
                        <li className='nav-item'>
                            <NavLink className={"nav-link  text-white fw-bold  "} aria-current='page' to='/about'>ABOUT</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={"nav-link  text-white fw-bold "} to="/portfolio">PORTFOLIO</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={"nav-link  text-white fw-bold "} to="/contact">CONTACT</NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>




    </>
}
