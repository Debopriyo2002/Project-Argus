import { useEffect, useState } from "react";
import api from "../services/api";

export default function RiskQueue() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/api/risks")
      .then((res) => setUsers(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      <h1 className="text-4xl font-bold mb-6">
        Risk Investigation Queue
      </h1>

      <table className="w-full bg-slate-800 rounded-xl overflow-hidden">

        <thead className="bg-slate-700">

          <tr>
            <th className="p-4">User</th>
            <th className="p-4">Risk</th>
            <th className="p-4">Privilege</th>
            <th className="p-4">Inactive Days</th>
          </tr>

        </thead>

        <tbody>

          {users.map((user) => (

            <tr
              key={user.user_id}
              className="border-b border-slate-700"
            >
              <td className="p-4">
                {user.username}
              </td>

              <td className="p-4">
                {user.risk_score}
              </td>

              <td className="p-4">
                {user.privilege_level}
              </td>

              <td className="p-4">
                {user.days_inactive}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}