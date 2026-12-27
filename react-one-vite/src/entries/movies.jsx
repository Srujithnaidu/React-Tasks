import MovieEx from '../Tasks/MovieCards/MovieEx'
import '../Tasks/MovieCards/MovieCard.css'

let movieSet=[
      {url:"src/Tasks/MovieCards/movie-assests/dragon2.jpg"},
      {url:"src/Tasks/MovieCards/movie-assests/scene.jpg"},
      {url:"src/Tasks/MovieCards/movie-assests/ramayana.jpg"},
      {url:"src/Tasks/MovieCards/movie-assests/battha.jpg"},
      {url:"src/Tasks/MovieCards/movie-assests/om.jpg"},
      {url:"src/Tasks/MovieCards/movie-assests/jailer2.jpg"},
      {url:"src/Tasks/MovieCards/movie-assests/vrushakarma.jpg"},
      {url:"src/Tasks/MovieCards/movie-assests/irumudi.jpg"},
      {url:"src/Tasks/MovieCards/movie-assests/karuppu.jpg"},
      {url:"src/Tasks/MovieCards/movie-assests/dc.jpg"},
]

export default function App() {
  return (
  <div class="container">
    <h1 id="title">TOP 10 MOVIES</h1>
    <div className='displayMovies'>
      {movieSet.map((cv,i)=>{
        return(
          <MovieEx url={cv.url} index={i+1}/>
        )
      })
      }
    </div>
  </div>
  )
}
