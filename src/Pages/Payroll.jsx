import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { useEffect, useRef, useState } from "react";
import { FaEdit, FaPenAlt } from "react-icons/fa";
import { TbCoinTaka } from "react-icons/tb";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const Payroll = () => {
    const axiosSecure = useAxiosSecure()
    const modalRef = useRef()
    const [payDetails, setPayDetails] = useState([])
    const [stat, setStat] = useState([])
    const [statLoading, setStatLoading] = useState(true);
    const [page, setPage] = useState(1)

    const { data: payrolls = [] } = useQuery({
        queryKey: ["payroll", page],
        queryFn: async () => {
            const res = await axiosSecure.get(`/empl_payroll?page=${page}&limit=5`)
            return res.data
        }
    })

    const empPayroll = payrolls.payroll || []
    const TotalPages = payrolls.TotalPages || 1

    useEffect(() => {
        axiosSecure.get("/payroll_stat")
            .then(res => {
                setStat(res.data)
            })
            .finally(() => {
                setStatLoading(false)
            })
    }, [statLoading])

    const handleOpenModal = (id) => {
        modalRef.current.showModal()
        axiosSecure.get(`/empl_payroll/${id}`)
            .then(res => {
                setPayDetails(res.data)
            })
    }

    const formatNumber = (number) => {
        return new Intl.NumberFormat("en", {
            notation: "compact",
            compactDisplay: "short",
        }).format(number ?? 0);
    };

    const totalPaySum = payDetails.meal_allowance + payDetails.basic_salary + payDetails.home_allowance + payDetails.tour_allowance

    const totalDeduction = payDetails.health_insurance + payDetails.income_tax

    // ------------ stat er progress wise calculation -------------

    return (
        <div>
            <div className="flex justify-between items-center my-2 mx-6 bg-gray-200 p-2 rounded-2xl">
                <div>
                    <h1 className="text-xl font-bold">Salary Structure</h1>
                    <p>Configure and manage employee salary components.</p>
                </div>
                <Link to="/dashboard/module_payroll/payroll_form"><button className="btn btn-soft btn-warning">Add Employee Payroll</button></Link>
            </div>


            <div className="my-3 space-x-9">
                <div className="stats shadow">
                    <div className="stat">
                        <div className="stat-title text-xl font-bold">Total Payroll Cost</div>
                        <div className="stat-value font-bold flex items-center gap-1"><span><TbCoinTaka /></span> {formatNumber(stat[0]?.total[0]?.total)}</div>
                        <div className="stat-desc pb-1 text-black">21% more than last month</div>
                        <progress className="progress w-56" value="80" max="100"></progress>
                    </div>
                </div>
                <div className="stats shadow">
                    <div className="stat">
                        <div className="stat-title text-xl font-bold">Total Allowance</div>
                        <div className="stat-value flex items-center gap-1"><span><TbCoinTaka /></span>{formatNumber(stat[0]?.payrollDash[0]?.totalAllowance)}</div>
                        <div className="stat-desc pb-1 text-black">All the allowances</div>
                        <progress className="progress w-56" value="70" max="100"></progress>
                    </div>
                </div>
                <div className="stats shadow">
                    <div className="stat">
                        <div className="stat-title text-xl font-bold">Average Basic</div>
                        <div className="stat-value flex items-center gap-1"><span><TbCoinTaka /></span>{formatNumber(stat[0]?.payrollDash[0]?.averageBasic)}</div>
                        <div className="stat-desc pb-1 text-black">Based on total employee</div>
                        <progress className="progress w-56" value="70" max="100"></progress>
                    </div>
                </div>
                <div className="stats shadow">
                    <div className="stat">
                        <div className="stat-title text-xl font-bold">Last Updated</div>
                        <div className="stat-value">{stat[0]?.processing?.length}</div>
                        <div className="stat-desc pb-1 text-black">Being Verified</div>
                        <progress className="progress w-56" value="70" max="100"></progress>
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto mt-3">
                <table className="table w-280 mx-auto">
                    <thead>
                        <tr className="bg-emerald-700 text-gray-100">
                            <th>#</th>
                            <th>Employee Name</th>
                            <th>Department</th>
                            <th>Working Days</th>
                            <th>Base Salary</th>
                            <th>Total Allowances</th>
                            <th>Total Deductions</th>
                            <th>Net Pay</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            empPayroll.map((payroll, i) =>
                                <tr key={payroll._id}>
                                    <td>{(page - 1) * 5 + i + 1}</td>
                                    <td>{payroll.employee_name}</td>
                                    <td>{payroll.employee_department}</td>
                                    <td>0</td>
                                    <td className="text-amber-600">$ {payroll.basic_salary}</td>
                                    <td className="text-green-700">$ {payroll.home_allowance + payroll.tour_allowance + payroll.meal_allowance}</td>
                                    <td className="text-red-600">$ {payroll.income_tax + payroll.health_insurance}</td>
                                    <td>
                                        $ {(payroll.basic_salary + payroll.home_allowance + payroll.tour_allowance + payroll.meal_allowance) - (payroll.income_tax + payroll.health_insurance)}
                                    </td>
                                    <td><div className="badge badge-accent text-black">{payroll.status ? payroll.status : "null"}</div></td>
                                    <td className="space-x-2 flex">
                                        <Link to={`/dashboard/module_payroll/payroll_edit/${payroll._id}`}><button className="btn btn-outline btn-success" title="Edit"><FaEdit></FaEdit></button></Link>
                                        <button onClick={() => handleOpenModal(payroll._id)} className="btn btn-primary">Payslip</button>
                                    </td>
                                </tr>
                            )
                        }

                    </tbody>
                </table>

                <div className="flex gap-2 justify-center mt-4">
                    <button onClick={() => setPage(1)} className="btn">
                        <IoIosArrowBack />
                    </button>
                    <button
                        className="btn"
                        onClick={() => setPage((p) => p - 1)}
                        disabled={page === 1}
                    >
                        Prev
                    </button>

                    {[...Array(TotalPages).keys()].map((n) => (
                        <button
                            key={n}
                            className={`btn ${page === n + 1 ? "btn-primary" : ""}`}
                            onClick={() => setPage(n + 1)}
                        >
                            {n + 1}
                        </button>
                    ))}

                    <button
                        className="btn"
                        onClick={() => setPage((p) => p + 1)}
                        disabled={page === TotalPages}
                    >
                        Next
                    </button>
                    <button onClick={() => setPage(TotalPages)} className="btn">
                        <IoIosArrowForward />
                    </button>
                </div>
            </div>

            <dialog id="my_modal_3" ref={modalRef} className="modal">
                <div className="modal-box">
                    <form method="dialog">
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-6 top-5 text-white">✕</button>
                    </form>
                    <div className="bg-linear-to-l from-black to-blue-800 text-gray-100 p-4 w-full">
                        <h3 className="font-bold text-lg pb-5">Payslip</h3>
                        <h2 className="text-md font-bold">{payDetails.employee_name}</h2>
                        <p>{payDetails.employee_department}</p>
                    </div>

                    <div className="grid grid-cols-12 gap-7 justify-center pt-3">
                        <section className="col-span-6">
                            <h3 className="font-semibold pb-4 text-green-700">Earnings</h3>

                            <div className="flex justify-between gap-9">
                                <p>Basic Salary</p>
                                <p>$ {payDetails.basic_salary}</p>
                            </div>
                            <div className="flex justify-between gap-9">
                                <p>Home Allowance</p>
                                <p>$ {payDetails.home_allowance}</p>
                            </div>
                            <div className="flex justify-between gap-9">
                                <p>Tour Allowance</p>
                                <p>$ {payDetails.tour_allowance}</p>
                            </div>
                            <div className="flex justify-between gap-9">
                                <p>Meal Allowance</p>
                                <p>$ {payDetails.meal_allowance}</p>
                            </div>
                            <div className="flex justify-between gap-9 pt-3">
                                <p className="font-bold">Gross Salary</p>
                                <p>
                                    $ {totalPaySum}
                                </p>
                            </div>

                        </section>
                        <section className="col-span-6">
                            <h3 className="font-semibold pb-4 text-red-600">Deductions</h3>
                            <div className="flex justify-between gap-9">
                                <p>Income Tax</p>
                                <p>$ {payDetails.income_tax}</p>
                            </div>

                            <div className="flex justify-between gap-9">
                                <p>Health Insurance</p>
                                <p>$ {payDetails.health_insurance}</p>
                            </div>
                            <div className="flex justify-between gap-9 pt-15">
                                <p className="font-bold">Total Deduction</p>
                                <p className="text-red-600">$ {totalDeduction}</p>
                            </div>
                        </section>
                    </div>

                    <div className="flex justify-around items-center mt-6 py-4 bg-linear-to-r from-gray-200 to-white">
                        <h1 className="font-extrabold">Net Pay</h1>
                        <p className="text-green-800 font-semibold text-xl">$ {(totalPaySum - totalDeduction).toLocaleString()}</p>
                    </div>
                    <div className="modal-action">
                        <form method="dialog">
                            <button className="btn btn-primary">Close</button>
                        </form>
                    </div>
                </div>

            </dialog>
        </div>
    )
}
export default Payroll;