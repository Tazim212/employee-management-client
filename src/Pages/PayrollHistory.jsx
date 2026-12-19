
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FaSearch, FaEye, FaFileInvoiceDollar } from "react-icons/fa";
import { MdPeople, MdPayments, MdAccountBalanceWallet } from "react-icons/md";
import useAxiosSecure from "../Hooks/useAxiosSecure";

const PayrollHistory = () => {
    const axiosSecure = useAxiosSecure();

    // Sample month: database e je month er history ache
    const [month, setMonth] = useState("2025-03");
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [selectedEmployee, setSelectedEmployee] = useState(null);

    const {data: historyData = [], isLoading, isError} = useQuery({
        queryKey: ["payroll_history", month],
        queryFn: async () => {
            const res = await axiosSecure.get(
                `/payroll_history?salary_month=${month}`
            );
            return res.data;
        },
    });

    const history = historyData[0] || null;

    const payrolls = history?.payrolls || [];

    // Summary data
    const summary = history?.summary || {};

    // Search and status filtering
    const filteredHistory = payrolls.filter((item) => {
        const searchMatch =
            item.employee_name?.toLowerCase().includes(search.toLowerCase()) ||
            item.emp_id?.toLowerCase().includes(search.toLowerCase()) ||
            item.employee_department?.toLowerCase().includes(search.toLowerCase());

        const statusMatch =
            status === "All" ||
            item.status?.toLowerCase() === status.toLowerCase();

        return searchMatch && statusMatch;
    });

    const formatMoney = (amount) =>
        `৳ ${Number(amount || 0).toLocaleString("en-BD")}`;

    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="alert alert-error mt-5">
                Failed to load payroll history. Please try again.
            </div>
        );
    }

    return (
        <div className="p-4 md:p-3 space-y-6">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-gray-200 p-2 rounded-2xl">
                <div>
                    <h2 className="text-2xl font-bold text-base-content">
                        Payroll History
                    </h2>
                    <p className="text-sm text-base-content/60 mt-1">
                        View processed monthly payroll records and payment details.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <label className="text-sm font-medium">
                        Salary Month:
                    </label>
                    <input
                        type="month"
                        className="input input-bordered input-sm"
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                    />
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                <div className="card shadow transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="card-body p-5">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-base-content/60">
                                    Total Employees
                                </p>
                                <h3 className="text-2xl font-bold mt-2">
                                    {summary.total_employees || 0}
                                </h3>
                            </div>
                            <div className="p-3 rounded-xl bg-primary/10 text-primary">
                                <MdPeople size={25} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card shadow transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="card-body p-5">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-base-content/60">
                                    Gross Salary
                                </p>
                                <h3 className="text-2xl font-bold mt-2">
                                    {formatMoney(summary.total_gross)}
                                </h3>
                            </div>
                            <div className="p-3 rounded-xl bg-info/10 text-info">
                                <FaFileInvoiceDollar size={23} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card shadow transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="card-body p-5">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-base-content/60">
                                    Total Deduction
                                </p>
                                <h3 className="text-2xl font-bold mt-2">
                                    {formatMoney(summary.total_deduction)}
                                </h3>
                            </div>
                            <div className="p-3 rounded-xl bg-error/10 text-error">
                                <MdPayments size={25} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card shadow transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="card-body p-5">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-base-content/60">
                                    Net Payout
                                </p>
                                <h3 className="text-2xl font-bold mt-2 text-success">
                                    {formatMoney(summary.total_payout)}
                                </h3>
                            </div>
                            <div className="p-3 rounded-xl bg-success/10 text-success">
                                <MdAccountBalanceWallet size={25} />
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Additional Summary */}
            <div className="card bg-gray-100 border border-base-300 shadow-sm">
                <div className="card-body p-5">
                    <h3 className="font-semibold text-base-content mb-3">
                        Payroll Breakdown
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                            <p className="text-xs text-base-content/60">Basic Salary</p>
                            <p className="font-semibold mt-1">
                                {formatMoney(summary.total_basic)}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-base-content/60">Total Allowance</p>
                            <p className="font-semibold mt-1">
                                {formatMoney(summary.total_allowance)}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-base-content/60">Overtime</p>
                            <p className="font-semibold mt-1">
                                {formatMoney(summary.total_overtime)}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-base-content/60">Bonus</p>
                            <p className="font-semibold mt-1">
                                {formatMoney(summary.total_bonus)}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table Section */}
            <div className="card bg-gray-100 border border-base-300 shadow-sm">
                <div className="card-body p-4 md:p-5">

                    <div className="flex flex-col md:flex-row justify-between gap-3 mb-4">
                        <div>
                            <h3 className="font-bold text-lg">
                                Employee Payroll Records
                            </h3>
                            <p className="text-xs text-base-content/60 mt-1">
                                {history
                                    ? `Processed on ${formatDate(history.processed_at)}`
                                    : "No processed payroll for this month"}
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2">
                            <label className="input input-bordered input-sm flex items-center gap-2">
                                <FaSearch className="text-base-content/50" />
                                <input
                                    type="text"
                                    placeholder="Search employee..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </label>

                            <select
                                className="select select-bordered select-sm"
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                            >
                                <option value="All">All Status</option>
                                <option value="Paid">Paid</option>
                                <option value="Pending">Pending</option>
                                <option value="Processing">Processing</option>
                            </select>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="table table-zebra">
                            <thead>
                                <tr className="text-xs uppercase bg-emerald-700 text-gray-100">
                                    <th>Employee</th>
                                    <th>Department</th>
                                    <th>Basic Salary</th>
                                    <th>Allowance</th>
                                    <th>Overtime</th>
                                    <th>Bonus</th>
                                    <th>Deduction</th>
                                    <th>Net Salary</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredHistory.map((item, index) => (
                                    <tr key={item._id || item.emp_id || index}>
                                        <td>
                                            <div className="font-semibold">
                                                {item.employee_name}
                                            </div>
                                            <div className="text-xs text-base-content/50">
                                                {item.emp_id}
                                            </div>
                                        </td>

                                        <td>{item.employee_department || "N/A"}</td>

                                        <td>{formatMoney(item.basic_salary)}</td>

                                        <td>{formatMoney(item.total_allowance)}</td>

                                        <td>{formatMoney(item.overtime_amount)}</td>
                                        <td>{formatMoney(item.bonus_amount)}</td>

                                        <td className="text-error">
                                            {formatMoney(item.total_deduction)}
                                        </td>

                                        <td className="font-bold text-success">
                                            {formatMoney(item.net_salary)}
                                        </td>

                                        <td>
                                            <span
                                                className={`badge badge-sm ${
                                                    item.status === "Paid"
                                                        ? "badge-success"
                                                        : item.status === "Processing"
                                                        ? "badge-info"
                                                        : "badge-warning"
                                                }`}
                                            >
                                                {item.status || "N/A"}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="btn btn-ghost btn-sm text-primary"
                                                onClick={() => setSelectedEmployee(item)}
                                                title="View details"
                                            >
                                                <FaEye size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {filteredHistory.length === 0 && (
                                    <tr>
                                        <td colSpan="9" className="text-center py-10">
                                            <p className="font-medium text-base-content/60">
                                                {history
                                                    ? "No matching employee records found."
                                                    : "No payroll history found for this month."}
                                            </p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="text-xs text-base-content/60 mt-3">
                        Showing {filteredHistory.length} of {payrolls.length} employees
                    </div>
                </div>
            </div>

            {/* Employee Details Modal */}
            {selectedEmployee && (
                <dialog className="modal modal-open">
                    <div className="modal-box max-w-2xl">

                        <div className="flex justify-between items-start gap-3">
                            <div>
                                <h3 className="font-bold text-xl">
                                    Payroll Details
                                </h3>
                                <p className="text-sm text-base-content/60 mt-1">
                                    {selectedEmployee.employee_name} · {selectedEmployee.emp_id}
                                </p>
                            </div>

                            <button
                                className="btn btn-sm btn-circle btn-ghost"
                                onClick={() => setSelectedEmployee(null)}
                            >
                                ✕
                            </button>
                        </div>

                        <div className="divider"></div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <div>
                                <p className="text-xs text-base-content/60">Department</p>
                                <p className="font-semibold">
                                    {selectedEmployee.employee_department || "N/A"}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-base-content/60">Salary Month</p>
                                <p className="font-semibold">
                                    {history?.salary_month || "N/A"}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-base-content/60">Basic Salary</p>
                                <p className="font-semibold">
                                    {formatMoney(selectedEmployee.basic_salary)}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-base-content/60">Home Allowance</p>
                                <p className="font-semibold">
                                    {formatMoney(selectedEmployee.home_allowance)}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-base-content/60">Tour Allowance</p>
                                <p className="font-semibold">
                                    {formatMoney(selectedEmployee.tour_allowance)}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-base-content/60">Meal Allowance</p>
                                <p className="font-semibold">
                                    {formatMoney(selectedEmployee.meal_allowance)}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-base-content/60">Overtime Amount</p>
                                <p className="font-semibold">
                                    {formatMoney(selectedEmployee.overtime_amount)}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-base-content/60">Bonus Amount</p>
                                <p className="font-semibold">
                                    {formatMoney(selectedEmployee.bonus_amount)}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-base-content/60">Income Tax</p>
                                <p className="font-semibold text-error">
                                    {formatMoney(selectedEmployee.income_tax)}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-base-content/60">Health Insurance</p>
                                <p className="font-semibold text-error">
                                    {formatMoney(selectedEmployee.health_insurance)}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-base-content/60">Total Deduction</p>
                                <p className="font-semibold text-error">
                                    {formatMoney(selectedEmployee.total_deduction)}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-base-content/60">Gross Salary</p>
                                <p className="font-semibold">
                                    {formatMoney(selectedEmployee.gross_salary)}
                                </p>
                            </div>
                        </div>

                        <div className="bg-success/10 rounded-xl p-4 mt-5 flex justify-between items-center">
                            <div>
                                <p className="text-sm text-base-content/70">
                                    Final Net Salary
                                </p>
                                <h3 className="text-2xl font-bold text-success">
                                    {formatMoney(selectedEmployee.net_salary)}
                                </h3>
                            </div>

                            <span className="badge badge-success">
                                {selectedEmployee.status}
                            </span>
                        </div>

                        <div className="modal-action">
                            <button
                                className="btn btn-primary btn-sm"
                                onClick={() => setSelectedEmployee(null)}
                            >
                                Close
                            </button>
                        </div>
                    </div>

                    <div
                        className="modal-backdrop"
                        onClick={() => setSelectedEmployee(null)}
                    >
                        <button>close</button>
                    </div>
                </dialog>
            )}

        </div>
    );
};

export default PayrollHistory;
