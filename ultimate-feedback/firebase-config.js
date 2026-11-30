// =====================================================================
// 🥏 얼티미트 긍정 피드백 웹앱 - Firebase 설정 파일
//  이 파일만 고치면 돼요. (index.html은 건드리지 않아도 됩니다)
// =====================================================================

// ① Firebase 콘솔 → 프로젝트 설정(톱니바퀴) → 내 앱(</>) → "SDK 설정 및 구성"의
//    firebaseConfig 값을 그대로 복사해서 아래에 붙여 넣으세요.
export const firebaseConfig = {
  apiKey: "AIzaSyBBspFbxOKl5yQ72q7KtyFpFxwnFx-xFSU",
  authDomain: "ultimate-feedback.firebaseapp.com",
  projectId: "ultimate-feedback",
  storageBucket: "ultimate-feedback.firebasestorage.app",
  messagingSenderId: "271391275074",
  appId: "1:271391275074:web:18d42364d8d38db5ee55db"
};

// ② Firebase 콘솔 → Authentication → 사용자 추가 에서 만든 '교사 계정' 이메일
//    (firestore.rules 파일 맨 위의 이메일과 똑같이 적어 주세요)
export const TEACHER_EMAIL = "gydnjshw@naver.com";

// ③ 교사 모드 비밀번호 보조 글자
//    앱 교사 모드에서는 50017만 입력하면, 앱이 뒤에 아래 글자를 붙여 Firebase에 보내요.
//    그래서 Firebase Authentication의 교사 계정 비밀번호는  50017uf  로 만들어 주세요.
export const TEACHER_PW_SUFFIX = "uf";
