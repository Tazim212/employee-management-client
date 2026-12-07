import { Link } from "react-router";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import { FaGift } from "react-icons/fa";

const Bonus = () => {
    const axiosSecure = useAxiosSecure()

    const { data: bonuses = [] } = useQuery({
        queryKey: ["bonus"],
        queryFn: async () => {
            const res = await axiosSecure.get("/empl_bonus")
            return res.data
        }
    })
    return (
        <div>
            <div className="flex justify-between items-center my-2 mx-1 md:mx-6 bg-gray-200 p-2 rounded-2xl">
                <div>
                    <h1 className="text-xl font-bold">Bonus & Incentives</h1>
                    <p>Manage festival bonuses, rewards and performance incentives.</p>
                </div>

                <Link to="/dashboard/module_payroll/bonus_form"><button className="btn btn-primary btn-outline">+ Create Bonus</button></Link>
            </div>

            <div className="flex flex-col gap-5 max-w-250 mx-2 md:mx-auto my-4">
                {
                    bonuses.map(bonus =>
                        <div key={bonus._Id} className="aura text-orange-600 bg-sky-500">
                            <div className="card bg-gray-100 text-base-content">
                                <span className="relative left-6 top-3 bg-sky-100 p-2 mb-1 w-9"><FaGift></FaGift></span>
                                <div className="card-body">
                                    <h2 className="text-lg font-bold">{bonus.bonus_type}</h2>
                                    <p><span className="font-semibold">Employee ID:</span> {bonus.employee_Id}</p>
                                    <p><span className="font-semibold">Amount:</span> {bonus.amount}</p>
                                    <p><span className="font-semibold">Deliver Date:</span> {bonus.bonus_month}</p>
                                </div>
                            </div>
                        </div>
                    )
                }
            </div>

            <div className="overflow-x-auto">
                <table className="table table-zebra w-11/12 mx-6 my-3">
                    <thead className="bg-emerald-700 text-gray-100">
                        <tr>
                            <th>Employee Id</th>
                            <th>Bonus Type</th>
                            <th>Amount</th>
                            <th>Effective Date</th>
                            <th>Status</th>
                            {/* <th>Effective Date</th>
                            <th>Actions</th> */}
                        </tr>
                    </thead>
                    <tbody>
                        {
                            bonuses.map((bon) =>
                                <tr key={bon._id}>
                                    <td>{bon.employee_id}</td>
                                    <td>{bon.bonus_type}</td>
                                    <td>{bon.amount}</td>
                                    <td>{bon.bonus_month}</td>
                                    <td><span className="badge badge-soft badge-accent">Completed</span></td>
                            
                                    {/* <td>
                                        <button onClick={() => openPromoModal(promo)} className="btn btn-soft btn-info">View</button>
                                    </td> */}
                                </tr>
                            )
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default Bonus;