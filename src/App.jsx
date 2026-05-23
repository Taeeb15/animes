import {BrowserRouter, Route, Routes} from "react-router-dom"
import Home from "./pages/Home"
import Animes from "./pages/Animes"
import Manga from "./pages/Manga"
import AnimeDetails from "./pages/AnimeDetails"
import MangaDetails from "./pages/MangaDetails"
function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/animes" element={<Animes/>}/>
            <Route path="/mangas" element={<Manga/>}/>
            <Route path="/animedetails/:id" element={<AnimeDetails/>}/>
            <Route path="/mangadetails/:id" element={<MangaDetails/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
