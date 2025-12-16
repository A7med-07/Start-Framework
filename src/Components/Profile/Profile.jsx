import React from 'react'
import house from '../../assets/imag1.png'
import cake from '../../assets/imag2.png'
import circus from '../../assets/imag3.png'
import style from './Profile.module.css'



const items = [
  { id: 1, img: house, name: "House" },
  { id: 2, img: cake, name: "Cake" },
  { id: 3, img: circus, name: "Circus" },
  { id: 4, img: house, name: "House" },
  { id: 5, img: cake, name: "Cake" },
  { id: 6, img: circus, name: "Circus" },
];


export default function Profile() {
  return <>
    <section id='portfolio' className={`${style.portfolio} p-5`}>
      <div className='portfolioContent container'>
        <h1 className='text-center text-dark fw-bolder'>PORTFOLIO COMPONENT</h1>
        <div className={`${style.design} p-0 w-25 m-auto text-center  position-relative contact`}>
          <span></span>
          <i className=" mx-2 fs-5 star-icon fa-solid fa-star"></i>
          <span></span>
        </div>
        <div className="row py-4 row-gap-3">
          {items.map((item) => (
            <div className="col-md-4" key={item.id}>
              <div className={`${style["portfolio-item"]} position-relative`}>
                <img src={item.img} className="w-100 rounded-3" alt={item.name} />

                <div className={`${style.layer} d-flex justify-content-center align-items-center`}>
                  <i className="text-white fa-solid fa-plus fs-2"></i>
                </div>

                <button
                  className={`${style["overlay-btn"]} btn position-absolute top-0 start-0 w-100 h-100`}
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModal0"
                ></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>






  </>
}
