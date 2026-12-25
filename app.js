// HAQUE ROUTER OS: safe cloud dashboard shell.
// No router credentials are collected and no router commands are sent.
document.querySelectorAll('nav a').forEach(link=>link.addEventListener('click',()=>{
  document.querySelectorAll('nav a').forEach(item=>item.classList.remove('active'));
  link.classList.add('active');
}));