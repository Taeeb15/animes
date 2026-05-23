import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';
import Header from '../common/Header';
import Footer from '../common/Footer';
let api= import.meta.env.VITE_BASE_URL

function MangaDetails() {
 let id=useLocation().pathname.split("/")[2]
    let[mangadetails,setMangaDetails]=useState({})
    console.log(id);
    
    async function FetchMangaDetail() {
        fetch(`${api}/manga/${id}`).then((res)=>{return res.json()}).then((data)=>{
            console.log(data);
            setMangaDetails(data.data)
            
        })
        
    }
    useEffect(()=>{
        FetchMangaDetail()
    },[id])
    return (
        <>
            {/* Main Wrapper Start */}
            <div id="main-wrapper" className="main-wrapper overflow-hidden">
                <Header/>
                {/* Header Area Start */}
                {/* Hero Banner start */}
                <div className="inner-banner p-40">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-12">
                                <div>
                                    <img src={mangadetails.images?mangadetails.images.webp.large_image_url:" "} style={{width:"30%",display:"block",margin:"0 auto"}} alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Main Content Start */}
                <div className="page-content">
                    {/* Movie Detail Area Start */}
                    <section className="movie-detail p-40">
                        <div className="container-fluid">
                            <div className="row">
                                <div className="col-xxl-8 col-xl-8 col-lg-9 mb-lg-0 mb-24">
                                    <div className="name-rating mb-24">
                                        <h2 className="h-30 bold color-white ">{mangadetails.title_english}</h2>
                                        <div className="rating">
                                            <span className="h-24 color-white">
                                                {mangadetails.score}
                                                <svg xmlns="http://www.w3.org/2000/svg" width={32} height={32} viewBox="0 0 32 32" fill="none">
                                                    <path d="M16.0001 23.027L21.5334 26.3737C22.5468 26.987 23.7868 26.0803 23.5201 24.9337L22.0534 18.6403L26.9468 14.4003C27.8401 13.627 27.3601 12.1603 26.1868 12.067L19.7468 11.5203L17.2268 5.57367C16.7734 4.49367 15.2268 4.49367 14.7734 5.57367L12.2534 11.507L5.81343 12.0537C4.6401 12.147 4.1601 13.6137 5.05343 14.387L9.94676 18.627L8.4801 24.9203C8.21343 26.067 9.45343 26.9737 10.4668 26.3603L16.0001 23.027Z" fill="#EEAA0F" />
                                                </svg>
                                            </span>
                                            <span className="h-24 color-white"></span>
                                        </div>
                                    </div>
                                    <ul className="tag unstyled mb-24">
                                        <li>{mangadetails.members} <span className='fa fa-user'></span></li>
                                        <li>HD</li>
                                        <li>{mangadetails.published?mangadetails.published.prop.from.year:"2002"}</li>
                                        <li>{mangadetails.favorites} <span className='fa fa-heart'></span>  </li>
                                        <li>{mangadetails.chapters}</li>
                                    </ul>
                                    <h5 className="h-24 color-white mb-16 bold">About the Story</h5>
                                    <p className="sec color-white mb-24">{mangadetails.synopsis}
                                    </p>
                                    {/* <p className="sec color-white mb-16"><span className="color-medium-gray">Producer:</span> {animedetails.producers&&animedetails.producers.map((value)=>{
                                        return(
                                            <>
                                                {value.name} ,
                                            </>
                                        )
                                    })}  </p> */}
                                    <p className="sec color-white mb-16"><span className="color-medium-gray">Language:</span> {mangadetails.titles && mangadetails.titles.map((value)=>{
                                        return(
                                            <>
                                                {value.type},
                                            </>
                                        )
                                    })}</p>
                                    <p className="sec color-white mb-30"><span className="color-medium-gray">Subtitles:</span> Japanese, English</p>
                                    <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn primary">
                                        <i className="far fa-play" />
                                        Play
                                    </a>
                                </div>
                                <div className="col-xxl-3 col-xl-4 col-lg-3">
                                    <div className="about">
                                        <h3 className="h-30 bold color-white mb-24">About</h3>
                                        {/* <p className="sec color-white mb-8"><span className="color-medium-gray">Type:</span>{animedetails.type}</p> */}
                                       
                                        <p className="sec color-white mb-8"><span className="color-medium-gray">Year:</span> {mangadetails.published?mangadetails.published.prop.from.year:"2002"}</p>
                                        
                                       
                                        
                                        <p className="sec color-white mb-24"><span className="color-medium-gray">Chapters:</span> {mangadetails.chapters}</p>
                                        <div className="categorie">
                                            <p className="sec color-medium-gray">Genre:</p>
                                            <ul className="categorie-list unstyled">
                                                {mangadetails.genres && mangadetails.genres.map((value)=>{
                                                    return(
                                                        <>

                                                            <li><a href="#">{value.name}</a></li> 
                                                        </>
                                                    )
                                                })}
                                               
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="line" />
                        </div>
                    </section>
                    {/* Movie Detail Area end */}
                   
                </div>
                {/* Main Content End */}
                {/* Footer Area Start  */}
                <Footer/>
            </div>

        </>
    )
}

export default MangaDetails
