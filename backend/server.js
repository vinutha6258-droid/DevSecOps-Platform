
const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

// API home route
app.get("/api", (req, res) => {
    res.json({
        message: "DevSecOps Platform API is running",
        project: "End-to-End DevSecOps Automation and Kubernetes Deployment Platform",
        status: "Healthy"
    });
});

// Application health check
app.get("/api/health", (req, res) => {
    res.json({
        application: "DevSecOps Platform",
        status: "Healthy",
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

// Technology status
app.get("/api/tools", (req, res) => {
    res.json({
        github: "Repository setup pending",
        githubActions: "Workflow setup pending",
        jenkins: "Not configured",
        sonarqube: "Not configured",
        docker: "Installed",
        kubernetes: "Installed"
    });
});

app.listen(PORT, () => {
    console.log(`DevSecOps server running at http://localhost:${PORT}`);
});
