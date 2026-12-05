
import {
    FaUser,
    FaPhone,
    FaMapMarkerAlt,
    FaGraduationCap,
    FaBriefcase,
    FaFileAlt,
    FaCloudUploadAlt,
    FaMoneyBillWave,
    FaArrowLeft,
} from "react-icons/fa";
import { useForm } from "react-hook-form";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { Link, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";

const ApplyForm = () => {

    const { register, handleSubmit, reset } = useForm();

    const { id } = useParams();
    const axiosSecure = useAxiosSecure();

    const { data: detail, isLoading } = useQuery({
        queryKey: ["recruit", id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/rec_details/${id}`);
            return res.data;
        },
    });


    const onSubmit = (data) => {
        console.log(data);
    };

    if (isLoading) {
        return (
            <div className="flex justify-center py-24">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">

            <div className="max-w-5xl mx-auto">
                {/* Page Header */}
                <Link to="/careers" className="flex items-center gap-1.5 btn btn-error btn-outline w-40"><FaArrowLeft></FaArrowLeft> Back to Careers</Link>
                <div className="mb-7">
                    <div className="flex items-center gap-2 text-sm breadcrumbs mb-3">
                        <ul>
                            <li>Dashboard</li>
                            <li>Job Circulars</li>
                            <li>Apply for Job</li>
                        </ul>
                    </div>

                    <h1 className="text-3xl font-bold text-base-content">
                        Job Application Form
                    </h1>

                    <p className="text-base-content/60 mt-2">
                        Complete the application form below to apply for this position.
                    </p>
                </div>

                {/* Job Information */}
                <div className="card bg-primary text-primary-content shadow-lg mb-6">
                    <div className="card-body">
                        <div className="flex flex-col md:flex-row justify-between gap-4">

                            <div>
                                <div className="badge badge-outline border-primary-content/50 mb-3">
                                    Job Application
                                </div>

                                <h2 className="text-2xl font-bold">
                                    {detail?.jobTitle}
                                </h2>

                                <p className="mt-2 opacity-80">
                                    {detail?.department}
                                </p>

                                <div className="flex flex-wrap gap-4 mt-4 text-sm">
                                    <span className="flex items-center gap-2">
                                        <FaMapMarkerAlt />
                                        {detail?.location}
                                    </span>

                                    <span className="flex items-center gap-2">
                                        <FaBriefcase />
                                        {detail?.jobType}
                                    </span>

                                    <span className="flex items-center gap-2">
                                        <FaMoneyBillWave />
                                        {
                                            (detail?.salaryMin !== 0 || detail?.salaryMin > 0) && (detail?.salaryMax !== 0 || detail?.salaryMax > 0) ? `${detail?.salaryMin}-${detail?.salaryMax}` : "Negotiable"
                                        }
                                    </span>
                                </div>
                            </div>

                            <div className="md:text-right">
                                <p className="text-sm opacity-70">
                                    Application Deadline
                                </p>
                                <p className="font-bold text-lg">
                                    {detail?.deadline}
                                </p>
                            </div>

                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                    {/* Personal Information */}
                    <div className="card bg-base-100 shadow-md border border-base-300">
                        <div className="card-body">

                            <div className="flex items-center gap-3 border-b border-base-300 pb-4">
                                <div className="bg-primary/10 text-primary p-3 rounded-lg">
                                    <FaUser className="text-xl" />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold">
                                        Personal Information
                                    </h2>
                                    <p className="text-sm text-base-content/60">
                                        Provide your basic personal details.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Full Name *</span>
                                    </label>
                                    <input type="text" placeholder="Enter your full name" className="input input-bordered w-full" {...register("full_name")} />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Father's Name</span>
                                    </label>
                                    <input type="text" placeholder="Enter father's name" className="input input-bordered w-full" {...register("father_name")} />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Mother's Name</span>
                                    </label>
                                    <input type="text" placeholder="Enter mother's name" className="input input-bordered w-full" {...register("mother_name")} />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Date of Birth *</span>
                                    </label>
                                    <input type="date" className="input input-bordered w-full" {...register("date_of_birth")} />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Gender *</span>
                                    </label>
                                    <select className="select select-bordered w-full" {...register("gender")}>
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                        <option value="Prefer not to say">Prefer not to say</option>
                                    </select>
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Marital Status</span>
                                    </label>
                                    <select className="select select-bordered w-full" {...register("marital_status")}>
                                        <option value="">Select Status</option>
                                        <option value="Single">Single</option>
                                        <option value="Married">Married</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Nationality</span>
                                    </label>
                                    <input type="text" placeholder="e.g. Bangladeshi" className="input input-bordered w-full" {...register("nationality")} />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">National ID / Passport Number</span>
                                    </label>
                                    <input type="text" placeholder="Enter NID or Passport number" className="input input-bordered w-full" {...register("nid_passport")} />
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Contact Information */}
                    <div className="card bg-base-100 shadow-md border border-base-300">
                        <div className="card-body">

                            <div className="flex items-center gap-3 border-b border-base-300 pb-4">
                                <div className="bg-primary/10 text-primary p-3 rounded-lg">
                                    <FaPhone className="text-xl" />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold">
                                        Contact Information
                                    </h2>
                                    <p className="text-sm text-base-content/60">
                                        How can the recruitment team contact you?
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Email Address *</span>
                                    </label>
                                    <input type="email" placeholder="example@email.com" className="input input-bordered w-full" {...register("email")} />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Mobile Number *</span>
                                    </label>
                                    <input type="tel" placeholder="+8801XXXXXXXXX" className="input input-bordered w-full" {...register("mobile_number")} />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Alternative Phone Number</span>
                                    </label>
                                    <input type="tel" placeholder="Alternative contact number" className="input input-bordered w-full" {...register("alternative_phone")} />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">LinkedIn Profile</span>
                                    </label>
                                    <input type="url" placeholder="https://linkedin.com/in/yourprofile" className="input input-bordered w-full" {...register("linkedin_profile")} />
                                </div>

                                <div className="form-control md:col-span-2">
                                    <label className="label">
                                        <span className="label-text font-semibold">Portfolio / Personal Website</span>
                                    </label>
                                    <input type="url" placeholder="https://yourportfolio.com" className="input input-bordered w-full" {...register("portfolio_website")} />
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Address Information */}
                    <div className="card bg-base-100 shadow-md border border-base-300">

                        {/* Address Information */}
                        <div className="card bg-base-100 shadow-md border border-base-300">
                            <div className="card-body">

                                <div className="flex items-center gap-3 border-b border-base-300 pb-4">
                                    <div className="bg-primary/10 text-primary p-3 rounded-lg">
                                        <FaMapMarkerAlt className="text-xl" />
                                    </div>

                                    <div>
                                        <h2 className="text-xl font-bold">
                                            Address Information
                                        </h2>
                                        <p className="text-sm text-base-content/60">
                                            Provide your present and permanent address.
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">

                                    {/* Present Address */}
                                    <div className="form-control md:col-span-2">
                                        <label className="label">
                                            <span className="label-text font-semibold">Present Address *</span>
                                        </label>
                                        <textarea
                                            className="textarea textarea-bordered w-full"
                                            rows="2"
                                            placeholder="House, Road, Area"
                                            {...register("present_address")}
                                        ></textarea>
                                    </div>

                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-semibold">Present District *</span>
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Enter district"
                                            className="input input-bordered w-full"
                                            {...register("present_district")}
                                        />
                                    </div>

                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-semibold">Present Post Code</span>
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Enter post code"
                                            className="input input-bordered w-full"
                                            {...register("present_post_code")}
                                        />
                                    </div>

                                    {/* Permanent Address */}
                                    <div className="form-control md:col-span-2 mt-3">
                                        <label className="label">
                                            <span className="label-text font-semibold">Permanent Address</span>
                                        </label>
                                        <textarea
                                            className="textarea textarea-bordered w-full"
                                            rows="2"
                                            placeholder="House, Road, Area"
                                            {...register("permanent_address")}
                                        ></textarea>
                                    </div>

                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-semibold">Permanent District</span>
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Enter district"
                                            className="input input-bordered w-full"
                                            {...register("permanent_district")}
                                        />
                                    </div>

                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-semibold">Permanent Post Code</span>
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Enter post code"
                                            className="input input-bordered w-full"
                                            {...register("permanent_post_code")}
                                        />
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Education */}
                    <div className="card bg-base-100 shadow-md border border-base-300">
                        <div className="card-body">

                            <div className="flex items-center gap-3 border-b border-base-300 pb-4">
                                <div className="bg-primary/10 text-primary p-3 rounded-lg">
                                    <FaGraduationCap className="text-xl" />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold">
                                        Educational Background
                                    </h2>
                                    <p className="text-sm text-base-content/60">
                                        Provide your academic qualifications.
                                    </p>
                                </div>
                            </div>

                            <div className="overflow-x-auto mt-4">
                                <table className="table table-zebra">
                                    <thead>
                                        <tr>
                                            <th>Degree / Exam</th>
                                            <th>Institution</th>
                                            <th>Passing Year</th>
                                            <th>Result / CGPA</th>
                                            <th>Major / Group</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {[1, 2, 3].map((item, index) => (
                                            <tr key={item}>
                                                <td>
                                                    <select className="select select-bordered select-sm w-32" {...register(`education.${index}.degree`)}>
                                                        <option value="">Select</option>
                                                        <option value="SSC">SSC</option>
                                                        <option value="HSC">HSC</option>
                                                        <option value="Diploma">Diploma</option>
                                                        <option value="Bachelor">Bachelor</option>
                                                        <option value="Master">Master</option>
                                                        <option value="Other">Other</option>
                                                    </select>
                                                </td>
                                                <td>
                                                    <input type="text" placeholder="Institution" className="input input-bordered input-sm w-36" {...register(`education.${index}.institution`)} />
                                                </td>
                                                <td>
                                                    <input type="number" placeholder="Year" className="input input-bordered input-sm w-24" {...register(`education.${index}.passing_year`)} />
                                                </td>
                                                <td>
                                                    <input type="text" placeholder="GPA / CGPA" className="input input-bordered input-sm w-28" {...register(`education.${index}.result`)} />
                                                </td>
                                                <td>
                                                    <input type="text" placeholder="Subject" className="input input-bordered input-sm w-32" {...register(`education.${index}.major`)} />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <p className="text-xs text-base-content/50 mt-2">
                                Include your highest academic qualification and other relevant degrees.
                            </p>

                        </div>
                    </div>

                    {/* Experience */}
                    <div className="card bg-base-100 shadow-md border border-base-300">
                        <div className="card-body">

                            <div className="flex items-center gap-3 border-b border-base-300 pb-4">
                                <div className="bg-primary/10 text-primary p-3 rounded-lg">
                                    <FaBriefcase className="text-xl" />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold">
                                        Employment History
                                    </h2>
                                    <p className="text-sm text-base-content/60">
                                        Provide your previous work experience, if any.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Total Work Experience</span>
                                    </label>
                                    <select className="select select-bordered w-full" {...register("total_experience")}>
                                        <option value="">Select Experience</option>
                                        <option value="Fresher">Fresher</option>
                                        <option value="Less than 1 year">Less than 1 year</option>
                                        <option value="1-2 years">1-2 years</option>
                                        <option value="3-5 years">3-5 years</option>
                                        <option value="5-10 years">5-10 years</option>
                                        <option value="10+ years">10+ years</option>
                                    </select>
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Current Employment Status</span>
                                    </label>
                                    <select className="select select-bordered w-full" {...register("employment_status")}>
                                        <option value="">Select Status</option>
                                        <option value="Employed">Employed</option>
                                        <option value="Unemployed">Unemployed</option>
                                        <option value="Self-employed">Self-employed</option>
                                        <option value="Student">Student</option>
                                    </select>
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Previous Company</span>
                                    </label>
                                    <input type="text" placeholder="Company name" className="input input-bordered w-full" {...register("previous_company")} />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Previous Designation</span>
                                    </label>
                                    <input type="text" placeholder="Your previous position" className="input input-bordered w-full" {...register("previous_designation")} />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Employment Start Date</span>
                                    </label>
                                    <input type="date" className="input input-bordered w-full" {...register("employment_start_date")} />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Employment End Date</span>
                                    </label>
                                    <input type="date" className="input input-bordered w-full" {...register("employment_end_date")} />
                                </div>

                                <div className="form-control md:col-span-2">
                                    <label className="label">
                                        <span className="label-text font-semibold">Job Responsibilities</span>
                                    </label>
                                    <textarea className="textarea textarea-bordered w-full" rows="3" placeholder="Describe your previous job responsibilities" {...register("job_responsibilities")}></textarea>
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Skills */}
                    <div className="card bg-base-100 shadow-md border border-base-300">
                        <div className="card-body">

                            <div className="flex items-center gap-3 border-b border-base-300 pb-4">
                                <div className="bg-primary/10 text-primary p-3 rounded-lg">
                                    <FaFileAlt className="text-xl" />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold">
                                        Skills & Professional Details
                                    </h2>
                                    <p className="text-sm text-base-content/60">
                                        Highlight your skills and professional strengths.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">

                                <div className="form-control md:col-span-2">
                                    <label className="label">
                                        <span className="label-text font-semibold">Technical Skills</span>
                                    </label>
                                    <textarea className="textarea textarea-bordered w-full" rows="2" placeholder="e.g. React, JavaScript, Node.js, MongoDB" {...register("technical_skills")}></textarea>
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Languages</span>
                                    </label>
                                    <input type="text" placeholder="e.g. Bangla, English" className="input input-bordered w-full" {...register("languages")} />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Certifications</span>
                                    </label>
                                    <input type="text" placeholder="Relevant certifications" className="input input-bordered w-full" {...register("certifications")} />
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Job Preferences */}
                    <div className="card bg-base-100 shadow-md border border-base-300">
                        <div className="card-body">

                            <div className="flex items-center gap-3 border-b border-base-300 pb-4">
                                <div className="bg-primary/10 text-primary p-3 rounded-lg">
                                    <FaMoneyBillWave className="text-xl" />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold">
                                        Job Preferences
                                    </h2>
                                    <p className="text-sm text-base-content/60">
                                        Tell us about your availability and expectations.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Expected Salary (Monthly)</span>
                                    </label>
                                    <input type="number" placeholder="Enter expected salary" className="input input-bordered w-full" {...register("expected_salary", { valueAsNumber: true })} />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Current Salary (Monthly)</span>
                                    </label>
                                    <input type="number" placeholder="Enter current salary" className="input input-bordered w-full" {...register("current_salary", { valueAsNumber: true })} />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Notice Period</span>
                                    </label>
                                    <select className="select select-bordered w-full" {...register("notice_period")}>
                                        <option value="">Select Notice Period</option>
                                        <option value="Immediately Available">Immediately Available</option>
                                        <option value="15 Days">15 Days</option>
                                        <option value="30 Days">30 Days</option>
                                        <option value="45 Days">45 Days</option>
                                        <option value="60 Days">60 Days</option>
                                    </select>
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Available Joining Date</span>
                                    </label>
                                    <input type="date" className="input input-bordered w-full" {...register("available_joining_date")} />
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Documents */}
                    <div className="card bg-base-100 shadow-md border border-base-300">
                        <div className="card-body">

                            <div className="flex items-center gap-3 border-b border-base-300 pb-4">
                                <div className="bg-primary/10 text-primary p-3 rounded-lg">
                                    <FaCloudUploadAlt className="text-xl" />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold">
                                        Documents & Attachments
                                    </h2>
                                    <p className="text-sm text-base-content/60">
                                        Upload your resume and supporting documents.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Upload Resume / CV *</span>
                                    </label>
                                    <input type="file" accept=".pdf,.doc,.docx" className="file-input file-input-bordered w-full" {...register("resume")} />
                                    <label className="label">
                                        <span className="label-text-alt">PDF, DOC, DOCX (Maximum 5 MB)</span>
                                    </label>
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Upload Cover Letter</span>
                                    </label>
                                    <input type="file" accept=".pdf,.doc,.docx" className="file-input file-input-bordered w-full" {...register("cover_letter_file")} />
                                    <label className="label">
                                        <span className="label-text-alt">PDF, DOC, DOCX (Maximum 5 MB)</span>
                                    </label>
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Profile Photograph</span>
                                    </label>
                                    <input type="file" accept="image/*" className="file-input file-input-bordered w-full" {...register("profile_photo")} />
                                    <label className="label">
                                        <span className="label-text-alt">JPG, PNG (Maximum 2 MB)</span>
                                    </label>
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Other Supporting Documents</span>
                                    </label>
                                    <input type="file" multiple className="file-input file-input-bordered w-full" {...register("supporting_documents")} />
                                    <label className="label">
                                        <span className="label-text-alt">Certificates, portfolio, experience letters, etc.</span>
                                    </label>
                                </div>

                            </div>

                        </div>
                    </div>

                    {/* Cover Letter */}
                    <div className="card bg-base-100 shadow-md border border-base-300">
                        <div className="card-body">

                            <div className="flex items-center gap-3 border-b border-base-300 pb-4">
                                <div className="bg-primary/10 text-primary p-3 rounded-lg">
                                    <FaFileAlt className="text-xl" />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold">
                                        Cover Letter & Additional Information
                                    </h2>
                                    <p className="text-sm text-base-content/60">
                                        Tell us why you are suitable for this position.
                                    </p>
                                </div>
                            </div>

                            <div className="form-control mt-4">
                                <label className="label">
                                    <span className="label-text font-semibold">Why should we hire you?</span>
                                </label>
                                <textarea className="textarea textarea-bordered w-full" rows="5" placeholder="Write a short cover letter explaining your qualifications, experience, and why you are interested in this position..." {...register("why_hire_you")}></textarea>
                            </div>

                            <div className="form-control mt-3">
                                <label className="label">
                                    <span className="label-text font-semibold">Additional Information</span>
                                </label>
                                <textarea className="textarea textarea-bordered w-full" rows="3" placeholder="Anything else you would like the recruitment team to know?" {...register("additional_information")}></textarea>
                            </div>

                        </div>
                    </div>

                    {/* Declaration */}
                    <div className="card bg-base-100 shadow-md border border-base-300">
                        <div className="card-body">

                            <h2 className="text-xl font-bold">
                                Declaration & Consent
                            </h2>

                            <div className="bg-base-200 rounded-xl p-4 mt-2">
                                <p className="text-sm leading-6 text-base-content/70">
                                    I hereby declare that all the information provided in this application is true, complete, and accurate to the best of my knowledge. I understand that any false or misleading information may result in the rejection of my application or termination of employment.
                                </p>
                            </div>

                            <div className="space-y-3 mt-3">

                                <label className="flex items-start gap-3 cursor-pointer">
                                    <input type="checkbox" className="checkbox checkbox-primary mt-1" {...register("information_accurate")} />
                                    <span className="text-sm">
                                        I confirm that all information provided in this application is accurate and complete. *
                                    </span>
                                </label>

                                <label className="flex items-start gap-3 cursor-pointer">
                                    <input type="checkbox" className="checkbox checkbox-primary mt-1" {...register("recruitment_consent")} />
                                    <span className="text-sm">
                                        I consent to the processing of my personal information for recruitment purposes.
                                    </span>
                                </label>

                                <label className="flex items-start gap-3 cursor-pointer">
                                    <input type="checkbox" className="checkbox checkbox-primary mt-1" {...register("future_opportunities_consent")} />
                                    <span className="text-sm">
                                        I agree to be contacted regarding this application and future relevant opportunities.
                                    </span>
                                </label>

                            </div>

                        </div>
                    </div>

                    {/* Submit Buttons */}
                    <div className="card bg-base-100 shadow-md border border-base-300">
                        <div className="card-body">

                            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">

                                <p className="text-xs text-base-content/60">
                                    Fields marked with (*) are required.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                                    <button type="reset" onClick={() => reset()} className="btn btn-outline">
                                        Reset Form
                                    </button>

                                    <button type="submit" className="btn btn-primary px-8">
                                        Submit Application
                                    </button>
                                </div>

                            </div>

                        </div>
                    </div>

                </form>

                {/* Footer */}
                <p className="text-center text-xs text-base-content/50 mt-6">
                    © 2026 ABC Technologies Ltd. All rights reserved.
                </p>

            </div>
        </div>
    );
};

export default ApplyForm;
