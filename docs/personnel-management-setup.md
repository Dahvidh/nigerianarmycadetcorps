# NACC personnel administration setup

## Included
- Firebase Authentication administrator sign-in; the former hardcoded frontend password is removed.
- Restricted personnel register for officers, cadets and instructors.
- Search and status filtering, dossier creation/editing, service-status updates and an activity log.
- Existing public verification routes under /verified are unchanged.

## Required Firebase setup
1. In Firebase Console, open Authentication > Sign-in method and enable Email/Password.
2. Create each administrator account under Authentication > Users. Do not create a public administrator signup page.
3. Copy the administrator user's UID. In Firestore, create a document in the admins collection whose document ID is exactly that UID. Set role to the string administrator and active to the boolean true. An optional displayName field may also be included.
4. In Firestore > Rules, publish the repository's firestore.rules contents. The rules preserve existing officer self-registration/read access while restricting personnel records to active administrators. The rules file is also configured in firebase.json for CLI deployment to project nacc-ad395.
5. Sign in at /admin/signin.

## Firestore data model
- officers: existing self-registration records. A signed-in user can create and read only their own document; client updates and deletes are denied by these rules.
- personnel: restricted records for officers, cadets and instructors. Each record includes personal identity, recruitment, service, education, training, conduct, commendations, property, document metadata and administrative remarks. History fields are JSON arrays of objects.
- personnelAudit: administrators can create and read audit events but cannot update or delete them.
- admins: administrator role documents, provisioned only through a trusted Firebase Console/operator process.

## Security and rollout
- Do not store passwords, detailed diagnoses, biometrics or unnecessary sensitive information in personnel records.
- Document metadata can be recorded, but binary file upload/storage is not implemented in this first release.
- Firestore Security Rules are the actual data-access boundary; the client-side role check is only a navigation safeguard.
- Provision and deactivate administrator records only through a trusted Firebase Console/operator process. Users cannot create their own admins documents.
- Existing public verification pages are intentionally unchanged. Review each public page to ensure it exposes only approved verification fields.
- Before production use, establish the organisation's data-controller responsibilities, lawful purpose, retention schedule and privacy notices. Test rules with Firebase Emulator Suite.
- For stronger audit integrity, move audit-event creation to a trusted server function and enable Firebase App Check.
