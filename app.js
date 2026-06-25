const STORAGE_KEY = 'scholarshipStudents';
const LANG_KEY = 'preferredLanguage';
const USERS_KEY = 'appUsers';
const CURRENT_USER_KEY = 'currentUser';
const ACTIVITY_LOG_KEY = 'activityLog';
const ADMIN_MASTER_PASSWORD = 'ADMIN2024';

let currentLang = localStorage.getItem(LANG_KEY) || 'es';
let currentUser = null;
let currentStudentId = null;
let editingScheduleId = null;
let recoveryData = { user: null, code: null };

const defaultStudents = [
    { id: 1, name: 'María García López', grade: '3° Primaria', attendance: null, grades: [], status: 'normal', observations: [], schedule: { days: 'Lun-Vie', time: '08:00-12:00' } },
    { id: 2, name: 'Carlos Rodríguez Martínez', grade: '4° Primaria', attendance: null, grades: [], status: 'normal', observations: [], schedule: { days: 'Lun-Vie', time: '08:00-12:00' } },
    { id: 3, name: 'Ana Martínez Sánchez', grade: '2° Primaria', attendance: null, grades: [], status: 'normal', observations: [], schedule: { days: 'Lun-Jue', time: '14:00-18:00' } },
    { id: 4, name: 'Juan Pablo Hernández Ruiz', grade: '5° Primaria', attendance: null, grades: [], status: 'normal', observations: [], schedule: { days: 'Lun-Vie', time: '08:00-12:00' } },
    { id: 5, name: 'Sofía López Díaz', grade: '1° Secundaria', attendance: null, grades: [], status: 'normal', observations: [], schedule: { days: 'Mar-Vie', time: '14:00-18:00' } },
    { id: 6, name: 'Diego Torres Ramírez', grade: '6° Primaria', attendance: null, grades: [], status: 'normal', observations: [], schedule: { days: 'Lun-Vie', time: '08:00-12:00' } }
];

const defaultUsers = [
    { id: 1, username: 'admin', password: 'admin123', role: 'admin', email: 'admin@gmail.com', fullName: 'Administrador' },
    { id: 2, username: 'docente1', password: 'doc123', role: 'teacher', email: 'docente1@gmail.com', fullName: 'Prof. María García' },
    { id: 3, username: 'psicologo1', password: 'psi123', role: 'psychologist', email: 'psicologo1@gmail.com', fullName: 'Dr. Carlos López' }
];

