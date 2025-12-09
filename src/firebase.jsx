import firebase from 'firebase/app'
import 'firebase/auth'

const firebaseConfig = {
  apiKey: 'AIzaSyDzr_U2qCplMMvgbUtBW7gcxih-tF69RAY',
  authDomain: 'otp-gen-eeac7.firebaseapp.com',
  projectId: 'otp-gen-eeac7',
  storageBucket: 'otp-gen-eeac7.firebasestorage.app',
  messagingSenderId: '828322843864',
  appId: '1:828322843864:web:06653614d010e702a41bad',
}

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig)
}

export default firebase
