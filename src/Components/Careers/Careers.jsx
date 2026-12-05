import { useQuery } from "@tanstack/react-query"
import useAxiosSecure from "../../Hooks/useAxiosSecure"
import { Link } from "react-router"
import { FaArrowLeft } from "react-icons/fa"

const Careers = () => {
    const axiosSecure = useAxiosSecure()

    const { data: recruit = [] } = useQuery({
        queryKey: ["recruit"],
        queryFn: async () => {
            const res = await axiosSecure.get("/recruit")
            return res.data
        }
    })

    return (
        <div>
            <Link to="/login" className="flex items-center gap-1 my-2 ms-6 btn btn-info w-40"><FaArrowLeft></FaArrowLeft> Back To LogIn</Link>
            <h2 className="text-2xl font-bold text-center py-4">Welcome to our career page</h2>

            {
                recruit.map(rec =>
                    <div className="card bg-indigo-200 border border-base-300 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 w-2/3 mx-auto my-3">

                        <div className="card-body p-5">

                            {/* Job Title */}
                            <div>
                                <h2 className="text-xl font-bold ">
                                    {rec.jobTitle}
                                    <p className="text-xs">
                                        Job ID: {rec._id || "Not assigned"}
                                    </p>
                                </h2>

                                <p className="text-sm font-semibold mt-1">
                                    {rec.category}
                                </p>
                            </div>

                            {/* Job Tags */}
                            <div className="flex flex-wrap gap-2 mt-2">
                                <span className="badge badge-primary badge-soft">
                                    {rec.jobType}
                                </span>

                                <span className="badge badge-secondary badge-soft">
                                    {rec.workMode}
                                </span>
                            </div>

                            {/* Job Information */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

                                <div className="flex items-center gap-2">
                                    <div>
                                        <p className="text-xs text-base-content/50">Location</p>
                                        <p className="text-sm font-medium">{rec.location || "Not specified"}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <div>
                                        <p className="text-xs text-base-content/50">Salary</p>
                                        <p className="text-sm font-medium">
                                            {
                                                (rec?.salaryMin !== 0 || rec?.salaryMin > 0) && (rec?.salaryMax !== 0 || rec?.salaryMax > 0) ? `${rec?.salaryMin}-${rec?.salaryMax}` : "Negotiable"
                                            }
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <div>
                                        <p className="text-xs text-base-content/50">Experience</p>
                                        <p className="text-sm font-medium">{rec.experience || "Not specified"}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <div>
                                        <p className="text-xs text-base-content/50">Vacancies</p>
                                        <p className="text-sm font-medium">{rec.vacancies || 1} Positions</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <div>
                                        <p className="text-xs text-base-content/50">Education</p>
                                        <ul className="text-sm font-medium">
                                            {
                                                rec.educationalRequirements.map((edu, i) =>

                                                    <li>{i + 1}. {edu}</li>
                                                )
                                                ||
                                                "Not specified"
                                            }
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <div>
                                        <p className="text-xs text-base-content/50">Application Deadline</p>
                                        <p className="text-sm font-medium">
                                            {rec.deadline
                                                ? new Date(rec.deadline).toLocaleDateString("en-GB")
                                                : "Not specified"}
                                        </p>
                                    </div>
                                </div>

                            </div>

                            <div className="divider my-0"></div>

                            {/* Footer */}
                            <div className="flex flex-col sm:flex-row justify-around gap-1 w-1/3">

                                <Link to={`/job_detail/${rec._id}`}>
                                    <button
                                        className="btn btn-outline btn-accent"
                                    >
                                        View Details
                                    </button>
                                </Link>

                                <Link to={`/apply_form/${rec._id}`}>
                                    <button
                                        disabled={rec.status !== "Active"}
                                        className="btn btn-primary"
                                    >
                                        Apply Now
                                    </button>
                                </Link>

                            </div>

                        </div>
                    </div>
                )
            }
        </div>
    )
}
export default Careers;