'use client'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: 'techgajana-website.firebaseapp.com',
  projectId: 'techgajana-website',
  storageBucket: 'techgajana-website.appspot.com',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

export class FirebaseConfigurationError extends Error {
  constructor() {
    super('Firebase configuration is missing from this build.')
    this.name = 'FirebaseConfigurationError'
  }
}

export async function getFirebaseFirestore() {
  const missing = Object.entries(firebaseConfig)
    .filter(([, value]) => !value)
    .map(([key]) => key)

  if (missing.length) {
    throw new FirebaseConfigurationError()
  }

  const [{ getApp, getApps, initializeApp }, { getFirestore }] = await Promise.all([
    import('firebase/app'),
    import('firebase/firestore'),
  ])
  const app = getApps().length ? getApp() : initializeApp(firebaseConfig)
  return getFirestore(app)
}
