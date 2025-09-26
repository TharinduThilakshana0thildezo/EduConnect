if (!Auth.isLoggedIn()) window.location.href = 'login.html';

const threadsEl = document.getElementById('chatThreads');
const messagesEl = document.getElementById('messages');
const chatForm = document.getElementById('chatForm');
const chatText = document.getElementById('chatText');

const threads = [ { id:1, name:'Class 8A - Announcements' }, { id:2, name:'Science Teacher' }, { id:3, name:'PTA Group' } ];
let activeThread = 1;
const threadMessages = { 1:[{from:'teacher',text:'Welcome to term 2!'}], 2:[{from:'teacher',text:'Lab assignment due Friday.'}], 3:[{from:'parent',text:'Meeting at 6pm today.'}] };

function renderThreads(){
  threadsEl.innerHTML = threads.map(t=>`<button data-id="${t.id}" class="btn ghost" style="width:100%;text-align:left;${t.id===activeThread?'background:white':''}">${t.name}</button>`).join('');
  threadsEl.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{ activeThread=Number(b.dataset.id); renderMessages(); renderThreads(); }));
}
function renderMessages(){
  const list = threadMessages[activeThread] || [];
  messagesEl.innerHTML = list.map(m=>`<div class="msg ${m.from==='parent'?'me':''}">${m.text}</div>`).join('');
  messagesEl.scrollTop = messagesEl.scrollHeight;
}
renderThreads();
renderMessages();

chatForm.addEventListener('submit', e=>{
  e.preventDefault(); const text = chatText.value.trim(); if(!text) return;
  (threadMessages[activeThread] = threadMessages[activeThread] || []).push({from:'parent', text});
  chatText.value=''; renderMessages();
});


