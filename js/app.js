/* SLIDER */
function initSlider(sliderId){
  const slider = document.getElementById(sliderId);
  if(!slider) return;
  const slidesEl = slider.querySelector('.slides');
  const total = slidesEl.children.length;
  let idx = 0;
  const next = () => {
    idx = (idx + 1) % total;
    slidesEl.style.transform = `translateX(-${idx * 100}%)`;
  };
  // auto-advance
  setInterval(next, 5000);
  // control
  const prevBtn = slider.querySelector('.prev');
  const nextBtn = slider.querySelector('.next');
  if(prevBtn) prevBtn.addEventListener('click', ()=>{ idx = (idx - 1 + total) % total; slidesEl.style.transform = `translateX(-${idx * 100}%)`;});
  if(nextBtn) nextBtn.addEventListener('click', ()=>{ idx = (idx + 1) % total; slidesEl.style.transform = `translateX(-${idx * 100}%)`;});
}

/* SERVICIOS */
const sampleServices = [
  { id:'S001', nombre:'Desarrollo de Páginas Web', precio:2500000, stock:5, img:'assets/img/web-corporativa.jpg', descripcion:'Sitios web profesionales adaptados a la identidad de tu empresa.'},
  { id:'S002', nombre:'Tienda Virtual (E-commerce)', precio:3800000, stock:3, img:'assets/img/ecommerce.jpg', descripcion:'Plataforma de ventas online con pasarela de pagos.'},
  { id:'S003', nombre:'Migración a la Nube', precio:4200000, stock:4, img:'assets/img/cloud.jpg', descripcion:'Traslado de servidores y bases de datos a la nube.'},
  { id:'S004', nombre:'Administración de Servidores', precio:1500000, stock:12, img:'assets/img/servers.jpg', descripcion:'Gestión y monitoreo de servidores físicos o virtuales.'},
  { id:'S005', nombre:'Ciberseguridad y Auditoría IT', precio:3000000, stock:7, img:'assets/img/ciberseguridad.jpg', descripcion:'Evaluación de seguridad y pruebas de penetración.'},
  { id:'S006', nombre:'Soporte Técnico Empresarial', precio:1200000, stock:15, img:'assets/img/soporte.jpg', descripcion:'Asistencia remota y presencial para resolución de problemas.'},
  { id:'S007', nombre:'Automatización de Procesos (RPA)', precio:5500000, stock:2, img:'assets/img/rpa.jpg', descripcion:'Implementación de bots para reducir tareas repetitivas.'},
  { id:'S008', nombre:'Consultoría en Transformación Digital', precio:2800000, stock:6, img:'assets/img/consultoria.jpg', descripcion:'Asesoría estratégica para modernizar procesos con tecnología.'},
  { id:'S009', nombre:'Desarrollo de Aplicaciones Móviles', precio:6000000, stock:3, img:'assets/img/apps.jpg', descripcion:'Creación de apps Android e iOS personalizadas.'},
  { id:'S010', nombre:'Implementación de CRM', precio:3500000, stock:5, img:'assets/img/crm.jpg', descripcion:'Sistema CRM para gestionar clientes y ventas.'}
];

/* USUARIOS */
const sampleUsers = [
  { id:'U001', nombre:'Carlos Perez', email:'carlos@mail.com', telefono:'3101234567', direccion:'Bogotá' },
  { id:'U002', nombre:'Luisa Gómez', email:'luisa@mail.com', telefono:'3129876543', direccion:'Ibagué' }
];

/* SIEMPRE SOBRESCRIBIR DATOS */
async function ensureData(){
  // Si ya existen datos, no se hace nada
  if(localStorage.getItem('services') && localStorage.getItem('users')) return;

  try {
    const services = await fetch('services.json').then(res => res.json());
    const users = await fetch('users.json').then(res => res.json());
    localStorage.setItem('services', JSON.stringify(services));
    localStorage.setItem('users', JSON.stringify(users));
  } catch (error) {
    console.error("Error al cargar archivos JSON:", error);
  }
}

ensureData();

/* CRUD */
function getServices(){ return JSON.parse(localStorage.getItem('services') || '[]'); }
function saveServices(arr){ localStorage.setItem('services', JSON.stringify(arr)); }
function getUsers(){ return JSON.parse(localStorage.getItem('users') || '[]'); }
function saveUsers(arr){ localStorage.setItem('users', JSON.stringify(arr)); }

