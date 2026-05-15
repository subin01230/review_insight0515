/**
 * =========================================
 * lib/supabase.js
 * =========================================
 * Supabase 데이터베이스와 통신하기 위한 클라이언트를 설정합니다.
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// 필수 정보가 없는 경우 에러를 발생시켜 미리 알려줍니다.
if (!supabaseUrl || !supabaseServiceKey) {
  console.error('⚠️ .env 파일에 SUPABASE_URL 또는 SUPABASE_SERVICE_ROLE_KEY가 설정되지 않았습니다.');
}

/**
 * Supabase 클라이언트 생성
 * Service Role Key를 사용하므로 RLS(Row Level Security)를 우회하여 
 * 서버에서 모든 권한으로 DB 작업을 수행할 수 있습니다.
 */
const supabase = createClient(supabaseUrl, supabaseServiceKey);

module.exports = supabase;
