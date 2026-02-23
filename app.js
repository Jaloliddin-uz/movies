const select = document.querySelector(".select");


const buycard = document.querySelector('.buy-card');
const select2 = document.querySelector('.sort');
const search = document.querySelector('.search');

select.addEventListener("change", function () {
  let jenre = select.value;
  let tanlanganKinolar = [];

  if (jenre) {
    movies.forEach(function (element, index, array) {
      let janrlar = element.genres;

      janrlar.forEach(function (janr) {
        if (select.value == janr) {
          tanlanganKinolar.push(element);
        }
      });
    });
  }

  render(tanlanganKinolar);
});


select2.addEventListener('change', function () {

  let sortedsel = movies;

  if (select2.value === 'a-z') {
    sortedsel.sort((a, z) => z.title.toLowerCase() > a.title.toLowerCase() ? -1 : 1);

  }

  else if (select2.value === 'z-a') {
    sortedsel.sort((a, z) => z.title.toLowerCase() > a.title.toLowerCase() ? 1 : -1);
  }


  render(sortedsel);
});





search.addEventListener('input', function () {


  const kichkina = search.value.toLowerCase();

  let serfiltered = movies.filter(function (movie) {
    return movie.title.toLowerCase().includes(kichkina);
  })

  render(serfiltered);

})




render(movies);





function render(array) {
  const moviess = document.querySelector(".kinolar");
  moviess.innerHTML = "";

  array.forEach(function (element) {


    let vaqt = new Date(element.release_date * 1000)
    let kun = String(vaqt.getDate()).padStart(2, "0")
    let oy = String(vaqt.getMonth() + 1).padStart(2, "0")
    let yil = vaqt.getFullYear()

    let YaratilganSana = `${kun}.${oy}.${yil}`
    
    moviess.innerHTML += `
<div class="movie-card">

<a class="more" href="./details.html?id=${element.id}">

  <li class="movie-card">
  <div class="content-card">
    <img src="${element.poster}jpg">
    <span class="shadow"></span>
    <div class="content">
      <h1>${element.title}</h1>
      <p class="date">${YaratilganSana}</p>
      <b>2h 10m</b>
      <div class="stars">
        <span class="fa fa-star checked"></span>
        <span class="fa fa-star checked"></span>
        <span class="fa fa-star checked"></span>
        <span class="fa fa-star checked"></span>
        <span class="fa fa-star"></span>
      </div>
      <div class="hex-tag">
        <div class="tag">
          #action
        </div>
        <div class="tag">
          #romantic
        </div>
        <div class="tag">
          #family
        </div>
      </div>
      <i class="fa fa-angle-up"></i>
    </div>
  </div>
  <!----content card--->

  

  
  <div class="watch-card">
    <button>watch now</button>
  </div>
  <!----watch card---->
</li>
</a>
</div>
`;

  });
}







