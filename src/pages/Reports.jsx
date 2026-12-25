import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

function Reports() {
  const [reportData, setReportData] = useState([
    {
      title: "Registered Users",
      count: 0,
      icon: "👥",
      description: "Total community members"
    },
    {
      title: "Shared Items",
      count: 0,
      icon: "📦",
      description: "Items shared by users"
    },
    {
      title: "Item Requests",
      count: 0,
      icon: "📩",
      description: "Requests submitted by users"
    }
  ]);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const [users, sharedItems, requests] = await Promise.all([
          axios.get(`${API_URL}/users`),
          axios.get(`${API_URL}/share-items`),
          axios.get(`${API_URL}/request-items`)
        ]);

        setReportData([
          {
            title: "Registered Users",
            count: users.data.users.length,
            icon: "👥",
            description: "Total community members"
          },
          {
            title: "Shared Items",
            count: sharedItems.data.length,
            icon: "📦",
            description: "Items shared by users"
          },
          {
            title: "Item Requests",
            count: requests.data.length,
            icon: "📩",
            description: "Requests submitted by users"
          }
        ]);
      } catch (error) {
        console.error("Error fetching reports:", error);
      }
    };

    fetchReports();
  }, []);

  return (
    <div className="reports-page">
      <div className="reports-heading">
        <h1>Reports & Analytics 📊</h1>
        <p>Track and monitor ShareSphere platform activities.</p>
      </div>

      <div className="reports-summary">
        {reportData.map((report) => (
          <div className="report-card" key={report.title}>
            <span>{report.icon}</span>
            <h3>{report.title}</h3>
            <h2>{report.count}</h2>
            <p>{report.description}</p>
          </div>
        ))}
      </div>

      <div className="report-overview">
        <h2>📋 Community Report Overview</h2>

        <table className="report-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Report Name</th>
              <th>Total Count</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {reportData.map((report, index) => (
              <tr key={report.title}>
                <td>{index + 1}</td>
                <td>{report.title}</td>
                <td>{report.count}</td>
                <td>
                  <span className="report-status">Available</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="reports-footer">
        <h3>🌟 ShareSphere Community</h3>
        <p>Share More, Care More!</p>
      </div>
    </div>
  );
}

export default Reports;