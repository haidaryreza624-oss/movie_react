
import '../css/MovieCard.css'
function MovieCard(prop) {
    function onFavoriteClick() {
        console.log()
    }
    return (

        <div className="movie-card">
            <div className="movie-poster">
                <img src={`https://image.tmdb.org/t/p/w500${prop.prop.poster_path}`} alt={prop.prop.title} />
                <div className="movie-overlay">
                    <button className="facorite-btn" onClick={onFavoriteClick}>
                        🤍
                    </button>
                </div>
            </div>

            <div className="movie-info">
                <h3>{prop.prop.title}</h3>
                <p>{prop.prop.release_date.split("-")[0]}</p>

            </div>
        </div>

    )
}


export default MovieCard