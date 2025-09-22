import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import "./Home.css";
import { API_URL } from "../api/config";

function Home() {
  const [portfolio, setPortfolio] = useState(null);
  const userId = localStorage.getItem("userId");
  const username = localStorage.getItem("username");

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response = await fetch(`${API_URL}/api/portfolio/user/${userId}`);
        if (response.ok) {
          const data = await response.json();
          console.log("Portfolio API response:", data);

          if (data) {
            setPortfolio(data);
          }
        } else {
          console.error("Failed to fetch portfolio");
        }
      } catch (error) {
        console.error("Error fetching portfolio:", error);
      }
    };

    if (userId) {
      fetchPortfolio();
    }
  }, [userId]);

  return (
    <div>
      <Navbar />
      <div className="home-container">
        <h1>Welcome, {username}!</h1>
        <h2>Your Portfolio</h2>

        {portfolio ? (
          <div className="portfolio-card">
            {portfolio.imageUrl && (
              <img
                src={`${API_URL}${portfolio.imageUrl}`}
                alt="Profile"
                className="portfolio-image"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/150";
                }}
              />
            )}

            <h3>{portfolio.username}</h3>

            {portfolio.bio && (
              <p>
                <strong>Bio:</strong> {portfolio.bio}
              </p>
            )}

            {portfolio.skills && (
              <div className="skills-container">
                {portfolio.skills.split(",").map((skill, idx) => (
                  <div key={idx} className="skill-badge">
                    {skill.trim()}
                  </div>
                ))}
              </div>
            )}

            {portfolio.projects && (
              <div className="projects-container">
                <strong>Projects:</strong>
                <ul>
                  {portfolio.projects.split(",").map((project, idx) => (
                    <li key={idx}>{project.trim()}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="social-links">
              <strong className="social-title">Social Links:</strong>
              {/* existing renderSocialLinks code */}
            </div>
          </div>
        ) : (
          <p>No portfolio found.</p>
        )}
      </div>
    </div>
  );
}

export default Home;
