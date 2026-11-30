import DatePicker from "react-datepicker";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";

const ConfirmForm = () => {
    const axiosSecure = useAxiosSecure()
    const navigate = useNavigate()
    const { handleSubmit, register, reset } = useForm()
    const [joinDate, setJoinDate] = useState(new Date());
    const [confirmDate, setConfirmDate] = useState(new Date());

    const { data: employees = [] } = useQuery({
        queryKey: ["employees"],
        queryFn: async () => {
            const res = await axiosSecure.get(`/employees`)
            return res.data
        },
    })

    const handleConfirm = data => {
        const confirmed = {
            employee_id: data.employee_id,
            employee_name: data.employee_name,
            employee_department: data.employee_department,
            employee_designation: data.employee_designation,
            joining_date: joinDate.toISOString().split("T")[0],
            confirmation_date: confirmDate.toISOString().split("T")[0],
            remarks: data.remarks
        }
        axiosSecure.post("/confirm", confirmed)
            .then(res => {
                if (res.data.insertedId) {
                    reset()
                    Swal.fire({
                        position: "center",
                        icon: "success",
                        title: "Leave Added Successfully",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })
    }
    return (
        <div>
            <div className="flex justify-between items-center mx-9 my-3 bg-gray-300 p-3 rounded-xl">
                <h1 className="text-xl font-bold">Confirmation Form</h1>
                <div className="space-x-3.5">
                    <Link to="/dashboard/module_hr/empl_confirm"><button type="button" className="btn btn-soft btn-error rounded-lg cursor-pointer">Confirmation</button></Link>
                </div>

            </div>
            <form onSubmit={handleSubmit(handleConfirm)} className="space-y-6 w-285 p-4 mx-auto my-3 bg-gray-100 rounded-2xl opacity-75">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
                    <div className="form-control space-y-1">
                        <label className="label">
                            <span className="label-text font-medium">Employee ID</span>
                        </label>
                        <input
                            type="number"
                            step="0.5"
                            className="input input-bordered bg-base-200 font-semibold"
                            {...register("employee_id")}
                        />
                    </div>
                    <div className="form-control space-y-1">
                        <label className="label">
                            <span className="label-text font-medium">Employee Name</span>
                        </label>
                        <select defaultValue="Select Department" className="select" {...register("employee_name")}>
                            <option value="select employee">Select Employee</option>
                            {
                                employees.map(empl =>
                                    <option key={empl._id} value={empl.employee_name}>{empl.employee_id}-{empl.employee_name}</option>
                                )
                            }

                        </select>
                    </div>

                    <div className="form-control space-y-1">
                        <label className="label">
                            <span className="label-text font-medium">Employee Department</span>
                        </label>
                        <select defaultValue="Select Department" className="select" {...register("employee_department")}>
                            <option disabled={true}>Select Department</option>
                            <option>Admin & HR</option>
                            <option>IT</option>
                            <option>Accounts</option>
                            <option>Audit</option>
                        </select>
                    </div>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-3">

                    <div className="form-control w-full space-y-1">
                        <label className="label">
                            <span className="label-text font-medium">Employee Designation</span>
                        </label>
                        <select defaultValue="Select Designation" className="select flex gap-1" {...register("employee_designation")}>
                            <option disabled={true}>Select Designation</option>
                            <option>Chief Executive</option>
                            <option>Deputy Executive</option>
                            <option>Director</option>
                            <option>Deputy Director</option>
                            <option>Program Manager</option>
                            <option>Manager</option>
                            <option>Junior Officer</option>
                            <option>Senior Officer</option>
                            <option>Assistant Manager</option>
                            <option>Senior IT Officer</option>
                            <option>Junior IT Officer</option>
                        </select>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="label">
                            <p className="label-text font-medium">Joining Date <span className="text-red-500">*</span></p>
                        </label>
                        <DatePicker
                            selected={joinDate}
                            onChange={setJoinDate}
                            peekNextMonth
                            showMonthDropdown
                            showYearDropdown
                            dropdownMode="select"
                            dateFormat="dd/MM/yyyy"
                            className="input input-bordered w-80"
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="label">
                            <p className="label-text font-medium">Confirmation Date <span className="text-red-500">*</span></p>
                        </label>
                        <DatePicker
                            selected={confirmDate}
                            onChange={setConfirmDate}
                            peekNextMonth
                            showMonthDropdown
                            showYearDropdown
                            dropdownMode="select"
                            dateFormat="dd/MM/yyyy"
                            className="input input-bordered w-80"
                        />
                    </div>

                    <div className="form-control w-full space-y-1">
                        <label className="label">
                            <p className="label-text font-medium">Remarks</p>
                        </label>
                        <textarea
                            className="textarea textarea-bordered h-24 w-full"
                            placeholder="Write Remarks..."
                            {...register("remarks")}
                        ></textarea>
                    </div>
                </div>

                <div className="pt-2 space-x-2">
                    <button type="submit" className="btn btn-success text-gray-100">
                        Submit
                    </button>
                    <Link to="/dashboard/module_hr/empl_confirm"><button type="button" className="btn btn-error btn-soft">
                        Cancel
                    </button></Link>
                </div>
            </form>
        </div>
    )
}
export default ConfirmForm;