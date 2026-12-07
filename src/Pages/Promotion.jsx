import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useRef, useState } from "react";
import { RxCrossCircled } from "react-icons/rx";

const Promotion = () => {
    const axiosSecure = useAxiosSecure()
    const [page, setPage] = useState(1)
    const [promot, setPromo] = useState(null)
    const promoView = useRef()

    const { data: promotions = [] } = useQuery({
        queryKey: ["promotions"],
        queryFn: async () => {
            const res = await axiosSecure.get("/promotion")
            return res.data
        }
    })

    const promotion = promotions.result || [];
    const TotalPages = promotions.TotalPages || 1

    const openPromoModal = (prom) => {
        setPromo(prom)
        promoView.current.showModal();
    }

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
                                        <button onClick={() => openPromoModal(promo)} className="btn btn-soft btn-info">View</button>
                                    </td>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
            </div>

            {/* promotion view modal  */}

            <dialog ref={promoView} className="modal modal-bottom sm:modal-middle">

                <div className="w-105 md:w-200 bg-gray-300 p-5 mx-auto md:mx-0 opacity-90 rounded-2xl max-h-[90vh] overflow-y-auto md:overflow-hidden">
                    <div className="flex justify-between items-center py-3">
                        <h3 className="font-bold text-lg">Promotion Overview</h3>
                        <span type="button" onClick={() => promoView.current.close()} className="text-2xl cursor-pointer hover:scale-105"><RxCrossCircled /></span>
                    </div>

                    {promot && (
                        <div className="space-y-4">
                            {/* Employee */}
                            <div className="bg-gray-100 rounded-xl p-4">
                                <h2 className="text-xl font-bold">{promot.employee_name}</h2>
                                <p className="text-gray-600">
                                    {promot.current_designation}, {promot.current_department}
                                </p>
                            </div>

                            {/* Details */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

                                <div className="bg-gray-100 rounded-xl p-4">
                                    <p className="text-sm text-gray-500">New Department</p>
                                    <p className="font-semibold">{promot.new_department}</p>
                                </div>
                                <div className="bg-gray-100 rounded-xl p-4">
                                    <p className="text-sm text-gray-500">New Designation</p>
                                    <p className="font-bold">{promot.new_designation}</p>
                                </div>

                                <div className="bg-gray-100 rounded-xl p-4">
                                    <p className="text-sm text-gray-500">Promotion Date</p>
                                    <p className="font-semibold">{promot.promotion_date}</p>
                                </div>

                                <div className="bg-gray-100 rounded-xl p-4">
                                    <p className="text-sm text-gray-500">Effective Date</p>
                                    <p className="font-semibold">{promot.effective_date}</p>
                                </div>

                            </div>

                            <div className="flex justify-end">
                                <button onClick={() => promoView.current.close()} className="btn btn-error">Close</button>
                            </div>
                        </div>
                    )}
                </div>
            </dialog>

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