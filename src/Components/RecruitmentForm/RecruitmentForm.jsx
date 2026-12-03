import { useForm } from "react-hook-form";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import DatePicker from "react-datepicker";
import { useState } from "react";
import { Link } from "react-router";
import Swal from "sweetalert2";

const RecruitmentForm = () => {
    const { handleSubmit, register, reset, formState: errors } = useForm()
    const axiosSecure = useAxiosSecure()
    const [dates, setDates] = useState(new Date())

    const handleAddRecruit = data => {
        const recruit = {
            ...data,
            salaryMin: Number(data.salaryMin),
            salaryMax: Number(data.salaryMax),
            vacancies: Number(data.vacancies),
            deadline: dates.toISOString().split("T")[0],
            responsibilities: data.responsibilities.split("\n").filter(Boolean),
            educationalRequirements: data.educationalRequirements.split("\n").filter(Boolean),
            technicalRequirements: data.technicalRequirements.split("\n").filter(Boolean),
            additionalRequirements: data.additionalRequirements.split("\n").filter(Boolean),
            benefits: data.benefits.split("\n").filter(Boolean),
            experience: data.experience.split("\n").filter(Boolean)
        }

        axiosSecure.post("/recruitment", recruit)
            .then(res => {
                if (res.data.insertedId) {
                    reset()
                    Swal.fire({
                        position: "center",
                        icon: "success",
                        title: "Job Posted Successfully",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })
    }
    return (
        <div>
            <div className="flex justify-between items-center mx-9 my-3 bg-gray-300 p-3 rounded-xl">
                <h1 className="text-xl font-bold">Recruit Form</h1>
                <div className="space-x-3.5">
                    <Link to="/dashboard/module_hr/recruitment"><button type="button" className="btn btn-soft btn-error rounded-lg cursor-pointer">Recruitment</button></Link>
                </div>

            </div>

            <form onSubmit={handleSubmit(handleAddRecruit)} className="space-y-6 w-285 p-4 mx-auto my-3 bg-gray-100 rounded-2xl opacity-75">

                {/* 01 BASIC INFORMATION */}
                <section className="bg-base-100 shadow rounded-xl p-6 space-y-5">
                    <h3 className="text-xl font-semibold border-b pb-3">
                        01. Basic Information
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 space-y-3">

                        <div>
                            <label className="label">Job Title *</label>
                            <input
                                {...register("jobTitle", { required: "Job title is required" })}
                                className="input input-accent"
                                placeholder="Junior Software Engineer"
                            />
                            {errors.jobTitle && <p className="text-error text-sm">{errors.jobTitle.message}</p>}
                        </div>

                        <div>
                            <label className="label">Job Category</label>
                            <select {...register("department")} className="select">
                                <option>IT</option>
                                <option>Admin & HR</option>
                                <option>Accounts</option>
                                <option>Audit</option>
                            </select>
                        </div>

                        <div>
                            <label className="label">Job Type</label>
                            <select {...register("jobType")} className="select">
                                <option>Full Time</option>
                                <option>Part Time</option>
                                <option>Contractual</option>
                                <option>Internship</option>
                                <option>Temporary</option>
                            </select>
                        </div>

                        <div>
                            <label className="label">Work Mode</label>
                            <select {...register("workMode")} className="select">
                                <option>On-site</option>
                                <option>Remote</option>
                                <option>Hybrid</option>
                            </select>
                        </div>

                        <div>
                            <label className="label">Circular Status</label>
                            <select {...register("status")} className="select">
                                <option>Active</option>
                                <option>Draft</option>
                                <option>Closed</option>
                            </select>
                        </div>

                    </div>

                    <div className="flex flex-col space-y-1">
                        <label className="label">Job Summary *</label>
                        <textarea
                            {...register("summary", { required: "Job summary is required" })}
                            className="textarea"
                            placeholder="Write a brief description of the job..."
                        />
                        {errors.summary && <p className="text-error text-sm">{errors.summary.message}</p>}
                    </div>
                </section>

                {/* 02 RESPONSIBILITIES */}
                <section className="bg-base-100 shadow rounded-xl p-6 space-y-4">
                    <h3 className="text-xl font-semibold border-b pb-3">
                        02. Job Responsibilities
                    </h3>

                    <div className="flex flex-col space-y-1.5">
                        <label className="label">Responsibilities</label>
                        <textarea
                            {...register("responsibilities")}
                            className="textarea"
                            placeholder={"Develop and maintain web applications"}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Write each responsibility on a separate line.
                        </p>
                    </div>
                </section>

                {/* 03 REQUIREMENTS */}
                <h3 className="text-xl font-semibold border-b pb-3 ps-4">
                    03. Job Requirements
                </h3>
                <section className="grid grid-cols-1 md:grid-cols-3 shadow bg-base-100 rounded-xl p-6 space-y-5">

                    <div>
                        <label className="label">Educational Requirements</label>
                        <textarea
                            {...register("educationalRequirements")}
                            className="textarea"
                            placeholder="Educational Requirements"
                        />
                    </div>

                    <div>
                        <label className="label">Technical Requirements</label>
                        <textarea
                            {...register("technicalRequirements")}
                            className="textarea"
                            placeholder="Technical Requirement"
                        />
                    </div>

                    <div>
                        <label className="label">Additional Requirements</label>
                        <textarea
                            {...register("additionalRequirements")}
                            className="textarea"
                            placeholder="Additional Requierment"
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                            <label className="label">Experience Requirements</label>
                            <input
                                {...register("experience")}
                                className="input input-accent"
                                placeholder="0-1 Years / Freshers"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="label">Age Limit</label>
                            <input
                                {...register("ageLimit")}
                                className="input input-accent"
                                placeholder="22-30 Years"
                            />
                        </div>
                    </div>
                </section>

                {/* 04 JOB INFORMATION */}
                <h3 className="text-xl font-semibold border-b pb-3 ps-4">
                    04. Job Information
                </h3>

                <section className="grid grid-cols-1 md:grid-cols-3 bg-base-100 shadow rounded-xl p-6 space-y-5">

                    <div>
                        <label className="label">Job Location *</label>
                        <input
                            {...register("location", { required: "Location is required" })}
                            className="input input-accent"
                            placeholder="Dhaka, Bangladesh"
                        />
                        {errors.location && <p className="text-error text-sm">{errors.location.message}</p>}
                    </div>

                    <div>
                        <label className="label">Minimum Salary (BDT) *</label>
                        <input
                            type="number"
                            {...register("salaryMin", { required: true, min: 0 })}
                            className="input input-accent"
                            placeholder="20000"
                        />
                    </div>

                    <div>
                        <label className="label">Maximum Salary (BDT) *</label>
                        <input
                            type="number"
                            {...register("salaryMax", { required: true, min: 0 })}
                            className="input input-accent"
                            placeholder="30000"
                        />
                    </div>

                    <div>
                        <label className="label">Number of Vacancies *</label>
                        <input
                            type="number"
                            {...register("vacancies", { required: true, min: 1 })}
                            className="input input-accent"
                            placeholder="3"
                        />
                    </div>

                    <div>
                        <label className="label">Gender</label>
                        <select {...register("gender")} className="select">
                            <option>Any</option>
                            <option>Male</option>
                            <option>Female</option>
                        </select>
                    </div>

                    <div>
                        <label className="label">Working Days</label>
                        <input
                            {...register("workingDays")}
                            className="input input-accent"
                            placeholder="5 Days"
                        />
                    </div>

                </section>

                {/* 05 BENEFITS */}
                <section className="bg-base-100 shadow rounded-xl p-6 space-y-4">
                    <h3 className="text-xl font-semibold border-b pb-3">
                        05. Compensation & Benefits
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3">
                        <div className="flex flex-col gap-2">
                            <label className="label">Benefits</label>
                            <textarea
                                {...register("benefits")}
                                className="textarea"
                                placeholder="Write Benefits..."
                            />
                        </div>

                        <div className="flex flex-col gap-3">
                            <label className="label">Application Deadline *</label>
                            <DatePicker
                                selected={dates}
                                onChange={setDates}
                                peekNextMonth
                                showMonthDropdown
                                showYearDropdown
                                dropdownMode="select"
                                dateFormat="dd/MM/yyyy"
                                className="input input-bordered w-80"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="label">Application Instructions</label>
                            <textarea
                                {...register("applicationInstructions")}
                                className="textarea"
                                placeholder="Explain how candidates can apply for this position..."
                            />
                        </div>
                    </div>

                </section>

                {/* SUBMIT */}
                <div className="flex justify-end gap-3">
                    <button
                        type="reset"
                        className="btn btn-outline btn-accent"
                    >
                        Reset Form
                    </button>

                    <button
                        type="submit"
                        className="btn btn-primary px-8"
                    >
                        Publish Job Circular
                    </button>
                </div>

            </form>

        </div>
    )
}
export default RecruitmentForm;