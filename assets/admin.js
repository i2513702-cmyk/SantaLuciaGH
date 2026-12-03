const statusMeta = {
  PENDIENTE:['Pendiente','st-pending'], CONFIRMADA:['Confirmada','st-blue'], EN_ATENCION:['En atención','st-orange'],
  ATENDIDA:['Atendida','st-green'], NO_ASISTIO:['No asistió','st-gray'], CANCELADA:['Cancelada','st-red'],
  PAGO_REVISION:['Pago en revisión','st-pending'], PAGADO:['Pagado','st-green'], EN_PREPARACION:['En preparación','st-orange'],
  ENVIADO:['Enviado','st-blue'], ENTREGADO:['Entregado','st-green'], RECIBIDO:['Recibido','st-gray'],
  DIAGNOSTICO:['Diagnóstico','st-blue'], ESPERANDO_APROBACION:['Esperando aprobación','st-pending'], APROBADO:['Aprobado','st-blue'],
  EN_REPARACION:['En reparación','st-orange'], ESPERANDO_REPUESTO:['Esperando repuesto','st-red'], REPARADO:['Reparado','st-green'],
  LISTO_ENTREGA:['Listo para entrega','st-green'], NO_REPARABLE:['No reparable','st-red'], CANCELADO:['Cancelado','st-red'],
  EN_REVISION:['En revisión','st-blue'], RESPONDIDO:['Respondido','st-green'], CERRADO:['Cerrado','st-gray']
};
const statusBadge = s => { const m = statusMeta[s] || [s,'st-gray']; return `<span class="admin-status ${m[1]}">${m[0]}</span>`; };

