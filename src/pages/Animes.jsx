import React, { useEffect, useState } from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { data, Link } from 'react-router-dom'
let api= import.meta.env.VITE_BASE_URL

function Animes() {
    let[animeslist,setAnimeslist] = useState([])
    let[topanimeslist,setTopAnimeslist] = useState([])

    async function FetchAnimes() {
            fetch(`${api}/anime`).then((res)=>{return res.json()}).then((data)=>{
                console.log(data);
                setAnimeslist(data["data"])
                
            })
    }
    async function FetchTopAnimes() {
            fetch(`${api}/top/anime`).then((res)=>{return res.json()}).then((data)=>{
                console.log(data);
                setTopAnimeslist(data["data"])
                
            })
    }

    


    useEffect(()=>{
        FetchAnimes()
        FetchTopAnimes()
        
    },[])
    return (
        <>
            <Header/>
            {/* Main Wrapper Start */}
            <div id="main-wrapper" className="main-wrapper overflow-hidden">
                <div className="page-content">
                    {/* Anime Listing Area Start */}
                    <section className="trending p-40">
                        <div className="container-fluid">
                            <div className="row">
                                <div className="col-xxl-3">
                                    <div className="row">
                                        {/* Top Animes */}
                                        <div className="col-xxl-12 col-xl-8">
                                            <div className="top-anime mb-12">
                                                <h2 className="h-30 bold color-white mb-12">Top Rated Anime</h2>
                                                
                                                <div className="row">
                                                    {topanimeslist.map((value,index)=>{
                                                        return(
                                                            <>
                                                                <div className="col-xxl-12 col-md-6">
                                                        <Link to={`/animedetails/${value.mal_id}`} className="anime-card mb-12">
                                                            <img src={value.images.webp.large_image_url}  width={80} alt />
                                                            <div className="text-block">
                                                                <div className="sm-title">
                                                                    <h6 className="color-white">{value.title_english}</h6>
                                                                    <p className="color-medium-gray sm sec">Episodes {value.episodes}</p>
                                                                </div>
                                                                <ul className="tag unstyled">
                                                                    <li>{value.genres[0].name}</li>
                                                                    <li>{value.year}</li>
                                                                    <li>{value.duration}</li>
                                                                    <li className="icon"><i className="fas fa-star" /></li>
                                                                    <li>{value.score}</li>
                                                                </ul>
                                                            </div>
                                                        </Link>
                                                    </div>        
                                                            </>
                                                        )
                                                    })}
                                                    
                                                   
                                                </div>
                                            </div>
                                        </div>
                                       
                                    </div>
                                </div>
                                {/*Animes List*/}
                                <div className="col-xxl-9">
                                        <p className="sm-title mb-40">{animeslist.length} items</p>
                                        <h1><b>Animes List</b></h1><br />
                                    <div className="row">
                                            {animeslist.map((value,index)=>{
                                                return(
                                                    <>
                                                    <div className="col-md-4 col-sm-6 mb-40">
                                            <div className="card st-2 m-0">
                                                <div className="img-block mb-20">
                                                    <img src={value.images.webp.large_image_url} alt />
                                                    <Link to={`/animedetails/${value.mal_id}`} className="cus-btn light">
                                                        Stream Now
                                                        <i className="far fa-play" />
                                                    </Link>
                                                </div>
                                                <div className="content">
                                                    <h4 className="h-24 color-white bold">{value.title_english}</h4>
                                                    <ul className="tag unstyled">
                                                        <li>{value.genres[0].name}</li>
                                                        <li>{value.year}</li>
                                                        <li>{value.duration}</li>
                                                        <li className="icon"><i className="fas fa-star" /></li>
                                                        <li>{value.score}</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                                </>)
                                            })}

                                           
                                        
                                       
                                    </div>
                                    
                                </div>

                                
                            </div>
                        </div>
                    </section>
                    {/* Anime Listing Area end */}
                </div>
                {/* Main Content End */}
                <Footer/>
                {/* modal-popup area start  */}
                <div className="modal fade" id="videoModal" role="dialog" aria-hidden="true">
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="top_bar">
                                <h4 className="modal-title">Demon Slayer Season 4</h4>
                                <button type="button" className="close" id="closeVideoModalButton" data-dismiss="modal" aria-label="Close">
                                    <span aria-hidden="true"><i className="fas fa-times" /> <b>Close</b></span>
                                </button>
                            </div>
                            <div className="modal-body">
                                <video controls title="Video">
                                    <source src="assets/media/video/movie-video.mp4" type="video/mp4" />
                                </video>
                            </div>
                        </div>
                    </div>
                </div>
                {/* modal-popup area end  */}
            </div>

        </>
    )
}

export default Animes