const translations = {
    es: {
        app_title: 'Sistema de Gestión de Becados',
        login_title: '🔐 Iniciar Sesión',
        username: 'Usuario:', password: 'Contraseña:',
        login: 'Entrar', login_error: 'Usuario o contraseña incorrectos',
        recover_access: '🔑 Recuperar Contraseña',
        admin_access: '🔧 Acceso Admin',
        admin_password: 'Contraseña de Admin:', admin_login: 'Entrar Admin',
        admin_error: 'Contraseña de admin incorrecta',
        no_password_set: 'Configura una contraseña primero para bloquear.',
        add_user: '+ Agregar Usuario', edit_user: '✏️', delete_user: '🗑️',
        user_name: 'Nombre:', user_role: 'Rol:', user_email: 'Email:',
        user_password: 'Contraseña:', save_user: 'Guardar',
        role_admin: 'Admin', role_teacher: 'Docente', role_psychologist: 'Psicólogo',
        user_saved: 'Usuario guardado', user_deleted: 'Usuario eliminado',
        confirm_delete: '¿Eliminar este usuario?',
        recovery_title: '🔑 Recuperar Contraseña',
        enter_email: 'Email registrado:', send_code: 'Enviar Código',
        enter_code: 'Código:', verify_code: 'Verificar',
        new_password: 'Nueva contraseña:', confirm_password: 'Confirmar:',
        code_sent: 'Código enviado. Tu código es:', code_invalid: 'Código incorrecto',
        password_changed: 'Contraseña cambiada exitosamente',
        email_not_found: 'Email no registrado',
        home_title: 'CAREER PATH', home_subtitle: 'Docente vs Psicólogo',
        teacher_title: 'DOCENTE', psychologist_title: 'PSICÓLOGO',
        teacher_feat1: 'Inspirar Mentes Jóvenes', teacher_feat2: 'Moldear Futuros',
        teacher_feat3: 'Fomentar el Crecimiento', teacher_feat4: 'Aprendizaje en Aula',
        psych_feat1: 'Apoyar Bienestar Mental', psych_feat2: 'Entender Comportamiento',
        psych_feat3: 'Ayudar a las Personas', psych_feat4: 'Terapia y Consejería',
        enter_teacher: 'Entrar como Docente →', enter_psychologist: 'Entrar como Psicólogo →',
        logout: '🚪 Salir', change_password: '🔑 Cambiar Contraseña',
        current_password: 'Contraseña actual:', new_password_short: 'Nueva:',
        update_password: 'Actualizar', wrong_current_password: 'Contraseña incorrecta',
        passwords_dont_match: 'No coinciden', password_updated: 'Contraseña actualizada',
        teacher_panel: '📚 Panel del Docente', psychology_panel: '🧠 Panel de Psicología',
        home: '🏠 Inicio', go_psychology: '🧠 Psicología', go_teacher: '📚 Docentes',
        total_students: 'Total', well_students: '✅ Bien', alert_students: '⚠️ Alerta',
        attended_today: 'Asistieron Hoy', student_list: 'Estudiantes Becados',
        verify_data: '🔍 Verificar', add_student: '+ Agregar',
        th_id: 'ID', th_name: 'Nombre', th_grade: 'Grado',
        th_attendance: 'Asistencia', th_grades: 'Notas',
        th_status: 'Estado', th_schedule: 'Horario', th_actions: 'Acciones',
        active_cases: 'En Alerta', resolved_today: 'Resueltos Hoy',
        alerts_tray: '⚠️ Estudiantes en Alerta', normal_tray: '✅ Estudiantes Bien',
        present: 'Asistió', absent: 'Faltó', no_record: 'Sin registrar',
        btn_present: '✓ Asistió', btn_absent: '✗ Faltó',
        no_grade: 'Sin nota', status_normal: '✅ Bien', status_alert: '⚠️ Alerta',
        btn_refer: '🔔 Remitir', add_new_student: 'Agregar Estudiante',
        full_name: 'Nombre completo:', grade: 'Grado:', select_grade: 'Seleccionar grado',
        add: 'Agregar', follow_up_observation: '📝 Observación',
        call_date: 'Fecha:', contact_type: 'Tipo:', select_type: 'Seleccionar',
        phone_call: 'Llamada', home_visit: 'Visita', school_meeting: 'Reunión',
        observations: 'Observaciones:', results: 'Resultado:',
        save_observation: 'Guardar', last_attendance: 'Asistencia:',
        attendance_present: 'Presente', attendance_absent: 'Ausente', attendance_none: 'No registrada',
        avg_grades: 'Promedio:', no_grades: 'Sin notas', observations_count: 'Observaciones:',
        btn_observe: '📝 Obs.', btn_resolve: '✓ Resolver',
        no_alerts: '🎉 No hay alertas.', no_normal: 'No hay en estado normal.',
        referred: 'remitido a psicología.', total_cases: 'Total alerta:',
        confirm_resolve: '¿Resolver caso de', case_resolved: 'resuelto. Ahora está bien.',
        observation_saved: 'Observación guardada.', student_added: 'Estudiante agregado.',
        previous_observations: '📋 Observaciones Anteriores', no_prev_observations: 'Sin observaciones.',
        status_label: 'Estado:', alert_status: '⚠ Alerta', normal_status: '✅ Bien',
        verify_ok: '✅ Datos verificados', verify_count: 'estudiantes',
        schedule_title: '⏰ Horario', schedule: 'Horario:', no_schedule: 'Sin horario',
        schedule_days: 'Días:', schedule_from: 'Desde:', schedule_to: 'Hasta:',
        schedule_save: 'Guardar', schedule_saved: 'Horario guardado',
        no_attendance: 'Sin asistencia', low_grades: 'Notas bajas (<3)',
        welcome: 'Bienvenido', role: 'Rol', manage_users: '👥 Usuarios',
        admin_panel: '🔧 Panel Admin',
        activity_log: '📋 Registro de Actividad', log_date: 'Fecha', log_time: 'Hora',
        log_user: 'Usuario', log_event: 'Evento', log_role: 'Rol',
        log_login: 'Inicio de Sesión', log_logout: 'Cierre de Sesión',
        log_admin_master: 'Acceso Admin Master', clear_log: '🗑️ Limpiar', export_log: '📥 Exportar'
    },
    en: {
        app_title: 'Scholarship Management System',
        login_title: '🔐 Login',
        username: 'Username:', password: 'Password:',
        login: 'Login', login_error: 'Invalid username or password',
        recover_access: '🔑 Recover Password',
        admin_access: '🔧 Admin Access',
        admin_password: 'Admin Password:', admin_login: 'Login Admin',
        admin_error: 'Invalid admin password',
        no_password_set: 'Set a password first to lock.',
        add_user: '+ Add User', edit_user: '✏️', delete_user: '🗑️',
        user_name: 'Name:', user_role: 'Role:', user_email: 'Email:',
        user_password: 'Password:', save_user: 'Save',
        role_admin: 'Admin', role_teacher: 'Teacher', role_psychologist: 'Psychologist',
        user_saved: 'User saved', user_deleted: 'User deleted',
        confirm_delete: 'Delete this user?',
        recovery_title: '🔑 Recover Password',
        enter_email: 'Registered email:', send_code: 'Send Code',
        enter_code: 'Code:', verify_code: 'Verify',
        new_password: 'New password:', confirm_password: 'Confirm:',
        code_sent: 'Code sent. Your code is:', code_invalid: 'Invalid code',
        password_changed: 'Password changed successfully',
        email_not_found: 'Email not found',
        home_title: 'CAREER PATH', home_subtitle: 'Teacher vs Psychologist',
        teacher_title: 'TEACHER', psychologist_title: 'PSYCHOLOGIST',
        teacher_feat1: 'Inspire Young Minds', teacher_feat2: 'Shape Futures',
        teacher_feat3: 'Nurture Growth', teacher_feat4: 'Classroom Learning',
        psych_feat1: 'Support Mental Well-being', psych_feat2: 'Understand Behavior',
        psych_feat3: 'Help Individuals Cope', psych_feat4: 'Therapy & Counseling',
        enter_teacher: 'Enter as Teacher →', enter_psychologist: 'Enter as Psychologist →',
        logout: '🚪 Logout', change_password: '🔑 Change Password',
        current_password: 'Current:', new_password_short: 'New:',
        update_password: 'Update', wrong_current_password: 'Wrong password',
        passwords_dont_match: 'Passwords dont match', password_updated: 'Password updated',
        teacher_panel: '📚 Teacher Panel', psychology_panel: '🧠 Psychology Panel',
        home: '🏠 Home', go_psychology: '🧠 Psychology', go_teacher: '📚 Teachers',
        total_students: 'Total', well_students: '✅ Well', alert_students: '⚠️ Alert',
        attended_today: 'Attended Today', student_list: 'Scholarship Students',
        verify_data: '🔍 Verify', add_student: '+ Add',
        th_id: 'ID', th_name: 'Name', th_grade: 'Grade',
        th_attendance: 'Attendance', th_grades: 'Grades',
        th_status: 'Status', th_schedule: 'Schedule', th_actions: 'Actions',
        active_cases: 'In Alert', resolved_today: 'Resolved Today',
        alerts_tray: '⚠️ Students in Alert', normal_tray: '✅ Students Well',
        present: 'Present', absent: 'Absent', no_record: 'No record',
        btn_present: '✓ Present', btn_absent: '✗ Absent',
        no_grade: 'No grade', status_normal: '✅ Well', status_alert: '⚠️ Alert',
        btn_refer: '🔔 Refer', add_new_student: 'Add Student',
        full_name: 'Full name:', grade: 'Grade:', select_grade: 'Select grade',
        add: 'Add', follow_up_observation: '📝 Observation',
        call_date: 'Date:', contact_type: 'Type:', select_type: 'Select',
        phone_call: 'Phone', home_visit: 'Visit', school_meeting: 'Meeting',
        observations: 'Observations:', results: 'Result:',
        save_observation: 'Save', last_attendance: 'Attendance:',
        attendance_present: 'Present', attendance_absent: 'Absent', attendance_none: 'Not recorded',
        avg_grades: 'Average:', no_grades: 'No grades', observations_count: 'Observations:',
        btn_observe: '📝 Obs.', btn_resolve: '✓ Resolve',
        no_alerts: '🎉 No alerts.', no_normal: 'No normal students.',
        referred: 'referred to psychology.', total_cases: 'Total alert:',
        confirm_resolve: 'Resolve case of', case_resolved: 'resolved. Now well.',
        observation_saved: 'Observation saved.', student_added: 'Student added.',
        previous_observations: '📋 Previous Observations', no_prev_observations: 'No observations.',
        status_label: 'Status:', alert_status: '⚠ Alert', normal_status: '✅ Well',
        verify_ok: '✅ Data verified', verify_count: 'students',
        schedule_title: '⏰ Schedule', schedule: 'Schedule:', no_schedule: 'No schedule',
        schedule_days: 'Days:', schedule_from: 'From:', schedule_to: 'To:',
        schedule_save: 'Save', schedule_saved: 'Schedule saved',
        no_attendance: 'No attendance', low_grades: 'Low grades (<3)',
        welcome: 'Welcome', role: 'Role', manage_users: '👥 Users',
        admin_panel: '🔧 Admin Panel',
        activity_log: '📋 Activity Log', log_date: 'Date', log_time: 'Time',
        log_user: 'User', log_event: 'Event', log_role: 'Role',
        log_login: 'Login', log_logout: 'Logout',
        log_admin_master: 'Admin Master Access', clear_log: '🗑️ Clear', export_log: '📥 Export'
    }
};

