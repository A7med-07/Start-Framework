import React from 'react'
import Error404 from '../../assets/error404.jpg'
import style from '../Notfound/Notfound.module.css'

export default function Notfound() {
    return <>
        <div className={`${style.notF} container`}>
            <div className='row justify-content-center align-items-center p-5'>
                <div>
                    <img src={Error404} alt="" />
                </div>
            </div>
        </div>

    </>
}
