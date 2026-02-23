const path = new URLSearchParams(window.location.search)

let id = path.get("id")
let movie = null
let data = movies

for (let i = 0; i < data.length; i++) {
    if (data[i].id === id) {
        movie = data[i]
    }
}

let vaqt = new Date(movie.release_date * 1000)
let kun = String(vaqt.getDate()).padStart(2, "0")
let oy = String(vaqt.getMonth() + 1).padStart(2, "0")
let yil = vaqt.getFullYear()

let YaratilganSana = `${kun}.${oy}.${yil}`



document.body.innerHTML += `

    <div class="movie-page">

        <div class="top"><a href="./index.html"><p>Back</p></a></div>

        <div class="mid">

          <div class="image-container">
            <img class="page-img" src="${movie.poster}jpg">
            <div class="play-icon"><i class="fas fa-play"></i></div>
          </div>

            <div class="right">

                <p class="new">NEW EPISODES</p>

                <h1 class="title">${movie.title}</h1>

                <div class="about-all">

                    <p class="mov">Movie</p>

                    <p class="hd">HD</p>

                    <p>${movie.genres}</p>

                    <div class="hours">2h 10m</div>

                    <div class="data">${YaratilganSana}</div>

                </div>

            <div class="about-bot">

                <p>${movie.overview}</p>

            </div>
            </div>


        </div>

    </div>

`