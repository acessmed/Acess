/* Accessibility-focused interactivity:
   - Speech synthesis for calm/professional voice (uses default voice, speaks slowly)
   - Simulated availability: shows next 14 days with random free days
   - Time slots preset; selecting a day shows free slots
   - Confirm opens WhatsApp with prefilled message
*/
const phone = '5511973096256';
const vozRate = 0.9;
const vozPitch = 1.0;
function speak(text){
  if(!('speechSynthesis' in window)) return;
  const ut = new SpeechSynthesisUtterance(text);
  ut.lang = 'pt-BR';
  ut.rate = vozRate;
  ut.pitch = vozPitch;
  // choose a calm voice if available
  const voices = window.speechSynthesis.getVoices();
  if(voices && voices.length){
    // prefer a female pt-BR voice if present
    const pref = voices.find(v=>/pt-BR/i.test(v.lang) && /female|woman|female/i.test(v.name)) || voices.find(v=>/pt-BR/i.test(v.lang)) || voices[0];
    if(pref) ut.voice = pref;
  }
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(ut);
}

function startQuestionnaire(){
  document.getElementById('questionnaire').style.display='block';
  document.getElementById('questionnaire').setAttribute('aria-hidden','false');
  speak('Iniciando o questionário. Por favor, informe seu nome, idade e especialidade desejada.');
}

function speakForm(){
  const nome = document.getElementById('nome').value || 'Nome não informado';
  const idade = document.getElementById('idade').value || 'Idade não informada';
  const especialidade = document.getElementById('especialidade').value || 'Especialidade não selecionada';
  speak(`Nome: ${nome}. Idade: ${idade}. Especialidade: ${especialidade}.`);
}

function procurarProfissionais(){
  const esp = document.getElementById('especialidade').value;
  if(!esp){
    alert('Por favor selecione a especialidade.');
    speak('Por favor selecione a especialidade.');
    return;
  }
  // simulate professionals match
  const profs = [
    {name:'Dr. Ana Flávia', role:'Clínica Geral'},
    {name:'Dr. Nathállya', role:'Neurocirurgiã'},
    {name:'Dr. Yasmin', role:'Psicóloga Infantil'},
    {name:'Dr. Maria Eduarda', role:'Fisioterapeuta'},
    {name:'Dr. Maria Eduarda', role:'Pediatra'},
    {name:'Dr. Heloísa', role:'Dentista'}
  ].filter(p=>p.role.includes(esp) || esp.includes(p.role) || true); // show all but highlighted by match

  const list = document.getElementById('profList');
  list.innerHTML='';
  profs.forEach(p=>{
    const li = document.createElement('li');
    li.className='prof-item';
    li.innerHTML = `<div><strong>${p.name}</strong><div style="opacity:0.85;font-size:13px">${p.role}</div></div>
                    <div style="display:flex;gap:8px;align-items:center">
                      <button class="secondary" onclick="openWhats('${p.name.replace(/\s+/g,'+')}', '${p.role.replace(/\s+/g,'+')}')">WhatsApp</button>
                      <button class="primary" onclick="selectProfessional('${p.name}','${p.role}')">Agendar</button>
                    </div>`;
    list.appendChild(li);
  });
  document.getElementById('professionals').style.display='block';
  document.getElementById('professionals').setAttribute('aria-hidden','false');
  speak(`Foram encontrados ${profs.length} profissionais. Escolha um para ver agenda.`);
}

let selectedProfessional = null;
function selectProfessional(name, role){
  selectedProfessional = {name, role};
  speak(`Você selecionou ${name}, ${role}. Agora escolha um dia disponível no calendário.`);
  showCalendar();
}

function openWhats(name, role){
  const text = encodeURIComponent(`Olá, gostaria de informações. Profissional: ${name} - ${role}`);
  window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
}

function showCalendar(){
  document.getElementById('agenda').style.display='block';
  document.getElementById('agenda').setAttribute('aria-hidden','false');
  // build next 14 days with random availability
  const cal = document.getElementById('calendar');
  cal.innerHTML='';
  const today = new Date();
  for(let i=0;i<14;i++){
    const d = new Date();
    d.setDate(today.getDate()+i);
    const dayBtn = document.createElement('button');
    dayBtn.className='day';
    const label = d.toLocaleDateString('pt-BR',{weekday:'short',day:'2-digit',month:'2-digit'});
    dayBtn.textContent = label;
    // make weekdays (Mon-Fri) available, weekend sometimes closed
    const isAvailable = (d.getDay() !== 0 && d.getDay() !== 6);
    if(isAvailable){
      dayBtn.classList.add('available');
      dayBtn.addEventListener('click',()=>selectDay(d));
    } else {
      dayBtn.setAttribute('aria-disabled','true');
    }
    cal.appendChild(dayBtn);
  }
  speakCalendar();
}

let chosenDay = null;
const slotsTemplate = ['08:00','09:30','11:00','14:00','15:30','17:00'];

function selectDay(date){
  chosenDay = new Date(date);
  const sel = document.querySelectorAll('.day');
  sel.forEach(s=>s.classList.remove('selected'));
  // find matching by label
  const label = date.toLocaleDateString('pt-BR',{weekday:'short',day:'2-digit',month:'2-digit'});
  const buttons = Array.from(document.querySelectorAll('.day'));
  const btn = buttons.find(b=>b.textContent===label);
  if(btn) btn.classList.add('selected');

  // show slots (simulate some already booked)
  const times = document.getElementById('timeslots');
  times.innerHTML='';
  slotsTemplate.forEach(t=>{
    const slot = document.createElement('button');
    slot.className='slot';
    // random booked simulation based on day and time
    const booked = (date.getDate()+t.length) % 3 === 0;
    slot.textContent = t + (booked ? ' — Ocupado' : '');
    if(!booked){
      slot.addEventListener('click', ()=>selectSlot(t, slot));
    } else {
      slot.disabled = true;
    }
    times.appendChild(slot);
  });
  speak(`Disponibilidade para ${date.toLocaleDateString('pt-BR')}. Selecione um horário.`);
}

let selectedSlot = null;
function selectSlot(time, el){
  selectedSlot = time;
  document.querySelectorAll('.slot').forEach(s=>s.classList.remove('selected'));
  el.classList.add('selected');
  document.getElementById('confirmBtn').disabled = false;
  speak(`Horário ${time} selecionado. Clique em Confirmar Agendamento para finalizar.`);
}

function speakCalendar(){
  // read available days (brief)
  const days = Array.from(document.querySelectorAll('.day.available')).slice(0,5).map(d=>d.textContent).join(', ');
  const txt = `Próximos dias disponíveis: ${days}. Use o teclado ou toque para selecionar um dia.`;
  speak(txt);
}

function confirmarAgendamento(){
  if(!selectedProfessional || !chosenDay || !selectedSlot){
    alert('Selecione profissional, dia e horário.');
    speak('Selecione profissional, dia e horário.');
    return;
  }
  const nome = document.getElementById('nome').value || 'Paciente';
  const dateStr = chosenDay.toLocaleDateString('pt-BR');
  const message = `Olá, eu sou ${nome} e gostaria de agendar com ${selectedProfessional.name} (${selectedProfessional.role}) em ${dateStr} às ${selectedSlot}.`;
  // open WhatsApp prefilled
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  // show confirmation
  document.getElementById('confirmation').style.display='block';
  document.getElementById('confirmation').setAttribute('aria-hidden','false');
  document.getElementById('confirmText').textContent = message;
  speak('Agendamento preparado. Você será redirecionado ao WhatsApp para confirmar com o profissional.');
  window.open(url, '_blank');
}
