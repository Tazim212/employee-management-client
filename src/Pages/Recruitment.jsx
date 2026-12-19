import { FaCalendar, FaTrash, FaUsers } from "react-icons/fa";
import { IoMdCheckmark } from "react-icons/io";
import { IoDocumentTextSharp } from "react-icons/io5";
import { Link } from "react-router";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import 'react-tabs/style/react-tabs.css';
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import { FiEdit } from "react-icons/fi";

const Recruitment = () => {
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
            <div className="flex justify-between items-center my-2 mx-6 bg-gray-200 px-2 py-1 rounded-2xl">
                <div>
                    <h1 className="text-xl font-bold">Recruitment Actions</h1>
                    <p>Manage job postings, track applicants, and schedule interviews.</p>
                </div>

                <Link to="/dashboard/module_hr/recruit_form"><button className="btn btn-primary btn-outline">+ Post New Job</button></Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2 mx-4 my-5">
                <div className="stats w-60 shadow transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="stat">
                        <div className="text-md flex items-center gap-4">Open Positions <span className="p-3 bg-emerald-100 rounded-xl"><IoDocumentTextSharp /></span></div>
                        <div className="stat-value">9</div>
                        <div className="stat-desc">Across 3 departments</div>
                    </div>
                </div>
                <div className="stats w-60 shadow transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="stat">
                        <div className="text-md flex items-center gap-4">Total Applicants<span className="p-3 bg-red-100 rounded-xl"><FaUsers /></span></div>
                        <div className="stat-value flex items-center">5</div>
                        <div className="stat-desc">Candidates in the current pipeline</div>
                    </div>
                </div>
                <div className="stats w-60 shadow transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="stat">
                        <div className="text-md flex items-center gap-4">Interviews <span className="p-3 bg-purple-100 rounded-xl"><FaCalendar /></span></div>
                        <div className="stat-value">1</div>
                        <div className="stat-desc">Currently scheduled</div>
                    </div>
                </div>
                <div className="stats w-60 shadow transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
                    <div className="stat">
                        <div className="text-md flex items-center gap-4">Offers <span className="p-3 bg-emerald-100 rounded-xl"><IoMdCheckmark /></span></div>
                        <div className="stat-value">1</div>
                        <div className="stat-desc">Ready to convert to employee</div>
                    </div>
                </div>

            </div>

            <div className="ms-3">
                <Tabs forceRenderTabPanel>
                    <TabList>
                        <Tab>Job Postings</Tab>
                        <Tab>Candidates</Tab>
                    </TabList>

                    <TabPanel>
                        <div>
                            <div className="overflow-x-auto space-y-5 bg-gray-100 py-5 m-6 rounded-3xl">
                                <div className="flex justify-between items-center mx-0 md:mx-5">
                                    <div>
                                        <h2 className="font-bold text-xl">Current job openings</h2>
                                        <p>Create, publish and manage your job postings</p>
                                    </div>
                                    <input type="text" placeholder="Type here" className="input w-60" />

                                    <div className="space-x-3">
                                        <select defaultValue="Status" className="select w-30">
                                            <option>Status</option>
                                            <option value="Active">Active</option>
                                            <option value="Closed">Closed</option>
                                            <option value="Draft">Draft</option>
                                        </select>

                                        <select defaultValue="All Departments" className="select w-30">
                                            <option>Select</option>
                                            <option value="Accounts">Accounts</option>
                                            <option value="IT">IT</option>
                                            <option value="Audit">Audit</option>
                                            <option value="Admin&HR">Admin & HR</option>
                                        </select>
                                    </div>
                                </div>

                                <table className="table w-280 mx-auto">
                                    <thead>
                                        <tr className="bg-emerald-700 text-gray-100">
                                            <th>#</th>
                                            <th>Job Title</th>
                                            <th>Department</th>
                                            <th>Vacancies</th>
                                            <th>Posted At</th>
                                            <th>Deadline</th>
                                            <th>Salary Range</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>

                                        {
                                            recruit.map((rec, i) =>
                                                <tr key={rec._id}>
                                                    <td>{i + 1}</td>
                                                    <td>{rec.jobTitle}</td>
                                                    <td>{rec.department}</td>
                                                    <td>{rec.vacancies}</td>
                                                    <td>{rec.created_at}</td>
                                                    <td>{rec.deadline}</td>
                                                    <td>
                                                        {
                                                            (rec?.salaryMin !== 0 || rec?.salaryMin > 0) && (rec?.salaryMax !== 0 || rec?.salaryMax > 0) ? `${rec?.salaryMin}-${rec?.salaryMax}` : "Negotiable"
                                                        }
                                                    </td>
                                                    <td><span className="badge badge-primary badge-soft">{rec.status}</span></td>
                                                    <td className="space-x-2 flex">
                                                        <button type="button" className="cursor-pointer text-green-700"><FiEdit></FiEdit></button>
                                                        <button type="button" className="cursor-pointer text-red-600"><FaTrash></FaTrash></button>
                                                    </td>
                                                </tr>

                                            )
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </TabPanel>
                    <TabPanel>
                        <div>
                            <div className="overflow-x-auto space-y-5 bg-gray-100 py-5 m-6 rounded-3xl">
                                <div className="flex justify-between items-center mx-0 md:mx-5">
                                    <div>
                                        <h2 className="font-bold text-xl">Applicant tracking</h2>
                                        <p>Review applicants and update their hiring stage</p>
                                    </div>
                                    <div className="space-x-3">
                                        <input type="text" placeholder="Type here" className="input w-60" />

                                        <select defaultValue="All Stages" className="select w-45">
                                            <option>Select</option>
                                            <option value="Applied">Applied</option>
                                            <option value="Short Listed">Short Listed</option>
                                            <option value="Interview Scheduled">Interview Scheduled</option>
                                            <option value="Offered">Offered</option>
                                            <option value="Rejected">Rejected</option>
                                        </select>
                                    </div>
                                </div>

                                <table className="table w-280 mx-auto">
                                    <thead>
                                        <tr className="bg-gray-500 text-gray-100">
                                            <th>#</th>
                                            <th>Employee ID</th>
                                            <th>Employee Name</th>
                                            <th>Department</th>
                                            <th>Designation</th>
                                            <th>Joining Date</th>
                                            <th>Confirmation Date</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>

                                        {/* {
                                        confirm.map((conf, i) =>
                                            <tr key={conf._id}>
                                                <td>{i + 1}</td>
                                                <td>{conf.employee_id}</td>
                                                <td>{conf.employee_name}</td>
                                                <td>{conf.employee_department}</td>
                                                <td>{conf.employee_designation}</td>
                                                <td>{conf.joining_date}</td>
                                                <td>{conf.confirmation_date}</td>
                                                <td className="space-x-2 flex">
                                                    <button type="button" className="cursor-pointer text-green-700"><FiEdit></FiEdit></button>
                                                    <button type="button" className="cursor-pointer text-red-600"><FaTrash></FaTrash></button>
                                                </td>
                                            </tr>

                                        )
                                    } */}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </TabPanel>
                </Tabs>
            </div>
        </div >
    )
}
export default Recruitment;