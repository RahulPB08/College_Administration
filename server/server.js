import express from 'express';
import bodyParser from 'body-parser';
import ConnectDB from "./db/ConnectDB.js";
import env from 'dotenv';
import cors from "cors";

// Auth & User routes
import userLogin from "./routes/LoginRoute.js";
import useSignin from "./routes/SignUpRoute.js";
import useForgetPass from "./routes/ForgetPassRoute.js";
import AdminAccessToUser from "./routes/AdminAccessToUser.js";
import MyAdmin from "./routes/Admin/AdminLogin.js";

// Faculty routes
import useFacultySignup from "./routes/Faculty/FacultySignRoute.js";
import useFacultyLogin from "./routes/Faculty/FacultyLogin.js";
import usefacultyAvaibility from "./routes/Faculty/FacultyRoute.js";

// Complaint routes
import useComplaint from "./routes/CompleteRoute.js";
import SaveComplaint from "./routes/complaint/SaveComplaint.js";
import GetCommentOnComplaint from "./routes/complaint/GetCommentOnComplaint.js";

// Booking routes
import useBooking from "./routes/BookingRoute.js";

// Election routes
import useElection from "./routes/ElectionRoute.js";
import AddCandidate from "./routes/Election/AddCandidate.js";
import TakeVote from "./routes/Election/TakeVote.js";
import DeleteCandidate from "./routes/Election/ElectionForAdmin/DeleteCandidate.js";
import ShowStudentReg from "./routes/Election/ElectionForStudent/ShowStudentReg.js";
import SendEmailRegardingElection from "./routes/Election/SendEmailRegardingElection.js";

// Leave routes
import useLeave from "./routes/LeavRoute.js";

// Assignment routes
import useAssignment from "./routes/Assigment/Assigment.js";
import useUpdateAssigment from "./routes/Assigment/AdminRoute.js";
import useStudent from "./routes/Assigment/StudentSub.js";

// Notice & Cheating routes
import useNoticeBord from "./routes/CheatingRoute/NoticeBord.js";
import CheatingRoute from "./routes/CheatingRoute/CheatingRoute.js";

// Timetable routes
import AccseToFaculty from "./routes/TimeTable/AccessToFacultyForAttendance.js";
import Addacadamic from "./routes/TimeTable/AddAcademicCalendor.js";
import AddTime from "./routes/TimeTable/AddTimeTable.js";
import Edittime from "./routes/TimeTable/EditTimeTable.js";
import GetAttendence from "./routes/TimeTable/GetAttendanceForVisualisation.js";
import Getcurrent from "./routes/TimeTable/GetCurrentLectureOfFaculty.js";
import GetTimetable from "./routes/TimeTable/GetTimeTable.js";
import MakeStudent from "./routes/TimeTable/MakeStudentAbsentOrPresent.js";
import Onend from "./routes/TimeTable/OnEndOfSemester.js";
import ShowAcadamic from "./routes/TimeTable/ShowAcademicCalendor.js";
import Showtimetbale from "./routes/TimeTable/ShowTimeTable.js";

// Scholarship routes
import scholarshipStudent from "./routes/scholarship/scholarshipStudent.js";
import scholarshipAdmin from "./routes/scholarship/scholarshipAdmin.js";

// Administrative Request routes
import AdministrationRequestForAdmin from "./routes/AdministrativeRequest/AdministrationRequestForAdmin.js";
import AdministrativeRequestByAdmin from "./routes/AdministrativeRequest/AdministrativeRequestByAdmin.js";
import AdministrativeRequestGet from "./routes/AdministrativeRequest/AdministrativeRequestGet.js";
import SubmitAdministrativeRequest from "./routes/AdministrativeRequest/SubmitAdministrativeRequest.js";

// Doctor routes
import DoctorRoute from "./routes/DoctorRoute.js";

// Rate Limiting
import RateLimitingBlockChain from "./routes/RateLimiting/RateLimitingBlockChain.js";

env.config();

const app = express();

// --- Middleware ---
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));

// --- Database ---
ConnectDB();

// Auth & User
app.use(userLogin);
app.use(useSignin);
app.use(useForgetPass);
app.use(AdminAccessToUser);
app.use(MyAdmin);

// Faculty
app.use(useFacultySignup);
app.use(useFacultyLogin);
app.use(usefacultyAvaibility);

// Complaints
app.use(useComplaint);
app.use(SaveComplaint);
app.use(GetCommentOnComplaint);

// Booking
app.use(useBooking);

// Election
app.use(useElection);
app.use(AddCandidate);
app.use(TakeVote);
app.use(DeleteCandidate);
app.use(ShowStudentReg);
app.use(SendEmailRegardingElection);

// Leave
app.use(useLeave);

// Assignments
app.use(useAssignment);
app.use(useUpdateAssigment);
app.use(useStudent);

// Notice & Cheating
app.use(useNoticeBord);
app.use(CheatingRoute);

// Timetable
app.use(AccseToFaculty);
app.use(Addacadamic);
app.use(AddTime);
app.use(Edittime);
app.use(GetAttendence);
app.use(Getcurrent);
app.use(GetTimetable);
app.use(MakeStudent);
app.use(Onend);
app.use(ShowAcadamic);
app.use(Showtimetbale);

// Scholarship
app.use(scholarshipStudent);
app.use(scholarshipAdmin);

// Administrative Requests
app.use(AdministrationRequestForAdmin);
app.use(AdministrativeRequestByAdmin);
app.use(AdministrativeRequestGet);
app.use(SubmitAdministrativeRequest);

// Doctor Appointments
app.use(DoctorRoute);

// Rate Limiting
app.use(RateLimitingBlockChain);

// --- Global Error Handler ---
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
