/* =========================================================
   빅발리볼 토너먼트 - 설정 파일
========================================================= */
export const firebaseConfig = {
  apiKey: "AIzaSyASAQzqbFW46_qRtEeqmPnrZAPJKjgQZac",
  authDomain: "maseok-sportsday.firebaseapp.com",
  databaseURL: "https://maseok-sportsday-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "maseok-sportsday",
  storageBucket: "maseok-sportsday.firebasestorage.app",
  messagingSenderId: "235993027427",
  appId: "1:235993027427:web:f8a89bdb0fcdcf91b03956"
};

export const APP = {
  title: "1학년 빅발리볼 토너먼트",
  subtitle: "2026 1학년 학급 대항전",        // 상품 안내 등 자유롭게 수정
  dbRoot: "bigvolley",                      // 데이터베이스 안의 저장 위치 (규칙의 "bigvolley"와 같아야 함)
  teacherEmail: "teacher@bigvolley.app"     // Firebase Authentication에 만든 교사 계정 이메일
};
