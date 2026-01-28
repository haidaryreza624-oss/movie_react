import MovieCard from "../MovieCard"
import { useState, useEffect } from "react"
import '../../css/Home.css'
import { searchMovies, getPopulerMovie } from "../../services/api"





function Home() {
    const [searchQuery, setSearchQuery] = useState("")
    const [loading, setLoading] = useState(true)
    const [iserr, setiserr] = useState(null)

    const [movies, setMovies] = useState([])
    useEffect(() => {
        const load_populer = async () => {
            try {
                const Data = await getPopulerMovie()
                console.log(Data)
                setMovies(Data)
            } catch (err) {
                console.log(err)
                setiserr(err)

            }
            finally {
                setLoading(false)
            }

        }


        load_populer()

    }, [])


    const handleSearch = async (e) => {
        e.preventDefault()
        if (!searchQuery.trim()) return
        if (loading) return
        try {
            const res = await searchMovies(searchQuery)
            console.log(res)
            setMovies(res)
            setiserr(null)

        } catch (error) {
            setiserr(error)
            console.log(error)

        } finally {
            setLoading(false)
        }



    }
    return <div className="home">
        <form onSubmit={handleSearch} className="search-form">
            <input
                type="text"
                placeholder="Search for movies..."
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-button">
                Search
            </button>
        </form>


        {iserr && <div>iserr</div>}
        {loading ? <div className="loading">Loading</div> : <div className="movies-grid">
            {movies.map(movie => (
                <MovieCard prop={movie} key={movie.id} />
            ))}
        </div>}

    </div>

}

export default Home