let orders = [
  {code:'PED-1042',date:'02/12/2026',client:'Ana Torres',total:198,pay:'Yape',status:'EN_PREPARACION',items:'Bomba de desagüe, Kit de accesorios'},
  {code:'PED-1041',date:'02/12/2026',client:'Luis Mendoza',total:320,pay:'Transferencia',status:'PAGO_REVISION',items:'Motor de secadora'},
  {code:'PED-1040',date:'01/12/2026',client:'Rosa Ccahuana',total:85,pay:'Efectivo',status:'ENTREGADO',items:'Sensor de temperatura'},
  {code:'PED-1039',date:'01/12/2026',client:'Miguel Ángel',total:153,pay:'Yape',status:'PAGADO',items:'Tarjeta electrónica LG'},
  {code:'PED-1038',date:'30/11/2026',client:'Julia Paredes',total:45,pay:'Yape',status:'ENTREGADO',items:'Bomba de desagüe'},
  {code:'PED-1037',date:'30/11/2026',client:'Carlos Ramos',total:220,pay:'Tarjeta',status:'CANCELADA',items:'Filtro de agua'}
];
let products = [
  {id:1,code:'REP-001',name:'Bomba de desagüe universal',brand:'LG',cat:'Bombas',price:45,stock:12,active:true,img:'assets/img/servicio-lavadora.webp'},
  {id:2,code:'REP-002',name:'Tarjeta electrónica lavadora',brand:'Samsung',cat:'Tarjetas electrónicas',price:153,stock:3,active:true,img:'assets/img/producto-default.svg'},
  {id:3,code:'REP-003',name:'Motor de secadora',brand:'Whirlpool',cat:'Motores',price:320,stock:0,active:false,img:'assets/img/servicio-secadora.webp'},
  {id:4,code:'REP-004',name:'Sensor de temperatura',brand:'Mabe',cat:'Sensores',price:35,stock:8,active:true,img:'assets/img/servicio-refrigeradora.webp'},
  {id:5,code:'REP-005',name:'Kit de accesorios lavadora',brand:'Electrolux',cat:'Accesorios',price:65,stock:5,active:true,img:'assets/img/servicio-lavadora.webp'}
];
let appointments = [
  {code:'RS-2041',client:'Ana Torres',equipment:'Lavadora LG TurboWash',date:'05/12/2026',time:'10:00',type:'Taller',tech:'Luis M.',status:'CONFIRMADA'},
  {code:'RS-2040',client:'Luis Mendoza',equipment:'Refrigeradora Samsung',date:'04/12/2026',time:'15:00',type:'Domicilio',tech:'',status:'PENDIENTE'},
  {code:'RS-2039',client:'Rosa Ccahuana',equipment:'Secadora Whirlpool',date:'03/12/2026',time:'09:00',type:'Taller',tech:'Pedro Q.',status:'EN_ATENCION'},
  {code:'RS-2038',client:'Julia Paredes',equipment:'Microondas LG',date:'02/12/2026',time:'11:00',type:'Taller',tech:'Ana R.',status:'ATENDIDA'},
  {code:'RS-2037',client:'Carlos Ramos',equipment:'Congeladora Indurama',date:'01/12/2026',time:'16:00',type:'Domicilio',tech:'',status:'NO_ASISTIO'}
];
let repairs = [
  {code:'OS-128',client:'Ana Torres',equipment:'Lavadora LG TurboWash',status:'EN_REPARACION',tech:'Luis M.',date:'02/12/2026',cost:180,diagnosis:'Rodamiento desgastado y ruido en el tambor.'},
  {code:'OS-127',client:'Luis Mendoza',equipment:'Refrigeradora Samsung',status:'ESPERANDO_REPUESTO',tech:'Pedro Q.',date:'01/12/2026',cost:240,diagnosis:'Falta compresor compatible.'},
  {code:'OS-125',client:'Rosa Ccahuana',equipment:'Secadora Whirlpool',status:'REPARADO',tech:'Luis M.',date:'30/11/2026',cost:160,diagnosis:'Cambio de resistencia y limpieza.'},
  {code:'OS-124',client:'Julia Paredes',equipment:'Microondas LG',status:'DIAGNOSTICO',tech:'Ana R.',date:'29/11/2026',cost:0,diagnosis:'En evaluación.'},
  {code:'OS-123',client:'Carlos Ramos',equipment:'Congeladora Indurama',status:'LISTO_ENTREGA',tech:'Pedro Q.',date:'28/11/2026',cost:210,diagnosis:'Recarga de gas y termostato.'}
];
let users = [
  {name:'Carlos Ramírez',user:'carlos',email:'carlos@santalucia.pe',role:'ADMINISTRADOR',active:true,last:'02/12/2026 08:12'},
  {name:'Luis Mendoza',user:'lmendoza',email:'luis@santalucia.pe',role:'TECNICO',active:true,last:'02/12/2026 07:45'},
  {name:'Ana Rojas',user:'arojas',email:'ana@santalucia.pe',role:'TECNICO',active:true,last:'01/12/2026 17:30'},
  {name:'Pedro Quispe',user:'pquispe',email:'pedro@santalucia.pe',role:'TECNICO',active:true,last:'01/12/2026 16:10'},
  {name:'María López',user:'mlopez',email:'maria@santalucia.pe',role:'RECEPCIONISTA',active:true,last:'02/12/2026 08:00'},
  {name:'Jorge Salas',user:'jsalas',email:'jorge@santalucia.pe',role:'VENDEDOR',active:false,last:'20/11/2026 10:00'},
  {name:'Ana Torres',user:'atorres',email:'ana.torres@correo.com',role:'CLIENTE',active:true,last:'02/12/2026 09:20'}
];
let complaints = [
  {code:'LR-2026-001',date:'30/11/2026',consumer:'Ana Torres',type:'Reclamo',status:'PENDIENTE',detail:'El producto llegó con una pieza dañada.'},
  {code:'LR-2026-002',date:'28/11/2026',consumer:'Luis Mendoza',type:'Queja',status:'EN_REVISION',detail:'Demora en la entrega del repuesto.'},
  {code:'LR-2026-003',date:'25/11/2026',consumer:'Rosa Ccahuana',type:'Reclamo',status:'RESPONDIDO',detail:'Cobro adicional no informado.'}
];

const viewTitles = {dashboard:'Dashboard',ventas:'Ventas y pedidos',productos:'Productos',inventario:'Inventario',citas:'Citas',reparaciones:'Reparaciones',usuarios:'Usuarios y roles',reportes:'Reportes',seguridad:'Seguridad de acceso',configuracion:'Configuración',reclamaciones:'Libro de reclamaciones'};
const renderers = {dashboard:renderDashboard,ventas:renderOrders,productos:renderProducts,inventario:renderInventory,citas:renderAppointments,reparaciones:renderRepairs,usuarios:renderUsers,reclamaciones:renderComplaints};

