
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../Hooks/useAxiosSecure";

const PayrollProcess = () => {
    const axiosSecure = useAxiosSecure();

    const [month, setMonth] = useState(new Date().toISOString().slice(0, 7))

    const [search, setSearch] = useState("");
    const queryClient = useQueryClient();

    const { data: payrolls = [], isLoading } = useQuery({
        queryKey: ["monthlyPay", month],
        enabled: !!month,
        queryFn: async () => {
            const res = await axiosSecure.get(`/payroll?salary_month=${month}`)
            return res.data
        }
    })

    const filteredPayrolls = payrolls.filter(emp =>
        emp.emp_name?.toLowerCase().includes(search.toLowerCase()) ||
        emp.emp_id?.toLowerCase().includes(search.toLowerCase())
    );

    const totalSalary = payrolls.reduce(
        (sum, item) => sum + Number(item.net_salary || 0), 0
    );


    const processMutation = useMutation({
        mutationFn: async () => {
            const res = await axiosSecure.post("/payroll/process", {
                salary_month: month
            });
            return res.data;
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["payroll", salaryMonth]
            });

            queryClient.invalidateQueries({
                queryKey: ["payroll-history"]
            });
        }
    });
    if (isLoading) {
        return <div className="text-center p-10">
            <span className="loading loading-spinner loading-lg"></span>
        </div>
    }

    return (
        <div className="p-5 space-y-6 bg-base-200 min-h-screen">

            <div className="bg-gray-200 p-3 rounded-2xl">
                <h1 className="text-2xl font-bold">Payroll Processing</h1>
                <p className="text-sm text-base-content/60">
                    Manage employee salaries and monthly payroll.
                </p>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                <div className="stat shadow bg-gray-200 rounded-xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="stat-title">Total Employees</div>
                    <div className="stat-value text-primary">
                        {payrolls.length}
                    </div>
                    <div className="stat-desc">Payroll employees</div>
                </div>

                <div className="stat shadow bg-gray-200 rounded-xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="stat-title">Total Payroll</div>
                    <div className="stat-value text-success text-2xl">
                        ৳{totalSalary.toLocaleString()}
                    </div>
                    <div className="stat-desc">Net payable amount</div>
                </div>

                <div className="stat shadow bg-gray-200 rounded-xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="stat-title">Pending Payroll</div>
                    <div className="stat-value text-warning">
                        {payrolls.filter(p => p.status === "pending").length}
                    </div>
                    <div className="stat-desc">Awaiting processing</div>
                </div>

            </div>

            {/* Filters */}
            <div className="card bg-base-100 shadow">
                <div className="card-body">
                    <div className="flex flex-col md:flex-row gap-3 justify-between">

                        <input
                            type="month"
                            className="input input-bordered"
                            value={month}
                            onChange={e => setMonth(e.target.value)}
                        />

                        <select
                            className="select select-bordered"
                        >
                            <option value="All">All Departments</option>
                            <option>Admin & HR</option>
                            <option>IT</option>
                            <option>Accounts</option>
                            <option>Audit</option>
                        </select>

                        <input
                            type="text"
                            placeholder="Search employee..."
                            className="input input-bordered flex-1"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />

                    </div>
                </div>
            </div>

            {/* Payroll Table */}
            <div className="card bg-base-100 shadow">
                <div className="card-body p-4">

                    <div className="flex justify-between items-center">
                        <h2 className="font-bold text-lg">Employee Payroll List</h2>
                        <span className="badge badge-primary">
                            {month}
                        </span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="table table-zebra">
                            <thead>
                                <tr className="bg-emerald-700 text-gray-100">
                                    <th>Employee</th>
                                    <th>Department</th>
                                    <th>Basic Salary</th>
                                    <th>Allowances</th>
                                    <th>Deductions</th>
                                    <th>Net Salary</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredPayrolls.map(item => (
                                    <tr key={item._id}>
                                        <td>
                                            <div className="font-semibold">
                                                {item.emp_name}
                                            </div>
                                            <div className="text-xs opacity-60">
                                                {item.emp_id}
                                            </div>
                                        </td>

                                        <td>{item.employee_department}</td>

                                        <td>
                                            ৳{Number(item.basic_salary).toLocaleString()}
                                        </td>

                                        <td>
                                            ৳{Number(item.total_allowance).toLocaleString()}
                                        </td>

                                        <td>
                                            ৳{Number(item.total_deduction).toLocaleString()}
                                        </td>

                                        <td className="font-bold">
                                            ৳{Number(item.net_salary).toLocaleString()}
                                        </td>

                                        <td>
                                            <span className={`badge ${item.status === "paid"
                                                ? "badge-success"
                                                : item.status === "processing"
                                                    ? "badge-info"
                                                    : "badge-warning"
                                                }`}>
                                                {item.status}
                                            </span>
                                        </td>

                                        <td>
                                            <button className="btn btn-sm btn-outline btn-primary">
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="flex justify-end mt-4">
                        <button
                            className="btn btn-primary"
                            disabled={
                                processMutation.isPending ||
                                payrolls.length === 0 ||
                                payrolls[0]?.is_finalized
                            }
                            onClick={() => processMutation.mutate()}
                        >
                            {processMutation.isPending
                                ? "Processing..."
                                : payrolls[0]?.is_finalized
                                    ? "Already Processed"
                                    : "Process Payroll"
                            }
                            Process Payroll
                        </button>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default PayrollProcess;
