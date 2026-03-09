import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from "./context/AuthContext";
import { PublicRoute, PrivateRoute, RoleBasedRoute, StrictRoleRoute } from './utils/RoleBasedRoute';
import AuthService from './utils/AuthService';
import ErrorBoundary from './components/ErrorBoundary';

// Eagerly loaded (rendered on every page)
import Navbar from './pages/Navbar/Navbar';
import Footer from './pages/Main/Footer';

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
      <p className="text-blue-800 font-medium">Loading...</p>
    </div>
  </div>
);

// Lazy-loaded route components
const HomePage = React.lazy(() => import('./pages/Main/Home'));
const LoginPage = React.lazy(() => import('./pages/Main/LoginPage'));
const SignUpPage = React.lazy(() => import('./pages/Main/SignUpPage'));
const StudentSignUp = React.lazy(() => import('./pages/Forms/StudentSignUp'));
const FacultySignup = React.lazy(() => import('./pages/Forms/FacultySignForm'));
const AdmiLogin = React.lazy(() => import('./pages/Forms/AdmiLogin'));
const LoginForm = React.lazy(() => import('./pages/Forms/StudentLogin'));
const FacultyLogin = React.lazy(() => import('./pages/Forms/FacultyLogin'));
const ForgetPassFrom = React.lazy(() => import('./pages/Forms/ForgetPassFrom'));

const Dhasboard = React.lazy(() => import('./pages/Main/Dhasboard'));
const ProfilePage = React.lazy(() => import('./pages/Main/ProfilePagesss'));
const FacultyDashboard = React.lazy(() => import('./pages/Main/FacultyDashbord'));
const FacultyProfile = React.lazy(() => import('./pages/Main/FalcultyProfile'));
const StudentRemark = React.lazy(() => import('./pages/Main/StudentRemark'));

const LeaveApplicationForm = React.lazy(() => import('./components/Forms/LeaveApplicationForm'));
const FacultyAvailabilityForm = React.lazy(() => import('./components/Other/FacultyAvailabilityForm'));
const GroundBooking = React.lazy(() => import('./components/Forms/GroundBooking'));
const VenueDetails = React.lazy(() => import('./components/Details/VenueDetails'));
const NoticeBord = React.lazy(() => import('./components/Forms/NoticeBord'));
const NoticeList = React.lazy(() => import('./components/Forms/NoticeList'));

const AdminBookingDashboard = React.lazy(() => import('./components/Admin/AdminBookingDashboard'));
const AdminComplaintsDashboard = React.lazy(() => import('./components/Admin/AdminComplaintsDashboard'));
const AdminLeaveDashboard = React.lazy(() => import('./components/Admin/AdminLeaveDashboard'));
const AdminManageTimeTable = React.lazy(() => import('./components/Admin/AdminAddTimeTable'));
const AdminAcademicTerm = React.lazy(() => import('./components/Admin/AdminAcademicTerm'));
const AdminAddRemark = React.lazy(() => import('./components/Admin/AdminAddRemark'));
const AdminProfileCard = React.lazy(() => import('./pages/Profile/AdminProfileCard'));
const AdmiDhashbordPage = React.lazy(() => import('./AdminDhasBord/AdmiDhashbordPage'));
const AcademicCalendar = React.lazy(() => import('./AdminDhasBord/AcademicCalendar'));
const TimeScheduler = React.lazy(() => import('./AdminDhasBord/TimeScheduler'));
const AdminFileManagement = React.lazy(() => import('./AdminDhasBord/AdminFileManagement'));

const LeaveApplication = React.lazy(() => import('./StudentDashBord/LeavApllication'));
const ComplaintPage = React.lazy(() => import('./StudentDashBord/ComplaintsPage'));
const BookingCard = React.lazy(() => import('./StudentDashBord/VenueBooking'));
const FacultyBook = React.lazy(() => import('./StudentDashBord/FacultyBook'));

const MakingAttendance = React.lazy(() => import('./components/MakingAttendance'));
const AttendanceVisualise = React.lazy(() => import('./components/AttendanceVisualise'));

const StudentAssignments = React.lazy(() => import('./ClassRoom/pages/StudentAssignments'));
const AssignmentPage = React.lazy(() => import('./ClassRoom/pages/CreateAssignment'));
const AdminDashboard = React.lazy(() => import('./ClassRoom/pages/AdminAssignments'));