function t(key) { return translations[currentLang][key] || key; }

function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
    document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.getAttribute('data-i18n')));
    document.documentElement.lang = lang;
    if (document.getElementById('teacherView').classList.contains('active')) renderStudentsTable();
    if (document.getElementById('psychologyView').classList.contains('active')) { renderAlerts(); renderNormalStudents(); }
    updateStats(); updatePsychologyStats();
}

function hashString(str) { let h = 0; for (let i = 0; i < str.length; i++) { h = ((h << 5) - h) + str.charCodeAt(i); h = h & h; } return h.toString(36); }

function getUsers() { let u = JSON.parse(localStorage.getItem(USERS_KEY)); if (!u) { localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers)); return defaultUsers; } return u; }
function saveUsers(users) { localStorage.setItem(USERS_KEY, JSON.stringify(users)); }

function getCurrentUser() { let u = sessionStorage.getItem(CURRENT_USER_KEY); return u ? JSON.parse(u) : null; }
function setCurrentUser(user) { sessionStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user)); currentUser = user; }

function getLogs() { return JSON.parse(localStorage.getItem(ACTIVITY_LOG_KEY)) || []; }
function saveLog(entry) { const logs = getLogs(); logs.unshift(entry); if (logs.length > 200) logs.length = 200; localStorage.setItem(ACTIVITY_LOG_KEY, JSON.stringify(logs)); }
function logEvent(type, user) {
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    const dateStr = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
    const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    saveLog({ type, user: user.fullName || user.username || 'Unknown', role: user.role || '-', date: dateStr, time: timeStr });
}

