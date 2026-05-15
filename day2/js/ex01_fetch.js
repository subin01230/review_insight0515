/*
  [실습] '데이터 가져오기' 버튼을 클릭했을 때, 주어진 url주소로 요청하고
         받아온 데이터를 화면에 출력해보기

    [구현순서]
    1. 버튼을 클릭했을 때 동작하는 구조 만들기
        - 클릭과 동장을 적용하기 위한 대상(HTML요소) 정보 가져오기
    

    2. url 주소로 데이터 받아오기
        https://jsonplaceholder.typicode.com/posts/1
    3. 받아온 데이터 웹 페이지에 출력하기
*/

const loadPostBtn = document.querySelector("#loadPostBtn");
const result = document.querySelector("#result");

loadPostBtn.addEventListener("click", async function() {

    //textContent: 화면 내용(텍스트만)을 바꿀 때 사용!
    result.textContent = "데이터를 불러오는 중...";

    let response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    let data = await response.json();

    console.log(data);
    console.dir(result); //HTML요소객체 확인


    //innerHTML : HTML태그까지 포함해서 화면 내용을 바꿀 때 사용!
    //템플릿문자열(백틱기호 ``) : 문자열 안에서 변수나 표현식을 쉽게 사용할 수 있도록 도와주는 기능
    //  -> ${변수명}
    result.innerHTML = `
        <h2>${data.title}</h2>
        <p>${data.body}</p>
    `;



}); 