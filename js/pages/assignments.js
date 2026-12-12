/* Homework assignment list, teacher CRUD, and parent completion tracking. */
(()=>{
  const root=document.querySelector('#page-root');
  const staff=['Admin','Teacher'].includes(PTApp.role);
  const classes=()=>[...new Set(PTC.read('students').map(s=>`${s.grade}${s.section}`))].sort();
  const classFor=s=>`${s.grade}${s.section}`;
  // Render only assignments for the selected class or the signed-in parent's linked child.
  function draw(){
    const students=PTC.read('students').filter(PTApp.scopeStudent);
    const myStudent=students[0];
    const all=PTC.read('homework').slice().sort((a,b)=>a.dueDate.localeCompare(b.dueDate));
    const visible=PTApp.role==='Parent'?all.filter(a=>myStudent&&a.className===classFor(myStudent)):all;
    const filterClasses=PTApp.role==='Parent'&&myStudent?[classFor(myStudent)]:classes();
    root.innerHTML=`<div class="page-heading"><div><p class="eyebrow">Learning outside the classroom</p><h1>Homework & assignments</h1><p>${staff?'Create and manage classwork, then follow submissions.':'Review your child’s tasks and keep completion status up to date.'}</p></div>${staff?'<button class="btn primary" id="add-assignment"><i class="bi bi-plus-lg"></i> Add assignment</button>':''}</div><section class="card"><div class="toolbar"><div class="searchbox"><i class="bi bi-search"></i><input id="assignment-search" placeholder="Search assignments"></div><select id="class-filter" class="control" ><option value="">${PTApp.role==='Parent'?'Your child’s class':'All classes'}</option>${filterClasses.map(c=>`<option value="${c}">${c}</option>`).join('')}</select><select id="status-filter" class="control"><option value="">All statuses</option><option value="open">To do</option><option value="done">Completed</option><option value="overdue">Overdue</option></select></div><div id="assignment-list" class="grid dashboard-grid"></div></section>`;
    const search=root.querySelector('#assignment-search'),classFilter=root.querySelector('#class-filter'),statusFilter=root.querySelector('#status-filter'),list=root.querySelector('#assignment-list');
    function renderList(){
      const q=search.value.toLowerCase(),cl=classFilter.value,filter=statusFilter.value,today=PTC.day(0);
      const records=visible.filter(a=>{const done=!!(myStudent&&a.submissions?.[myStudent.id]?.status==='Completed');const late=a.dueDate<today&&!done;return (!q||`${a.title} ${a.subject} ${a.description} ${a.className}`.toLowerCase().includes(q))&&(!cl||a.className===cl)&&(!filter||(filter==='done'?done:filter==='overdue'?late:!done&&!late))});
      list.innerHTML=records.map(a=>{const done=!!(myStudent&&a.submissions?.[myStudent.id]?.status==='Completed'),late=a.dueDate<today&&!done;const submitCount=Object.values(a.submissions||{}).filter(x=>x.status==='Completed').length;return `<article class="card"><div class="stat-top"><span class="badge">${a.subject}</span><span class="badge ${done?'success':late?'danger':'warning'}">${done?'Completed':late?'Overdue':'To do'}</span></div><h3 style="margin-top:14px">${a.title}</h3><p class="muted">${a.className} · Due ${PTApp.fmtDate(a.dueDate)}</p><p>${a.description}</p>${staff?`<small>${submitCount} completion${submitCount===1?'':'s'} recorded</small><div style="margin-top:12px"><button class="icon-action edit" data-id="${a.id}" aria-label="Edit assignment"><i class="bi bi-pencil"></i></button><button class="icon-action delete" data-id="${a.id}" aria-label="Delete assignment"><i class="bi bi-trash"></i></button></div>`:`<button class="btn ${done?'ghost':'primary'} small complete" data-id="${a.id}"><i class="bi bi-${done?'arrow-counterclockwise':'check2'}"></i>${done?'Mark as to do':'Mark complete'}</button>`}</article>`}).join('')||'<div class="empty-state"><i class="bi bi-journal-x"></i>No assignments match these filters.</div>';
      list.querySelectorAll('.edit').forEach(b=>b.onclick=()=>form(all.find(a=>a.id===b.dataset.id)));
      list.querySelectorAll('.delete').forEach(b=>b.onclick=()=>{if(PTApp.confirm('Delete this assignment?')){PTC.write('homework',PTC.read('homework').filter(a=>a.id!==b.dataset.id));PTApp.toast('Assignment deleted');draw()}});
      list.querySelectorAll('.complete').forEach(b=>b.onclick=()=>{const id=b.dataset.id,items=PTC.read('homework');PTC.write('homework',items.map(a=>{if(a.id!==id)return a;const submissions={...(a.submissions||{})};if(submissions[myStudent.id]?.status==='Completed')delete submissions[myStudent.id];else submissions[myStudent.id]={status:'Completed',completedAt:PTC.day(0)};return {...a,submissions}}));PTApp.toast('Assignment status updated');draw()});
    }
    search.oninput=renderList;classFilter.onchange=renderList;statusFilter.onchange=renderList;
    root.querySelector('#add-assignment')?.addEventListener('click',()=>form());renderList();
  }
  // Validate and save a new or edited assignment in localStorage.
  function form(item={}){
    const classList=classes(),teacher=PTC.read('teachers').find(t=>t.email===PTApp.user.email);
    PTApp.modal(`${item.id?'Edit':'Add'} assignment`,`<label>Title<input name="title" required maxlength="90" value="${item.title||''}" placeholder="e.g. Fractions practice"></label><div class="form-grid"><label>Subject<select name="subject" required>${['Mathematics','English','Science','History','Art'].map(x=>`<option ${item.subject===x?'selected':''}>${x}</option>`).join('')}</select></label><label>Class<select name="className" required>${classList.map(x=>`<option value="${x}" ${item.className===x?'selected':''}>${x}</option>`).join('')}</select></label><label>Due date<input name="dueDate" type="date" required value="${item.dueDate||PTC.day(-5)}"></label></div><label>Instructions<textarea name="description" required maxlength="800" placeholder="Explain what students should complete">${item.description||''}</textarea></label>`,values=>{
      const record={...item,...values,id:item.id||PTC.uid(),teacherId:teacher?.id||item.teacherId||'T1',createdAt:item.createdAt||PTC.day(0),submissions:item.submissions||{}};
      const items=PTC.read('homework');PTC.write('homework',item.id?items.map(a=>a.id===item.id?record:a):[record,...items]);PTApp.toast(item.id?'Assignment updated':'Assignment published · email notification simulated');draw();
    });
  }
  draw();
})();
