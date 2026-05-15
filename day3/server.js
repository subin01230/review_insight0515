/**
 * =========================================
 * AI 감정분석 프로젝트 - 최종 백엔드 서버
 * =========================================
 * 1. OpenAI API를 통한 실제 감정 분석
 * 2. 보안을 위한 사용자 데이터 암호화 (AES-256-CBC)
 * 3. 분석 결과 및 암호화된 데이터를 Supabase에 저장
 */

const express = require("express");
const cors = require("cors");
const path = require("path");
const { OpenAI } = require("openai"); // OpenAI 라이브러리 추가
require("dotenv").config(); // .env 파일의 환경변수 로딩

// 우리가 직접 만든 유틸리티 모듈들을 불러옵니다.
const { encrypt } = require("./lib/encryption"); 
const supabase = require("./lib/supabase");

const app = express();
const PORT = 3000;

// OpenAI 클라이언트 초기화
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// 미들웨어 설정
app.use(cors());
app.use(express.json());

// 정적 파일 서빙 (프론트엔드 연결)
app.use(express.static(path.join(__dirname, "public")));

/**
 * [POST] /api/analyze
 * 실제 감정 분석 및 데이터 저장을 수행하는 메인 API입니다.
 */
app.post("/api/analyze", async (req, res) => {
  const { text } = req.body;

  // 1. 입력값 검증
  if (!text || text.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "분석할 텍스트를 입력해주세요."
    });
  }

  try {
    // 2. OpenAI API를 사용하여 감정 분석 수행
    // gpt-4o-mini 모델을 사용하여 빠르고 정확하게 분석합니다.
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `당신은 한국어 텍스트의 감성을 분석하는 전문 AI입니다.
          입력 문장을 분석하여 반드시 아래의 JSON 형식으로만 응답하세요.
          
          응답 형식:
          {
            "sentiment": "positive | negative | neutral",
            "confidence": 0-100 사이의 숫자,
            "reason": "분석 이유를 한국어로 2~3문장 작성"
          }`
        },
        {
          role: "user",
          content: `다음 텍스트의 감성을 분석하세요: "${text}"`
        }
      ],
      response_format: { type: "json_object" } // JSON 형식의 응답을 강제합니다.
    });

    // AI의 응답 결과 파싱
    const aiResponse = JSON.parse(completion.choices[0].message.content);
    
    // 감정 코드(영어)를 한글 라벨로 변환
    const sentimentLabelMap = {
      positive: "긍정",
      negative: "부정",
      neutral: "중립"
    };
    const sentimentLabel = sentimentLabelMap[aiResponse.sentiment];

    // 3. 사용자 데이터 암호화 (보안 규칙 준수)
    // 데이터베이스에 저장하기 전, 원본 텍스트를 암호화합니다.
    const encryptedText = encrypt(text);

    // 4. Supabase 데이터베이스에 저장
    // 비동기로 저장하되, 저장 실패가 사용자 경험을 방해하지 않도록 처리합니다.
    supabase.from('sentiment_analyses').insert([
      {
        input_text: encryptedText, // 암호화된 텍스트 저장
        sentiment: aiResponse.sentiment,
        sentiment_label: sentimentLabel,
        confidence: aiResponse.confidence,
        reason: aiResponse.reason
      }
    ]).then(({ error }) => {
      if (error) console.error("⚠️ DB 저장 중 오류 발생:", error.message);
      else console.log("✅ 분석 결과가 성공적으로 저장되었습니다.");
    });

    // 5. 프론트엔드로 최종 결과 반환
    res.json({
      success: true,
      data: {
        sentiment: aiResponse.sentiment,
        sentimentLabel: sentimentLabel,
        confidence: aiResponse.confidence,
        reason: aiResponse.reason
      }
    });

  } catch (error) {
    console.error("🚨 API 처리 중 에러 발생:", error);
    res.status(500).json({
      success: false,
      message: "감성 분석 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요."
    });
  }
});

// 서버 실행 (Vercel 환경이 아닐 때만 로컬에서 실행)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 AI감정분석 서버가 실행되었습니다! http://localhost:${PORT}`);
  });
}

// Vercel 서버리스 환경을 위해 app 모듈 내보내기
module.exports = app;
