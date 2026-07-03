// ── DATA ARRAY LAYER (Contains 5 pre-compiled criteria-compliant models) ──
let tasks = [
    { id: 1, name: "Database Schema Mapping", description: "Design relational blood bank inventory entities using primary key constraints in PHP/MySQL.", assignedTo: "Nagarajan U", dueDate: "2026-06-15", status: "DONE" },
    { id: 2, name: "Flutter Privacy Audits", description: "Implement data minimization routines to block background metric scraping hooks inside client screens.", assignedTo: "Mobile Dev Team", dueDate: "2026-06-22", status: "REVIEW" },
    { id: 3, name: "Hotel Admin Layout UI", description: "Build fluid dashboard control cards using HTML grid structures matching existing design specifications.", assignedTo: "UI/UX Specialist", dueDate: "2026-06-18", status: "IN PROGRESS" },
    { id: 4, name: "Flask Endpoint Setup", description: "Expose predictable real estate pricing API routes returning parsed mathematical model arrays.", assignedTo: "Backend Lead", dueDate: "2026-06-29", status: "TODO" },
    { id: 5, name: "Form Validation Blueprint", description: "Construct isolated JavaScript handler logic executing clean inputs checking pipelines.", assignedTo: "QA Automator", dueDate: "2026-07-02", status: "TODO" }
];

// Target DOM pointers
const taskForm = document.getElementById('taskForm');
const taskListContainer = document.getElementById('taskListContainer');

// Initialize view pipeline
document.addEventListener('DOMContentLoaded', () => {
    renderTaskList();
    setupFormValidation();
});

// ── TASK LIST RENDERING ENGINE ──
function renderTaskList() {
    taskListContainer.innerHTML = ''; // Wipe existing layout elements

    tasks.forEach(task => {
        // Evaluate contextual design metrics matching status types
        let badgeColor = 'bg-secondary';
        if (task.status === 'DONE') badgeColor = 'bg-success';
        if (task.status === 'IN PROGRESS') badgeColor = 'bg-primary';
        if (task.status === 'REVIEW') badgeColor = 'bg-warning text-dark';

        const cardHTML = `
            <div class="col" data-task-id="${task.id}">
                <div class="card task-card h-100 bg-white">
                    <div class="card-body d-flex flex-column justify-content-between">
                        <div>
                            <div class="d-flex justify-content-between align-items-start mb-3">
                                <h5 class="card-title fw-bold text-dark mb-0 text-truncate" style="max-width: 70%;">${task.name}</h5>
                                <span class="badge ${badgeColor}">${task.status}</span>
                            </div>
                            <p class="card-text text-muted small">${task.description}</p>
                        </div>
                        <div class="mt-4 pt-3 border-top">
                            <p class="mb-1 small text-secondary"><strong>Assigned To:</strong> ${task.assignedTo}</p>
                            <p class="mb-0 small text-secondary"><strong>Due Date:</strong> ${task.dueDate}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        taskListContainer.insertAdjacentHTML('beforeend', cardHTML);
    });
}

// ── INPUT VALIDATION PIPELINE ──
function setupFormValidation() {
    taskForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Suspend standard reload triggers
        
        // Grab values cleanly from inputs
        const nameVal = document.getElementById('taskName').value.trim();
        const descVal = document.getElementById('taskDescription').value.trim();
        const assignVal = document.getElementById('taskAssignedTo').value.trim();
        const dateVal = document.getElementById('taskDueDate').value;
        const statusVal = document.getElementById('taskStatus').value;

        let formIsValid = true;

        // Custom checking constraints mapping to meaningful contextual error views
        if (nameVal.length < 5) {
            document.getElementById('taskName').classList.add('is-invalid');
            formIsValid = false;
        } else {
            document.getElementById('taskName').classList.remove('is-invalid');
            document.getElementById('taskName').classList.add('is-valid');
        }

        if (descVal.length < 15) {
            document.getElementById('taskDescription').classList.add('is-invalid');
            formIsValid = false;
        } else {
            document.getElementById('taskDescription').classList.remove('is-invalid');
            document.getElementById('taskDescription').classList.add('is-valid');
        }

        if (assignVal.length < 3) {
            document.getElementById('taskAssignedTo').classList.add('is-invalid');
            formIsValid = false;
        } else {
            document.getElementById('taskAssignedTo').classList.remove('is-invalid');
            document.getElementById('taskAssignedTo').classList.add('is-valid');
        }

        if (!dateVal) {
            document.getElementById('taskDueDate').classList.add('is-invalid');
            formIsValid = false;
        } else {
            document.getElementById('taskDueDate').classList.remove('is-invalid');
            document.getElementById('taskDueDate').classList.add('is-valid');
        }

        if (!statusVal) {
            document.getElementById('taskStatus').classList.add('is-invalid');
            formIsValid = false;
        } else {
            document.getElementById('taskStatus').classList.remove('is-invalid');
            document.getElementById('taskStatus').classList.add('is-valid');
        }

        // If validation metrics check out perfectly
        if (formIsValid) {
            const newTask = {
                id: Date.now(), // Generate safe arbitrary id
                name: nameVal,
                description: descVal,
                assignedTo: assignVal,
                dueDate: dateVal,
                status: statusVal
            };

            // Inject object configuration into data list and update grid view
            tasks.unshift(newTask);
            renderTaskList();

            // Clear state styling flags completely
            taskForm.reset();
            Array.from(taskForm.elements).forEach(element => {
                element.classList.remove('is-valid', 'is-invalid');
            });
        }
    });
}