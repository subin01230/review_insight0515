/**
 * verify_db.js
 * 데이터베이스에 저장된 데이터가 암호화되어 있는지 직접 확인합니다.
 */
const supabase = require('./lib/supabase');

async function verify() {
  console.log('🔍 데이터베이스의 최근 데이터를 조회합니다...');
  
  const { data, error } = await supabase
    .from('sentiment_analyses')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(1);

  if (error) {
    console.error('❌ 조회 중 오류 발생:', error.message);
    return;
  }

  if (data && data.length > 0) {
    const row = data[0];
    console.log('✅ 최신 데이터 조회 성공!');
    console.log('-------------------------------------------');
    console.log('감정 결과:', row.sentiment_label);
    console.log('저장된 텍스트 (input_text):', row.input_text);
    console.log('-------------------------------------------');
    
    // 암호화된 형식인지 확인 (iv:data 형태)
    if (row.input_text.includes(':')) {
      console.log('🛡️  확인 완료: 데이터가 암호화되어 안전하게 저장되었습니다.');
    } else {
      console.log('⚠️  경고: 데이터가 암호화되지 않은 평문으로 저장되었습니다.');
    }
  } else {
    console.log('데이터가 존재하지 않습니다.');
  }
}

verify();
