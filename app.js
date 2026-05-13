// Data Dummy
const dashboardData = {
    activeProjects: 12,
    tasksDueToday: 5,
    hoursLogged: 34.5,
    teamMembers: 8
};

const tasksData = [
    { id: 1, title: 'Desain UI/UX Halaman Login', status: 'todo', priority: 'high', date: '14 Mei', assignees: ['Felix', 'Aneka'] },
    { id: 2, title: 'Setup Database PostgreSQL', status: 'in-progress', priority: 'critical', date: '13 Mei', assignees: ['Budi'] },
    { id: 3, title: 'API Authentication (JWT)', status: 'review', priority: 'high', date: '12 Mei', assignees: ['Ali'] },
    { id: 4, title: 'Menulis Dokumentasi SRS', status: 'done', priority: 'medium', date: '10 Mei', assignees: ['Ali', 'Felix'] },
];

// Views / Halaman
const views = {
    dashboard: () => `
        <div class="page-header">
            <div>
                <h1 class="page-title">Dashboard</h1>
                <p class="page-subtitle">Ringkasan aktivitas proyek Anda hari ini.</p>
            </div>
        </div>
        
        <div class="stats-grid">
            <div class="card stat-card">
                <div class="stat-icon" style="background: var(--info-bg); color: var(--info);">
                    <i class="ph ph-folder-open"></i>
                </div>
                <div class="stat-info">
                    <h4>Proyek Aktif</h4>
                    <p>${dashboardData.activeProjects}</p>
                </div>
            </div>
            <div class="card stat-card">
                <div class="stat-icon" style="background: var(--warning-bg); color: var(--warning);">
                    <i class="ph ph-calendar-blank"></i>
                </div>
                <div class="stat-info">
                    <h4>Tugas Jatuh Tempo Hari Ini</h4>
                    <p>${dashboardData.tasksDueToday}</p>
                </div>
            </div>
            <div class="card stat-card">
                <div class="stat-icon" style="background: var(--success-bg); color: var(--success);">
                    <i class="ph ph-clock"></i>
                </div>
                <div class="stat-info">
                    <h4>Jam Tercatat (Minggu Ini)</h4>
                    <p>${dashboardData.hoursLogged}h</p>
                </div>
            </div>
            <div class="card stat-card">
                <div class="stat-icon" style="background: var(--primary-light); color: var(--primary);">
                    <i class="ph ph-users"></i>
                </div>
                <div class="stat-info">
                    <h4>Anggota Tim</h4>
                    <p>${dashboardData.teamMembers}</p>
                </div>
            </div>
        </div>
        
        <div class="card">
            <h3>Aktivitas Terbaru</h3>
            <p style="color: var(--text-secondary); margin-top: 16px;">Belum ada aktivitas yang direkam hari ini.</p>
        </div>
    `,
    projects: () => `
        <div class="page-header">
            <div>
                <h1 class="page-title">Proyek</h1>
                <p class="page-subtitle">Kelola seluruh proyek dan portfolio Anda.</p>
            </div>
            <button class="btn btn-primary"><i class="ph ph-plus"></i> Proyek Baru</button>
        </div>
        <div class="card">
            <p style="color: var(--text-secondary);">Daftar proyek akan ditampilkan dalam bentuk tabel atau grid di sini.</p>
        </div>
    `,
    tasks: () => {
        const todo = tasksData.filter(t => t.status === 'todo').map(generateTaskCard).join('');
        const inProgress = tasksData.filter(t => t.status === 'in-progress').map(generateTaskCard).join('');
        const review = tasksData.filter(t => t.status === 'review').map(generateTaskCard).join('');
        const done = tasksData.filter(t => t.status === 'done').map(generateTaskCard).join('');
        
        return `
            <div class="page-header">
                <div>
                    <h1 class="page-title">Tugas</h1>
                    <p class="page-subtitle">Kanban board untuk memantau alur kerja.</p>
                </div>
            </div>
            
            <div class="kanban-board">
                <div class="kanban-column">
                    <div class="kanban-header">
                        <span>To Do</span>
                        <span class="kanban-badge">${tasksData.filter(t => t.status === 'todo').length}</span>
                    </div>
                    <div class="kanban-tasks">
                        ${todo}
                    </div>
                </div>
                
                <div class="kanban-column">
                    <div class="kanban-header">
                        <span>In Progress</span>
                        <span class="kanban-badge">${tasksData.filter(t => t.status === 'in-progress').length}</span>
                    </div>
                    <div class="kanban-tasks">
                        ${inProgress}
                    </div>
                </div>
                
                <div class="kanban-column">
                    <div class="kanban-header">
                        <span>Review</span>
                        <span class="kanban-badge">${tasksData.filter(t => t.status === 'review').length}</span>
                    </div>
                    <div class="kanban-tasks">
                        ${review}
                    </div>
                </div>
                
                <div class="kanban-column">
                    <div class="kanban-header">
                        <span>Done</span>
                        <span class="kanban-badge">${tasksData.filter(t => t.status === 'done').length}</span>
                    </div>
                    <div class="kanban-tasks">
                        ${done}
                    </div>
                </div>
            </div>
        `;
    },
    team: () => `<div class="page-header"><h1 class="page-title">Tim</h1></div><div class="card"><p>Manajemen anggota tim.</p></div>`,
    time: () => `<div class="page-header"><h1 class="page-title">Waktu</h1></div><div class="card"><p>Pencatatan dan timesheet.</p></div>`,
    reports: () => `<div class="page-header"><h1 class="page-title">Laporan</h1></div><div class="card"><p>Analitik dan pelaporan progres.</p></div>`,
};