/* Home: servicios cards */
function renderHomeServices(containerId){
  const container = document.getElementById(containerId);
  if(!container) return;
  const services = getServices();
  container.innerHTML = '';
  services.forEach(s=>{
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${s.img}" alt="${s.nombre}">
      <div class="card-body">
        <div class="card-title">${s.nombre}</div>
        <div class="card-price">$ ${s.precio.toLocaleString()}</div>
        <div style="margin-top:8px;">
          <a href="servicio.html?id=${s.id}" class="btn">Ver detalle</a>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

/* Detalle: mostrar servicio por id */
function renderServiceDetail(targetId){
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || targetId;
  if(!id) return;
  const services = getServices();
  const s = services.find(x=>x.id===id);
  if(!s) return;
  const el = document.getElementById('service-detail');
  if(!el) return;
  el.innerHTML = `
    <h1>${s.nombre}</h1>
    <p class="card-price">$ ${s.precio.toLocaleString()}</p>
    <p>Stock: ${s.stock}</p>
    <p style="margin-top:12px;">${s.descripcion}</p>
    <button class="btn" onclick="alert('Simulación: agregar al carrito (no implementado)')">Comprar</button>
  `;
  const gallery = document.getElementById('service-gallery');
  if(gallery){
    gallery.innerHTML = `<img src="${s.img}" alt="${s.nombre}">`;
  }
}

/* LOGIN  */
function handleLogin(formId){
  const form = document.getElementById(formId);
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const u = form.querySelector('input[name="username"]').value;
    const p = form.querySelector('input[name="password"]').value;
    if(u === 'admin' && p === 'admin123'){
      localStorage.setItem('isAdmin','1');
      window.location.href = 'panel-servicios.html';
    } else {
      alert('Credenciales inválidas. Usuario demo: admin / admin123');
    }
  });
}

/* PANEL SERVICIOS */
function renderServicesTable(tableId){
  const tbody = document.querySelector(`#${tableId} tbody`);
  if(!tbody) return;
  const services = getServices();
  tbody.innerHTML = '';
  services.forEach((s, i)=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${s.id}</td>
      <td><img src="${s.img}" alt="" style="width:64px; height:48px; object-fit:cover; border-radius:6px;"></td>
      <td>${s.nombre}</td>
      <td>${s.stock}</td>
      <td>$ ${s.precio.toLocaleString()}</td>
      <td class="actions">
        <button class="btn secondary" onclick="editService('${s.id}')">Editar</button>
        <button class="btn" onclick="deleteService('${s.id}')">Eliminar</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function setupAddService(formId, tableId){
  const form = document.getElementById(formId);
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const id = form.querySelector('[name="id"]').value || `S${Date.now()}`;
    const nombre = form.querySelector('[name="nombre"]').value;
    const precio = Number(form.querySelector('[name="precio"]').value)||0;
    const stock = Number(form.querySelector('[name="stock"]').value)||0;
    const img = form.querySelector('[name="img"]').value || 'assets/img/placeholder.jpg';
    const descripcion = form.querySelector('[name="descripcion"]').value || '';
    const services = getServices();
    const existing = services.find(s=>s.id===id);
    if(existing){
      existing.nombre = nombre; existing.precio = precio; existing.stock = stock; existing.img = img; existing.descripcion = descripcion;
    } else {
      services.push({ id, nombre, precio, stock, img, descripcion });
    }
    saveServices(services);
    renderServicesTable(tableId);
    form.reset();
  });
}

function editService(id){
  const services = getServices();
  const s = services.find(x=>x.id===id);
  if(!s) return alert('Servicio no encontrado');
  const form = document.getElementById('service-form');
  if(!form) return;
  form.querySelector('[name="id"]').value = s.id;
  form.querySelector('[name="nombre"]').value = s.nombre;
  form.querySelector('[name="precio"]').value = s.precio;
  form.querySelector('[name="stock"]').value = s.stock;
  form.querySelector('[name="img"]').value = s.img;
  form.querySelector('[name="descripcion"]').value = s.descripcion;
  window.scrollTo({top:0, behavior:'smooth'});
}

function deleteService(id){
  if(!confirm('¿Eliminar servicio?')) return;
  let services = getServices();
  services = services.filter(s=>s.id !== id);
  saveServices(services);
  renderServicesTable('services-table');
}

/* PANEL USUARIOS */
function renderUsersTable(tableId){
  const tbody = document.querySelector(`#${tableId} tbody`);
  if(!tbody) return;
  const users = getUsers();
  tbody.innerHTML = '';
  users.forEach(u=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${u.id}</td>
      <td>${u.nombre}</td>
      <td>${u.email}</td>
      <td>${u.telefono}</td>
      <td>${u.direccion}</td>
      <td class="actions">
        <button class="btn secondary" onclick="editUser('${u.id}')">Editar</button>
        <button class="btn" onclick="deleteUser('${u.id}')">Eliminar</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function setupAddUser(formId, tableId){
  const form = document.getElementById(formId);
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const id = form.querySelector('[name="id"]').value || `U${Date.now()}`;
    const nombre = form.querySelector('[name="nombre"]').value;
    const email = form.querySelector('[name="email"]').value;
    const telefono = form.querySelector('[name="telefono"]').value;
    const direccion = form.querySelector('[name="direccion"]').value;
    const users = getUsers();
    const existing = users.find(x=>x.id===id);
    if(existing){
      existing.nombre = nombre; existing.email = email; existing.telefono = telefono; existing.direccion = direccion;
    } else {
      users.push({ id, nombre, email, telefono, direccion });
    }
    saveUsers(users);
    renderUsersTable(tableId);
    form.reset();
  });
}

function editUser(id){
  const users = getUsers();
  const u = users.find(x=>x.id===id);
  if(!u) return alert('Usuario no encontrado');
  const form = document.getElementById('user-form');
  if(!form) return;
  form.querySelector('[name="id"]').value = u.id;
  form.querySelector('[name="nombre"]').value = u.nombre;
  form.querySelector('[name="email"]').value = u.email;
  form.querySelector('[name="telefono"]').value = u.telefono;
  form.querySelector('[name="direccion"]').value = u.direccion;
  window.scrollTo({top:0, behavior:'smooth'});
}

function deleteUser(id){
  if(!confirm('¿Eliminar usuario?')) return;
  let users = getUsers();
  users = users.filter(u=>u.id !== id);
  saveUsers(users);
  renderUsersTable('users-table');
}

function exportData(type){
  const data = localStorage.getItem(type);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${type}.json`;
  a.click();
  URL.revokeObjectURL(url);
}


/* Exportar para uso en HTML */
window.initSlider = initSlider;
window.renderHomeServices = renderHomeServices;
window.renderServiceDetail = renderServiceDetail;
window.handleLogin = handleLogin;
window.renderServicesTable = renderServicesTable;
window.setupAddService = setupAddService;
window.editService = editService;
window.deleteService = deleteService;
window.renderUsersTable = renderUsersTable;
window.setupAddUser = setupAddUser;
window.editUser = editUser;
window.deleteUser = deleteUser;