function showView(view){
  $$('.admin-view').forEach(v=>v.style.display = v.dataset.view === view ? 'block' : 'none');
  $$('.admin-nav button[data-view]').forEach(b=>b.classList.toggle('active', b.dataset.view === view));
  const crumb = $('#breadcrumb'); if(crumb) crumb.textContent = viewTitles[view] || 'Panel';
  const sidebar = $('#sidebar'); if(sidebar) sidebar.classList.remove('open');
  if(renderers[view]) renderers[view]();
  window.scrollTo({top:0,behavior:'smooth'});
}

function closeTopModal(){ const mods=$$('.modal-backdrop.show'); if(mods.length) mods[mods.length-1].remove(); }
function dynamicModal(title, body, footer=''){
  const wrap=document.createElement('div'); wrap.className='modal-backdrop show';
  wrap.innerHTML=`<div class="modal"><button class="modal-close" onclick="this.closest('.modal-backdrop').remove()">×</button><h3 style="margin-top:0">${title}</h3><div>${body}</div>${footer?`<div style="display:flex;gap:.5rem;justify-content:flex-end;flex-wrap:wrap;margin-top:1rem">${footer}</div>`:''}</div>`;
  document.body.appendChild(wrap); wrap.addEventListener('click',e=>{if(e.target===wrap) wrap.remove();}); return wrap;
}

function renderDashboard(){
  const al=$('#alerts'); if(al) al.innerHTML=`<div class="admin-alert danger">⚠️ <div><strong>3 productos con stock bajo o agotado.</strong><br><span style="font-size:.82rem">Revisa Inventario para reponer.</span></div></div><div class="admin-alert warn">🛠️ <div><strong>2 citas sin técnico asignado.</strong><br><span style="font-size:.82rem">Asigna un técnico desde Citas.</span></div></div><div class="admin-alert info">💳 <div><strong>1 pago pendiente de validación.</strong><br><span style="font-size:.82rem">Revisa Ventas para aprobar o rechazar.</span></div></div>`;
  const ro=$('#recentOrders'); if(ro) ro.innerHTML=orders.slice(0,5).map(o=>`<tr><td><strong>${o.code}</strong></td><td>${o.client}</td><td>${money(o.total)}</td><td>${statusBadge(o.status)}</td><td><button class="btn btn-ghost" onclick="openOrder('${o.code}')">Ver</button></td></tr>`).join('');
  const ua=$('#upcomingAppointments'); if(ua) ua.innerHTML=appointments.slice(0,4).map(a=>`<tr><td><strong>${a.code}</strong></td><td>${a.client}</td><td>${a.date} · ${a.time}</td><td>${a.tech||'Sin asignar'}</td><td>${statusBadge(a.status)}</td></tr>`).join('');
}

function renderOrders(){
  const q=($('#orderSearch')?.value||'').toLowerCase(), st=$('#orderStatus')?.value||'', date=$('#orderDate')?.value||'';
  let list=orders.filter(o=>(!q||[o.code,o.client,o.items].join(' ').toLowerCase().includes(q))&&(!st||o.status===st)&&(!date||o.date===date));
  const tb=$('#ordersTable'); if(tb) tb.innerHTML=list.length?list.map(o=>`<tr><td><strong>${o.code}</strong></td><td>${o.date}</td><td>${o.client}</td><td>${money(o.total)}</td><td>${o.pay}</td><td>${statusBadge(o.status)}</td><td><div class="actions"><button class="btn btn-ghost" onclick="openOrder('${o.code}')">Ver</button>${o.status==='PAGO_REVISION'?`<button class="btn btn-primary" onclick="approveOrder('${o.code}')">Aprobar</button>`:''}</div></td></tr>`).join(''):`<tr><td colspan="7"><div class="admin-empty">No hay pedidos con esos filtros.</div></td></tr>`;
  const c=$('#ordersCount'); if(c) c.textContent=`${list.length} pedido(s)`;
}