function logout() {
    if (currentUser) logEvent('LOGOUT', currentUser);
    sessionStorage.removeItem(CURRENT_USER_KEY);
    currentUser = null;
    showLoginScreen();
}

function getStudents() { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
function saveStudents(students) { localStorage.setItem(STORAGE_KEY, JSON.stringify(students)); }

// ==================== STATUS LOGIC ====================
function calculateStudentStatus(student) {
    if (student.attendance !== true) return 'alert';
    if (student.grades.length === 0) return 'alert';
    const avg = student.grades.reduce((a, b) => a + b, 0) / student.grades.length;
    return avg >= 3 ? 'normal' : 'alert';
}

// ==================== LOGIN ====================
function showLoginScreen() {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('loginView').classList.add('active');
    document.getElementById('languageSelector').style.display = 'flex';
    renderUserList();
}

function renderUserList() {
    const users = getUsers();
    const container = document.getElementById('userListContainer');
    container.innerHTML = users.map(u => `
        <div class="user-card" onclick="selectUser('${u.username}')">
            <span class="user-avatar">${u.role === 'admin' ? '👑' : u.role === 'teacher' ? '👩‍🏫' : '👨‍⚕️'}</span>
            <span class="user-name">${u.fullName}</span>
            <span class="user-role">${t('role_' + u.role)}</span>
        </div>
    `).join('');
}

let selectedUsername = null;
function selectUser(username) {
    selectedUsername = username;
    document.getElementById('loginUsername').value = username;
    document.querySelectorAll('.user-card').forEach(c => c.style.borderColor = c.onclick.toString().includes(username) ? '#8B7355' : 'transparent');
}

function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        setCurrentUser(user);
        logEvent('LOGIN', user);
        document.getElementById('loginError').style.display = 'none';
        enterApp(user);
    } else {
        document.getElementById('loginError').style.display = 'block';
    }
}

function handleAdminLogin(event) {
    event.preventDefault();
    const password = document.getElementById('adminPasswordInput').value;
    if (password === ADMIN_MASTER_PASSWORD) {
        const adminUser = { id: 0, username: 'admin_master', fullName: 'Administrador Master', role: 'admin', email: 'master@gmail.com' };
        setCurrentUser(adminUser);
        logEvent('LOGIN_ADMIN_MASTER', adminUser);
        document.getElementById('loginError').style.display = 'none';
        enterApp(currentUser);
    } else {
        document.getElementById('adminError').style.display = 'block';
    }
}

function enterApp(user) {
    document.getElementById('loginView').classList.remove('active');
    document.getElementById('languageSelector').style.display = 'flex';
    updateStats();
    renderStudentsTable();
    renderAlerts();
    renderNormalStudents();
    
    if (user.role === 'teacher') {
        document.getElementById('teacherView').classList.add('active');
    } else if (user.role === 'psychologist') {
        document.getElementById('psychologyView').classList.add('active');
    } else if (user.role === 'admin') {
        document.getElementById('adminView').classList.add('active');
        renderUserManagement();
    } else {
        document.getElementById('teacherView').classList.add('active');
    }
}

// ==================== RECOVERY ====================
function showRecovery() { document.getElementById('recoveryModal').classList.add('active'); }
function closeRecovery() { document.getElementById('recoveryModal').classList.remove('active'); }

function sendRecoveryCode(event) {
    event.preventDefault();
    const email = document.getElementById('recoveryEmail').value;
    const users = getUsers();
    const user = users.find(u => u.email === email);
    
    if (!user) { alert(t('email_not_found')); return; }
    
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    recoveryData = { user: user, code: code };
    alert(t('code_sent') + ' ' + code);
    document.getElementById('recoveryStep1').style.display = 'none';
    document.getElementById('recoveryStep2').style.display = 'block';
}

function verifyRecoveryCode(event) {
    event.preventDefault();
    const code = document.getElementById('recoveryCodeInput').value.toUpperCase();
    if (code !== recoveryData.code) { alert(t('code_invalid')); return; }
    document.getElementById('recoveryStep2').style.display = 'none';
    document.getElementById('recoveryStep3').style.display = 'block';
}

