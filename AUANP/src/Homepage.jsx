import { useNavigate } from "react-router-dom";
import './homepage.css';
import './homepagemanga.css';

import { useState, useEffect, use } from "react";
import icons from './assets/icons.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight, faAngleLeft } from '@fortawesome/free-solid-svg-icons';
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { useRef } from "react";

function Homepage() {

    const navigate = useNavigate();
    const [datar, setData] = useState([]);
    const [common, setCommon] = useState([]);
    const visibleCounts = 3;
    const [length, setLength] = useState(0);
    const containerRefs = useRef([]);
    const [search, setSearch] = useState("");
    const [searchResults, setSearchResults] = useState([]);



    useEffect(() => {
        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    } else {
                        entry.target.classList.remove('visible');
                    }
                });
            },
            {
                threshold: 0.2
            }
        );

        const elements = document.querySelectorAll('.scroll-animate');
        elements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, [common]);


    useEffect(() => {
        if (search.length < 2) {
            setSearchResults([]);
            return;
        }

        const searchManga = async () => {
            try {
                const res = await fetch(`http://localhost:3000/search/${search}`);
                const data = await res.json();
                setSearchResults(data.datas);
            } catch (err) {
                console.error("Search error:", err);
            }
        };

        searchManga();
    }, [search]);


    const logout = () => {
        localStorage.removeItem("isLoggedIn");
        navigate('/');
    }

    useEffect(() => {
        fetchManga();
        fetchCommon();
    }, []);

    async function fetchManga() {
        const res = await fetch('http://localhost:3000/popular');
        const data = await res.json();
        setData(data.datas);
        console.log(data.datas);
    }

    async function fetchCommon() {
        const res = await fetch('http://localhost:3000/main');
        const data = await res.json();
        setCommon(data.datas);
        console.log(data.datas);
    }



    const nextSlider = () => {
        if (length >= datar.length - 1) {
            setLength(0);
        } else {
            setLength(prev => prev + 1);
        }
    };

    const prevSlider = () => {
        if (length <= 0) {
            setLength(datar.length - 1);
        } else {
            setLength(prev => prev - 1);
        }
    };


    const openManga = async (val) => {
        const chaptersRes = await fetch(
            `https://api.mangadex.org/chapter?manga=${val.id}&limit=1&translatedLanguage[]=en`
        );
        const chaptersData = await chaptersRes.json();
        const firstChapterId = chaptersData.data[0].id;

        navigate(`/chapter/${firstChapterId}/${val.id}`);
    };

  const displayManga = search.length > 1 ? searchResults : common;


    return (
        <>
            <div className="wrapper">

                <section className="homepage-section">
                    <header>
                        <ul className="navbar">
                            <img src={icons} alt="" />
                            <li>HOME</li>
                            <li>ABOUT US</li>
                            <li onClick={logout}>LOGOUT</li>
                        </ul>
                    </header>

                    <div className="popular-box">
                        <div className="panel-box-wrapper">
                            {datar.slice(length, length + 1).map((val, index) => {
                                return (
                                    <div
                                        className="panel-box"
                                        key={index}
                                        style={{ backgroundImage: `url(${val.cover})` }}
                                    >
                                        <div className="panel-overlay"></div>

                                        <div className="panels-div">
                                            <img src={val.cover} className="panels" />

                                            <div className="details">
                                                <h2 className="manga-title">{val.title || "LOADING...."} </h2>
                                                <p>Description: {val.description}</p>
                                                <h1>{val.rating}</h1>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}

                            {/* SLIDER CONTROLS */}
                            <div className="slider">
                                <FontAwesomeIcon
                                    icon={faAngleLeft}
                                    className="slider-icon"
                                    onClick={prevSlider}
                                />
                                <FontAwesomeIcon
                                    icon={faAngleRight}
                                    className="slider-icon"
                                    onClick={nextSlider}
                                />
                            </div>


                            <div className="search-overlay">
                                <FontAwesomeIcon icon={faSearch} className="search-icon" />
                                <input type="text" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)}></input>
                            </div>
                        </div>

                    </div>

                </section>

                <section className="manga-sections">
                    <div className="manga-wrapper">
                        <div className="pops scroll-animate">
                            <h1>Latest Mangas</h1>
                            <p>Lists of latest mangas and manhwas coming in 2025.</p>
                        </div>

                        <div className="manga-overlay">
                            {common.slice(0, 7).map((val, index) => (
                                <div
                                    className="manga-container scroll-animate"
                                    key={index}
                                    ref={el => (containerRefs.current[index] = el)}
                                    onClick={() => openManga(val)}
                                >
                                    <img src={val.cover} />
                                </div>
                            ))}
                        </div>

                        <div className="pops scroll-animate">
                            <h1>Lists of Mangas and Manhwas in 2025</h1>
                            <p>Lists of latest mangas and manhwa in 2025.</p>
                        </div>

                        <div className="manga-overlay2 scroll-animate">
                            {common.slice(7, 23).map((val, index) => (
                                <div
                                    className="manga-container2 scroll-animate"
                                    key={index}
                                    onClick={() => openManga(val)}
                                >
                                    <img src={val.cover} />
                                    <h3>{val.title}</h3>
                                    <p></p>
                                </div>
                            ))}

                        </div>

                        <div className="pops scroll-animate">
                            <h1>Recommended</h1>
                            <p>recommended list yeash.</p>
                        </div>

                        <div className="manga-overlay2 scroll-animate">
                            {displayManga.slice(0, 12).map((val, index) => (
                                <div
                                    className="manga-container2"
                                    key={index}
                                    onClick={() => openManga(val)}
                                >
                                    <img src={val.cover} />
                                    <h3>{val.title}</h3>
                                    <p></p>
                                </div>
                            ))}

                        </div>
                    </div>
                </section>

            </div>

        </>
    )
}

export default Homepage;
