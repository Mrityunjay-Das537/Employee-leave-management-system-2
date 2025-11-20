// User Data
const users = {
    "mrityunjaydas@gmail.com": {
        name: "Mrityunjay Das",
        password: "12345678",
        pending: [
            "Finish frontend part of Leave Management System.",
            "Fix mobile responsiveness for dashboard layout.",
            "Add animation for form submission status.",
        ],
        attendance: [
            { month: "August", present: 22, absent: 1, percent: "95%" },
            { month: "September", present: 20, absent: 3, percent: "87%" },
            { month: "October", present: 19, absent: 2, percent: "90%" }
        ]
    },
    "dipbramha@gmail.com": {
        name: "Dip Bramha",
        password: "12345678",
        pending: [
            "Prepare backend API for leave requests.",
            "Integrate MySQL database connection.",
            "Optimize attendance fetching logic."
        ],
        attendance: [
            { month: "August", present: 21, absent: 2, percent: "91%" },
            { month: "September", present: 19, absent: 4, percent: "83%" },
            { month: "October", present: 20, absent: 1, percent: "95%" }
        ]
    }
};

let currentUser = null;

function login() {
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value.trim();
    const popup = document.getElementById("popup");

    if (!users[email]) {
        popup.innerHTML = "Invalid User ID!";
        popup.style.display = "block";
        setTimeout(() => popup.style.display = "none", 2000);
        return;
    }

    if (users[email].password !== password) {
        popup.innerHTML = "Incorrect Password!";
        popup.style.display = "block";
        setTimeout(() => popup.style.display = "none", 2000);
        return;
    }

    currentUser = users[email];

    document.getElementById("login-page").style.display = "none";
    document.getElementById("dashboard-heading").style.display = "block";
    document.getElementById("navbar").style.display = "flex";
    document.getElementById("dashboard").style.display = "block";

    popup.innerHTML = `Welcome, ${currentUser.name}`;
    popup.style.display = "block";
    setTimeout(() => popup.style.display = "none", 3000);

    loadPendingWork();
    loadAttendance();
    showSection('pending');
}

function loadPendingWork() {
    const pendingList = document.getElementById("pending-list");
    pendingList.innerHTML = "";
    currentUser.pending.forEach(task => {
        const li = document.createElement("li");
        li.textContent = task;
        pendingList.appendChild(li);
    });
}

function loadAttendance() {
    const attendanceTable = document.getElementById("attendance-table");
    attendanceTable.innerHTML = `
        <tr><th>Month</th><th>Days Present</th><th>Days Absent</th><th>Percentage</th></tr>
    `;
    currentUser.attendance.forEach(row => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${row.month}</td>
            <td>${row.present}</td>
            <td>${row.absent}</td>
            <td>${row.percent}</td>
        `;
        attendanceTable.appendChild(tr);
    });
}

function showSection(sectionId) {
    const sections = document.querySelectorAll(".section");
    sections.forEach(sec => sec.style.display = "none");
    document.getElementById(sectionId).style.display = "block";
}

function submitLeave() {
    const leaveType = document.getElementById("leave-type").value.trim();
    const startDate = document.getElementById("start-date").value;
    const endDate = document.getElementById("end-date").value;
    const reason = document.getElementById("reason").value.trim();
    const address = document.getElementById("address").value.trim();
    const contact = document.getElementById("contact-number").value.trim();

    const loading = document.getElementById("loading");
    const approved = document.getElementById("leave-approved");
    const rejected = document.getElementById("leave-rejected");

    // Validation
    if (!leaveType || !startDate || !endDate || !reason || !address || contact.length < 10) {
        loading.style.display = "block";
        setTimeout(() => {
            loading.style.display = "none";
            rejected.style.display = "block";
            setTimeout(() => rejected.style.display = "none", 2000);
        }, 2000);
        return;
    }

    // Approved Animation
    loading.style.display = "block";
    setTimeout(() => {
        loading.style.display = "none";
        approved.style.display = "block";
        setTimeout(() => approved.style.display = "none", 2000);
    }, 2000);

    // Reset Form
    document.getElementById("leave-type").value = "";
    document.getElementById("start-date").value = "";
    document.getElementById("end-date").value = "";
    document.getElementById("reason").value = "";
    document.getElementById("address").value = "";
    document.getElementById("contact-number").value = "";
}