function resetPassword(event) {
    event.preventDefault();
    const newPass = document.getElementById('recoveryNewPassword').value;
    const confirmPass = document.getElementById('recoveryConfirmPassword').value;
    if (newPass.length < 4) { alert('Mínimo 4 caracteres'); return; }
    if (newPass !== confirmPass) { alert(t('passwords_dont_match')); return; }
    
    const users = getUsers();
    const user = users.find(u => u.id === recoveryData.user.id);
    if (user) { user.password = newPass; saveUsers(users); }
    alert(t('password_changed'));
    closeRecovery();
    document.getElementById('recoveryStep1').style.display = 'block';
    document.getElementById('recoveryStep2').style.display = 'none';
    document.getElementById('recoveryStep3').style.display = 'none';
    document.getElementById('recoveryForm').reset();
}

// ==================== CHANGE PASSWORD ====================
function showChangePassword() { document.getElementById('changePasswordModal').classList.add('active'); }
function closeChangePassword() { document.getElementById('changePasswordModal').classList.remove('active'); }

function changeMyPassword(event) {
    event.preventDefault();
    const current = document.getElementById('currentPassInput').value;
    const newPass = document.getElementById('newPassInput').value;
    const confirm = document.getElementById('confirmPassInput').value;
    
    const users = getUsers();
    const user = users.find(u => u.id === currentUser.id);
    
    if (!user || user.password !== current) { alert(t('wrong_current_password')); return; }
    if (newPass !== confirm) { alert(t('passwords_dont_match')); return; }
    if (newPass.length < 4) { alert('Mínimo 4 caracteres'); return; }
    
    user.password = newPass;
    saveUsers(users);
    alert(t('password_updated'));
    closeChangePassword();
}

// ==================== USER MANAGEMENT ====================
function showUserManagement() { document.getElementById('userModal').classList.add('active'); renderUserManagement(); }
function closeUserModal() { document.getElementById('userModal').classList.remove('active'); }

function renderUserManagement() {
    const users = getUsers();
    const container = document.getElementById('userManagementList');
    container.innerHTML = users.map(u => `
        <div class="user-manage-item">
            <span>${u.role === 'admin' ? '👑' : u.role === 'teacher' ? '👩‍🏫' : '👨‍⚕️'} ${u.fullName} (${u.username})</span>
            <span class="user-manage-role">${t('role_' + u.role)}</span>
            <div class="user-manage-actions">
                <button class="edit-btn" onclick="editUser(${u.id})">${t('edit_user')}</button>
                <button class="delete-btn" onclick="deleteUser(${u.id})">${t('delete_user')}</button>
            </div>
        </div>
    `).join('');
}

function showAddUserForm() {
    document.getElementById('userFormTitle').textContent = t('add_user');
    document.getElementById('userId').value = '';
    document.getElementById('userForm').reset();
    document.getElementById('userFormContainer').style.display = 'block';
}

function editUser(id) {
    const users = getUsers();
    const user = users.find(u => u.id === id);
    if (!user) return;
    document.getElementById('userFormTitle').textContent = t('edit_user');
    document.getElementById('userId').value = user.id;
    document.getElementById('userFullName').value = user.fullName;
    document.getElementById('userUsername').value = user.username;
    document.getElementById('userPassword').value = user.password;
    document.getElementById('userEmailInput').value = user.email;
    document.getElementById('userRoleSelect').value = user.role;
    document.getElementById('userFormContainer').style.display = 'block';
}

function deleteUser(id) {
    if (!confirm(t('confirm_delete'))) return;
    let users = getUsers();
    users = users.filter(u => u.id !== id);
    saveUsers(users);
    renderUserManagement();
    renderUserList();
    alert(t('user_deleted'));
}

function saveUser(event) {
    event.preventDefault();
    const id = document.getElementById('userId').value;
    const fullName = document.getElementById('userFullName').value;
    const username = document.getElementById('userUsername').value;
    const password = document.getElementById('userPassword').value;
    const email = document.getElementById('userEmailInput').value;
    const role = document.getElementById('userRoleSelect').value;
    
    if (!fullName || !username || !password) { alert('Completa todos los campos'); return; }
    if (password.length < 4) { alert('Mínimo 4 caracteres'); return; }
    
    let users = getUsers();
    
    if (id) {
        const user = users.find(u => u.id === parseInt(id));
        if (user) { Object.assign(user, { fullName, username, password, email, role }); }
    } else {
        if (users.find(u => u.username === username)) { alert('Usuario ya existe'); return; }
        const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
        users.push({ id: newId, fullName, username, password, email, role });
    }
    
    saveUsers(users);
    renderUserManagement();
    renderUserList();
    alert(t('user_saved'));
    document.getElementById('userFormContainer').style.display = 'none';
}

