import { Link } from "react-router";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { FiEdit } from "react-icons/fi";
import { FaTrash } from "react-icons/fa";

const Confirmation = () => {
    const axiosSecure = useAxiosSecure()
    const [page, setPage] = useState(1)

    const { data: confirms = [] } = useQuery({
        queryKey: ["confirm"],
        queryFn: async () => {
            const res = await axiosSecure.get(`/confirm?page=${page}&&limit=7`)
            return res.data
        },
        placeholderData: keepPreviousData,
        staleTime: 60 * 1000,
    })

    const confirm = confirms?.result || []
    const TotalPages = confirms.TotalPages || 1
    console.log(confirm)

    return (
        <div>
            <div className="flex justify-between items-center my-2 mx-6 bg-gray-200 p-2 rounded-2xl">
                <div>
                    <h1 className="text-xl font-bold">Confirmation Term</h1>
                    <p>Track employee check-in, check-out and daily attendance status.</p>
                </div>
                <div className="space-x-3">
                    <Link to="/dashboard/module_hr/conf_form"><button className="btn btn-soft btn-warning text-md">Add Confirmation</button></Link>
                </div>
            </div>

            <div className="overflow-x-auto space-y-5 bg-gray-100 py-5 m-6 rounded-3xl">
                <div className="flex justify-between items-center mx-0 md:mx-5">
                    <h2 className="font-bold text-xl">Employee Confirmation</h2>
                    <div className="space-x-5 flex">
                        <input type="text" placeholder="Type here" className="input w-60" />
                        <select defaultValue="Pick a color" className="select w-40">
                            <option>Present</option>
                            <option>Absent</option>
                            <option>Late</option>
                            <option>On Leave</option>
                        </select>
                    </div>
                </div>
                <table className="table w-280 mx-auto">
                    <thead>
                        <tr className="bg-emerald-700 text-gray-100">
                            <th>#</th>
                            <th>Employee ID</th>
                            <th>Employee Name</th>
                            <th>Department</th>
                            <th>Designation</th>
                            <th>Joining Date</th>
                            <th>Confirmation Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>

                        {
                            confirm.map((conf, i) =>
                                <tr key={conf._id}>
                                    <td>{i + 1}</td>
                                    <td>{conf.employee_id}</td>
                                    <td>{conf.employee_name}</td>
                                    <td>{conf.employee_department}</td>
                                    <td>{conf.employee_designation}</td>
                                    <td>{conf.joining_date}</td>
                                    <td>{conf.confirmation_date}</td>
                                    <td className="space-x-2 flex">
                                        <button type="button" className="cursor-pointer text-green-700"><FiEdit></FiEdit></button>
                                        <button type="button" className="cursor-pointer text-red-600"><FaTrash></FaTrash></button>
                                    </td>
                                </tr>

                            )
                        }
                    </tbody>
                </table>
            </div>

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
    )
}
export default Confirmation;