// 실습 1: 로그인 버튼을 선택합니다.
// document.querySelector("#아이디명") 형태로 HTML 요소를 찾을 수 있습니다.
const loginBtn = document.querySelector("#loginBtn");

// 실습 2: 로그인 버튼이 있는 페이지에서만 코드가 실행되도록 확인합니다.
if (loginBtn) {

  // 실습 3: 버튼을 클릭했을 때 실행할 함수를 연결합니다.
  // 이벤트: 브라우저와 상호작용하는 행위
  // 이벤트 핸들러: 이벤트가 발생했을 때 동작하는 함수

  loginBtn.addEventListener("click", function () {
    // 실습 4: 아이디 입력칸의 값을 가져옵니다.
    // 사용자가 입력한 입력칸의 값은 .value로 가져옵니다.
    const loginId =
      document.querySelector("#loginId").value; /* 입력값 가져오기 */

    // 실습 5: 비밀번호 입력칸의 값을 가져옵니다.
    const loginPw =
      document.querySelector("#loginPw").value; /* 입력값 가져오기 */

    console.log(loginId, loginPw);

    // 실습 6: 아이디 또는 비밀번호가 비어 있는지 확인합니다.
    // 빈 문자열은 ""로 표현합니다.
    // === (일치 연산자): 자료형과 값이 같은지 비교하는 연산
    if (loginId === "" || loginPw === "") {
      alert("아이디와 비밀번호를 입력하세요.");

      // return: if문을 여기서 끝내겠다. 
      // if문이 true인 경우는 return 아래의 코드는 실행되지 않도록 한다.
      return;
    }

    //실습 7: 입력값이 정상이라면 alert로 로그인 메시지를 보여줍니다.
    alert(loginId + "님, 로그인 버튼을 클릭했습니다.");
  });
}