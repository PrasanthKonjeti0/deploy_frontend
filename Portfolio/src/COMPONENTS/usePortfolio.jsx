import { useState, useEffect } from "react";
import { API_URL } from "./api/config";

export function usePortfolio() {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      console.warn("No userId found in localStorage");
      setLoading(false);
      return;
    }

    const fetchPortfolio = async () => {
      try {
        const response = await fetch(`${API_URL}/api/portfolio/user/${userId}`);
        if (response.ok) {
          const data = await response.json();
          console.log("Portfolio API response:", data);
          if (data.length > 0) {
            setPortfolio(data[0]);
          }
        } else {
          console.error("Failed to fetch portfolio");
        }
      } catch (error) {
        console.error("Error fetching portfolio:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, []);

  return { portfolio, loading };
}