// ==================== APP INIT ====================
function initApp() {
    if (!localStorage.getItem(STORAGE_KEY)) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultStudents));
    }
    const students = getStudents();
    let changed = false;
    students.forEach(s => { const ns = calculateStudentStatus(s); if (s.status !== ns) { s.status = ns; changed = true; } });
    if (changed) saveStudents(students);
    
    const savedUser = getCurrentUser();
    if (savedUser) {
        currentUser = savedUser;
        enterApp(savedUser);
    } else {
        showLoginScreen();
    }
    changeLanguage(currentLang);
}

function verifyPersistence() {
    const students = getStudents();
    let msg = `${t('verify_ok')}\n${students.length} ${t('verify_count')}\n\n`;
    students.forEach(s => {
        const avg = s.grades.length > 0 ? (s.grades.reduce((a, b) => a + b, 0) / s.grades.length).toFixed(1) : '-';
        msg += `• ${s.name}\n  ${t('attendance')}: ${s.attendance === true ? t('present') : s.attendance === false ? t('absent') : t('no_record')}\n  ${t('grades')}: ${s.grades.join(', ') || t('no_grade')} (${avg})\n  ${t('status')}: ${s.status === 'normal' ? '✅ BIEN' : '⚠️ ALERTA'}\n\n`;
    });
    alert(msg);
}

// ==================== NAVIGATION ====================
function selectRole(role) {
    document.getElementById('homeView').classList.remove('active');
    if (role === 'teacher') {
        document.getElementById('teacherView').classList.add('active');
        renderStudentsTable(); updateStats();
    } else {
        document.getElementById('psychologyView').classList.add('active');
        renderAlerts(); renderNormalStudents(); updatePsychologyStats();
    }
}

function goHome() {
    document.getElementById('teacherView').classList.remove('active');
    document.getElementById('psychologyView').classList.remove('active');
    if (currentUser && currentUser.role === 'admin') {
        document.getElementById('adminView').classList.add('active');
        renderUserManagement();
    } else {
        document.getElementById('homeView').classList.add('active');
    }
}
function goToPsychology() { document.getElementById('teacherView').classList.remove('active'); document.getElementById('adminView').classList.remove('active'); document.getElementById('psychologyView').classList.add('active'); renderAlerts(); renderNormalStudents(); updatePsychologyStats(); }
function goToTeacher() { document.getElementById('psychologyView').classList.remove('active'); document.getElementById('adminView').classList.remove('active'); document.getElementById('teacherView').classList.add('active'); renderStudentsTable(); updateStats(); }

function updateStats() {
    const s = getStudents();
    document.getElementById('totalStudents').textContent = s.length;
    document.getElementById('wellStudents').textContent = s.filter(x => x.status === 'normal').length;
    document.getElementById('alertStudents').textContent = s.filter(x => x.status === 'alert').length;
    document.getElementById('attendedToday').textContent = s.filter(x => x.attendance === true).length;
    const btn = document.querySelector('.psychology-nav-btn');
    if (btn) { const a = s.filter(x => x.status === 'alert').length; btn.textContent = a > 0 ? `${t('go_psychology')} (${a})` : t('go_psychology'); }
}

function updatePsychologyStats() {
    const s = getStudents();
    document.getElementById('totalAlerts').textContent = s.filter(x => x.status === 'alert').length;
    const today = new Date().toDateString();
    document.getElementById('resolvedCases').textContent = s.filter(x => x.observations.some(o => new Date(o.date).toDateString() === today)).length;
}

// ==================== RENDER ====================
function renderStudentsTable() {
    const students = getStudents();
    document.getElementById('studentsTableBody').innerHTML = students.map(s => {
        const avg = s.grades.length > 0 ? (s.grades.reduce((a, b) => a + b, 0) / s.grades.length).toFixed(1) : '-';
        return `<tr>
            <td>${s.id}</td><td>${s.name}</td><td>${s.grade}</td>
            <td><span class="status-badge ${s.attendance === true ? 'attendance-present' : s.attendance === false ? 'attendance-absent' : ''}">${s.attendance === true ? t('present') : s.attendance === false ? t('absent') : t('no_record')}</span>
            <div><button class="attend-btn" onclick="setAttendance(${s.id}, true)">${t('btn_present')}</button> <button class="miss-btn" onclick="setAttendance(${s.id}, false)">${t('btn_absent')}</button></div></td>
            <td><span class="grade-avg">${avg}</span><select onchange="setGrade(${s.id}, this.value)"><option value="">${t('no_grade')}</option>${[1,2,3,4,5].map(g => `<option value="${g}" ${s.grades.length > 0 && s.grades[s.grades.length - 1] == g ? 'selected' : ''}>${g}</option>`).join('')}</select></td>
            <td><span class="status-badge ${s.status === 'normal' ? 'status-normal' : 'status-alert'}">${s.status === 'normal' ? t('status_normal') : t('status_alert')}</span></td>
            <td><button class="schedule-btn" onclick="openScheduleModal(${s.id})">${s.schedule ? s.schedule.days + ' ' + s.schedule.time : t('no_schedule')}</button></td>
            <td><button class="refer-btn" onclick="referToPsychology(${s.id})" ${s.status === 'alert' ? 'disabled' : ''}>${t('btn_refer')}</button></td>
        </tr>`;
    }).join('');
}

