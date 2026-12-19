import { FaCalendarMinus, FaChevronDown, FaKey, FaSignOutAlt, FaUser, FaUserCircle, FaWallet } from "react-icons/fa";
import { IoIosPerson } from "react-icons/io";
import { Link, Outlet, useNavigate } from "react-router";
import useAuth from "../../Hooks/useAuth";
import { FaArrowTrendUp } from "react-icons/fa6";
import { PiSuitcaseSimpleFill } from "react-icons/pi";
import { IoSettingsOutline } from "react-icons/io5";
import Footer from "../Footer/Footer";
import { useEffect, useRef, useState } from "react";

const Navbar = () => {
    const { handleSignOut } = useAuth()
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


    return (
        <div>
            <div className="drawer lg:drawer-open">
                <input id="my-drawer-4" type="checkbox" className="drawer-toggle inline" />
                <div className="drawer-content">
                    <nav className="navbar w-full bg-base-300">
                        <label htmlFor="my-drawer-4" aria-label="open sidebar" className="btn btn-square btn-ghost drawer-button">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor" className="my-1.5 inline-block size-4"><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path><path d="M9 4v16"></path><path d="M14 10l2 2l-2 2"></path></svg>
                        </label>
                        <section className="flex justify-between flex-1">
                            <Link to="/dashboard"><h2 className="text-3xl font-semibold">IFT Industries Ltd.</h2></Link>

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
                            {/* <button onClick={signedOut} className="btn btn-info mr-3">Sign Out</button> */}
                        </section>
                    </nav>
                    <Outlet></Outlet>
                    <Footer></Footer>
                </div>

                <div className="drawer-side is-drawer-close:overflow-visible">
                    <label htmlFor="my-drawer-4" aria-label="close sidebar" className="drawer-overlay"></label>
                    <div className="flex min-h-full flex-col items-start bg-gray-400 is-drawer-close:w-14 is-drawer-open:w-64">
                        <ul className="menu w-full grow">
                            <li>
                                <Link to="/dashboard/module_hr" className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Dashboard">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor" className="my-1.5 inline-block size-4"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
                                    <span className="is-drawer-close:hidden">Dashoboard</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/dashboard/module_hr/employees" className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Employees">
                                    <span className="text-md"><IoIosPerson /></span>
                                    <p className="is-drawer-close:hidden">Employees</p>
                                </Link>
                            </li>

                            <li>
                                <Link to="/dashboard/module_hr/empl_promotion" className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Promotion">
                                    <span><FaCalendarMinus /></span>
                                    <span className="is-drawer-close:hidden">Promotion</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/dashboard/module_hr/empl_confirm" className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Confirmation">
                                    <span><FaWallet /></span>
                                    <span className="is-drawer-close:hidden">Confirmation</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/dashboard/module_hr/performance" className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Performance">
                                    <span><FaArrowTrendUp /></span>
                                    <span className="is-drawer-close:hidden">Performance</span>
                                </Link>
                            </li>

                            <li>
                                <Link to="/dashboard/module_hr/recruitment" className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Recruitment">
                                    <span><PiSuitcaseSimpleFill /></span>
                                    <span className="is-drawer-close:hidden">Recruitment</span>
                                </Link>
                            </li>
                            <div className="divider"></div>

                            <li>
                                <Link to="/settings" className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Settings">
                                    <span><IoSettingsOutline /></span>
                                    <span className="is-drawer-close:hidden">Settings</span>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Navbar;