// 영화 목록 보기 버튼을 찾습니다.
const loadMovieBtn = document.querySelector("#loadMovieBtn");

// 영화 카드들이 들어갈 영역을 찾습니다.
const movieList = document.querySelector("#movieList");

// 2교시에서 JSON 데이터를 보여주던 영역입니다.
const movieConsole = document.querySelector("#movieConsole");

// TMDB API 인증 토큰입니다.
const TMDB_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4NTk2YTJhZTM4NmIzMzgzZWQ5OWQyNTI0YjFkYTE0MSIsIm5iZiI6MTY3NDA0MzM4My4xNiwic3ViIjoiNjNjN2RmZjcxNDJlZjEwMDhhNTNjMGE3Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.G6UYpmYXcuZL5erb9HF1Spqx8GInYysr4HeRnf_dM7E";

// 인기 영화 목록 API 주소입니다.
const TMDB_URL = "https://api.themoviedb.org/3/movie/popular?language=ko-KR&page=1";

// TMDB 이미지 주소의 앞부분입니다.
// API 응답의 poster_path는 이미지 주소의 뒷부분만 제공합니다.
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

// 버튼 클릭 시 영화 데이터를 가져와 화면에 출력합니다.
loadMovieBtn.addEventListener("click", async function () {
  // 데이터를 가져오는 동안 보여줄 임시 문구입니다.
  movieList.innerHTML = "<p>영화 정보를 가져오는 중입니다.</p>";

  // TMDB API에 영화 데이터를 요청합니다.
  const response = await fetch(TMDB_URL, {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${TMDB_TOKEN}`
    }
  });

  // 응답을 JavaScript 객체로 변환합니다.
  const data = await response.json();

  console.log(data);

  // 실습 1: 영화 목록 배열을 가져옵니다.
  // TMDB 응답에서 실제 영화 목록은 data.results에 있습니다.
  const movies = data.results; // 영화 목록 배열

  // 기존 로딩 문구를 지웁니다.
  movieList.innerHTML = "";

  // movies는 여러 영화가 들어 있는 배열입니다.
  // forEach는 배열 안의 데이터를 하나씩 꺼내 반복 실행합니다.
  movies.forEach(function (movie) {
    // 실습 2: 포스터 이미지 주소를 완성합니다.
    // IMAGE_BASE_URL과 movie.poster_path를 합치면 실제 이미지 주소가 됩니다.
    const posterUrl = IMAGE_BASE_URL + movie.poster_path;

    // document.createElement()는 HTML 태그를 JavaScript로 새로 만듭니다.
    const card = document.createElement("article"); 

    // CSS 적용을 위해 class 이름을 붙입니다.
    card.className = "movie-card";

    // 실습 3: 카드 안에 이미지, 제목, 개봉일을 넣습니다.
    // movie.title은 영화 제목입니다.
    // movie.release_date는 개봉일입니다.
    card.innerHTML = `
      <img src="${posterUrl}" alt="${movie.title} 포스터">
      <h2>${movie.title}</h2>
      <p>개봉일: ${movie.release_date}</p>
    `;

    // 완성된 카드를 movieList 영역 안에 추가합니다.
    movieList.appendChild(card);
  });
});