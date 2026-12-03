'use client'

import { collection, doc, serverTimestamp, setDoc } from 'firebase/firestore'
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
  const db = getFirebaseFirestore()
  const documentRef = doc(collection(db, collectionName))

  await setDoc(documentRef, {
    ...data,
    [idField]: documentRef.id,
    status: 'New',
    createdAt: serverTimestamp(),
  })

  return documentRef.id
}
