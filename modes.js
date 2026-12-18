function refreshConnection(){
 const online=navigator.onLine;
 const status=document.getElementById('connection');
 if(status) status.textContent=online?'ONLINE':'OFFLINE';
 document.querySelectorAll('.online-mode').forEach(link=>{
 link.setAttribute('aria-disabled',String(!online));
 link.classList.toggle('mode-disabled',!online);
 });
 const message=document.getElementById('online-message');
 if(message) message.textContent=online?'Multiplayer em preparação. É necessário configurar o Firebase e implementar a sincronização.':'Sem internet. Conecte-se para acessar o modo online.';
}
document.querySelectorAll('.online-mode').forEach(link=>link.addEventListener('click',e=>{if(!navigator.onLine)e.preventDefault();}));
window.addEventListener('online',refreshConnection);window.addEventListener('offline',refreshConnection);refreshConnection();
if('serviceWorker' in navigator) navigator.serviceWorker.register('./service-worker.js').catch(console.error);
