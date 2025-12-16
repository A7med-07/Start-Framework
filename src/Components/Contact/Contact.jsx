import React from 'react'
import style from '../Contact/Contact.module.css'

export default function Contact() {
    return <>
        <section id='contact' className={style.contact}>
            <div className='contactContent container'>
                <h1 className='text-center text-dark fw-bolder'>CONTACT SECTION</h1>
                <div className={`${style.contact} p-0 w-25 m-auto text-center  position-relative contact`}>
                    <span></span>
                    <i className=" mx-2 fs-5 star-icon fa-solid fa-star"></i>
                    <span></span>
                </div>
                <div className='inputs w-75 m-auto py-4'>

                    <div className={`${style.inputs} position-relative`}>
                        <input type="text" id="userName" required placeholder="userName" className='form-control py-4 rounded-2 my-4 border-0 border-bottom w-100'/>
                        <label htmlFor="username" className='text-success fw-bold'>userName :</label>
                    </div>
                    <div className={`${style.inputs} position-relative`}>
                        <input type="number" id="userAge" required placeholder="userAge" className='form-control py-4 rounded-2 my-4 border-0 border-bottom w-100'/>
                        <label htmlFor="userAge" className='text-success fw-bold'>userAge :</label>
                    </div>
                    <div className={`${style.inputs} position-relative`}>
                        <input type="email" id="userEmail" required placeholder="userEmail" className='form-control py-4 rounded-2 my-4 border-0 border-bottom w-100'/>
                        <label htmlFor="userEmail" className='text-success fw-bold'>userEmail :</label>
                    </div>
                    <div className={`${style.inputs} position-relative`}>
                        <input type="password" id="userPassword" required placeholder="userPassword" className='form-control py-4 rounded-2 my-4 border-0 border-bottom w-100'/>
                        <label htmlFor="userPassword" className='text-success fw-bold'>userPassword :</label>
                    </div>

                    <button className="btn btn-info d-block mt-1 text-white ">
                        Send Message
                    </button>
                </div>
            </div>
        </section>
    </>
}