function generateTaskCard(task) {
    let tagClass = task.priority;
    let tagName = task.priority === 'critical' ? 'Kritis' : 
                  task.priority === 'high' ? 'Tinggi' : 
                  task.priority === 'medium' ? 'Sedang' : 'Rendah';
                  
    return \`
        <div class="kanban-card">
            <div class="task-tags">
                <span class="tag \${tagClass}">\${tagName}</span>
            </div>
            <h4 class="task-title">\${task.title}</h4>
            <div class="task-meta">
                <span style="display:flex; align-items:center; gap:4px;">
                    <i class="ph ph-calendar-blank"></i> \${task.date}
                </span>
                <div class="task-assignees">
                    \${task.assignees.map(a => \`<img src="https://api.dicebear.com/7.x/avataaars/svg?seed=\${a}" alt="\${a}">\`).join('')}
                </div>
            </div>
        </div>
    \`;
}

// Logic Navigasi SPA Sederhana
const contentArea = document.getElementById('page-content');
const navItems = document.querySelectorAll('.nav-item');

function loadPage(pageName) {
    if (views[pageName]) {
        // Efek fade out singkat
        contentArea.style.opacity = '0';
        
        setTimeout(() => {
            contentArea.innerHTML = views[pageName]();
            // Efek fade in
            contentArea.style.transition = 'opacity 0.3s ease';
            contentArea.style.opacity = '1';
        }, 150);
        
        // Update active class di sidebar
        navItems.forEach(nav => nav.classList.remove('active'));
        document.querySelector(\`.nav-item[data-page="\${pageName}"]\`).classList.add('active');
    }
}

// Event Listeners Navigasi
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const page = item.getAttribute('data-page');
        loadPage(page);
    });
});

// Modal Logic
const modalOverlay = document.getElementById('modal-overlay');
const btnCreateTask = document.getElementById('btn-create-task');
const btnCloseModals = document.querySelectorAll('.close-modal');
const createTaskForm = document.getElementById('create-task-form');

function closeModal() {
    modalOverlay.classList.add('hidden');
    createTaskForm.reset();
}

btnCreateTask.addEventListener('click', () => {
    modalOverlay.classList.remove('hidden');
});

btnCloseModals.forEach(btn => {
    btn.addEventListener('click', closeModal);
});

// Form Logic
createTaskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const title = document.getElementById('task-title').value;
    const priority = document.getElementById('task-priority').value;
    const assigneeStr = document.getElementById('task-assignee').value;
    
    const assignees = assigneeStr.split(',').map(a => a.trim()).filter(a => a !== '');
    
    // Create new task object
    const newTask = {
        id: Date.now(),
        title: title,
        status: 'todo', // Default ke To Do
        priority: priority,
        date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
        assignees: assignees.length > 0 ? assignees : ['Guest']
    };
    
    // Update data array
    tasksData.push(newTask);
    
    // Tutup modal
    closeModal();
    
    // Refresh page jika sedang berada di halaman Tugas
    const activeNav = document.querySelector('.nav-item.active');
    if (activeNav && activeNav.getAttribute('data-page') === 'tasks') {
        loadPage('tasks');
    }
});

// Inisialisasi awal
window.addEventListener('DOMContentLoaded', () => {
    loadPage('dashboard');
});
