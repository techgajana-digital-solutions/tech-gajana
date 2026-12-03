'use client'

import { getFirebaseFirestore } from './firebase'

export type SubmissionCollection =
  | 'digital_transformation_enquiries'
  | 'live_mentorship_course_enquiries'
  | 'research_publishing_enquiries'
  | 'event_enquiries'
  | 'career_applications'

export async function createSubmission(
  collectionName: SubmissionCollection,
  idField: 'enquiryId' | 'submissionId' | 'applicationId',
  data: Record<string, unknown>,
) {
  const [{ collection, doc, serverTimestamp, setDoc }, db] = await Promise.all([
    import('firebase/firestore'),
    getFirebaseFirestore(),
  ])
  const documentRef = doc(collection(db, collectionName))

  try {
    await setDoc(documentRef, {
      ...data,
      [idField]: documentRef.id,
      status: 'New',
      createdAt: serverTimestamp(),
    })
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      const code = typeof error === 'object' && error !== null && 'code' in error
        ? error.code
        : 'unknown'
      console.error('Firestore submission failed', { collectionName, idField, code })
    }
    throw error
  }

  return documentRef.id
}