const Election = React.lazy(() => import('./components/Election/Election'));
const CreateElection = React.lazy(() => import('./components/Election/ElectionForAdmin/CreateElection'));
const UpdateElection = React.lazy(() => import('./components/Election/ElectionForAdmin/UpdateElection'));
const UpdateCandidates = React.lazy(() => import('./components/Election/ElectionForAdmin/UpdateCandidates'));
const UpdateCandidateUsingProfile = React.lazy(() => import('./components/Election/ElectionForAdmin/UpdateCandidateUsingProfile'));
const EndElection = React.lazy(() => import('./components/Election/ElectionForAdmin/EndElection'));
const LiveElections = React.lazy(() => import('./components/Election/ElectionForAll/LiveElections'));
const ElectionResult = React.lazy(() => import('./components/Election/ElectionForAll/ElectionResult'));
const EachElectionResult = React.lazy(() => import('./components/Election/ElectionForAll/EachElectionResult'));
const RegCandidates = React.lazy(() => import('./components/Election/ElectionForStudent/CandidateReg/RegCandidates'));
const ApplyCanidate = React.lazy(() => import('./components/Election/ElectionForStudent/CandidateReg/ApplyCanidate'));
const VotingAll = React.lazy(() => import('./components/Election/ElectionForStudent/voting/VotingAll'));
const VoteElection = React.lazy(() => import('./components/Election/ElectionForStudent/voting/VoteElection'));
const HistoryCandidates = React.lazy(() => import('./components/Election/ElectionForStudent/HistoryCandidates'));

const ViewComplaint = React.lazy(() => import('./complaint/ViewComplaint'));
const Complaint = React.lazy(() => import('./complaint/Complaint'));

const ScholarshipStudent = React.lazy(() => import('./components/scholarship/scholarshipStudent/scholarshipStudent'));
const ScholarshipAdmin = React.lazy(() => import('./components/scholarship/scholarshipAdmin/scholarshipAdmin'));

