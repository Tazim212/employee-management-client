import { FaCalendarMinus, FaChevronDown, FaKey, FaSignOutAlt, FaUser, FaUserCircle, FaWallet } from "react-icons/fa";
import { FaArrowTrendUp } from "react-icons/fa6";
import { IoIosPerson, IoMdGift } from "react-icons/io";
import { IoSettingsOutline, IoStatsChartSharp } from "react-icons/io5";
import { Link, Outlet, useNavigate } from "react-router";
import Footer from "../Footer/Footer";
import useAuth from "../../Hooks/useAuth";
import { HiMiniSquaresPlus } from "react-icons/hi2";
import { TbSchoolBell } from "react-icons/tb";
import { LuCalendarDays } from "react-icons/lu";
import { useEffect, useRef, useState } from "react";

const PayrollSidebar = () => {
    const { handleSignOut, loading } = useAuth()
    const navigate = useNavigate()

    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    // baire click korle close
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleProfile = () => {
        setOpen(false);
        // navigate("/profile");
    };

    const handleChangePass = () => {
        setOpen(false);
        // navigate("/change-password");
    };

    const handleLogout = () => {
        setOpen(false);
        handleSignOut()
            .then(() => {
                navigate("/login")
            })
            .catch(err => {
                console.log(err.message)
            })
    };

    if (loading) {
        return <div className="flex justify-center"><span className="loading loading-spinner loading-xl py-60"></span></div>
    }
    return (
        <div>
            <div className="drawer lg:drawer-open">
                <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />

                <div className="drawer-content flex flex-col min-w-0">
                    <nav className="navbar w-full bg-base-300">
                        <label htmlFor="my-drawer-4" aria-label="open sidebar" className="btn btn-square btn-ghost drawer-button shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor" className="my-1.5 inline-block size-4">
                                <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path>
                                <path d="M9 4v16"></path>
                                <path d="M14 10l2 2l-2 2"></path>
                            </svg>
                        </label>
                        <section className="flex justify-between items-center flex-1 min-w-0">
                            <Link to="/dashboard" className="truncate">
                                <h2 className="text-3xl font-semibold truncate">IFT Industries Ltd.</h2>
                            </Link>
                            
                            <div className="relative pr-0 md:pr-5" ref={ref}>
                                <button
                                    onClick={() => setOpen((prev) => !prev)}
                                    className="flex items-center gap-1 cursor-pointer text-xl bg-sky-300 p-2 rounded-lg"
                                >
                                    <FaUser />
                                    <FaChevronDown
                                        className={`text-xs transition-transform duration-200 ${open ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                {open && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-50">
                                        <button
                                            onClick={handleProfile}
                                            className="flex items-center gap-2 w-full px-4 py-2 text-left hover:bg-gray-100"
                                        >
                                            <FaUserCircle /> Profile
                                        </button>
                                        <button
                                            onClick={handleChangePass}
                                            className="flex items-center gap-2 w-full px-4 py-2 text-left hover:bg-gray-100"
                                        >
                                            <FaKey /> Change Password
                                        </button>
                                        <button
                                            onClick={handleLogout}
                                            className="flex items-center gap-2 w-full px-4 py-2 text-left text-red-500 hover:bg-gray-100"
                                        >
                                            <FaSignOutAlt /> Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        </section>
                    </nav>
                    <Outlet />
                    <Footer />
                </div>

                <div className="drawer-side lg:is-drawer-close:overflow-visible z-50">
                    <label htmlFor="my-drawer-4" aria-label="close sidebar" className="drawer-overlay"></label>
                    <div className="flex min-h-full flex-col items-start pt-2 bg-gray-400 w-64 lg:is-drawer-close:w-14 lg:is-drawer-open:w-64 transition-[width] duration-200 overflow-x-hidden">
                        <ul className="menu w-full grow flex-nowrap">
                            <li>
                                <Link
                                    to="/dashboard/module_payroll"
                                    className="flex items-center gap-3 whitespace-nowrap is-drawer-close:tooltip is-drawer-close:tooltip-right"
                                    data-tip="Payroll Dashboard"
                                >
                                    <span className="shrink-0 text-lg"><HiMiniSquaresPlus /></span>
                                    <span className="whitespace-nowrap is-drawer-close:hidden">Payroll Dashboard</span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/dashboard/module_payroll/payroll"
                                    className="flex items-center gap-3 whitespace-nowrap is-drawer-close:tooltip is-drawer-close:tooltip-right"
                                    data-tip="Salary Structure"
                                >
                                    <span className="shrink-0 text-lg"><FaWallet /></span>
                                    <span className="whitespace-nowrap is-drawer-close:hidden">Salary Structure</span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/dashboard/module_payroll/salary_process"
                                    className="flex items-center gap-3 whitespace-nowrap is-drawer-close:tooltip is-drawer-close:tooltip-right"
                                    data-tip="Salary Processing"
                                >
                                    <span className="shrink-0 text-lg"><TbSchoolBell /></span>
                                    <span className="whitespace-nowrap is-drawer-close:hidden">Salary Processing</span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/dashboard/module_payroll/monthly_pay"
                                    className="flex items-center gap-3 whitespace-nowrap is-drawer-close:tooltip is-drawer-close:tooltip-right"
                                    data-tip="Monthly Payroll"
                                >
                                    <span className="shrink-0 text-lg"><LuCalendarDays /></span>
                                    <span className="whitespace-nowrap is-drawer-close:hidden">Monthly Payroll</span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/dashboard/module_payroll/bonus"
                                    className="flex items-center gap-3 whitespace-nowrap is-drawer-close:tooltip is-drawer-close:tooltip-right"
                                    data-tip="Bonus & Deductions"
                                >
                                    <span className="shrink-0 text-lg"><IoMdGift /></span>
                                    <span className="whitespace-nowrap is-drawer-close:hidden">Bonus & Deductions</span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/dashboard/module_payroll/pay_history"
                                    className="flex items-center gap-3 whitespace-nowrap is-drawer-close:tooltip is-drawer-close:tooltip-right"
                                    data-tip="Payroll History & Reports"
                                >
                                    <span className="shrink-0 text-lg"><IoStatsChartSharp /></span>
                                    <span className="whitespace-nowrap is-drawer-close:hidden">Payroll History & Reports</span>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default PayrollSidebar;