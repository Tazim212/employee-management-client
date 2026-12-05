import { Link, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { FaArrowLeft } from "react-icons/fa";
import useAxiosSecure from "../Hooks/useAxiosSecure";

const JobDetails = () => {
    const { id } = useParams();
    const axiosSecure = useAxiosSecure();

    const { data: detail, isLoading } = useQuery({
        queryKey: ["recruit", id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/rec_details/${id}`);
            return res.data;
        },
    });

    if (isLoading) {
        return (
            <div className="flex justify-center py-24">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    return (
        <div className="mx-5 my-5 max-w-6xl lg:mx-auto">
            <Link
                to="/careers"
                className="inline-flex items-center gap-2 text-sm hover:text-primary mb-4"
            >
                <FaArrowLeft /> Back to jobs
            </Link>

            {/* Header */}
            <div className="rounded-2xl bg-gray-100 border border-base-300 p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold">{detail?.jobTitle}</h1>
                    <p className="mt-1 text-base-content/70 font-semibold">{detail?.department}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                        <span className="badge badge-soft badge-primary">{detail?.jobType}</span>
                        <span className="badge badge-secondary">{detail?.workMode}</span>
                        <span className={`badge ${detail?.status === "Active" ? "badge-success" : "badge-warning"}`}>
                            {detail?.status}
                        </span>
                    </div>
                </div>

                <div className="md:text-right">
                    <Link to={`/apply_form/${id}`}>
                        <button
                            className="btn btn-primary"
                            disabled={detail?.status === "Closed"}
                        >
                            Apply now
                        </button>
                    </Link>
                    <p className="mt-2 text-sm text-base-content/60">
                        <span className="font-bold">Deadline:</span> {detail?.deadline && new Date(detail.deadline).toLocaleDateString("en-GB")}
                    </p>
                </div>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left */}
                <div className="lg:col-span-2 rounded-2xl bg-gray-100 border border-base-300 p-6 md:p-8 space-y-8">
                    <section>
                        <h2 className="text-xl font-bold mb-2">Job Summary</h2>
                        <p className="leading-relaxed text-base-content/80">{detail?.summary}</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-2">Responsibilities</h2>
                        <ul className="list-disc ps-6 space-y-1.5 text-base-content/80">
                            {detail?.responsibilities?.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-2">Educational Requirements</h2>
                        <ul className="list-disc ps-6 space-y-1.5 text-base-content/80">
                            {detail?.educationalRequirements?.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-2">Technical Requirements</h2>
                        <ul className="list-disc ps-6 space-y-1.5 text-base-content/80">
                            {detail?.technicalRequirements?.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-2">Additional Requirements</h2>
                        <ul className="list-disc ps-6 space-y-1.5 text-base-content/80">
                            {detail?.additionalRequirements?.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-2">Benefits</h2>
                        <ul className="list-disc ps-6 space-y-1.5 text-base-content/80">
                            {detail?.benefits?.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-2">Application Instructions</h2>
                        <p className="leading-relaxed text-base-content/80">{detail?.applicationInstructions}</p>
                    </section>
                </div>

                {/* Right */}
                <aside className="lg:sticky lg:top-5 h-fit rounded-2xl bg-gray-100 border border-base-300 p-6">
                    <h2 className="text-lg font-bold mb-4">Job Overview</h2>
                    <dl className="space-y-3">
                        <div>
                            <dt className="text-sm text-base-content/60">Location</dt>
                            <dd className="font-medium">{detail?.location}</dd>
                        </div>
                        <div>
                            <dt className="text-sm text-base-content/60">Salary</dt>
                            <dd className="font-medium">

                                {
                                    (detail?.salaryMin !== 0 || detail?.salaryMin > 0) && (detail?.salaryMax !== 0 || detail?.salaryMax > 0) ? `৳ ${detail?.salaryMin}-৳ ${detail?.salaryMax}` : "Negotiable"
                                }
                                {/* {Number(detail?.salaryMin).toLocaleString("en-IN")} - ৳ {Number(detail?.salaryMax).toLocaleString("en-IN")} */}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-sm text-base-content/60">Experience</dt>
                            <dd className="font-medium">{detail?.experience}</dd>
                        </div>
                        <div>
                            <dt className="text-sm text-base-content/60">Age Limit</dt>
                            <dd className="font-medium">{detail?.ageLimit}</dd>
                        </div>
                        <div>
                            <dt className="text-sm text-base-content/60">Gender</dt>
                            <dd className="font-medium">{detail?.gender}</dd>
                        </div>
                        <div>
                            <dt className="text-sm text-base-content/60">Vacancies</dt>
                            <dd className="font-medium">{detail?.vacancies}</dd>
                        </div>
                        <div>
                            <dt className="text-sm text-base-content/60">Working Days</dt>
                            <dd className="font-medium">{detail?.workingDays}</dd>
                        </div>
                    </dl>
                </aside>
            </div>
        </div>
    );
};

export default JobDetails;