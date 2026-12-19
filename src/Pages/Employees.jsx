import { keepPreviousData, useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate, useParams } from "react-router";
import { FaEye, FaTrash } from "react-icons/fa";
import { FiEdit } from "react-icons/fi";
import Swal from "sweetalert2";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useState } from "react";
import Loading from "../Context/Loading";

const Employees = () => {
    const axiosSecure = useAxiosSecure()
    const navigate = useNavigate()
    const [page, setPage] = useState(1)

    const { data: employees = [], refetch, isLoading } = useQuery({
        queryKey: ["employees", page],
        queryFn: async () => {
            const res = await axiosSecure.get(`/empl?&page=${page}&limit=7`)
            return res.data
        },
        placeholderData: keepPreviousData,
        staleTime: 60 * 1000,
    })
    const employee = employees.result || []
    const TotalPages = employees.TotalPages || 1

    const handleDeleteEmpl = empl_id => {

        Swal.fire({
            title: "Are you sure?",
            text: `Are you sure you want to delete ID : ${empl_id}`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                axiosSecure.delete(`/empl/${empl_id}`)
                    .then(res => {
                        if (res.data.deletedCount) {
                            refetch()
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                        }
                    })
            }
        }

        );

    }
    const handleEdit = (empl_id) => {
        Swal.fire({
            title: `Do you want to edit ID: ${empl_id}?`,
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Edit"
        }).then((result) => {
            if (result.isConfirmed) {
                navigate(`/dashboard/module_hr/empl/${empl_id}`)
            }
        });
    }

    if(isLoading){
        return <Loading></Loading>
    }
    return (
        <div>
            <Helmet>
                <title>Dashboard | Employee List</title>
            </Helmet>

            <div className="flex justify-between items-center p-2 bg-gray-300 rounded-xl ms-6 w-11/12">
                <h1 className="text-xl font-bold">Employee List</h1>

                <Link to="/dashboard/module_hr/new_empl"><button className="btn btn-info rounnded-2xl">New Employee</button></Link>
            </div>
            <div className="overflow-x-auto">
                <table className="table table-zebra w-11/12 mx-6 my-3">
                    <thead className="bg-emerald-700 text-gray-100">
                        <tr>
                            <th>Employee Id</th>
                            <th>Employee Name</th>
                            <th>Department</th>
                            <th>Designation</th>
                            <th>Joining Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            employee.map((emp) =>
                                <tr key={emp.employee_id}>
                                    <th>{emp.employee_id}</th>
                                    <td>{emp.employee_name}</td>
                                    <td>{emp.employee_department}</td>
                                    <td>{emp.employee_designation}</td>
                                    <td>{emp.employee_joined_date}</td>
                                    <td className="flex gap-2">

                                        <Link to={`/dashboard/module_hr/empl_prof/${emp.employee_id}`}><span><FaEye></FaEye></span></Link>
                                        <button onClick={() => handleEdit(emp.employee_id)} className="cursor-pointer text-green-700"><FiEdit></FiEdit></button>
                                        <span onClick={() => handleDeleteEmpl(emp.employee_id)} className="cursor-pointer text-red-600"><FaTrash></FaTrash></span>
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
export default Employees;