import { useQuery } from "@tanstack/react-query"
import useAxiosSecure from "../Hooks/useAxiosSecure"
import { useState } from "react";
import { LuDownload } from "react-icons/lu";
import { FaRegCalendar, FaRegClock, FaXmark } from "react-icons/fa6";
import { ImCross } from "react-icons/im";
import { IoMdCheckmark } from "react-icons/io";

const MonthlyAttendence = () => {
    const axiosSecure = useAxiosSecure()
    const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
    const [search, setSearch] = useState("");

    const { data: employees = [] } = useQuery({
        queryKey: ["employees"],
        queryFn: async () => {
            const res = await axiosSecure.get("/employees")
            return res.data
        }
    })
    const employee = employees.result || []

    const { data: monthlyRepo = [], isLoading } = useQuery({
        queryKey: ["monthly_att", month],
        queryFn: async () => {
            const res = await axiosSecure.get(`/monthly_report?month=${month}`)
            return res.data
        }
    })
    console.log(monthlyRepo)
    const filteredRepo = monthlyRepo.filter(repo =>
        repo.employee_name?.toLowerCase().includes(search.toLowerCase()) ||
        repo.employee_id?.toString().toLowerCase().includes(search.toLowerCase())
    );

    const totalEmployees = monthlyRepo.length;

    // ----------- stats data -----------

    const attendanceSummary = monthlyRepo.reduce(
        (acc, repo) => {
            acc.present += repo.present;
            acc.absent += repo.absent;
            acc.late += repo.late;

            return acc;
        },
        { present: 0, absent: 0, late: 0 }
    );

    const averagePresent = totalEmployees
        ? (attendanceSummary.present / totalEmployees).toFixed(1)
        : 0;

    const averageAbsent = totalEmployees
        ? (attendanceSummary.absent / totalEmployees).toFixed(1)
        : 0;

    const averageLate = totalEmployees
        ? (attendanceSummary.late / totalEmployees).toFixed(1)
        : 0;

    const totalWorkingDays = monthlyRepo[0]?.workingDays ?? 0;

    return (
        <div>
            <div className="flex justify-between items-center my-2 mx-6 bg-gray-200 p-2 rounded-2xl">
                <div>
                    <h1 className="text-xl font-bold">Monthly Records</h1>
                    <p>Review monthly working days, presence, absence and attendance rate.</p>
                </div>
                <div className="space-x-3">
                    <button className="btn btn-soft btn-warning"><span><LuDownload /></span>Monthly Records</button>
                </div>
            </div>

            <div className="space-x-8 mx-6 my-5">
                <div className="stats w-60 shadow transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="stat">
                        <div className="text-md flex items-center gap-2">Total Working Days <span className="p-3 bg-purple-50 rounded-xl"><FaRegCalendar /></span></div>
                        <div className="stat-value">{totalWorkingDays}</div>
                        <div className="stat-desc">March 2025 calendar</div>
                    </div>
                </div>
                <div className="stats w-60 shadow transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="stat">
                        <div className="text-md flex items-center gap-2">Average Present <span className="p-3 bg-green-50 rounded-xl"><IoMdCheckmark /></span></div>
                        <div className="stat-value flex items-center">{averagePresent}</div>
                        <div className="stat-desc">91.4% attendance rate</div>
                    </div>
                </div>
                <div className="stats w-60 shadow transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="stat">
                        <div className="text-md flex items-center gap-2">Average Absent <span className="p-3 bg-red-50 rounded-xl"><ImCross /></span></div>
                        <div className="stat-value">{averageAbsent}</div>
                        <div className="stat-desc">3.6% absence rate</div>
                    </div>
                </div>
                <div className="stats w-60 shadow transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="stat">
                        <div className="text-md flex items-center gap-2">Average Late <span className="p-3 bg-amber-50 rounded-xl"><FaRegClock /></span></div>
                        <div className="stat-value">{averageLate}</div>
                        <div className="stat-desc">6.3% late arrival rate</div>
                    </div>
                </div>

            </div>

            <div className="overflow-x-auto my-6 bg-gray-100 m-6 py-3 rounded-3xl">
                <div className="flex justify-between items-center mx-0 md:mx-5">
                    <div>
                        <h2 className="text-xl font-bold">Monthly Attendence</h2>
                        <p>Total working days, present and absent</p>
                    </div>
                    <input
                        type="text"
                        placeholder="Type here"
                        className="input w-60"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <table className="table w-280 mx-auto pt-3">
                    <thead>
                        <tr className="bg-emerald-700 text-gray-100">
                            {/* <th>#</th> */}
                            <th>Employee ID</th>
                            <th>Employee Name</th>
                            <th>Working Days</th>
                            <th>Present</th>
                            <th>Absent</th>
                            <th>Late</th>
                            <th>On Leave</th>
                            <th>Total Work Hours</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr>
                                <td colSpan="9" className="text-center py-8">
                                    Loading attendance records...
                                </td>
                            </tr>
                        ) : filteredRepo.length > 0 ? (
                            filteredRepo.map((repo) => (
                                <tr key={repo.employee_id}>
                                    <td>{repo.employee_id}</td>
                                    <td>{repo.employee_name}</td>
                                    <td>{repo.workingDays}</td>
                                    <td className="text-green-600">{repo.present}</td>
                                    <td className="text-red-600">{repo.absent}</td>
                                    <td className="text-amber-600">{repo.late}</td>
                                    <td className="text-fuchsia-600">{repo.leave}</td>
                                    <td>{repo.totalHours}</td>
                                    <td>
                                        <button
                                            className="btn btn-outline btn-success"
                                            title="Correct"
                                        >
                                            Correct
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="9" className="text-center py-8">
                                    No attendance records found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div >
    )
}
export default MonthlyAttendence;