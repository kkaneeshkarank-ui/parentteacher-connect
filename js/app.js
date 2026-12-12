(()=> {
  const user = PTAuth.session();
  if (!user) { location.replace('index.html'); return; }
  const page = document.body.dataset.page;
  const roles = { dashboard:['Admin','Teacher','Parent'], parents:['Admin'], teachers:['Admin'], 'student-profile':['Admin','Teacher','Parent'], messages:['Admin','Teacher','Parent'], attendance:['Admin','Teacher','Parent'], grades:['Admin','Teacher','Parent'], assignments:['Admin','Teacher','Parent'], fees:['Admin','Parent'], meetings:['Admin','Teacher','Parent'], events:['Admin','Teacher','Parent'], reports:['Admin','Teacher','Parent'] };
  if (!roles[page]?.includes(user.role)) { location.replace('dashboard.html'); return; }
  const nav = [['dashboard','Dashboard','grid-1x2',['Admin','Teacher','Parent']],['parents','Parents','people',['Admin']],['teachers','Teachers','person-workspace',['Admin']],['student-profile','Students','mortarboard',['Admin','Teacher','Parent']],['messages','Messages','chat-left-text',['Admin','Teacher','Parent']],['attendance','Attendance','calendar-check',['Admin','Teacher','Parent']],['grades','Grades','journal-check',['Admin','Teacher','Parent']],['assignments','Assignments','clipboard2-check',['Admin','Teacher','Parent']],['fees','Fees','cash-coin',['Admin','Parent']],['meetings','Meetings','calendar2-event',['Admin','Teacher','Parent']],['events','Events','megaphone',['Admin','Teacher','Parent']],['reports','Reports','bar-chart-line',['Admin','Teacher','Parent']]];
  document.querySelector('#app').innerHTML = `<div class="app-shell"><aside class="sidebar" id="sidebar"><a class="brand" href="dashboard.html"><span class="brand-mark"><i class="bi bi-mortarboard-fill"></i></span><span>ParentTeacher<small>CONNECT</small></span></a><div class="school-label">SCHOOL PORTAL</div><nav>${nav.filter(n=>n[3].includes(user.role)).map(n=>`<a class="nav-link ${page===n[0]?'active':''}" href="${n[0]}.html"><i class="bi bi-${n[2]}"></i>${n[1]}${n[0]==='messages'?`<span class="nav-badge" id="unread-nav"></span>`:''}</a>`).join('')}</nav><div class="sidebar-bottom"><div class="help-card"><i class="bi bi-life-preserver"></i><strong>Need a hand?</strong><small>We’re here to help your school thrive.</small></div><button id="logout" class="nav-link"><i class="bi bi-box-arrow-left"></i>Sign out</button></div></aside><main class="main-area"><header class="topbar"><button class="icon-btn menu-toggle" id="menu-toggle" aria-label="Toggle navigation"><i class="bi bi-list"></i></button><div class="crumb">School portal <i class="bi bi-chevron-right"></i> <strong>${nav.find(n=>n[0]===page)?.[1]}</strong></div><div class="top-actions"><button class="icon-btn" id="theme-toggle" aria-label="Toggle dark mode"><i class="bi bi-moon"></i></button><button class="icon-btn notification-btn" id="notif" aria-label="Notifications"><i class="bi bi-bell"></i><span class="dot"></span></button><div class="profile-chip"><span class="avatar">${user.name.split(' ').map(x=>x[0]).slice(0,2).join('')}</span><span class="profile-name">${user.name}<small>${user.role}</small></span><button class="icon-btn" id="profile-menu"><i class="bi bi-chevron-down"></i></button></div></div></header><section class="page-content"><div id="page-root"></div></section></main></div>`;
  // Shared helpers used by all page modules.
  window.PTApp = {
    user, role:user.role,
    scopeStudent: s => user.role !== 'Parent' || s.id === user.childId,
    toast: (message,type='success') => { const t=document.createElement('div'); t.className='toast '+type; t.innerHTML=`<i class="bi bi-${type==='error'?'exclamation-circle':'check-circle'}"></i>${message}`; document.querySelector('#toast-region').append(t); setTimeout(()=>t.remove(),3400); },
    confirm: message => window.confirm(message),
    fmtDate: value => new Date(value+'T12:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}),
    studentOptions: () => PTC.read('students').filter(s=>user.role!=='Parent'||s.id===user.childId).map(s=>`<option value="${s.id}">${s.name} · ${s.grade}</option>`).join(''),
    modal: (title,html,onSubmit) => {
      const wrap=document.createElement('div'); wrap.className='modal-backdrop';
      wrap.innerHTML=`<section class="modal-card"><header><h2>${title}</h2><button class="icon-btn close-modal" aria-label="Close"><i class="bi bi-x-lg"></i></button></header><form>${html}<footer><button type="button" class="btn ghost close-modal">Cancel</button><button class="btn primary">Save changes</button></footer></form></section>`;
      document.body.append(wrap); wrap.querySelectorAll('.close-modal').forEach(b=>b.onclick=()=>wrap.remove());
      wrap.querySelector('form').onsubmit=e=>{e.preventDefault();const result=onSubmit(Object.fromEntries(new FormData(e.target)));if(result!==false)wrap.remove();};
    }
  };
  // Wire global navigation and personal preferences.
  document.querySelector('#logout').onclick=PTAuth.logout;
  document.querySelector('#menu-toggle').onclick=()=>document.querySelector('#sidebar').classList.toggle('open');
  document.querySelector('#theme-toggle').onclick=()=>{document.body.classList.toggle('dark');localStorage.setItem('ptc_dark',document.body.classList.contains('dark'));};
  if(localStorage.getItem('ptc_dark')==='true')document.body.classList.add('dark');
  document.querySelector('#notif').onclick=()=>PTApp.toast('You’re all caught up on notifications.');
  document.querySelector('#profile-menu').onclick=()=>PTApp.toast(`${user.name} · ${user.role}`);
  const unread=document.querySelector('#unread-nav'); if(unread)unread.textContent=PTC.read('messages').filter(m=>m.to===user.email&&!m.read).length||'';
})();

