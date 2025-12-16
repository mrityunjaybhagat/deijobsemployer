import { useState, useEffect } from "react";
import { postData } from "../services/apiAxios";

export default function useEmployerStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const userId = localStorage.getItem("employeeId");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await postData("employerStats", { userId });
        setStats(res); // important: res, NOT res.data
      } catch (err) {
        setError("Failed to load stats");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [userId]);

  return { stats, loading, error };
}
