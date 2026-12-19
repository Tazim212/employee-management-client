import { createBrowserRouter } from "react-router"
import Login from "../Login/Login"
import Register from "../Register/Register"
import Employees from "../../Pages/Employees"
import Dashboard from "../../Pages/Dashboard"
import EmployeeForm from "../EmployeeForm/EmployeeForm"
import EmployeeProfile from "../../Pages/EmployeeProfile"
import EmployeeEdit from "../EmployeeEdit/EmployeeEdit"
import Payroll from "../../Pages/Payroll"
import Recruitment from "../../Pages/Recruitment"
import Performance from "../../Pages/Performance"
import Settings from "../../Pages/Settings"
import PayrollForm from "../PayrollForm/PayrollForm"
import PayrollEditForm from "../PayrollEditForm/PayrollEditForm"
import DashboardModule from "../DashboardModule/DashboardModule"
import Navbar from "../Navbar/Navbar"
import Confirmation from "../../Pages/Confirmation"
import Promotion from "../../Pages/Promotion"
import PromotionForm from "../PromotionForm/PromotionForm"
import PayrollSidebar from "../PayrollSidebar/PayrollSidebar"
import PayrollDashboard from "../../Pages/PayrollDashboard"
import AdminDashboard from "../../Pages/AdminDashboard"
import MonthlyPayroll from "../../Pages/MonthlyPayroll"
import AttendenceSidebar from "../AttendenceSidebar/AttendenceSidebar"
import AttendanceDashboard from "../../Pages/AttendanceDashboard"
import Attendence from "../../Pages/Attendence"
import AttendenceForm from "../AttendenceForm/AttendenceForm"
import MonthlyAttendence from "../../Pages/MonthlyAttendence"
import Overtime from "../../Pages/Overtime"
import LeaveManage from "../../Pages/LeaveManage"
import LeaveForm from "../LeaveForm/LeaveForm"
import AttendenceEditForm from "../AttendenceEditForm/AttendenceEditForm"
import AttendenceCorrect from "../../Pages/AttendenceCorrect"
import AttendenceRecord from "../../Pages/AttendenceRecord"
import ConfirmForm from "../ConfirmForm/ConfirmForm"
import RecruitmentForm from "../RecruitmentForm/RecruitmentForm"
import Careers from "../Careers/Careers"
import JobDetails from "../../Pages/JobDetails"
import ApplyForm from "../../Pages/ApplyForm"
import Bonus from "../../Pages/Bonus"
import BonusForm from "../Bonusform/BonusForm"
import PayrollProcess from "../../Pages/PayrollProcess"
import PayrollHistory from "../../Pages/PayrollHistory"
import AttendenceReports from "../../Pages/AttendenceReports"
import AdminSidebar from "../AdminSidebar/AdminSidebar"

const DashboardRouter = createBrowserRouter(
    [
        {
            path: "/",
            Component: Login,
        },
        {
            path: "/login",
            Component: Login,
        },
        {
            path:"/careers",
            Component: Careers
        },
        {
            path:"/job_detail/:id",
            Component: JobDetails
        },
        {
            path:"/apply_form/:id",
            Component: ApplyForm
        },
        {
            path: "/dashboard",
            children: [
                {
                    index: true,
                    Component: DashboardModule,
                },
                {
                    path: "/dashboard/module_admin",
                    Component: AdminSidebar,
                    children: [
                        {
                            index: true,
                            Component: AdminDashboard
                        },

                    ]
                },
                {
                    path: "/dashboard/module_hr",
                    Component: Navbar,
                    children: [
                        {
                            index: true,
                            Component: Dashboard
                        },
                        {
                            path: "/dashboard/module_hr/employees",
                            Component: Employees
                        },
                        {
                            path: "/dashboard/module_hr/new_empl",
                            Component: EmployeeForm
                        },
                        {
                            path: "/dashboard/module_hr/empl/:empl_id",
                            Component: EmployeeEdit
                        },
                        {
                            path: "/dashboard/module_hr/empl_prof/:empl_id",
                            Component: EmployeeProfile
                        },
                        {
                            path: "/dashboard/module_hr/empl_confirm",
                            Component: Confirmation
                        },
                        {
                            path: "/dashboard/module_hr/conf_form",
                            Component: ConfirmForm
                        },
                        {
                            path: "/dashboard/module_hr/empl_promotion",
                            Component: Promotion
                        },
                        {
                            path: "/dashboard/module_hr/promo_form",
                            Component: PromotionForm
                        },
                        {
                            path: "/dashboard/module_hr/performance",
                            Component: Performance
                        },
                        {
                            path: "/dashboard/module_hr/recruitment",
                            Component: Recruitment
                        },
                        {
                            path: "/dashboard/module_hr/recruit_form",
                            Component: RecruitmentForm
                        },
                    ]
                },
                {
                    path: "/dashboard/module_payroll",
                    Component: PayrollSidebar,
                    children: [
                        {
                            index: true,
                            Component: PayrollDashboard
                        },
                        {
                            path: "/dashboard/module_payroll/payroll",
                            Component: Payroll
                        },
                        {
                            path: "/dashboard/module_payroll/payroll_form",
                            Component: PayrollForm
                        },
                        {
                            path: "/dashboard/module_payroll/payroll_edit/:id",
                            Component: PayrollEditForm
                        },
                        {
                            path: "/dashboard/module_payroll/monthly_pay",
                            Component: MonthlyPayroll
                        },
                        {
                            path: "/dashboard/module_payroll/bonus",
                            Component: Bonus
                        },
                        {
                            path: "/dashboard/module_payroll/bonus_form",
                            Component: BonusForm
                        },
                        {
                            path: "/dashboard/module_payroll/salary_process",
                            Component: PayrollProcess
                        },
                        {
                            path: "/dashboard/module_payroll/pay_history",
                            Component: PayrollHistory
                        },
                    ]
                },
                {
                    path: "/dashboard/module_attendence",
                    Component: AttendenceSidebar,
                    children: [
                        {
                            index: true,
                            Component: AttendanceDashboard
                        },
                        {
                            path: "/dashboard/module_attendence/attendence",
                            Component: Attendence
                        },
                        {
                            path: "/dashboard/module_attendence/att_record",
                            Component: AttendenceRecord
                        },
                        {
                            path: "/dashboard/module_attendence/attendence_form",
                            Component: AttendenceForm
                        },
                        {
                            path: "/dashboard/module_attendence/attendence_edit/:id",
                            Component: AttendenceEditForm
                        },
                        {
                            path: "/dashboard/module_attendence/monthly_attend",
                            Component: MonthlyAttendence
                        },
                        {
                            path: "/dashboard/module_attendence/overtime_manage",
                            Component: Overtime
                        },
                        {
                            path: "/dashboard/module_attendence/leave_manage",
                            Component: LeaveManage
                        },
                        {
                            path: "/dashboard/module_attendence/leave_form",
                            Component: LeaveForm
                        },
                        {
                            path: "/dashboard/module_attendence/att_correct",
                            Component: AttendenceCorrect
                        },
                        {
                            path: "/dashboard/module_attendence/att_report",
                            Component: AttendenceReports
                        },
                    ]
                }
            ]
        },
        {
            path: 'register',
            Component: Register
        }
    ])
export default DashboardRouter;
