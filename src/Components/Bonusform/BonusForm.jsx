import { useQuery } from "@tanstack/react-query";
import React, { useState, useEffect } from "react";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";

const BonusForm = () => {
    const axiosSecure = useAxiosSecure()
    const [message, setMessage] = useState("");
    const { handleSubmit, register, reset } = useForm()

    const { data: employees = [], isLoading } = useQuery({
        queryKey: ["employees"],
        queryFn: async () => {
            const res = await axiosSecure.get("/employees")
            return res.data
        }
    })


    const handleAddBonus = async (data) => {
        setMessage("")
        try {
            const bonuses = {
                ...data,
                amount: Number(data.amount)
            }
            axiosSecure.post("/empl_bonus", bonuses)
                .then(res => {
                    if (res.data.insertedId) {
                        reset()
                        Swal.fire({
                            position: "center",
                            icon: "success",
                            title: "Bonus Given Successfully",
                            showConfirmButton: false,
                            timer: 1500
                        });
                    }
                })

        } catch (error) {
            setMessage("সার্ভারের সাথে সংযোগ পাওয়া যাচ্ছে না।");
        }
    };

    return (
            <div className="max-w-md w-2/3 mx-auto mt-10 p-6 bg-linear-to-r from-mauve-400 to-amber-50 rounded-lg shadow-md border">
                <h2 className="text-xl font-bold mb-4 text-gray-800">এমপ্লয়ি বোনাস ফর্ম</h2>

                {message && (
                    <div className="mb-4 p-2 text-sm rounded bg-blue-50 text-blue-700">
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit(handleAddBonus)} className="space-y-4">
                    {/* এমপ্লয়ি সিলেক্ট */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">এমপ্লয়ি নির্বাচন করুন</label>
                        <select
                            name="employeeId"
                            value={employees.employeeId}
                            required
                            className="w-full mt-1 p-2 border rounded-md"
                            {...register("employee_id")}
                        >
                            <option value="">-- এমপ্লয়ি বাছাই করুন --</option>
                            {employees.map((emp) => (
                                <option key={emp._id} value={emp.employee_id}>
                                    {emp.employee_id}-{emp.employee_name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* বোনাসের ধরন */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">বোনাসের ধরন</label>
                        <select
                            name="bonusType"
                            className="w-full mt-1 p-2 border rounded-md"
                            {...register("bonus_type")}
                        >
                            <option>Select</option>
                            <option value="Eid Bonus">Eid Bonus</option>
                            <option value="Performance Bonus">Performance Bonus</option>
                            <option value="Festival Bonus">Festival Bonus</option>
                            <option value="Overtime / Extra">Overtime / Extra</option>
                        </select>
                    </div>

                    {/* বোনাসের পরিমাণ */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">বোনাসের পরিমাণ (টাকা)</label>
                        <input
                            type="number"
                            name="amount"
                            placeholder="যেমন: 5000"
                            min="1"
                            required
                            className="w-full mt-1 p-2 border rounded-md"
                            {...register("amount")}
                        />
                    </div>

                    {/* কোন মাসের Payroll-এ যোগ হবে */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">পে-রোল মাস (Payroll Month)</label>
                        <input
                            type="month"
                            name="month"
                            required
                            className="w-full mt-1 p-2 border rounded-md"
                            {...register("bonus_month")}
                        />
                    </div>

                    {/* নোট / মন্তব্য */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">মন্তব্য (ঐচ্ছিক)</label>
                        <input
                            type="text"
                            name="remarks"
                            placeholder="বোনাসের কারণ লিখুন..."
                            className="w-full mt-1 p-2 border rounded-md"
                            {...register("reason")}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full btn btn-success hover:bg-cyan-300 transition"
                    >
                        {isLoading ? "সেভ হচ্ছে..." : "বোনাস যোগ করুন"}
                    </button>
                </form>
            </div>
    );
};

export default BonusForm;
