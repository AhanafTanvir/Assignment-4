// Initial Job Data matching the screenshot
let jobs = [
    {
        id: 1,
        company: "Mobile First Corp",
        role: "React Native Developer",
        location: "Remote",
        type: "Full-time",
        salary: "$130,000 - $175,000",
        status: "NOT APPLIED",
        description: "Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide."
    },
    {
        id: 2,
        company: "WebFlow Agency",
        role: "Web Designer & Developer",
        location: "Los Angeles, CA",
        type: "Part-time",
        salary: "$80,000 - $120,000",
        status: "NOT APPLIED",
        description: "Create stunning web experiences for high-profile clients. Must have portfolio and experience with modern web design trends."
    },
    {
        id: 3,
        company: "DataViz Solutions",
        role: "Data Visualization Specialist",
        location: "Boston, MA",
        type: "Full-time",
        salary: "$125,000 - $165,000",
        status: "NOT APPLIED",
        description: "Transform complex data into compelling visualizations. Required skills: D3.js, React, and strong analytical thinking."
    },
    {
        id: 4,
        company: "CloudFirst Inc",
        role: "Backend Developer",
        location: "Seattle, WA",
        type: "Full-time",
        salary: "$140,000 - $190,000",
        status: "NOT APPLIED",
        description: "Design and maintain scalable backend systems using Python and AWS. Work with modern DevOps practices and cloud infrastructure."
    },
    {
        id: 5,
        company: "Innovation Labs",
        role: "UI/UX Engineer",
        location: "Austin, TX",
        type: "Full-time",
        salary: "$110,000 - $150,000",
        status: "NOT APPLIED",
        description: "Create beautiful and functional user interfaces for our suite of products. Strong design skills and frontend development expertise required."
    },
    {
        id: 6,
        company: "MegaCorp Solutions",
        role: "JavaScript Developer",
        location: "New York, NY",
        type: "Full-time",
        salary: "$130,000 - $170,000",
        status: "NOT APPLIED",
        description: "Build enterprise applications with JavaScript and modern frameworks. We offer competitive compensation, health insurance, and professional development opportunities."
    },
    {
        id: 7,
        company: "StartupXYZ",
        role: "Full Stack Engineer",
        location: "Remote",
        type: "Full-time",
        salary: "$120,000 - $160,000",
        status: "NOT APPLIED",
        description: "Join our fast-growing startup and work on our core platform. Experience with Node.js and React required. Great benefits and equity package included."
    },
    {
        id: 8,
        company: "TechCorp Industries",
        role: "Senior Frontend Developer",
        location: "San Francisco, CA",
        type: "Full-time",
        salary: "$130,000 - $175,000",
        status: "NOT APPLIED",
        description: "We are looking for an experienced Frontend Developer to build scalable web applications using React and TypeScript. You will work with a talented team on cutting-edge projects."
    }
];

let currentFilter = 'all';

// DOM Elements
const jobsContainer = document.getElementById('jobs-container');
const emptyState = document.getElementById('empty-state');
const totalCountEl = document.getElementById('total-count');
const interviewCountEl = document.getElementById('interview-count');
const rejectedCountEl = document.getElementById('rejected-count');
const jobCountTextEl = document.getElementById('job-count-text');
const filterBtns = document.querySelectorAll('.filter-btn');

// Initialize the app
function init() {
    renderJobs();
    updateStats();
    setupEventListeners();
}

// Render jobs based on current filter
function renderJobs() {
    jobsContainer.innerHTML = '';

    // Filter jobs
    const filteredJobs = jobs.filter(job => {
        if (currentFilter === 'all') return true;
        if (currentFilter === 'interview') return job.status === 'INTERVIEW';
        if (currentFilter === 'rejected') return job.status === 'REJECTED';
    });

    // Update job count text
    jobCountTextEl.textContent = `${filteredJobs.length} jobs`;

    // Show empty state if no jobs
    if (filteredJobs.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');

        // Generate HTML for each job
        filteredJobs.forEach(job => {
            const jobEl = document.createElement('div');
            jobEl.className = 'job-card';

            // Determine badge class based on status
            let badgeClass = '';
            if (job.status === 'INTERVIEW') badgeClass = 'interview';
            if (job.status === 'REJECTED') badgeClass = 'rejected';

            jobEl.innerHTML = `
                <div class="job-header">
                    <h3 class="job-title">${job.company}</h3>
                    <button class="delete-btn" onclick="deleteJob(${job.id})">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"></path>
                        </svg>
                    </button>
                </div>
                <p class="job-role">${job.role}</p>
                <p class="job-meta">${job.location} • ${job.type} • ${job.salary}</p>
                <span class="badge ${badgeClass}">${job.status}</span>
                <p class="job-desc">${job.description}</p>
                <div class="job-actions">
                    <button class="action-btn btn-interview" onclick="updateStatus(${job.id}, 'INTERVIEW')">INTERVIEW</button>
                    <button class="action-btn btn-reject" onclick="updateStatus(${job.id}, 'REJECTED')">REJECTED</button>
                </div>
            `;
            jobsContainer.appendChild(jobEl);
        });
    }
}

// Update the top statistics counters
function updateStats() {
    totalCountEl.textContent = jobs.length;

    const interviewCount = jobs.filter(job => job.status === 'INTERVIEW').length;
    interviewCountEl.textContent = interviewCount;

    const rejectedCount = jobs.filter(job => job.status === 'REJECTED').length;
    rejectedCountEl.textContent = rejectedCount;
}

// Update job status (Interview/Rejected)
window.updateStatus = function (id, newStatus) {
    const jobIndex = jobs.findIndex(job => job.id === id);
    if (jobIndex > -1) {
        jobs[jobIndex].status = newStatus;
        updateStats();
        renderJobs();
    }
}

// Delete a job card
window.deleteJob = function (id) {
    jobs = jobs.filter(job => job.id !== id);
    updateStats();
    renderJobs();
}

// Set up filter button clicks
function setupEventListeners() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            e.target.classList.add('active');

            // Update filter and render
            currentFilter = e.target.getAttribute('data-filter');
            renderJobs();
        });
    });
}

// Start app
init();