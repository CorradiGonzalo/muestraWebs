function goTo(pageId){
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  document.querySelector('.nav-btn[data-page="'+pageId+'"]').classList.add('active');
  window.scrollTo({top:0, behavior:'smooth'});
  document.getElementById('nav-list').classList.remove('open');
}
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => goTo(btn.dataset.page));
});
document.getElementById('menu-toggle').addEventListener('click', () => {
  document.getElementById('nav-list').classList.toggle('open');
});
