/**
 * =========================================
 * AI 감정분석 프로젝트 - 프론트엔드 자바스크립트
 * =========================================
 * 이 파일은 사용자의 클릭, 타이핑 등 화면에서의 이벤트를 처리합니다.
 */

// 1. HTML에 있는 중요한 요소(태그)들을 자바스크립트로 가져옵니다.
const textarea = document.querySelector("#sentimentText");
const analyzeButton = document.querySelector("#analyzeButton");
const errorMessage = document.querySelector("#errorMessage");

const modalBackdrop = document.querySelector("#resultModalBackdrop");
const modalConfirmButton = document.querySelector("#modalConfirmButton");

const resultLabel = document.querySelector("#resultLabel");
const resultConfidence = document.querySelector("#resultConfidence");
const resultReason = document.querySelector("#resultReason");

// 2. 에러 메시지를 화면에 보여주거나 숨기는 함수입니다.
function showError(message) {
  if (message) {
    errorMessage.textContent = message;
    errorMessage.style.display = "block"; // 화면에 보이기
  } else {
    errorMessage.style.display = "none"; // 화면에서 숨기기
  }
}

// 3. 모달(결과창)을 열고 닫는 함수입니다.
function openModal() {
  modalBackdrop.style.display = "flex"; // flex를 주면 화면 가운데 정렬이 됩니다.
}

function closeModal() {
  modalBackdrop.style.display = "none";
}

// 확인 버튼이나 모달 바깥쪽을 클릭하면 모달이 닫히도록 설정합니다.
modalConfirmButton.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (event) => {
  // 모달 내용물이 아닌 바깥쪽(배경)을 클릭했을 때만 닫히게 합니다.
  if (event.target === modalBackdrop) {
    closeModal();
  }
});

// ESC 키를 눌러도 모달이 닫히도록 설정합니다.
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

// 4. 감성별로 글자 색상을 다르게 적용하기 위한 맵(Map)입니다.
const sentimentClasses = {
  positive: "text-positive",
  negative: "text-negative",
  neutral: "text-neutral"
};

// 5. 사용자가 '감성분석' 버튼을 클릭했을 때 실행되는 핵심 로직입니다.
analyzeButton.addEventListener("click", async () => {
  // 사용자가 입력한 텍스트를 가져오고 앞뒤 공백을 없앱니다(trim).
  const text = textarea.value.trim();

  // --- [1단계: 입력값 검사(유효성 검증)] ---
  if (!text) {
    showError("분석할 텍스트를 입력해주세요.");
    return; // 함수 종료
  }

  if (text.length > 1000) {
    showError("텍스트는 최대 1,000자까지 입력할 수 있습니다.");
    return; // 함수 종료
  }

  // 문제가 없으면 기존 에러 메시지를 숨깁니다.
  showError("");

  // --- [2단계: 로딩 상태 표시] ---
  // 서버에 요청을 보내는 동안 사용자가 버튼을 또 누르지 못하게 막고 글자를 바꿉니다.
  analyzeButton.disabled = true;
  analyzeButton.textContent = "분석 중...";

  try {
    // --- [3단계: 서버로 데이터 전송 및 분석 결과 받기] ---
    // 백엔드 서버의 API로 텍스트를 담아 전송(POST)합니다.
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text: text })
    });

    // 서버가 보내준 JSON 응답을 해독합니다.
    const result = await response.json();

    // 통신은 성공했지만 서버에서 에러(400 등)를 보냈을 경우
    if (!response.ok) {
      throw new Error(result.message || "감성 분석 중 문제가 발생했습니다.");
    }

    // 성공적으로 데이터를 받았다면 변수에 담습니다.
    const responseData = result.data;

    // --- [4단계: 결과를 모달에 채워넣기] ---
    resultLabel.textContent = responseData.sentimentLabel;
    
    // 기존에 있던 색상 클래스를 모두 지우고, 상황에 맞는 색상 클래스를 추가합니다.
    resultLabel.classList.remove("text-positive", "text-negative", "text-neutral");
    resultLabel.classList.add(sentimentClasses[responseData.sentiment]);

    resultConfidence.textContent = `신뢰도 ${responseData.confidence}%`;
    resultReason.textContent = responseData.reason;

    // 결과창(모달) 띄우기
    openModal();

  } catch (error) {
    // 만약 서버 통신 중 에러가 났거나 위에서 throw로 던진 에러가 있으면 화면에 표시합니다.
    showError(error.message);
  } finally {
    // --- [5단계: 로딩 상태 해제] ---
    // 성공하든 실패하든 끝났으면 버튼을 다시 원래대로 돌려놓습니다.
    analyzeButton.disabled = false;
    analyzeButton.textContent = "감성분석";
  }
});
