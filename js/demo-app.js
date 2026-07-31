function login(){
  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('app-shell').classList.add('active');
}
function logout(){
  document.getElementById('app-shell').classList.remove('active');
  document.getElementById('login-screen').style.display = 'flex';
}
const titles = { dashboard:'Dashboard', turnos:'Turnos', clientes:'Clientes', calendario:'Calendario' };
document.querySelectorAll('.nav-item[data-view]').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    item.classList.add('active');
    document.getElementById('view-' + item.dataset.view).classList.add('active');
    document.getElementById('view-title').textContent = titles[item.dataset.view];
  });
});
