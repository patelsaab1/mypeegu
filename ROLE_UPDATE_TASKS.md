# Role Update Tracker

## Scope Split (As Requested)

- Completed now: `mypeegu_special_educator`, `mypeegu_school_counsellor`
- Completed in this phase: `poc` role implementation (restricted pages + API guards + Self Assessment Baseline page/route)

## Completed In This Update

### Backend

- Added new role constants in `backend/startup/globalConstants.js`:
  - `mypeegu_special_educator`
  - `mypeegu_school_counsellor`
  - `poc` (constant added only; full implementation pending)
- Extended counselor role list to include MyPeegu SSE and MyPeegu School Counsellor.
- Added permission alias normalization in `backend/routes/myPeeguAdmin-portel/myPeeguFunctions.js` so:
  - MyPeegu SSE inherits SSE + School Counsellor mapped capability where existing SSE flow expects it.
  - MyPeegu School Counsellor inherits School Counsellor capability.
- Updated user-management flow in `backend/routes/myPeeguAdmin-portel/myPeeguUser.js`:
  - Same single-school restrictions applied to new mapped roles.
  - `user_id` prefix logic treats MyPeegu SSE same as SSE.
- Updated SSE access checks in:
  - `backend/middleware/validate.counselorManagement.js`
  - `backend/services/individual/individual.service.js`
  so MyPeegu SSE follows same API visibility/guard behavior as SSE.
- Updated assigned-school resolution in `backend/services/global-service.js` for new mapped roles.

### Frontend

- Added new role keys in `frontend/src/utils/globalConstants.js`:
  - `mypeeguSpecialEducator`
  - `mypeeguSchoolCounsellor`
  - `poc` (constant added only; feature pending)
- Updated counselor role labels/options and role handling in:
  - `frontend/src/pages/counsellors/counselorConstants.js`
  - `frontend/src/pages/counsellors/counsellorFunctions.js`
  - `frontend/src/pages/counsellors/Counsellors.jsx`
  - `frontend/src/pages/counsellors/AssignSchool.jsx`
  - `frontend/src/pages/Profile/Profile.jsx`
- Updated role checks in SSE/Counsellor-sensitive pages/components:
  - `frontend/src/pages/assessment/studentWellBeing/EditStudentWellBeing.jsx`
  - `frontend/src/pages/assessment/StudentCope/EditStudentsCope.jsx`
  - `frontend/src/pages/initiations/gandt/ComingSoon.jsx`
  - `frontend/src/components/commonComponents/CustomDialogWithBreadcrumbs.jsx`
  - `frontend/src/pages/assessment/teacherIRI/TeacherIRIAssessment.jsx`
  - `frontend/src/pages/assessment/TeacherProfiling/TeacherProfilingAssessment.jsx`
  - `frontend/src/pages/initiations/individualCase/IndividualCase.jsx`

## POC Implementation (Completed)

### Backend

- Added strict POC whitelist behavior in `backend/middleware/validate.management.js`:
  - `viewSchool`: allows POC only on `/listschool`, `/viewallschool`
  - `viewClassroom`: allows POC only on `/listclassForStudents`, `/listsections`
  - `viewStudents`: allows POC only on `/liststudents`, `/viewallstudents`
  - all other endpoints using these guards return `notAuthorised` for POC
- Added `viewSelfAssessmentBaseline` middleware for baseline route.
- Added new endpoint in `backend/routes/common/commonApis.js`:
  - `GET /resources/v1/self-assessment-baseline` (POC-only)

### Frontend

- Added new route path:
  - `routePaths.selfAssessmentBaseline = '/dashboard/self-assessment-baseline'`
- Added new page:
  - `frontend/src/pages/selfAssessmentBaseline/SelfAssessmentBaseline.jsx` (blank placeholder)
- Added route in `frontend/src/App.js` for new page.
- Added strict POC route guarding in `frontend/src/ProtectedRoute.jsx`:
  - allows only:
    - `/dashboard/academic/schools`
    - `/dashboard/academic/students`
    - `/dashboard/self-assessment-baseline`
  - redirects all other dashboard paths to schools.
- Updated `frontend/src/pages/dashboard/Dashboard.jsx` sidebar:
  - POC sees only:
    - Schools
    - Students
    - Self Assessment Baseline
- Updated `frontend/src/pages/dashboardContent/DashboardContent.jsx`:
  - POC sees only quick links for the 3 allowed pages.
- Updated `frontend/src/pages/academic/school/Schools.jsx`:
  - POC can view schools list UI.
- Updated `frontend/src/pages/academic/students/Students.jsx`:
  - POC can view students list UI.
  - edit/upload actions remain hidden for POC.
