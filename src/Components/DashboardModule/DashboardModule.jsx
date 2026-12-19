import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useEffect, useRef, useState } from "react";
import { FaCcAmazonPay, FaChevronDown, FaKey, FaSignOutAlt, FaUser, FaUserCircle } from "react-icons/fa";
import { FaPersonCircleCheck } from "react-icons/fa6";
import { MdBrandingWatermark } from "react-icons/md";
import { RiAdminFill } from "react-icons/ri";
import { Link, Outlet, useNavigate } from "react-router";
import useAuth from "../../Hooks/useAuth";

gsap.registerPlugin(SplitText);

const DashboardModule = () => {

    const textRef = useRef(null);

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
    }

    useEffect(() => {
        const split = new SplitText(textRef.current, {
            type: "chars, words",
        });

        gsap.from(split.chars, {
            y: 100,
            opacity: 0,
            rotationX: -90,
            stagger: 0.04,
            duration: 5,
            ease: "back.out(1.7)",
        });

        return () => split.revert();
    }, []);

    return (
        <div>
            <div className="navbar bg-gray-300 px-3 flex justify-between shadow-sm">
                <div>
                    <Link to="/dashboard"><h2 className="text-3xl font-semibold">IFT Industries Ltd.</h2></Link>
                </div>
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
            </div>

            <div className="bg-radial from-cyan-600 from-40% to-emerald-800 pb-45">
                <h2 ref={textRef} className="text-4xl font-bold mx-auto text-center pt-30 w-1/2 text-gray-200">Welcome To The IFT Industrise ERP Solution</h2>

                <div className="flex justify-center mt-12 items-center gap-10">
                    <Link to="/dashboard/module_admin" className="btn btn-outline bg-success h-15 transition delay-100 duration-150 ease-in hover:-translate-x-1 hover:scale-100">
                        <span className="text-4xl"><RiAdminFill /></span>Admin
                    </Link>
                    <Link to="/dashboard/module_hr" className="btn btn-outline bg-success h-15 transition delay-100 duration-150 ease-in hover:-translate-x-1 hover:scale-100">
                        <span className="text-4xl"><FaPersonCircleCheck /></span>HR
                    </Link>
                    <Link to="/dashboard/module_payroll" className="btn btn-outline bg-success h-15 transition delay-100 duration-150 ease-in hover:-translate-x-1 hover:scale-100">
                        <span className="text-4xl"><FaCcAmazonPay /></span>Payroll
                    </Link>
                    <Link to="/dashboard/module_attendence" className="btn btn-outline bg-success h-15 transition delay-100 duration-150 ease-in hover:-translate-x-1 hover:scale-100">
                        <span className="text-4xl"><MdBrandingWatermark /></span>Attendent
                    </Link>
                </div>
            </div >
        </div >
    )
}
export default DashboardModule;