function setAttendance(id, val) { const s = getStudents(); const st = s.find(x => x.id === id); if (st) { st.attendance = val; st.status = calculateStudentStatus(st); saveStudents(s); renderStudentsTable(); updateStats(); } }
function setGrade(id, grade) { if (grade === '') return; const s = getStudents(); const st = s.find(x => x.id === id); if (st) { if (st.grades.length >= 3) st.grades.shift(); st.grades.push(parseInt(grade)); st.status = calculateStudentStatus(st); saveStudents(s); renderStudentsTable(); updateStats(); } }
function referToPsychology(id) { const s = getStudents(); const st = s.find(x => x.id === id); if (st && st.status !== 'alert') { st.status = 'alert'; saveStudents(s); renderStudentsTable(); updateStats(); alert(`${st.name} ${t('referred')}`); } }

function renderAlerts() {
    const alerts = getStudents().filter(s => s.status === 'alert');
    document.getElementById('alertsContainer').innerHTML = alerts.length === 0 ? `<div class="no-alerts"><p>${t('no_alerts')}</p></div>` : alerts.map(s => {
        const avg = s.grades.length > 0 ? (s.grades.reduce((a, b) => a + b, 0) / s.grades.length).toFixed(1) : t('no_grades');
        const reason = s.attendance !== true ? t('no_attendance') : (s.grades.length > 0 && s.grades.reduce((a, b) => a + b, 0) / s.grades.length < 3 ? t('low_grades') : '');
        return `<div class="alert-card"><div class="alert-card-header"><div class="alert-card-info"><h3>${s.name}</h3><p>${s.grade}</p></div><div class="alert-card-actions"><button class="obs-btn" onclick="openObservationModal(${s.id})">${t('btn_observe')}</button><button class="resolve-btn" onclick="resolveCase(${s.id})">${t('btn_resolve')}</button></div></div><div class="alert-details"><p><strong>${t('last_attendance')}</strong> ${s.attendance === true ? t('attendance_present') : s.attendance === false ? t('attendance_absent') : t('attendance_none')}</p><p><strong>${t('avg_grades')}</strong> ${avg}</p><p><strong>${t('schedule')}</strong> ${s.schedule ? s.schedule.days + ' ' + s.schedule.time : t('no_schedule')}</p>${reason ? `<p class="alert-reason"><strong>⚠️:</strong> ${reason}</p>` : ''}</div></div>`;
    }).join('');
}

function renderNormalStudents() {
    const normals = getStudents().filter(s => s.status === 'normal');
    const container = document.getElementById('normalContainer');
    if (!container) return;
    container.innerHTML = normals.length === 0 ? `<div class="no-alerts"><p>${t('no_normal')}</p></div>` : normals.map(s => {
        const avg = s.grades.length > 0 ? (s.grades.reduce((a, b) => a + b, 0) / s.grades.length).toFixed(1) : '-';
        return `<div class="normal-card"><div class="alert-card-header"><div class="alert-card-info"><h3>${s.name}</h3><p>${s.grade}</p></div><div class="alert-card-actions"><button class="obs-btn" onclick="openObservationModal(${s.id})">${t('btn_observe')}</button></div></div><div class="alert-details"><p><strong>${t('last_attendance')}</strong> ${s.attendance === true ? t('attendance_present') : t('attendance_none')}</p><p><strong>${t('avg_grades')}</strong> ${avg}</p><p><strong>${t('schedule')}</strong> ${s.schedule ? s.schedule.days + ' ' + s.schedule.time : t('no_schedule')}</p></div></div>`;
    }).join('');
}

function resolveCase(id) { const s = getStudents(); const st = s.find(x => x.id === id); if (st && confirm(`${t('confirm_resolve')} ${st.name}?`)) { st.status = 'normal'; saveStudents(s); renderAlerts(); renderNormalStudents(); updatePsychologyStats(); alert(`${st.name} ${t('case_resolved')}`); } }

// ==================== MODALS ====================
function openScheduleModal(id) { editingScheduleId = id; const s = getStudents().find(x => x.id === id); if (s) { document.getElementById('scheduleStudentInfo').innerHTML = `<h3>${s.name}</h3><p>${s.grade}</p>`; const sc = s.schedule || { days: 'Lun-Vie', time: '08:00-12:00' }; document.getElementById('scheduleDays').value = sc.days; const t = sc.time.split('-'); document.getElementById('scheduleFrom').value = t[0]; document.getElementById('scheduleTo').value = t[1]; document.getElementById('scheduleModal').classList.add('active'); } }
function closeScheduleModal() { document.getElementById('scheduleModal').classList.remove('active'); editingScheduleId = null; }
function saveSchedule(event) { event.preventDefault(); if (!editingScheduleId) return; const s = getStudents().find(x => x.id === editingScheduleId); if (s) { s.schedule = { days: document.getElementById('scheduleDays').value, time: `${document.getElementById('scheduleFrom').value}-${document.getElementById('scheduleTo').value}` }; saveStudents(getStudents()); alert(t('schedule_saved')); closeScheduleModal(); renderStudentsTable(); renderAlerts(); renderNormalStudents(); } }

