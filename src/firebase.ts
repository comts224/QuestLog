
import { initializeApp, getApps, getApp } from 'firebase/app'
import { connectAuthEmulator, getAuth } from 'firebase/auth'
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore'

// QuestLog Firebase 프로젝트 설정
const firebaseConfig = {
  apiKey: "AIzaSyCNVQevIllueNj8I9oih0h40ceOgzBb0d8",
  authDomain: "questlog-f1065.firebaseapp.com",
  projectId: "questlog-f1065",
  storageBucket: "questlog-f1065.firebasestorage.app",
  messagingSenderId: "666728030351",
  appId: "1:666728030351:web:ff490b39b16075b060d0fa"
}

// 로컬 테스트 전용 모드. 일반 npm run dev/build에서는 기존 실제 프로젝트를 유지합니다.
const useEmulator = import.meta.env.MODE === 'emulator'
if (useEmulator && !['localhost', '127.0.0.1'].includes(window.location.hostname)) {
  throw new Error('Firebase Emulator 모드는 로컬 주소에서만 실행할 수 있습니다.')
}
if (useEmulator) {
  firebaseConfig.projectId = 'demo-no-project'
  firebaseConfig.authDomain = 'demo-no-project.firebaseapp.com'
}

// Firebase 앱 중복 초기화 방지
const app = getApps().length > 0
  ? getApp()
  : initializeApp(firebaseConfig)

// Firebase Authentication (회원가입, 로그인, 로그아웃)
export const auth = getAuth(app)

// Cloud Firestore (퀘스트, 캐릭터, 일기장 데이터 저장)
export const db = getFirestore(app)

// 모의 로그인과 데이터가 실제 Firebase에 기록되지 않도록 두 서비스 모두 로컬에 연결합니다.
if (useEmulator) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
  console.info('[QuestLog] 로컬 Firebase Emulator 모드 — 실제 Firebase 데이터는 사용하지 않습니다.')
}
