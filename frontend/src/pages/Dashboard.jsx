import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {

    const [data, setData] = useState(null);

    useEffect(() => {

        api
            .get("/api/dashboard")
            .then((res) => {
                console.log(res.data);
                setData(res.data);
            })
            .catch((err) => {
                console.error(err);
            });

    }, []);

    if (!data) {

        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
                <h1 className="text-3xl font-bold">
                    Loading Dashboard...
                </h1>
            </div>
        );

    }

    return (

        <div className="min-h-screen bg-slate-950 text-white p-8">

            {/* Header */}

            <div className="mb-10">

                <h1 className="text-5xl font-bold mb-3">
                    Welcome to ARGUS Dashboard
                </h1>

                <p className="text-slate-400">
                    Identity Risk & Privilege Abuse Detection Platform
                </p>

            </div>

            {/* KPI Cards */}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                {/* Total Users */}

                <div className="bg-slate-800 rounded-xl p-6 shadow-lg">

                    <h3 className="text-slate-400 text-sm mb-2">
                        Total Users
                    </h3>

                    <p className="text-4xl font-bold">
                        {data.total_users}
                    </p>

                </div>

                {/* Critical Risks */}

                <div className="bg-red-900 rounded-xl p-6 shadow-lg">

                    <h3 className="text-red-200 text-sm mb-2">
                        Critical Risks
                    </h3>

                    <p className="text-4xl font-bold">
                        {data.critical}
                    </p>

                </div>

                {/* High Risk Accounts */}

                <div className="bg-yellow-900 rounded-xl p-6 shadow-lg">

                    <h3 className="text-yellow-200 text-sm mb-2">
                        High Risk Accounts
                    </h3>

                    <p className="text-4xl font-bold">
                        {data.high}
                    </p>

                </div>

                {/* Average Risk Score */}

                <div className="bg-blue-900 rounded-xl p-6 shadow-lg">

                    <h3 className="text-blue-200 text-sm mb-2">
                        Average Risk Score
                    </h3>

                    <p className="text-4xl font-bold">
                        {data.avg_risk}
                    </p>

                </div>

            </div>
            <div className="mt-8 bg-slate-800 p-6 rounded-xl">
                <h2 className="text-2xl font-bold mb-4">
                    Top Risk Findings
                </h2>

                <ul className="space-y-2">
                    <li>🔴 17 Critical identities detected</li>
                    <li>🟠 59 High-risk accounts identified</li>
                    <li>🟡 33 Privileged admin accounts active</li>
                    <li>🔵 Identity sprawl detected across multiple systems</li>
                </ul>
            </div>
            <div className="mt-8">

                <a
                    href="/risks"
                    className="bg-red-600 px-6 py-3 rounded-lg font-bold"
                >
                    Open Risk Queue
                </a>

            </div>

            {/* Executive Summary */}

            <div className="mt-10 bg-slate-800 rounded-xl p-6">

                <h2 className="text-2xl font-bold mb-4">
                    Executive Summary
                </h2>

                <ul className="space-y-3 text-slate-300">

                    <li>
                        • {data.total_users} identities monitored across enterprise systems.
                    </li>

                    <li>
                        • {data.admins} privileged admin accounts currently active.
                    </li>

                    <li>
                        • {data.critical} critical-risk identities require immediate investigation.
                    </li>

                    <li>
                        • {data.high} high-risk identities require review.
                    </li>

                    <li>
                        • Average enterprise risk score is {data.avg_risk}.
                    </li>

                </ul>

            </div>

        </div>


    );

}