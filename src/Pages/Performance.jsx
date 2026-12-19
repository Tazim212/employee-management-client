import { useEffect, useRef, useState } from "react"
import useAxiosSecure from "../Hooks/useAxiosSecure"
import { FaCalendar, FaDownload, FaEdit, FaPlus, FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import { useQuery } from "@tanstack/react-query";
import { IoDocumentTextSharp } from "react-icons/io5";
import { IoMdCheckmark } from "react-icons/io";
import { Link, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { RxCrossCircled } from "react-icons/rx";
import DatePicker from "react-datepicker";
import { format } from "date-fns";

const Performance = () => {
    const axiosSecure = useAxiosSecure();
    const [status, setStatus] = useState([])
    const id = useParams()
    const [selectedReview, setSelectedReview] = useState(null)
    const perRef = useRef()
    const overview = useRef()
    const editModal = useRef()
    const { handleSubmit, register, reset: addReset } = useForm()
    const { handleSubmit: editSubmit, register: editRegister, reset } = useForm()
    const [editReview, setEditReview] = useState(null)
    const defaultStartDate = new Date("2024-08-01");
    const defaultEndDate = new Date("2024-10-01");
    const [startDate, setStartDate] = useState(defaultStartDate);
    const [endDate, setEndDate] = useState(defaultEndDate);
    const handleChange = ([newStartDate, newEndDate]) => {
        setStartDate(newStartDate);
        setEndDate(newEndDate);
    };

    // ---------------all Reviews ------------

    const { data: employees = [] } = useQuery({
        queryKey: ["employees"],
        queryFn: async () => {
            const res = await axiosSecure.get(`/employees`)
            return res.data
        },
    })

    const { data: review = [], refetch } = useQuery({
        queryKey: ["review"],
        queryFn: async () => {
            const res = await axiosSecure.get('/all_review')
            return res.data;
        }
    })

    const { data: performStat = [] } = useQuery({
        queryKey: ["performStat"],
        queryFn: async () => {
            const res = await axiosSecure.get('/perform_stat')
            return res.data;
        },
        refetchInterval: 1000
    })

    const openEditModal = (rev) => {
        setEditReview(rev);        // _id lagbe update er shomoy
        reset(rev);            // form e purono data bosao
        editModal.current.showModal();
    }

    const handleEditPerform = async (data) => {
        const updatedStatus = { status: data.status }

        const res = await axiosSecure.patch(`/empl_reviews/${editReview._id}`, updatedStatus)
        if (res.data.modifiedCount > 0) {
            refetch()
            Swal.fire({
                position: "center",
                icon: "success",
                title: "Performance updated Successfully",
                showConfirmButton: false,
                timer: 1500
            });
            editModal.current.close()
        }
    }

    const handleAddPerformance = data => {
        const performance = {
            ...data,
            review_period: `${format(startDate, "MMM yy")} - ${format(endDate, "MMM yy")}`
        }

        axiosSecure.post("/empl_reviews", performance)
            .then(res => {
                addReset()
                if (res.data.insertedId) {
                    Swal.fire({
                        position: "center",
                        icon: "success",
                        title: "Performance Added Successfully",
                        showConfirmButton: false,
                        timer: 1500
                    });
                    perRef.current.close()
                }
            })
    }
    // useEffect(() => {
    //     axiosSecure.get(`/empl_reviews?status=Completed`)
    //         .then(res => {
    //             refetch()
    //             setStatus(res.data)
    //         })
    // }, [])

    // const notCompleted = review.filter(rev => rev.reviewStatus === "Not Completed")
    // console.log(notCompleted)
    return (
        <div>
            <div className="flex justify-between items-center my-2 mx-6 bg-gray-200 px-2 py-1 rounded-2xl">
                <div>
                    <h1 className="text-xl font-bold">Performance Reviews</h1>
                    <p>Manage and complete manager reviews for the Q3 2026 cycle.</p>
                </div>
                <button onClick={() => perRef.current.showModal()} className="flex items-center gap-1 my-2 ms-6 btn btn-info w-40"><FaPlus></FaPlus> Add Peformance</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2 mx-6 my-5">
                <div className="stats w-60 shadow transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="stat">
                        <div className="text-md flex items-center gap-4">Total Reviews <span className="p-3 bg-emerald-100 rounded-xl"><IoDocumentTextSharp /></span></div>
                        <div className="stat-value">{performStat[0]?.total}</div>
                        <div className="stat-desc">Across 3 departments</div>
                    </div>
                </div>
                <div className="stats w-60 shadow transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="stat">
                        <div className="text-md flex items-center gap-4">Completed <span className="p-3 bg-red-100 rounded-xl"><FaUsers /></span></div>
                        <div className="stat-value flex items-center">{performStat[0]?.completed}</div>
                        <div className="stat-desc">Candidates in the current pipeline</div>
                    </div>
                </div>
                <div className="stats w-60 shadow transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="stat">
                        <div className="text-md flex items-center gap-4">In Review <span className="p-3 bg-purple-100 rounded-xl"><FaCalendar /></span></div>
                        <div className="stat-value">{performStat[0]?.inReview}</div>
                        <div className="stat-desc">Currently scheduled</div>
                    </div>
                </div>
                <div className="stats w-60 shadow transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="stat">
                        <div className="text-md flex items-center gap-4">Average Rating <span className="p-3 bg-emerald-100 rounded-xl"><IoMdCheckmark /></span></div>
                        <div className="stat-value">{performStat[0]?.avgScore.toFixed(2)}</div>
                        <div className="stat-desc">Ready to convert to employee</div>
                    </div>
                </div>

            </div>

            {/* table  */}

            <div className="overflow-x-auto space-y-4 bg-gray-100 m-6 py-3 rounded-3xl">
                <div className="flex justify-between items-center mx-0 md:mx-6">
                    <div>
                        <h2 className="text-xl font-bold">Performance evaluations</h2>
                        <p>Review employee KPI scores and appraisal progress</p>
                    </div>
                    <input type="text" placeholder="Type here" className="input w-60" />
                </div>
                <table className="table max-w-280 mx-4">
                    <thead>
                        <tr className="bg-emerald-700 text-gray-100">
                            <th>#</th>
                            <th>Employee Name</th>
                            <th>Department & Designation</th>
                            <th>Review Period</th>
                            <th>KPI Score</th>
                            <th>Reviewer</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            review.map((rev, i) =>
                                <tr key={rev._id}>
                                    <td>{i + 1}</td>
                                    <td>{rev.employee_name}</td>
                                    <td>
                                        <h2 className="font-semibold">{rev.employee_department}</h2>
                                        <p>{rev.employee_designation}</p>
                                    </td>
                                    <td>{rev.review_period}</td>
                                    <td>{rev.score}/5</td>
                                    <td>{rev.reviewer_name}</td>
                                    <td><span className="badge badge-success badge-soft">{rev.status}</span></td>
                                    <td className="space-x-2 flex items-center">
                                        <button onClick={() => {
                                            setSelectedReview(rev),
                                                overview.current.showModal()
                                        }}
                                            type="button"
                                            className="bg-amber-200 cursor-pointer rounded-sm hover:bg-gray-400 p-2">
                                            View
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                openEditModal(rev)
                                            }}
                                            className="cursor-pointer text-md">
                                            <FaEdit></FaEdit>
                                        </button>
                                        <button type="button" className="cursor-pointer text-md"><FaDownload></FaDownload></button>
                                    </td>
                                </tr>
                            )
                        }

                    </tbody>
                </table>
            </div>


            {/* add performance modal  */}

            <dialog ref={perRef} className="modal modal-bottom sm:modal-middle">

                <div className="w-105 md:w-200 bg-gray-300 p-5 mx-auto md:mx-0 rounded-2xl max-h-[90vh] overflow-y-auto md:overflow-hidden">
                    <div className="flex justify-between items-center">
                        <h3 className="font-bold text-lg">Performance Form</h3>
                        <span type="button" onClick={() => perRef.current.close()} className="text-2xl cursor-pointer hover:scale-105"><RxCrossCircled /></span>
                    </div>

                    <form onSubmit={handleSubmit(handleAddPerformance)} method="dialog">
                        <div className="flex flex-col gap-2">
                            <label className="label">Employee Name</label>
                            <select className="select w-80 md:w-full" {...register("employee_name")}>
                                <option>Select</option>
                                {
                                    employees.map(emp =>
                                        <option key={emp._id}>{emp.employee_name}</option>
                                    )
                                }
                            </select>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 my-2">
                            <div className="flex flex-col gap-2 flex-1">
                                <label className="label">Department</label>
                                <select className="select"{...register("employee_department")}>
                                    <option>Select</option>
                                    <option>Admin & HR</option>
                                    <option>IT</option>
                                    <option>Accounts</option>
                                    <option>Audit</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-2 flex-1">
                                <label className="label">Designation</label>
                                <select className="select"{...register("employee_designation")}>
                                    <option>Select</option>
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
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 my-2">
                            <div className="flex flex-col gap-2 flex-1">
                                <label className="label">KPI Score 0-5</label>
                                <input type="number" className="input" {...register("score")} />
                            </div>

                            <div className="flex flex-col gap-2 flex-1">
                                <label className="label">Review Period</label>
                                <DatePicker
                                    selected={startDate}
                                    startDate={startDate}
                                    endDate={endDate}
                                    onChange={handleChange}
                                    className="bg-gray-50 rounded-md p-1"
                                    dateFormat="MM/yyyy"
                                    placeholderText="Select a month other than the disabled months"
                                    showMonthYearPicker
                                    selectsRange
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 my-2">
                            <div className="flex flex-col gap-2 flex-1">
                                <label className="label">Status</label>
                                <select className="select"{...register("status")}>
                                    <option>Select</option>
                                    <option>Completed</option>
                                    <option>Pending</option>
                                    <option>In Review</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-2 flex-1">
                                <label className="label">Reviewer Name</label>
                                <input type="text" className="input" {...register("reviewer_name")} />
                            </div>

                            <div className="flex flex-col gap-2 flex-1">
                                <label className="label">Reviewer Role</label>
                                <input type="text" className="input" {...register("reviewer_role")} />
                            </div>
                        </div>
                        <button className="btn btn-soft btn-success">Submit</button>
                        <button onClick={() => perRef.current.close()} type="button" className="btn btn-error ms-3">Close</button>
                    </form>
                </div>
            </dialog>

            {/* performance edit dialog form  */}

            <dialog ref={editModal} className="modal modal-bottom sm:modal-middle">

                <div className="w-105 md:w-200 bg-gray-300 p-5 mx-auto md:mx-0 rounded-2xl max-h-[90vh] overflow-y-auto md:overflow-hidden">
                    <div className="flex justify-between items-center">
                        <h3 className="font-bold text-lg">Performance Form</h3>
                        <span onClick={() => editModal.current?.close()} type="button" className="text-2xl cursor-pointer hover:scale-105"><RxCrossCircled /></span>
                    </div>

                    <form onSubmit={editSubmit(handleEditPerform)} method="dialog">
                        <div className="flex flex-col gap-2">
                            <label className="label">Employee Name</label>
                            <input type="text" className="input" {...editRegister("employee_name")} readOnly />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 my-2">
                            <div className="flex flex-col gap-2 flex-1">
                                <label className="label">Department</label>
                                <input type="text" className="input" {...editRegister("employee_department")} readOnly />
                            </div>

                            <div className="flex flex-col gap-2 flex-1">
                                <label className="label">Designation</label>
                                <input type="text" className="input" {...editRegister("employee_designation")} readOnly />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 my-2">
                            <div className="flex flex-col gap-2 flex-1">
                                <label className="label">KPI Score 0-5</label>
                                <input type="number" className="input" {...editRegister("score")} />
                            </div>

                            <div className="flex flex-col gap-2 flex-1">
                                <label className="label">Review Period</label>
                                <DatePicker
                                    selected={startDate}
                                    startDate={startDate}
                                    endDate={endDate}
                                    onChange={handleChange}
                                    className="bg-gray-50 rounded-md p-1"
                                    dateFormat="MM/yyyy"
                                    placeholderText="Select a month other than the disabled months"
                                    showMonthYearPicker
                                    selectsRange
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 my-2">
                            <div className="flex flex-col gap-2 flex-1">
                                <label className="label">Status</label>
                                <select className="select"{...editRegister("status")}>
                                    <option>Select</option>
                                    <option>Completed</option>
                                    <option>Pending</option>
                                    <option>In Review</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-2 flex-1">
                                <label className="label">Reviewer Name</label>
                                <input type="text" className="input" {...editRegister("reviewer_name")} readOnly />
                            </div>

                            <div className="flex flex-col gap-2 flex-1">
                                <label className="label">Reviewer Role</label>
                                <input type="text" className="input" {...editRegister("reviewer_role")} readOnly />
                            </div>
                        </div>
                        <button className="btn btn-soft btn-success">Submit</button>
                        <button onClick={() => editModal.current.close()} type="button" className="btn btn-error ms-3">Close</button>
                    </form>
                </div>
            </dialog>

            {/* view performance modal  */}

            <dialog ref={overview} className="modal modal-bottom sm:modal-middle">

                <div className="w-105 md:w-200 bg-gray-300 p-5 mx-auto md:mx-0 opacity-90 rounded-2xl max-h-[90vh] overflow-y-auto md:overflow-hidden">
                    <div className="flex justify-between items-center py-3">
                        <h3 className="font-bold text-lg">Performance Overview</h3>
                        <span type="button" onClick={() => overview.current.close()} className="text-2xl cursor-pointer hover:scale-105"><RxCrossCircled /></span>
                    </div>

                    {selectedReview && (
                        <div className="space-y-4">
                            {/* Employee */}
                            <div className="bg-gray-100 rounded-xl p-4">
                                <h2 className="text-xl font-bold">{selectedReview.employee_name}</h2>
                                <p className="text-gray-600">
                                    {selectedReview.employee_designation}, {selectedReview.employee_department}
                                </p>
                            </div>

                            {/* Details */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div className="bg-gray-100 rounded-xl p-4">
                                    <p className="text-sm text-gray-500">KPI Score</p>
                                    <p className="text-2xl font-bold">{selectedReview.score}/5</p>
                                </div>

                                <div className="bg-gray-100 rounded-xl p-4">
                                    <p className="text-sm text-gray-500">Review Period</p>
                                    <p className="font-semibold">{selectedReview.review_period}</p>
                                </div>

                                <div className="bg-gray-100 rounded-xl p-4">
                                    <p className="text-sm text-gray-500">Status</p>
                                    <p className="font-semibold">{selectedReview.status}</p>
                                </div>

                                <div className="bg-gray-100 rounded-xl p-4">
                                    <p className="text-sm text-gray-500">Reviewer</p>
                                    <p className="font-semibold">{selectedReview.reviewer_name}</p>
                                    <p className="text-sm text-gray-600">{selectedReview.reviewer_role}</p>
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <button onClick={() => overview.current.close()} className="btn btn-error">Close</button>
                            </div>
                        </div>
                    )}
                </div>
            </dialog>
        </div >
    )
}
export default Performance;