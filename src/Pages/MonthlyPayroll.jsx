import { useQuery } from "@tanstack/react-query"
import useAxiosSecure from "../Hooks/useAxiosSecure"

const MonthlyPayroll = () => {

    const axiosSecure = useAxiosSecure()

    const { data: payrolls = [] } = useQuery({
        queryKey: ["payroll"],
        queryFn: async () => {
            const res = await axiosSecure.get("/empl_payroll")
            return res.data
        }
    })

    console.log(payrolls)
    return (
        <div>
            <div className="flex justify-between items-center my-2 mx-6 bg-gray-200 px-2 py-1 rounded-2xl">
                <div>
                    <h1 className="text-xl font-bold">Monthly Payroll</h1>
                    <p>View and manage payroll records by month and year.</p>
                </div>

                {/* <Link to="/dashboard/module_hr/recruit_form"><button className="btn btn-primary btn-outline">+ Post New Job</button></Link> */}
            </div>

            <div className="overflow-x-auto mt-3">
                <table className="table w-287.5 ms-7">
                    <thead>
                        <tr className="bg-gray-500 text-gray-100">
                            <th>#</th>
                            <th>Employee Name</th>
                            <th>Department</th>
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
                            payrolls.map((payroll, i) =>
                                <tr key={payroll._id}>
                                    <td>{payroll.employee_name}</td>
                                    <td>{payroll.basic_salary}</td>
                                    <td></td>
                                    <td></td>
                                </tr>
                            )
                        }
                        <tr>
                            <td>2</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default MonthlyPayroll;