const AdministrativeRequestStudent = React.lazy(() => import('./components/AdministrativeRequest/AdministrativeRequestStudent/AdministrativeRequestStudent'));
const AdministrativeRequestByAdminFrontend = React.lazy(() => import('./components/AdministrativeRequest/AdministrativeRequestAdmin/AdministrativeRequestByAdminFrontend'));

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <div className='min-h-screen'>
            <Navbar />
            <Suspense fallback={<PageLoader />}>
              <Routes>

                <Route path="/" element={<HomePage />} />

                <Route element={<PublicRoute />}>
                  <Route path="/signin" element={<SignUpPage />} />
                  <Route path="/signin/student" element={<StudentSignUp />} />
                  <Route path="/signin/faculty" element={<FacultySignup />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/login/faculty" element={<FacultyLogin />} />
                  <Route path="/login/student" element={<LoginForm />} />
                  <Route path="/login/admin" element={<AdmiLogin />} />
                  <Route path="/forgot-password" element={<ForgetPassFrom />} />
                </Route>

                {/* Private routes - any authenticated user */}
                <Route element={<PrivateRoute />}>
                  <Route path='/dashboard/notice' element={<NoticeBord />} />
                  <Route path='/calender' element={<AcademicCalendar />} />
                  <Route path='/time-schedule' element={<TimeScheduler />} />
                  <Route path="/complaint" element={<ViewComplaint />} />
                </Route>

                {/* Student-only routes */}
                <Route element={<StrictRoleRoute role="student" redirectTo="/dashboard" />}>
                  <Route path='/dashboard/assignment' element={<StudentAssignments />} />
                  <Route path="/dashboard" element={<Dhasboard />} />
                  <Route path='/dashboard/historycandidate/:rollno' element={<HistoryCandidates />} />
                  <Route path="/student/leave-application" element={<LeaveApplicationForm />} />
                  <Route path="/student/dashboard/scholarshipApply" element={<ScholarshipStudent />} />
                  <Route path='/student/attendence' element={<AttendanceVisualise />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/profile/studentRemark" element={<StudentRemark />} />
                  <Route path="/AdministrativeRequestStudent" element={<AdministrativeRequestStudent />} />
                  <Route path="/dashboard/election" element={<Election />} >
                    <Route path="live" element={<LiveElections />} />
                    <Route path="result" element={<ElectionResult />} />
                    <Route path="result/:election" element={<EachElectionResult />} />
                    <Route path="register" element={<RegCandidates />} />
                    <Route path="register/:id" element={<ApplyCanidate />} />
                    <Route path="vote" element={<VotingAll />} />
                    <Route path="vote/:id" element={<VoteElection />} />
                  </Route>
                </Route>

                {/* Faculty-only routes */}
                <Route element={<StrictRoleRoute role="faculty" redirectTo="/faculty/dashboard" />}>
                  <Route path='/faculty/dashboard' element={<FacultyDashboard />} />
                  <Route path="/faculty/dashboard/assignment" element={<AssignmentPage />} />
                  <Route path='/faculty/dashboard/grade' element={<AdminDashboard />} />
                  <Route path='/faculty/profile' element={<FacultyProfile />} />
                  <Route path="/faculty/availability" element={<FacultyAvailabilityForm />} />
                  <Route path='/faculty/make-attendece' element={<MakingAttendance />} />
                  <Route path='/faculty/dashboard/booking-details' element={<BookingCard />} />
                  <Route path='/faculty/dashboard/faculty-details' element={<FacultyBook />} />
                </Route>

                {/* Admin-only routes */}
                <Route element={<StrictRoleRoute role="admin" redirectTo="/admin/dashboard" />}>
                  <Route path="/admin/dashboard/scholarshipAdmin" element={<ScholarshipAdmin />} />
                  <Route path='/admin/dashboard/' element={<AdmiDhashbordPage />} />
                  <Route path='/admin/dashboard/complaints' element={<AdminComplaintsDashboard />} />
                  <Route path='/admin/dashboard/leaves' element={<AdminLeaveDashboard />} />
                  <Route path='/admin/dashboard/booking' element={<AdminBookingDashboard />} />
                  <Route path='/admin/profile' element={<AdminProfileCard />} />
                  <Route path='/admin/dashboard/timetable' element={<AdminManageTimeTable />} />
                  <Route path='/admin/dashboard/term' element={<AdminAcademicTerm />} />
                  <Route path='/admin/dashboard/notices' element={<NoticeList />} />
                  <Route path='/admin/dashboard/chatbot' element={<AdminFileManagement />} />
                  <Route path="/complaint/add" element={<Complaint />} />
                  <Route path='/admin/dashboard/remark' element={<AdminAddRemark />} />
                  <Route path="/AdministrativeRequestByAdminFrontend" element={<AdministrativeRequestByAdminFrontend />} />
                  <Route path="/admin/dashboard/election/" element={<Election />} >
                    <Route path="create" element={<CreateElection />} />
                    <Route path="update" element={<UpdateElection />} />
                    <Route path="updateCandidates" element={<UpdateCandidates />} />
                    <Route path="updateCandidates/:position/:id" element={<UpdateCandidateUsingProfile />} />
                    <Route path="end" element={<EndElection />} />
                    <Route path="live" element={<LiveElections />} />
                    <Route path="result" element={<ElectionResult />} />
                    <Route path="result/:election" element={<EachElectionResult />} />
                  </Route>
                </Route>

                {/* Role-based routes - Student & Faculty shared access */}
                <Route element={<RoleBasedRoute allowedRoles={['student', 'faculty']} redirectTo="/dashboard" />}>
                  <Route path="/bookings" element={<GroundBooking />} />
                  <Route path="/bookings/details/:name" element={<VenueDetails />} />
                  <Route path='/dashboard/booking-details' element={<BookingCard />} />
                  <Route path='/dashboard/leave-details' element={<LeaveApplication />} />
                  <Route path='/dashboard/complaint-details' element={<ComplaintPage />} />
                  <Route path='/dashboard/faculty-details' element={<FacultyBook />} />
                  <Route path="/complaint/add" element={<Complaint />} />
                </Route>

                {/* Catch-all route to redirect to appropriate page */}
                <Route path="*" element={
                  AuthService.isAuthenticated()
                    ? <Navigate to="/dashboard" replace />
                    : <Navigate to="/login" replace />
                } />
              </Routes>
            </Suspense>
          </div>
          <Footer />
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
