import React, { useEffect, useState } from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
let api= import.meta.env.VITE_BASE_URL


import { Navigation, Pagination, Autoplay } from "swiper/modules";

function Home() {
    let [animegenres, setAnimegenres] = useState([])
    let [mangagenres, setMangagenres] = useState([])
    let [anime, setAnime] = useState([])
    let [manga, setManga] = useState([])


    async function FetchAnimeGenres() {
        fetch(`${api}/genres/anime`).then((res) => {
            return res.json()
        }).then((data) => {
            console.log(data);
            setAnimegenres(data["data"].slice(0, 8))



        })
    }
    async function FetchMangaGenres() {
        fetch(`${api}/genres/manga`).then((res) => {
            return res.json()
        }).then((data) => {
            console.log(data);
            setMangagenres(data["data"].slice(0, 8))



        })
    }
    async function FetchAnime() {
        fetch(`${api}/top/anime`).then((res)=>{
            return res.json()
        }).then((data)=>{
            console.log(data);
            setAnime(data["data"])
            
        })
    }
    async function FetchManga() {
        fetch(`${api}/top/manga`).then((res)=>{
            return res.json()
        }).then((data)=>{
            console.log(data);
            setManga(data["data"])
            
        })
    }
    useEffect(() => {
        FetchAnimeGenres()
        FetchMangaGenres()
        FetchAnime()
        FetchManga()
    }, [])
    return (
        <>
            <div id="main-wrapper" className="main-wrapper overflow-hidden">
                {/* Header Area Start */}
                <Header />
                {/* Header Area end */}
                {/* Hero Banner start */}
                <div className="hero-banner-1 p-40">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-xxl-8 mb-30 mb-xxl-0">
                                <div className="anime-card ">
                                    <div className="content">
                                        <img src="assets/media/logo/logo-1.png" className="logo" alt />
                                        <h2 className="h-40 bold color-white mb-16">Demon Slayer: <br /> Kimetsu no Yaiba</h2>
                                        <ul className="tag unstyled mb-16">
                                            <li>18+</li>
                                            <li>HD</li>
                                            <li>2029</li>
                                            <li>Anime</li>
                                            <li>1hr 45m</li>
                                        </ul>
                                        <p className="color-white mb-32"><b className="color-medium-gray">Starting:</b> Natsuki Hanae, Akari Kito, Hiro Shimono</p>
                                        <div className="btn-block">
                                            <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn primary">
                                                <i className="far fa-play" />
                                                Play
                                            </a>
                                            <a href="anime-detail.html" className="cus-btn sec">
                                                <i className="fal fa-info-circle" />
                                                More info
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xxl-4">
                                <div className="row">
                                    <div className="col-xxl-12 col-xl-6 col-12">
                                        <div className="anime-sm-card mb-30">
                                            <img src="assets/media/anime-card/img-1.png" className="br-12" alt />
                                            <div className="content">
                                                <h4 className="h-30 color-white mb-8">My Hero Academia</h4>
                                                <ul className="tag unstyled mb-16">
                                                    <li>2019</li>
                                                    <li className="sec">18+</li>
                                                    <li>4 Seasons</li>
                                                    <li>Anime</li>
                                                </ul>
                                                <p className=" sm color-medium-gray">Sentenced to death, ninja Gabimaru the Hollow finds himself apathetic. </p>
                                                <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn primary space">
                                                    <i className="far fa-play" />
                                                    Play
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xxl-12 col-xl-6 col-12">
                                        <div className="anime-sm-card">
                                            <img src="assets/media/anime-card/img-2.png" className="br-12" alt />
                                            <div className="content">
                                                <h4 className="h-30 color-white mb-8">Hell’s Paradise</h4>
                                                <ul className="tag unstyled mb-16">
                                                    <li>2019</li>
                                                    <li className="sec">18+</li>
                                                    <li>4 Seasons</li>
                                                    <li>Anime</li>
                                                </ul>
                                                <p className=" sm color-medium-gray">Sentenced to death, ninja Gabimaru the Hollow finds himself apathetic. </p>
                                                <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn primary space">
                                                    <i className="far fa-play" />
                                                    Play
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Main Content Start */}
                <div className="page-content">
                    {/* Categories Area Start */}
                    <section className="categories p-40">
                        <div className="container-fluid">
                            <h1><b>Top Anime Genres</b></h1><br />
                            <div className="row">
                                {animegenres.map((value, index) => {
                                    return (
                                        <>
                                            <div className="col-xxl-3 col-sm-6 mb-30">
                                                <a href="anime-listing.html" className="categorie-item">
                                                    <img src={`assets/media/categories/Img-${index + 1}.png`} alt />
                                                    <div className="content">
                                                        <h2 className="h-36 mb-1 color-white">{value.name}</h2>
                                                        <span className="h-20 color-medium-gray">{value.count}+ Animes</span>
                                                    </div>
                                                </a>
                                            </div>
                                        </>
                                    )
                                })}


                            </div>
                        </div>
                        <div className="container-fluid">
                            <h1><b>Top Manga Genres</b></h1><br />
                            <div className="row">
                                {mangagenres.map((value, index) => {
                                    return (
                                        <>
                                            <div className="col-xxl-3 col-sm-6 mb-30">
                                                <a href="anime-listing.html" className="categorie-item">
                                                    <img src={`assets/media/categories/Img-${index + 1}.png`} alt />
                                                    <div className="content">
                                                        <h2 className="h-36 mb-1 color-white">{value.name}</h2>
                                                        <span className="h-20 color-medium-gray">{value.count}+ Animes</span>
                                                    </div>
                                                </a>
                                            </div>
                                        </>
                                    )
                                })}


                            </div>
                        </div>
                    </section>
                    {/* Categories Area End */}

                    {/* Recently Area Start */}
                    <section className="trending p-40">
                        {/* Top Anime start */}
                        <div className="container-fluid">
                            <h2 className="h-40 mb-40 bold">Top Anime</h2>

                            <Swiper
                                modules={[Navigation, Pagination, Autoplay]}
                                spaceBetween={20}
                                slidesPerView={4}
                                navigation
                                pagination={{ clickable: true }}
                                autoplay={{ delay: 2500 }}
                                breakpoints={{
                                    320: { slidesPerView: 1 },
                                    576: { slidesPerView: 2 },
                                    768: { slidesPerView: 3 },
                                    1024: { slidesPerView: 4 },
                                }}
                            >

                                {/* Card 1 */}

                                {anime.map((value,index)=>{
                                    return(
                                        <>
                                             <SwiperSlide>
                                    <div className="card st-2">
                                        <div className="img-block mb-20">
                                            <img src={value.images.webp.large_image_url} alt="" />
                                            <a href="movie-detail.html" className="cus-btn light">
                                                Stream Now <i className="far fa-play" />
                                            </a>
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
                                </SwiperSlide>
                                        </>
                                    )
                                })}
                                
                               

                               

                            </Swiper>
                        </div>
                        {/* Top Anime end */}
                        {/* Top Manga start */}
                        
                        <div className="container-fluid">
                            <br />
                            <h2 className="h-40 mb-40 bold">Top Manga</h2>

                            <Swiper
                                modules={[Navigation, Pagination, Autoplay]}
                                spaceBetween={20}
                                slidesPerView={4}
                                navigation
                                pagination={{ clickable: true }}
                                autoplay={{ delay: 2500 }}
                                breakpoints={{
                                    320: { slidesPerView: 1 },
                                    576: { slidesPerView: 2 },
                                    768: { slidesPerView: 3 },
                                    1024: { slidesPerView: 4 },
                                }}
                            >

                                {/* Card 1 */}

                                {manga.map((value,index)=>{
                                    return(
                                        <>
                                             <SwiperSlide>
                                    <div className="card st-2">
                                        <div className="img-block mb-20">
                                            <img src={value.images.webp.large_image_url} alt="" />
                                            <a href="movie-detail.html" className="cus-btn light">
                                                Stream Now <i className="far fa-play" />
                                            </a>
                                        </div>
                                        <div className="content">
                                            <h4 className="h-24 color-white bold">{value.title_english}</h4>
                                            <ul className="tag unstyled">
                                                <li>{value.genres[0].name}</li>
                                                <li>{value.published.prop.from.year}</li>
                                                <li>{value.chapters} Chapters</li>
                                                <li className="icon"><i className="fas fa-star" /></li>
                                                <li>{value.score}</li>
                                            </ul>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                        </>
                                    )
                                })}
                                
                               

                               

                            </Swiper>
                        </div>
                        {/* Top Manga End */}


                    </section>
                    {/* Recently Area Start */}
                    {/* Coming Soon Area Start */}
                    <section className="comming-soon p-40">
                        <div className="container-fluid">
                            <div className="content">
                                <img src="assets/media/comming-soon/image.png" alt />
                                <div className="details">
                                    <h4 className="h-20 bold color-primary mb-8">Coming Soon!</h4>
                                    <ul className="timer countdown unstyled data-timer1">
                                        <li>20 <small>Days</small></li>
                                        <li>23 <small>Hrs</small></li>
                                        <li>50 <small>Min</small></li>
                                        <li>34 <small>Sec</small></li>
                                    </ul>
                                    <h2 className="h-40 bold color-white mb-12">Chainsawman</h2>
                                    <p className="color-medium-gray mb-24">Lorem ipsum dolor sit amet consectetur. Ligula quam enim ullamcorper <br /> pulvinar. Tincidunt felis etiam urna felis duis. Vitae ornare at tortor lectus.</p>
                                    <ul className="tag unstyled mb-24">
                                        <li>Action</li>
                                        <li>2021</li>
                                        <li>EP-24</li>
                                        <li className="icon"><i className="fas fa-star" /></li>
                                        <li>8.5</li>
                                    </ul>
                                    <h4 className="h-20 bold color-white mb-16">Characters</h4>
                                    <ul className="name unstyled mb-40">
                                        <li>Makima</li>
                                        <li>Denji</li>
                                        <li>Pochita</li>
                                        <li>Power</li>
                                        <li>Himeno</li>
                                        <li>Aki Hayakawa</li>
                                    </ul>
                                    <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn primary">
                                        <i className="far fa-play" />
                                        Watch Trailer
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* Coming Soon Area End */}
                    {/* Trailer Area Start */}
                    <section className="trailer p-40">
                        <div className="container-fluid">
                            <h2 className="h-40 mb-40 bold">Trailer</h2>
                            <div className="row">
                                <div className="col-xl-4 col-md-6 mb-xl-0 mb-30">
                                    <div className="anime-card">
                                        <img src="assets/media/anime-card/img-13.png" className="br-20" alt />
                                        <div className="name">
                                            <h1 className="h-30 bold color-white">Another</h1>
                                            <ul className="tag unstyled">
                                                <li>Action</li>
                                                <li>2021</li>
                                                <li>EP-24</li>
                                                <li className="icon"><i className="fas fa-star" /></li>
                                                <li>8.5</li>
                                            </ul>
                                        </div>
                                        <div className="btn-block">
                                            <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn light">
                                                Watch Trailer
                                                <i className="far fa-play" />
                                            </a>
                                            <div className="time">
                                                <svg xmlns="http://www.w3.org/2000/svg" width={21} height={20} viewBox="0 0 21 20" fill="none">
                                                    <path d="M10.5 16.666C12.2681 16.666 13.9638 15.9636 15.214 14.7134C16.4642 13.4632 17.1666 11.7675 17.1666 9.99935C17.1666 8.23124 16.4642 6.53555 15.214 5.2853C13.9638 4.03506 12.2681 3.33268 10.5 3.33268C8.73185 3.33268 7.03616 4.03506 5.78591 5.2853C4.53567 6.53555 3.83329 8.23124 3.83329 9.99935C3.83329 11.7675 4.53567 13.4632 5.78591 14.7134C7.03616 15.9636 8.73185 16.666 10.5 16.666ZM10.5 1.66602C11.5943 1.66602 12.6779 1.88156 13.689 2.30035C14.7 2.71914 15.6187 3.33297 16.3925 4.10679C17.1663 4.88061 17.7802 5.79927 18.199 6.81032C18.6177 7.82137 18.8333 8.905 18.8333 9.99935C18.8333 12.2095 17.9553 14.3291 16.3925 15.8919C14.8297 17.4547 12.7101 18.3327 10.5 18.3327C5.89163 18.3327 2.16663 14.5827 2.16663 9.99935C2.16663 7.78921 3.0446 5.6696 4.6074 4.10679C6.17021 2.54399 8.28982 1.66602 10.5 1.66602ZM10.9166 5.83268V10.2077L14.6666 12.4327L14.0416 13.4577L9.66663 10.8327V5.83268H10.9166Z" fill="#F8F8FF" />
                                                </svg>
                                                <span>01:00</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-4 col-md-6 mb-xl-0 mb-30">
                                    <div className="row">
                                        <div className="col-xxl-12">
                                            <div className="anime-card st-2 mb-30">
                                                <img src="assets/media/anime-card/img-14.png" alt />
                                                <div className="name">
                                                    <h1 className="h-30 bold color-white">Attack on Titan</h1>
                                                    <ul className="tag unstyled">
                                                        <li>Action</li>
                                                        <li>2021</li>
                                                        <li>EP-24</li>
                                                    </ul>
                                                </div>
                                                <div className="btn-block">
                                                    <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn-2">
                                                        <i className="far fa-play-circle" />
                                                        Watch Trailer
                                                    </a>
                                                    <div className="time">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width={21} height={20} viewBox="0 0 21 20" fill="none">
                                                            <path d="M10.5 16.666C12.2681 16.666 13.9638 15.9636 15.214 14.7134C16.4642 13.4632 17.1666 11.7675 17.1666 9.99935C17.1666 8.23124 16.4642 6.53555 15.214 5.2853C13.9638 4.03506 12.2681 3.33268 10.5 3.33268C8.73185 3.33268 7.03616 4.03506 5.78591 5.2853C4.53567 6.53555 3.83329 8.23124 3.83329 9.99935C3.83329 11.7675 4.53567 13.4632 5.78591 14.7134C7.03616 15.9636 8.73185 16.666 10.5 16.666ZM10.5 1.66602C11.5943 1.66602 12.6779 1.88156 13.689 2.30035C14.7 2.71914 15.6187 3.33297 16.3925 4.10679C17.1663 4.88061 17.7802 5.79927 18.199 6.81032C18.6177 7.82137 18.8333 8.905 18.8333 9.99935C18.8333 12.2095 17.9553 14.3291 16.3925 15.8919C14.8297 17.4547 12.7101 18.3327 10.5 18.3327C5.89163 18.3327 2.16663 14.5827 2.16663 9.99935C2.16663 7.78921 3.0446 5.6696 4.6074 4.10679C6.17021 2.54399 8.28982 1.66602 10.5 1.66602ZM10.9166 5.83268V10.2077L14.6666 12.4327L14.0416 13.4577L9.66663 10.8327V5.83268H10.9166Z" fill="#F8F8FF" />
                                                        </svg>
                                                        <span>01:00</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-12">
                                            <div className="anime-card st-2">
                                                <img src="assets/media/anime-card/img-15.png" alt />
                                                <div className="name">
                                                    <h1 className="h-30 bold color-white">Black Bullet</h1>
                                                    <ul className="tag unstyled">
                                                        <li>Action</li>
                                                        <li>2021</li>
                                                        <li>EP-24</li>
                                                    </ul>
                                                </div>
                                                <div className="btn-block">
                                                    <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn-2">
                                                        <i className="far fa-play-circle" />
                                                        Watch Trailer
                                                    </a>
                                                    <div className="time">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width={21} height={20} viewBox="0 0 21 20" fill="none">
                                                            <path d="M10.5 16.666C12.2681 16.666 13.9638 15.9636 15.214 14.7134C16.4642 13.4632 17.1666 11.7675 17.1666 9.99935C17.1666 8.23124 16.4642 6.53555 15.214 5.2853C13.9638 4.03506 12.2681 3.33268 10.5 3.33268C8.73185 3.33268 7.03616 4.03506 5.78591 5.2853C4.53567 6.53555 3.83329 8.23124 3.83329 9.99935C3.83329 11.7675 4.53567 13.4632 5.78591 14.7134C7.03616 15.9636 8.73185 16.666 10.5 16.666ZM10.5 1.66602C11.5943 1.66602 12.6779 1.88156 13.689 2.30035C14.7 2.71914 15.6187 3.33297 16.3925 4.10679C17.1663 4.88061 17.7802 5.79927 18.199 6.81032C18.6177 7.82137 18.8333 8.905 18.8333 9.99935C18.8333 12.2095 17.9553 14.3291 16.3925 15.8919C14.8297 17.4547 12.7101 18.3327 10.5 18.3327C5.89163 18.3327 2.16663 14.5827 2.16663 9.99935C2.16663 7.78921 3.0446 5.6696 4.6074 4.10679C6.17021 2.54399 8.28982 1.66602 10.5 1.66602ZM10.9166 5.83268V10.2077L14.6666 12.4327L14.0416 13.4577L9.66663 10.8327V5.83268H10.9166Z" fill="#F8F8FF" />
                                                        </svg>
                                                        <span>01:00</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-4 col-md-12">
                                    <div className="row">
                                        <div className="col-xl-12 col-md-6">
                                            <div className="anime-card st-2 mb-30 mb-none">
                                                <img src="assets/media/anime-card/img-16.png" alt />
                                                <div className="name">
                                                    <h1 className="h-30 bold color-white">Garden Words</h1>
                                                    <ul className="tag unstyled">
                                                        <li>Action</li>
                                                        <li>2021</li>
                                                        <li>EP-24</li>
                                                    </ul>
                                                </div>
                                                <div className="btn-block">
                                                    <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn-2">
                                                        <i className="far fa-play-circle" />
                                                        Watch Trailer
                                                    </a>
                                                    <div className="time">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width={21} height={20} viewBox="0 0 21 20" fill="none">
                                                            <path d="M10.5 16.666C12.2681 16.666 13.9638 15.9636 15.214 14.7134C16.4642 13.4632 17.1666 11.7675 17.1666 9.99935C17.1666 8.23124 16.4642 6.53555 15.214 5.2853C13.9638 4.03506 12.2681 3.33268 10.5 3.33268C8.73185 3.33268 7.03616 4.03506 5.78591 5.2853C4.53567 6.53555 3.83329 8.23124 3.83329 9.99935C3.83329 11.7675 4.53567 13.4632 5.78591 14.7134C7.03616 15.9636 8.73185 16.666 10.5 16.666ZM10.5 1.66602C11.5943 1.66602 12.6779 1.88156 13.689 2.30035C14.7 2.71914 15.6187 3.33297 16.3925 4.10679C17.1663 4.88061 17.7802 5.79927 18.199 6.81032C18.6177 7.82137 18.8333 8.905 18.8333 9.99935C18.8333 12.2095 17.9553 14.3291 16.3925 15.8919C14.8297 17.4547 12.7101 18.3327 10.5 18.3327C5.89163 18.3327 2.16663 14.5827 2.16663 9.99935C2.16663 7.78921 3.0446 5.6696 4.6074 4.10679C6.17021 2.54399 8.28982 1.66602 10.5 1.66602ZM10.9166 5.83268V10.2077L14.6666 12.4327L14.0416 13.4577L9.66663 10.8327V5.83268H10.9166Z" fill="#F8F8FF" />
                                                        </svg>
                                                        <span>01:00</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xl-12 col-md-6">
                                            <div className="anime-card st-2">
                                                <img src="assets/media/anime-card/img-17.png" alt />
                                                <div className="name">
                                                    <h1 className="h-30 bold color-white">One Piece</h1>
                                                    <ul className="tag unstyled">
                                                        <li>Action</li>
                                                        <li>2021</li>
                                                        <li>EP-24</li>
                                                    </ul>
                                                </div>
                                                <div className="btn-block">
                                                    <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn-2">
                                                        <i className="far fa-play-circle" />
                                                        Watch Trailer
                                                    </a>
                                                    <div className="time">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width={21} height={20} viewBox="0 0 21 20" fill="none">
                                                            <path d="M10.5 16.666C12.2681 16.666 13.9638 15.9636 15.214 14.7134C16.4642 13.4632 17.1666 11.7675 17.1666 9.99935C17.1666 8.23124 16.4642 6.53555 15.214 5.2853C13.9638 4.03506 12.2681 3.33268 10.5 3.33268C8.73185 3.33268 7.03616 4.03506 5.78591 5.2853C4.53567 6.53555 3.83329 8.23124 3.83329 9.99935C3.83329 11.7675 4.53567 13.4632 5.78591 14.7134C7.03616 15.9636 8.73185 16.666 10.5 16.666ZM10.5 1.66602C11.5943 1.66602 12.6779 1.88156 13.689 2.30035C14.7 2.71914 15.6187 3.33297 16.3925 4.10679C17.1663 4.88061 17.7802 5.79927 18.199 6.81032C18.6177 7.82137 18.8333 8.905 18.8333 9.99935C18.8333 12.2095 17.9553 14.3291 16.3925 15.8919C14.8297 17.4547 12.7101 18.3327 10.5 18.3327C5.89163 18.3327 2.16663 14.5827 2.16663 9.99935C2.16663 7.78921 3.0446 5.6696 4.6074 4.10679C6.17021 2.54399 8.28982 1.66602 10.5 1.66602ZM10.9166 5.83268V10.2077L14.6666 12.4327L14.0416 13.4577L9.66663 10.8327V5.83268H10.9166Z" fill="#F8F8FF" />
                                                        </svg>
                                                        <span>01:00</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* Trailer Area End */}
                    {/* Top Area Start */}
                    <section className="trending st-2 p-40">
                        <div className="container-fluid">
                            <h2 className="h-40 mb-40 bold">Top Anime</h2>
                            <div className="card-slider ">
                                <div className="card st-2">
                                    <div className="img-block mb-20">
                                        <img src="assets/media/anime-card/img-9.png" alt />
                                        <a href="movie-detail.html" className="cus-btn light">
                                            Stream Now
                                            <i className="far fa-play" />
                                        </a>
                                    </div>
                                    <div className="content">
                                        <h4 className="h-24 color-white bold">Steins Gate</h4>
                                        <ul className="tag unstyled">
                                            <li>Action</li>
                                            <li>2021</li>
                                            <li>EP-24</li>
                                            <li className="icon"><i className="fas fa-star" /></li>
                                            <li>8.5</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="card st-2">
                                    <div className="img-block mb-20">
                                        <img src="assets/media/anime-card/img-3.png" alt />
                                        <a href="movie-detail.html" className="cus-btn light">
                                            Stream Now
                                            <i className="far fa-play" />
                                        </a>
                                    </div>
                                    <div className="content">
                                        <h4 className="h-24 color-white bold">Hells Paradise</h4>
                                        <ul className="tag unstyled">
                                            <li>Action</li>
                                            <li>2021</li>
                                            <li>EP-24</li>
                                            <li className="icon"><i className="fas fa-star" /></li>
                                            <li>8.5</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="card st-2">
                                    <div className="img-block mb-20">
                                        <img src="assets/media/anime-card/img-18.png" alt />
                                        <a href="movie-detail.html" className="cus-btn light">
                                            Stream Now
                                            <i className="far fa-play" />
                                        </a>
                                    </div>
                                    <div className="content">
                                        <h4 className="h-24 color-white bold">Demon Slayer</h4>
                                        <ul className="tag unstyled">
                                            <li>Action</li>
                                            <li>2021</li>
                                            <li>EP-24</li>
                                            <li className="icon"><i className="fas fa-star" /></li>
                                            <li>8.5</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="card st-2">
                                    <div className="img-block mb-20">
                                        <img src="assets/media/anime-card/img-19.png" alt />
                                        <a href="movie-detail.html" className="cus-btn light">
                                            Stream Now
                                            <i className="far fa-play" />
                                        </a>
                                    </div>
                                    <div className="content">
                                        <h4 className="h-24 color-white bold">Arcane</h4>
                                        <ul className="tag unstyled">
                                            <li>Action</li>
                                            <li>2021</li>
                                            <li>EP-24</li>
                                            <li className="icon"><i className="fas fa-star" /></li>
                                            <li>8.5</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="card st-2">
                                    <div className="img-block mb-20">
                                        <img src="assets/media/anime-card/img-8.png" alt />
                                        <a href="movie-detail.html" className="cus-btn light">
                                            Stream Now
                                            <i className="far fa-play" />
                                        </a>
                                    </div>
                                    <div className="content">
                                        <h4 className="h-24 color-white bold">Fate Stay Night</h4>
                                        <ul className="tag unstyled">
                                            <li>Action</li>
                                            <li>2021</li>
                                            <li>EP-24</li>
                                            <li className="icon"><i className="fas fa-star" /></li>
                                            <li>8.5</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* Top Area Start */}
                    {/* Recently Area Start */}
                    <section className="trending p-40">
                        <div className="container-fluid">
                            <h2 className="h-40 mb-40">Shounen</h2>
                            <div className="card-slider ">
                                <div className="card st-2 bold">
                                    <div className="img-block mb-20">
                                        <img src="assets/media/anime-card/img-10.png" alt />
                                        <a href="movie-detail.html" className="cus-btn light">
                                            Stream Now
                                            <i className="far fa-play" />
                                        </a>
                                    </div>
                                    <div className="content">
                                        <h4 className="h-24 color-white bold">Black Bullet</h4>
                                        <ul className="tag unstyled">
                                            <li>Action</li>
                                            <li>2021</li>
                                            <li>EP-24</li>
                                            <li className="icon"><i className="fas fa-star" /></li>
                                            <li>8.5</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="card st-2">
                                    <div className="img-block mb-20">
                                        <img src="assets/media/anime-card/img-23.png" alt />
                                        <a href="movie-detail.html" className="cus-btn light">
                                            Stream Now
                                            <i className="far fa-play" />
                                        </a>
                                    </div>
                                    <div className="content">
                                        <h4 className="h-24 color-white bold">Your Lie in April</h4>
                                        <ul className="tag unstyled">
                                            <li>Action</li>
                                            <li>2021</li>
                                            <li>EP-24</li>
                                            <li className="icon"><i className="fas fa-star" /></li>
                                            <li>8.5</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="card st-2">
                                    <div className="img-block mb-20">
                                        <img src="assets/media/anime-card/img-24.png" alt />
                                        <a href="movie-detail.html" className="cus-btn light">
                                            Stream Now
                                            <i className="far fa-play" />
                                        </a>
                                    </div>
                                    <div className="content">
                                        <h4 className="h-24 color-white bold">Your Name</h4>
                                        <ul className="tag unstyled">
                                            <li>Action</li>
                                            <li>2021</li>
                                            <li>EP-24</li>
                                            <li className="icon"><i className="fas fa-star" /></li>
                                            <li>8.5</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="card st-2">
                                    <div className="img-block mb-20">
                                        <img src="assets/media/anime-card/img-25.png" alt />
                                        <a href="movie-detail.html" className="cus-btn light">
                                            Stream Now
                                            <i className="far fa-play" />
                                        </a>
                                    </div>
                                    <div className="content">
                                        <h4 className="h-24 color-white bold">Jujutsu Kaisen</h4>
                                        <ul className="tag unstyled">
                                            <li>Action</li>
                                            <li>2021</li>
                                            <li>EP-24</li>
                                            <li className="icon"><i className="fas fa-star" /></li>
                                            <li>8.5</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="card st-2">
                                    <div className="img-block mb-20">
                                        <img src="assets/media/anime-card/img-12.png" alt />
                                        <a href="movie-detail.html" className="cus-btn light">
                                            Stream Now
                                            <i className="far fa-play" />
                                        </a>
                                    </div>
                                    <div className="content">
                                        <h4 className="h-24 color-white bold">My Hero Academia</h4>
                                        <ul className="tag unstyled">
                                            <li>Action</li>
                                            <li>2021</li>
                                            <li>EP-24</li>
                                            <li className="icon"><i className="fas fa-star" /></li>
                                            <li>8.5</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* Recently Area Start */}
                </div>
                {/* Main Content End */}
                {/* Footer Area Start  */}
                \<Footer />
                {/* Footer Area End  */}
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

export default Home
