import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
    FiDownload,
    FiCalendar,
    FiClipboard,
    FiBarChart2,
    FiClock,
    FiChevronRight,
    FiX,
} from "react-icons/fi";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import useAuth from "../Hooks/useAuth";

const REPORT_TYPES = [
    {
        type: "daily",
        title: "Daily Attendance Report",
        desc: "Check-in, check-out and status for a selected date.",
        icon: FiCalendar,
        tint: "bg-indigo-50 text-indigo-600",
    },
    {
        type: "monthly",
        title: "Monthly Attendance Report",
        desc: "Monthly attendance summary and employee rates.",
        icon: FiClipboard,
        tint: "bg-emerald-50 text-emerald-600",
    },
    {
        type: "yearly",
        title: "Yearly Attendance Report",
        desc: "Annual attendance, leave and overtime analysis.",
        icon: FiBarChart2,
        tint: "bg-sky-50 text-sky-600",
    },
    {
        type: "late_absence",
        title: "Late & Absence Report",
        desc: "Punctuality exceptions and absence trends.",
        icon: FiClock,
        tint: "bg-amber-50 text-amber-500",
    },
];

const AttendenceReports = () => {
    const axiosSecure = useAxiosSecure();
    const year = new Date().getFullYear();
    const {user} = useAuth()

    // ---------- states ----------
    const [hovered, setHovered] = useState(null);
    const [downloadingId, setDownloadingId] = useState(null);

    // generate modal
    const [selected, setSelected] = useState(null);
    const [period, setPeriod] = useState("");
    const [format, setFormat] = useState("PDF");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    // ---------- fetch (useQuery) ----------
    const { data: yearlyData = [] } = useQuery({
        queryKey: ["attendance-yearly", year],
        queryFn: async () => {
            const res = await axiosSecure.get("/attendance_report/yearly", { params: { year } });
            return res.data;
        },
    });

    const { data: insights } = useQuery({
        queryKey: ["attendance-insights", year],
        queryFn: async () => {
            const res = await axiosSecure.get("/attendance_report/insights", { params: { year } });
            return res.data;
        },
    });

    const {
        data: reports = [],
        isLoading: loading,
        refetch: refetchReports,
    } = useQuery({
        queryKey: ["attendance-recent-reports"],
        queryFn: async () => {
            const res = await axiosSecure.get("/attendance_report/recent", { params: { limit: 5 } });
            return res.data;
        },
    });

    // ---------- helpers ----------
    const pad = (n) => String(n).padStart(2, "0");

    const formatMinutes = (min) => `${Math.floor(min / 60)}h ${pad(min % 60)}m`;

    const signed = (n, suffix) => `${n > 0 ? "+" : ""}${n}${suffix}`;

    // "Today, 10:32 AM" / "26 Mar, 04:40 PM"
    const formatCreated = (iso) => {
        const d = new Date(iso);
        const time = d.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        });
        if (d.toDateString() === new Date().toDateString()) return `Today, ${time}`;
        const day = d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
        return `${day}, ${time}`;
    };

    const defaultPeriod = (type) => {
        const d = new Date();
        if (type === "daily") return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
        if (type === "yearly") return String(d.getFullYear());
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; // monthly & late_absence
    };

    // ---------- handlers ----------
    const downloadReport = async (report) => {
        const res = await axiosSecure.get(`/attendance_report/download/${report._id}`, {
            responseType: "blob",
        });
        const url = URL.createObjectURL(res.data);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${report.title.replace(/[^\w]+/g, "_")}_${report.period}.${report.format.toLowerCase()}`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleDownload = async (report) => {
        setDownloadingId(report._id);
        try {
            await downloadReport(report);
        } catch (err) {
            console.error(err);
        } finally {
            setDownloadingId(null);
        }
    };

    const openModal = (item) => {
        setSelected(item);
        setPeriod(defaultPeriod(item.type));
        setFormat("PDF");
        setError("");
    };

    const closeModal = () => setSelected(null);

    const handleGenerate = async () => {
        if (!period) return setError("Select a period first.");
        setBusy(true);
        setError("");
        try {
            const res = await axiosSecure.post("/attendance_report/generate", {
                type: selected.type,
                period,
                format,
                createdBy: user?.email,
            });
            await downloadReport(res.data);
            closeModal();
            refetchReports();
        } catch (err) {
            console.error(err);
            setError("Could not generate the report. Try again.");
        } finally {
            setBusy(false);
        }
    };

    const currentMonth = new Date().getMonth();
    const activeBar = hovered ?? currentMonth;

    const inputClass =
        "w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500";

    // ---------- UI ----------
    return (
        <div className="space-y-8">
            {/* Report type cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                {REPORT_TYPES.map((item) => {
                    const Icon = item.icon;
                    return (
                        <div
                            key={item.type}
                            className="bg-gray-200 m-2 rounded-3xl border border-gray-100 shadow-sm p-8 flex flex-col"
                        >
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${item.tint}`}>
                                <Icon size={24} />
                            </div>
                            <h3 className="mt-6 text-xl font-bold text-slate-900 leading-snug">{item.title}</h3>
                            <p className="mt-3 text-slate-500 leading-relaxed">{item.desc}</p>

                            <button onClick={() => openModal(item)} className="mt-auto pt-6 w-full">
                                <span className="flex items-center justify-between border-t border-gray-100 pt-6 cursor-pointer font-semibold text-indigo-600 hover:text-indigo-700">
                                    Generate report
                                    <FiChevronRight size={18} />
                                </span>
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* Chart + Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mx-0 md:mx-3">
                {/* Yearly Attendance Overview */}
                <div className="lg:col-span-3 bg-gray-100 rounded-3xl border border-gray-100 shadow-sm p-9">
                    <h3 className="text-lg font-bold text-slate-900">Yearly Attendance Overview</h3>
                    <p className="text-slate-500 mt-1">Monthly attendance rate for {year}</p>

                    <div className="mt-8 flex items-end justify-between gap-3 h-72 border-b border-gray-100">
                        {yearlyData.map((item, i) => (
                            <div
                                key={item.month}
                                className="relative flex-1 h-full flex items-end"
                                onMouseEnter={() => setHovered(i)}
                                onMouseLeave={() => setHovered(null)}
                            >
                                {activeBar === i && (
                                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-xs font-semibold text-indigo-700 whitespace-nowrap">
                                        {item.rate}%
                                    </span>
                                )}
                                <div
                                    className={`w-full rounded-t-xl rounded-b-md transition-all duration-300 ${activeBar === i ? "bg-indigo-600" : "bg-indigo-500"
                                        }`}
                                    style={{ height: `${Math.max(item.rate, 2)}%` }}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-between gap-3 mt-3">
                        {yearlyData.map((item) => (
                            <span
                                key={item.month}
                                className="flex-1 text-center text-xs font-semibold text-slate-400"
                            >
                                {item.month}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Report Insights */}
                <div className="lg:col-span-2 bg-gray-200 rounded-3xl border border-gray-100 shadow-sm p-9">
                    <h3 className="text-lg font-bold text-slate-900">Report Insights</h3>
                    <p className="text-slate-500 mt-1">Key attendance indicators</p>

                    <div className="mt-6 space-y-4">
                        {!insights ? (
                            <p className="text-slate-400 text-sm py-10 text-center">Loading...</p>
                        ) : (
                            [
                                {
                                    label: "Attendance Rate",
                                    value: `${insights.attendanceRate.value}%`,
                                    change: `${signed(insights.attendanceRate.change, "%")} yearly`,
                                    good: insights.attendanceRate.change >= 0,
                                },
                                {
                                    label: "On-time Arrival",
                                    value: `${insights.onTimeArrival.value}%`,
                                    change: `${signed(insights.onTimeArrival.change, "%")} yearly`,
                                    good: insights.onTimeArrival.change >= 0,
                                },
                                {
                                    label: "Absence Rate",
                                    value: `${insights.absenceRate.value}%`,
                                    change: `${signed(insights.absenceRate.change, "%")} yearly`,
                                    good: insights.absenceRate.change <= 0,
                                },
                                {
                                    label: "Average Work Hours",
                                    value: formatMinutes(insights.avgWorkHours.minutes),
                                    change: `${signed(insights.avgWorkHours.change, " min")} monthly`,
                                    good: insights.avgWorkHours.change >= 0,
                                },
                            ].map((card) => (
                                <div
                                    key={card.label}
                                    className="border border-gray-100 rounded-2xl px-6 py-5 flex items-start justify-between"
                                >
                                    <div>
                                        <p className="font-semibold text-slate-600">{card.label}</p>
                                        <p className={`text-sm mt-2 ${card.good ? "text-emerald-600" : "text-red-500"}`}>
                                            {card.change}
                                        </p>
                                    </div>
                                    <p className="text-xl font-bold text-slate-900">{card.value}</p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* Recently Generated */}

                <div className="overflow-x-auto bg-gray-200 w-285 mx-auto rounded-xl">
                    <div className="ms-3 py-3">
                        <h3 className="text-lg font-bold text-slate-900">Recently Generated</h3>
                        <p className="text-slate-500 mt-1">Download your latest reports</p>
                    </div>
                    <table className="table table-zebra">
                        <thead className="bg-slate-50">
                            <tr className="text-xs font-semibold bg-emerald-700 tracking-wider text-gray-100 uppercase">
                                <th className="px-9">Report</th>
                                <th>Period</th>
                                <th>Created by</th>
                                <th>Created</th>
                                <th>Format</th>
                                <th className="px-9 py-4 text-right">Download</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="px-9 py-10 text-center text-slate-400">
                                        Loading...
                                    </td>
                                </tr>
                            ) : reports.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-9 py-10 text-center text-slate-400">
                                        No reports generated yet
                                    </td>
                                </tr>
                            ) : (
                                reports.map((r) => (
                                    <tr key={r._id} className="border-t border-gray-100">
                                        <td className="px-9 py-6 font-bold text-slate-900">{r.title}</td>
                                        <td className="px-4 py-6 text-slate-500">{r.periodLabel}</td>
                                        <td className="px-4 py-6 text-slate-500">{r.createdBy}</td>
                                        <td className="px-4 py-6 text-slate-500">{formatCreated(r.createdAt)}</td>
                                        <td className="px-4 py-6 text-slate-500">{r.format}</td>
                                        <td className="px-9 py-6 text-right">
                                            <button
                                                onClick={() => handleDownload(r)}
                                                disabled={downloadingId === r._id}
                                                aria-label={`Download ${r.title}`}
                                                className="inline-flex items-center justify-center w-14 h-14 rounded-2xl border border-gray-200 text-slate-500 hover:bg-slate-50 hover:text-indigo-600 transition-colors disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                                            >
                                                <FiDownload size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

            {/* Generate modal */}
            {selected && (
                <div
                    className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4"
                    onMouseDown={(e) => e.target === e.currentTarget && closeModal()}
                >
                    <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-xl">
                        <div className="flex items-start justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900">{selected.title}</h3>
                                <p className="text-slate-500 mt-1">{selected.desc}</p>
                            </div>
                            <button
                                onClick={closeModal}
                                aria-label="Close"
                                className="p-2 rounded-xl text-slate-400 hover:bg-slate-50"
                            >
                                <FiX size={20} />
                            </button>
                        </div>

                        <div className="mt-6">
                            <label className="block text-sm font-semibold text-slate-600 mb-2">
                                {selected.type === "daily" ? "Date" : selected.type === "yearly" ? "Year" : "Month"}
                            </label>
                            {selected.type === "daily" && (
                                <input
                                    type="date"
                                    value={period}
                                    onChange={(e) => setPeriod(e.target.value)}
                                    className={inputClass}
                                />
                            )}
                            {(selected.type === "monthly" || selected.type === "late_absence") && (
                                <input
                                    type="month"
                                    value={period}
                                    onChange={(e) => setPeriod(e.target.value)}
                                    className={inputClass}
                                />
                            )}
                            {selected.type === "yearly" && (
                                <input
                                    type="number"
                                    min="2000"
                                    max="2100"
                                    value={period}
                                    onChange={(e) => setPeriod(e.target.value)}
                                    className={inputClass}
                                />
                            )}
                        </div>

                        <div className="mt-5">
                            <label className="block text-sm font-semibold text-slate-600 mb-2">Format</label>
                            <div className="grid grid-cols-2 gap-3">
                                {["PDF", "XLSX"].map((f) => (
                                    <button
                                        key={f}
                                        onClick={() => setFormat(f)}
                                        className={`py-3 rounded-xl border font-semibold transition-colors ${format === f
                                                ? "border-indigo-500 bg-indigo-50 text-indigo-600"
                                                : "border-gray-200 text-slate-500 hover:bg-slate-50"
                                            }`}
                                    >
                                        {f}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

                        <button
                            onClick={handleGenerate}
                            disabled={busy}
                            className="mt-7 w-full py-3.5 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 disabled:opacity-60 transition-colors"
                        >
                            {busy ? "Generating..." : "Generate report"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AttendenceReports;