function openObservationModal(id) { currentStudentId = id; const s = getStudents().find(x => x.id === id); if (s) { document.getElementById('observationStudentInfo').innerHTML = `<h3>${s.name}</h3><p>${s.grade}</p><p>${t('status_label')} ${s.status === 'alert' ? t('alert_status') : t('normal_status')}</p>`; document.getElementById('observationDate').value = new Date().toISOString().split('T')[0]; renderPreviousObservations(s.observations); document.getElementById('observationModal').classList.add('active'); } }
function closeObservationModal() { document.getElementById('observationModal').classList.remove('active'); currentStudentId = null; }
function renderPreviousObservations(obs) { document.getElementById('previousObservations').innerHTML = obs.length === 0 ? `<p style="text-align:center">${t('no_prev_observations')}</p>` : obs.map(o => `<div class="observation-item"><p class="obs-date">📅 ${o.date}</p><p class="obs-type">📞 ${o.type}</p><p><strong>${t('observations')}</strong> ${o.notes}</p><p><strong>${t('results')}</strong> ${o.result}</p></div>`).join(''); }
function saveObservation(event) { event.preventDefault(); if (!currentStudentId) return; const obs = { date: document.getElementById('observationDate').value, type: document.getElementById('observationType').value, notes: document.getElementById('observationNotes').value, result: document.getElementById('observationResult').value }; const s = getStudents(); const st = s.find(x => x.id === currentStudentId); if (st) { st.observations.push(obs); saveStudents(s); alert(t('observation_saved')); closeObservationModal(); renderAlerts(); renderNormalStudents(); } }

function openAddStudentModal() { document.getElementById('addStudentModal').classList.add('active'); }
function closeModal() { document.getElementById('addStudentModal').classList.remove('active'); }
function addStudent(event) { event.preventDefault(); const s = getStudents(); const newId = s.length > 0 ? Math.max(...s.map(x => x.id)) + 1 : 1; s.push({ id: newId, name: document.getElementById('studentName').value, grade: document.getElementById('studentGrade').value, attendance: null, grades: [], status: 'alert', observations: [], schedule: { days: 'Lun-Vie', time: '08:00-12:00' } }); saveStudents(s); closeModal(); renderStudentsTable(); updateStats(); alert(t('student_added')); }

// ==================== ACTIVITY LOG ====================
function showActivityLog() { document.getElementById('activityLogModal').classList.add('active'); renderActivityLog(); }
function closeActivityLog() { document.getElementById('activityLogModal').classList.remove('active'); }

function renderActivityLog() {
    const logs = getLogs();
    const container = document.getElementById('activityLogList');
    if (logs.length === 0) { container.innerHTML = '<p style="text-align:center;color:#6B5344">Sin registros</p>'; return; }
    container.innerHTML = logs.map(l => {
        const icon = l.type === 'LOGOUT' ? '🚪' : l.type === 'LOGIN_ADMIN_MASTER' ? '🔑' : '🔐';
        const label = l.type === 'LOGOUT' ? t('log_logout') : l.type === 'LOGIN_ADMIN_MASTER' ? t('log_admin_master') : t('log_login');
        return `<div class="log-item">
            <span class="log-icon">${icon}</span>
            <div class="log-info">
                <span class="log-event">${label}</span>
                <span class="log-user">${l.user} (${l.role})</span>
            </div>
            <div class="log-time">${l.date} ${l.time}</div>
        </div>`;
    }).join('');
}

function clearActivityLog() { if (confirm('¿Limpiar registro?')) { localStorage.removeItem(ACTIVITY_LOG_KEY); renderActivityLog(); } }

function exportActivityLog() {
    const logs = getLogs();
    if (logs.length === 0) { alert('Sin registros para exportar'); return; }
    let csv = 'Fecha,Hora,Usuario,Rol,Evento\n';
    logs.forEach(l => { csv += `${l.date},${l.time},"${l.user}",${l.role},${l.type}\n`; });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `registro_actividad_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
}

function showAdminPanel() { document.getElementById('homeView').classList.remove('active'); document.getElementById('adminView').classList.add('active'); updateStats(); renderStudentsTable(); renderUserManagement(); renderAlerts(); renderNormalStudents(); }
function goHomeFromAdmin() { document.getElementById('adminView').classList.remove('active'); document.getElementById('homeView').classList.add('active'); }
function adminGoTeacher() { document.getElementById('adminView').classList.remove('active'); document.getElementById('teacherView').classList.add('active'); renderStudentsTable(); updateStats(); }
function adminGoPsychology() { document.getElementById('adminView').classList.remove('active'); document.getElementById('psychologyView').classList.add('active'); renderAlerts(); renderNormalStudents(); updatePsychologyStats(); }

document.addEventListener('DOMContentLoaded', initApp);
