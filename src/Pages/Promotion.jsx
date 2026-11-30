import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useState } from "react";

const Promotion = () => {
    const axiosSecure = useAxiosSecure()
    const [page, setPage] = useState(1)

    const { data: promotions = [] } = useQuery({
        queryKey: ["promotions"],
        queryFn: async () => {
            const res = await axiosSecure.get("/promotion")
            return res.data
        }
    })

    const promotion = promotions.result || [];
    const TotalPages = promotions.TotalPages || 1

    return (
        <div>
            <section className="flex justify-between items-center p-3 mx-5 bg-gray-300 rounded-xl">
                <h2 className="text-2xl font-bold">Promotion</h2>
                <Link to="/dashboard/module_hr/promo_form"><button className="btn btn-info">Add promotion</button></Link>
            </section>

            <div className="overflow-x-auto">
                <table className="table table-zebra w-11/12 mx-6 my-3">
                    <thead className="bg-emerald-700 text-gray-100">
                        <tr>
                            <th>Employee Id</th>
                            <th>Employee Name</th>
                            <th>Previous Designation</th>
                            <th>New Designation</th>
                            <th>Promotion Date</th>
                            <th>Effective Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            promotion.map((promo) =>
                                <tr key={promo._id}>
                                    <td>{promo.employee_id}</td>
                                    <td>{promo.employee_name}</td>
                                    <td>{promo.current_designation}</td>
                                    <td>{promo.new_designation}</td>
                                    <td>{promo.promotion_date}</td>
                                    <td>{promo.effective_date}</td>
                                    <td>
                                        <button>View</button>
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
export default Promotion;