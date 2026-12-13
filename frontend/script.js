
const toolDetails = {
    github: {
        name: "GitHub",
        description: "Source code management and version control"
    },
    githubActions: {
        name: "GitHub Actions",
        description: "Automated repository workflows and CI checks"
    },
    jenkins: {
        name: "Jenkins",
        description: "Continuous integration and delivery automation"
    },
    sonarqube: {
        name: "SonarQube",
        description: "Code quality and security analysis"
    },
    docker: {
        name: "Docker",
        description: "Application containerization"
    },
    kubernetes: {
        name: "Kubernetes",
        description: "Container orchestration and deployment"
    }
};

function getStatusClass(status) {
    const value = status.toLowerCase();

    if (
        value.includes("installed") ||
        value.includes("connected") ||
        value.includes("configured")
    ) {
        return "configured";
    }

    if (value.includes("not configured")) {
        return "pending";
    }

    return "pending";
}

async function loadDashboard() {
    try {
        const healthResponse = await fetch("/api/health");

        if (!healthResponse.ok) {
            throw new Error("Health API request failed");
        }

        const health = await healthResponse.json();

        document.getElementById("appStatus").textContent =
            health.status;

        document.getElementById("backendStatus").textContent =
            health.status;

        document.getElementById("uptime").textContent =
            `${Math.floor(health.uptime)} seconds`;

        document.getElementById("lastChecked").textContent =
            new Date(health.timestamp).toLocaleString();

        const toolsResponse = await fetch("/api/tools");

        if (!toolsResponse.ok) {
            throw new Error("Tools API request failed");
        }

        const tools = await toolsResponse.json();

        const toolsGrid = document.getElementById("toolsGrid");
        toolsGrid.innerHTML = "";

        let configured = 0;
        let pending = 0;

        Object.entries(tools).forEach(([key, status]) => {
            const details = toolDetails[key];

            const statusClass = getStatusClass(status);

            if (statusClass === "configured") {
                configured++;
            } else {
                pending++;
            }

            const card = document.createElement("div");
            card.className = "tool-card";

            const heading = document.createElement("h3");
            heading.textContent = details.name;

            const description = document.createElement("p");
            description.textContent = details.description;

            const badge = document.createElement("span");
            badge.className = `status ${statusClass}`;
            badge.textContent = status;

            card.append(heading, description, badge);
            toolsGrid.appendChild(card);
        });

        document.getElementById("configuredCount").textContent =
            configured;

        document.getElementById("pendingCount").textContent =
            pending;

    } catch (error) {
        console.error("Dashboard error:", error);

        document.getElementById("appStatus").textContent = "Error";
        document.getElementById("backendStatus").textContent = "Unavailable";
        document.getElementById("toolsGrid").textContent =
            "Unable to load technology status.";
    }
}

loadDashboard();
