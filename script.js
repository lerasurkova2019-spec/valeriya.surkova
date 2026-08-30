
const menu=document.querySelector('.menu');
const nav=document.querySelector('.nav-links');
menu?.addEventListener('click',()=>nav?.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}
  })
},{threshold:.12});
document.querySelectorAll('.reveal,.reveal-left,.stagger').forEach(el=>observer.observe(el));

const tabs=[...document.querySelectorAll('.system-tab')];
const panel=document.querySelector('.system-panel');
const systems={
 media:{num:'01 / MEDIA',title:'Собираю историю',text:'Из потока информации выделяю главное, нахожу структуру и превращаю факты в материал, который понятно читать и интересно смотреть.',flow:['информация','структура','интервью','текст','публикация']},
 digital:{num:'02 / DIGITAL',title:'Собираю продукт',text:'Начинаю не с интерфейса, а с вопроса: зачем продукт существует. Затем выстраиваю концепцию, пользовательскую логику, визуальный язык и реализацию.',flow:['идея','концепция','UX','визуал','frontend']},
 research:{num:'03 / RESEARCH',title:'Собираю знание',text:'Работаю со сложной информацией: формулирую вопрос, анализирую источники, ищу закономерности и упаковываю выводы в понятную структуру.',flow:['вопрос','источники','анализ','визуализация','вывод']},
 operations:{num:'04 / OPERATIONS',title:'Собираю процесс',text:'Опыт в образовании и ритейле научил меня держать одновременно людей, задачи, цифры и контрольные точки — и доводить процесс до результата.',flow:['люди','задачи','контроль','аналитика','результат']}
};
tabs.forEach(tab=>tab.addEventListener('click',()=>{
  tabs.forEach(t=>t.classList.remove('active'));tab.classList.add('active');
  const d=systems[tab.dataset.system]; if(!d||!panel)return;
  panel.animate([{opacity:.45,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:280});
  panel.innerHTML=`<span class="number">${d.num}</span><h3>${d.title}</h3><p>${d.text}</p><div class="flow">${d.flow.map(x=>`<span>${x}</span>`).join('')}</div>`;
}));

const modal=document.getElementById('imageModal'), modalImage=document.getElementById('modalImage');
document.querySelectorAll('[data-full]').forEach(el=>el.addEventListener('click',()=>{
  if(!modal||!modalImage)return; modalImage.src=el.dataset.full; modal.classList.add('open'); document.body.classList.add('modal-open');
}));
function closeModal(){modal?.classList.remove('open');document.body.classList.remove('modal-open');if(modalImage)modalImage.src=''}
document.querySelector('.modal-close')?.addEventListener('click',closeModal);
modal?.addEventListener('click',e=>{if(e.target===modal)closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

const glow=document.querySelector('.cursor-glow');
window.addEventListener('pointermove',e=>{if(glow){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'}});
