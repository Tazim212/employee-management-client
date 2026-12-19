import { useQuery } from "@tanstack/react-query"
import useAxiosSecure from "../Hooks/useAxiosSecure"
import { FaCalendar } from "react-icons/fa"
import DatePicker from "react-datepicker"
import { useState } from "react"

const MonthlyPayroll = () => {

    const axiosSecure = useAxiosSecure()
    const [selectedDate, setSelectedDate] = useState((new Date()));

    const salaryMonth = selectedDate
        ? `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, "0")}`
        : "";

    const { data: payrolls = [], isLoading } = useQuery({
        queryKey: ["monthlyPay", salaryMonth],
        enabled: !!salaryMonth,
        queryFn: async () => {
            const res = await axiosSecure.get(`/payroll?salary_month=${salaryMonth}`)
            return res.data
        }
    })

    
    return (
        <div>
            <div className="flex justify-between items-center my-2 mx-6 bg-gray-200 px-2 py-1 rounded-2xl">
                <div>
                    <h1 className="text-xl font-bold">Monthly Payroll</h1>
                    <p>View and manage payroll records by month and year.</p>
                </div>

                {/* <Link to="/dashboard/module_hr/recruit_form"><button className="btn btn-primary btn-outline">+ Post New Job</button></Link> */}
            </div>

            <div className="overflow-x-auto mt-3 bg-gray-100 rounded-xl max-w-290 mx-auto">
                <div className="flex justify-between items-center p-2">
                    <div className="flex items-center gap-4 flex-1">
                        <span className="text-blue-300 bg-mauve-200 rounded-md p-1.5"><FaCalendar></FaCalendar></span>
                        <div>
                            <h2>Payroll Statement</h2>
                            <p className="font-bold">
                                {selectedDate
                                    ? selectedDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })
                                    : "No month selected"}</p>
                        </div>
                    </div>

                    <DatePicker
                        selected={selectedDate}
                        onChange={(date) => setSelectedDate(date)}
                        showMonthYearPicker
                        dropdownMode="select"
                        dateFormat="MMM-yyyy"
                        className="input input-bordered w-80 flex-1"
                    />

                </div>
                <table className="table w-287.5 ps-1">
                    <thead>
                        <tr className="bg-emerald-700 text-gray-100">
                            <th>#</th>
                            <th>Employee Name</th>
                            <th>Department</th>
                            <th>Gross Salary</th>
                            <th>Overtime</th>
                            <th>Bonus</th>
                            <th>Total Deductions</th>
                            <th>Net Pay</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            payrolls.length > 0 ?
                                payrolls.map((payroll, i) =>
                                    <tr key={payroll._id}>
                                        <td>{i + 1}</td>
                                        <td>{payroll.employee_name}</td>
                                        <td>{payroll.employee_department}</td>
                                        <td>{payroll.gross_salary}</td>
                                        <td>{payroll.overtime_amount}</td>
                                        <td>{payroll.bonus_amount}</td>
                                        <td>{payroll.total_deduction}</td>
                                        <td>{payroll.net_salary}</td>
                                        <td><span className="badge badge-soft badge-success">{payroll.status}</span></td>
                                        <td>View</td>
                                    </tr>
                                )
                                :
                                <tr>
                                    <td colSpan="10" className="text-center py-4 text-md">
                                        No Result Found
                                    </td>
                                </tr>
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default MonthlyPayroll;