function openOrder(code){
  const o=orders.find(x=>x.code===code); if(!o) return;
  dynamicModal(`Pedido ${o.code}`,`<div class="admin-detail-grid"><div class="admin-card"><div class="muted">Cliente</div><strong>${o.client}</strong></div><div class="admin-card"><div class="muted">Fecha</div><strong>${o.date}</strong></div><div class="admin-card full"><div class="muted">Productos</div><strong>${o.items}</strong></div><div class="admin-card"><div class="muted">Método de pago</div><strong>${o.pay}</strong></div><div class="admin-card"><div class="muted">Total</div><strong style="color:var(--primary-dark);font-size:1.2rem">${money(o.total)}</strong></div><div class="admin-card full"><div class="muted">Estado</div>${statusBadge(o.status)}</div></div>`,`<button class="btn btn-ghost" onclick="closeTopModal()">Cerrar</button>${o.status==='PAGO_REVISION'?`<button class="btn btn-primary" onclick="approveOrder('${o.code}')">Aprobar pago</button>`:''}`);
}
function approveOrder(code){ const o=orders.find(x=>x.code===code); if(o){o.status='PAGADO';} closeTopModal(); renderOrders(); renderDashboard(); toast('Pago aprobado'); }

function renderProducts(){
  const q=($('#productSearch')?.value||'').toLowerCase(), cat=$('#productCat')?.value||'', st=$('#productStatus')?.value||'';
  let list=products.filter(p=>(!q||[p.name,p.code,p.brand,p.cat].join(' ').toLowerCase().includes(q))&&(!cat||p.cat===cat)&&(!st||(st==='active'?p.active:!p.active)));
  const tb=$('#productsTable'); if(tb) tb.innerHTML=list.length?list.map(p=>`<tr><td>${p.id}</td><td>${p.code}</td><td><img class="thumb" src="${p.img}" alt=""></td><td><strong>${p.name}</strong></td><td>${p.brand}</td><td>${p.cat}</td><td>${money(p.price)}</td><td>${p.stock===0?'<span class="admin-status st-red">Agotado</span>':p.stock<=5?`<span class="admin-status st-pending">${p.stock} bajo</span>`:`<span class="admin-status st-green">${p.stock}</span>`}</td><td>${p.active?'<span class="admin-status st-green">Activo</span>':'<span class="admin-status st-gray">Inactivo</span>'}</td><td><div class="actions"><button class="btn btn-ghost" onclick="openProductForm(${p.id})">Editar</button><button class="btn btn-ghost" onclick="openStock(${p.id})">Stock</button></div></td></tr>`).join(''):`<tr><td colspan="10"><div class="admin-empty">No hay productos con esos filtros.</div></td></tr>`;
  const c=$('#productsCount'); if(c) c.textContent=`${list.length} producto(s)`;
}
function openProductForm(id){
  const p=id?products.find(x=>x.id===id):{id:null,code:'',name:'',brand:'LG',cat:'Bombas',price:'',stock:0,active:true,img:'assets/img/producto-default.svg'};
  dynamicModal(id?'Editar producto':'Nuevo producto',`<div class="admin-form-grid"><div class="field"><label>Nombre</label><input id="pName" class="input" value="${p.name}"></div><div class="field"><label>Código</label><input id="pCode" class="input" value="${p.code}"></div><div class="field"><label>Marca</label><input id="pBrand" class="input" value="${p.brand}"></div><div class="field"><label>Categoría</label><input id="pCat" class="input" value="${p.cat}"></div><div class="field"><label>Precio (S/)</label><input id="pPrice" class="input" type="number" value="${p.price}"></div><div class="field"><label>Stock</label><input id="pStock" class="input" type="number" value="${p.stock}"></div><div class="field full"><label>Descripción</label><textarea class="input" rows="2">${p.name}</textarea></div></div>`,`<button class="btn btn-ghost" onclick="closeTopModal()">Cancelar</button><button class="btn btn-primary" onclick="saveProduct(${id||'null'})">Guardar</button>`);
}
function saveProduct(id){
  const data={name:$('#pName').value.trim(),code:$('#pCode').value.trim(),brand:$('#pBrand').value.trim(),cat:$('#pCat').value.trim(),price:+$('#pPrice').value||0,stock:+$('#pStock').value||0,active:true,img:'assets/img/producto-default.svg'};
  if(!data.name||!data.code){toast('Completa nombre y código');return;}
  if(id){ const p=products.find(x=>x.id===id); Object.assign(p,data); } else { products.push({id:Math.max(...products.map(p=>p.id),0)+1,...data}); }
  closeTopModal(); renderProducts(); renderInventory(); renderDashboard(); toast('Producto guardado');
}
function openStock(id){
  const p=products.find(x=>x.id===id); if(!p) return;
  dynamicModal(`Ajustar stock · ${p.name}`,`<div class="field"><label>Stock actual</label><input id="stockInput" class="input" type="number" min="0" value="${p.stock}"></div><p class="muted" style="font-size:.85rem">Stock mínimo recomendado: 5 unidades.</p>`,`<button class="btn btn-ghost" onclick="closeTopModal()">Cancelar</button><button class="btn btn-primary" onclick="saveStock(${id})">Guardar stock</button>`);
}
function saveStock(id){ const p=products.find(x=>x.id===id); if(!p) return; p.stock=Math.max(0,+$('#stockInput').value||0); closeTopModal(); renderProducts(); renderInventory(); renderDashboard(); toast('Stock actualizado'); }

function renderInventory(){
  const tb=$('#inventoryTable'); if(tb) tb.innerHTML=products.map(p=>`<tr><td><strong>${p.name}</strong></td><td>${p.code}</td><td>${p.stock}</td><td>5</td><td>${p.stock===0?'<span class="admin-status st-red">Agotado</span>':p.stock<=5?'<span class="admin-status st-pending">Stock bajo</span>':'<span class="admin-status st-green">Disponible</span>'}</td><td>02/12/2026</td></tr>`).join('');
}

function renderAppointments(){
  const st=$('#apptStatus')?.value||'', tech=$('#apptTech')?.value||'';
  let list=appointments.filter(a=>(!st||a.status===st)&&(!tech||a.tech===tech));
  const tb=$('#appointmentsTable'); if(tb) tb.innerHTML=list.length?list.map(a=>`<tr><td><strong>${a.code}</strong></td><td>${a.client}</td><td>${a.equipment}</td><td>${a.date}</td><td>${a.time}</td><td>${a.type}</td><td>${a.tech||'Sin asignar'}</td><td>${statusBadge(a.status)}</td><td><div class="actions">${!a.tech?`<button class="btn btn-primary" onclick="openAssign('${a.code}')">Asignar</button>`:''}<button class="btn btn-ghost" onclick="openAppt('${a.code}')">Ver</button></div></td></tr>`).join(''):`<tr><td colspan="9"><div class="admin-empty">No hay citas con esos filtros.</div></td></tr>`;
  const c=$('#apptsCount'); if(c) c.textContent=`${list.length} cita(s)`;
}
function openAppt(code){ const a=appointments.find(x=>x.code===code); if(!a) return; dynamicModal(`Cita ${a.code}`,`<div class="admin-detail-grid"><div class="admin-card"><div class="muted">Cliente</div><strong>${a.client}</strong></div><div class="admin-card"><div class="muted">Equipo</div><strong>${a.equipment}</strong></div><div class="admin-card"><div class="muted">Fecha y hora</div><strong>${a.date} · ${a.time}</strong></div><div class="admin-card"><div class="muted">Tipo</div><strong>${a.type}</strong></div><div class="admin-card"><div class="muted">Técnico</div><strong>${a.tech||'Sin asignar'}</strong></div><div class="admin-card"><div class="muted">Estado</div>${statusBadge(a.status)}</div></div>`,`<button class="btn btn-ghost" onclick="closeTopModal()">Cerrar</button>${!a.tech?`<button class="btn btn-primary" onclick="closeTopModal();openAssign('${a.code}')">Asignar técnico</button>`:''}`); }
function openAssign(code){ const a=appointments.find(x=>x.code===code); if(!a) return; dynamicModal(`Asignar técnico · ${a.code}`,`<div class="field"><label>Técnico disponible</label><select id="techSelect" class="input"><option>Luis M.</option><option>Pedro Q.</option><option>Ana R.</option></select></div><p class="muted" style="font-size:.85rem">La cita pasará a estado CONFIRMADA.</p>`,`<button class="btn btn-ghost" onclick="closeTopModal()">Cancelar</button><button class="btn btn-primary" onclick="saveAssign('${code}')">Asignar</button>`); }
function saveAssign(code){ const a=appointments.find(x=>x.code===code); if(!a) return; a.tech=$('#techSelect').value; a.status='CONFIRMADA'; closeTopModal(); renderAppointments(); renderDashboard(); toast('Técnico asignado'); }

function renderRepairs(){
  const st=$('#repairStatus')?.value||'';
  let list=repairs.filter(r=>!st||r.status===st);
  const tb=$('#repairsTable'); if(tb) tb.innerHTML=list.length?list.map(r=>`<tr><td><strong>${r.code}</strong></td><td>${r.client}</td><td>${r.equipment}</td><td>${statusBadge(r.status)}</td><td>${r.tech}</td><td>${r.date}</td><td>${r.cost?money(r.cost):'Por definir'}</td><td><button class="btn btn-ghost" onclick="openRepair('${r.code}')">Ver</button></td></tr>`).join(''):`<tr><td colspan="8"><div class="admin-empty">No hay reparaciones con ese estado.</div></td></tr>`;
  const c=$('#repairsCount'); if(c) c.textContent=`${list.length} orden(es)`;
}
function openRepair(code){
  const r=repairs.find(x=>x.code===code); if(!r) return;
  const opts=Object.keys(statusMeta).filter(s=>['RECIBIDO','DIAGNOSTICO','ESPERANDO_APROBACION','APROBADO','EN_REPARACION','ESPERANDO_REPUESTO','REPARADO','LISTO_ENTREGA','ENTREGADO','NO_REPARABLE','CANCELADO'].includes(s)).map(s=>`<option value="${s}" ${s===r.status?'selected':''}>${statusBadge(s).replace(/<[^>]+>/g,'')}</option>`).join('');
  dynamicModal(`Orden de servicio ${r.code}`,`<div class="admin-detail-grid"><div class="admin-card"><div class="muted">Cliente</div><strong>${r.client}</strong></div><div class="admin-card"><div class="muted">Equipo</div><strong>${r.equipment}</strong></div><div class="admin-card"><div class="muted">Técnico</div><strong>${r.tech}</strong></div><div class="admin-card"><div class="muted">Costo estimado</div><strong>${r.cost?money(r.cost):'Por definir'}</strong></div><div class="admin-card full"><div class="muted">Diagnóstico</div><strong>${r.diagnosis}</strong></div></div><div class="field" style="margin-top:1rem"><label>Cambiar estado</label><select id="repairStatusSelect" class="input">${opts}</select></div><h3 style="margin-top:1rem">Historial</h3><ul class="admin-timeline"><li><strong>${statusBadge(r.status)}</strong><div class="muted">02/12/2026 · ${r.tech}</div></li><li><strong>DIAGNÓSTICO</strong><div class="muted">01/12/2026 · ${r.diagnosis}</div></li><li><strong>RECIBIDO</strong><div class="muted">${r.date} · Ingreso al taller</div></li></ul>`,`<button class="btn btn-ghost" onclick="closeTopModal()">Cerrar</button><button class="btn btn-primary" onclick="saveRepairStatus('${code}')">Guardar estado</button>`);
}
function saveRepairStatus(code){ const r=repairs.find(x=>x.code===code); if(!r) return; r.status=$('#repairStatusSelect').value; closeTopModal(); renderRepairs(); renderDashboard(); toast('Estado actualizado'); }

function renderUsers(){
  const tb=$('#usersTable'); if(tb) tb.innerHTML=users.map(u=>`<tr><td><strong>${u.name}</strong></td><td>${u.user}</td><td>${u.email}</td><td>${u.role}</td><td>${u.active?'<span class="admin-status st-green">Activo</span>':'<span class="admin-status st-red">Inactivo</span>'}</td><td>${u.last}</td><td><div class="actions"><button class="btn btn-ghost" onclick="openUserForm('${u.user}')">Editar</button><button class="btn btn-ghost" onclick="toggleUser('${u.user}')">${u.active?'Desactivar':'Activar'}</button></div></td></tr>`).join('');
}
function openUserForm(user){
  const u=user?users.find(x=>x.user===user):{name:'',user:'',email:'',role:'CLIENTE',active:true};
  dynamicModal(user?'Editar usuario':'Nuevo usuario',`<div class="admin-form-grid"><div class="field"><label>Nombres y apellidos</label><input id="uName" class="input" value="${u.name}"></div><div class="field"><label>Usuario</label><input id="uUser" class="input" value="${u.user}"></div><div class="field"><label>Correo</label><input id="uEmail" class="input" value="${u.email}"></div><div class="field"><label>Rol</label><select id="uRole" class="input"><option>ADMINISTRADOR</option><option>SUPERVISOR</option><option>TECNICO</option><option>RECEPCIONISTA</option><option>VENDEDOR</option><option>ALMACENERO</option><option>CLIENTE</option></select></div></div>`,`<button class="btn btn-ghost" onclick="closeTopModal()">Cancelar</button><button class="btn btn-primary" onclick="saveUser('${user||''}')">Guardar</button>`);
  const sel=$('#uRole'); if(sel) sel.value=u.role;
}
function saveUser(user){
  const data={name:$('#uName').value.trim(),user:$('#uUser').value.trim(),email:$('#uEmail').value.trim(),role:$('#uRole').value};
  if(!data.name||!data.user){toast('Completa nombre y usuario');return;}
  if(user){ const u=users.find(x=>x.user===user); Object.assign(u,data); } else { users.push({...data,active:true,last:'—'}); }
  closeTopModal(); renderUsers(); toast('Usuario guardado');
}
function toggleUser(user){ const u=users.find(x=>x.user===user); if(!u) return; u.active=!u.active; renderUsers(); toast(`Usuario ${u.active?'activado':'desactivado'}`); }

function renderComplaints(){
  const st=$('#complaintStatus')?.value||'';
  let list=complaints.filter(c=>!st||c.status===st);
  const tb=$('#complaintsTable'); if(tb) tb.innerHTML=list.length?list.map(c=>`<tr><td><strong>${c.code}</strong></td><td>${c.date}</td><td>${c.consumer}</td><td>${c.type}</td><td>${statusBadge(c.status)}</td><td><div class="actions"><button class="btn btn-ghost" onclick="openComplaint('${c.code}')">Ver</button>${c.status!=='RESPONDIDO'?`<button class="btn btn-primary" onclick="respondComplaint('${c.code}')">Responder</button>`:''}</div></td></tr>`).join(''):`<tr><td colspan="6"><div class="admin-empty">No hay reclamos con ese estado.</div></td></tr>`;
  const cn=$('#complaintsCount'); if(cn) cn.textContent=`${list.length} registro(s)`;
}
function openComplaint(code){ const c=complaints.find(x=>x.code===code); if(!c) return; dynamicModal(`Reclamo ${c.code}`,`<div class="admin-detail-grid"><div class="admin-card"><div class="muted">Consumidor</div><strong>${c.consumer}</strong></div><div class="admin-card"><div class="muted">Fecha</div><strong>${c.date}</strong></div><div class="admin-card"><div class="muted">Tipo</div><strong>${c.type}</strong></div><div class="admin-card"><div class="muted">Estado</div>${statusBadge(c.status)}</div><div class="admin-card full"><div class="muted">Detalle</div><strong>${c.detail}</strong></div></div>`,`<button class="btn btn-ghost" onclick="closeTopModal()">Cerrar</button>${c.status!=='RESPONDIDO'?`<button class="btn btn-primary" onclick="respondComplaint('${c.code}')">Marcar como respondido</button>`:''}`); }
function respondComplaint(code){ const c=complaints.find(x=>x.code===code); if(!c) return; c.status='RESPONDIDO'; closeTopModal(); renderComplaints(); toast('Reclamo respondido'); }

document.addEventListener('DOMContentLoaded',()=>{
  const toggle=$('#adminToggle'); if(toggle) toggle.onclick=()=>$('#sidebar')?.classList.toggle('open');
  ['orderSearch','orderStatus','orderDate'].forEach(id=>{const el=document.getElementById(id); if(el) el.addEventListener(el.tagName==='SELECT'?'change':'input',renderOrders);});
  ['productSearch','productCat','productStatus'].forEach(id=>{const el=document.getElementById(id); if(el) el.addEventListener(el.tagName==='SELECT'?'change':'input',renderProducts);});
  ['apptStatus','apptTech'].forEach(id=>{const el=document.getElementById(id); if(el) el.addEventListener('change',renderAppointments);});
  const rs=document.getElementById('repairStatus'); if(rs) rs.addEventListener('change',renderRepairs);
  const cs=document.getElementById('complaintStatus'); if(cs) cs.addEventListener('change',renderComplaints);
  showView('dashboard');
});
