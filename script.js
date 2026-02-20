/* Navigation and localStorage helpers */
function saveAnswer(key, value, next){
  try{ localStorage.setItem(key, value); }catch(e){console.warn(e);}
  if(next) window.location.href = next;
}
function clearAll(){ ['profile','direction','subdirection','size','score'].forEach(k=>localStorage.removeItem(k)); window.location.href='index.html'; }

const directionsMap = {
  'math_info':[{code:'ai',label:'Искусственный интеллект'},{code:'applied',label:'Прикладная математика и информатика'},{code:'web',label:'Web-разработка'},{code:'soft',label:'Программная инженерия'},{code:'mathcs',label:'Математика и компьютерные науки'}],
  'math_phys':[{code:'energy',label:'Энергетика'},{code:'mech',label:'Машиностроение'},{code:'automation',label:'Автоматизация и управление'},{code:'electronics',label:'Электроника и приборостроение'}],
  'math_soc':[{code:'economics',label:'Экономика'},{code:'management',label:'Менеджмент'},{code:'law',label:'Юриспруденция'},{code:'sociology',label:'Социология'}],
  'math_bio':[{code:'biology',label:'Биология'},{code:'medicine',label:'Медицина'},{code:'biotech',label:'Биотехнологии'},{code:'pharmacy',label:'Фармация'}]
};

const subMap = {
  'ai':{prompt:'Что в ИИ ближе?', opts:[['ml','Машинное обучение'],['cv','Компьютерное зрение'],['nlp','Обработка языка'],['robot','Робототехника'],['research','Исследования'] ]},
  'applied':{prompt:'Что в прикладной матем. и инфе?', opts:[['num','Численные методы'],['alg','Алгоритмы'],['opt','Оптимизация'],['data','Аналитика'],['model','Моделирование']]},
  'web':{prompt:'Что в веб-разработке?', opts:[['frontend','Frontend'],['backend','Backend'],['full','Full-stack'],['devops','DevOps'],['mobile','Мобильные приложения'] ]},
  'soft':{prompt:'Что в программной инженерии?', opts:[['arch','Архитектура ПО'],['qa','Тестирование'],['embedded','Встраиваемые системы'],['game','Разработка игр'],['sre','SRE']]},
  'mathcs':{prompt:'Что в математике и КН?', opts:[['theory','Теория вычислений'],['alg2','Алгоритмы'],['num2','Численные методы'],['data2','Data Science'],['compmath','Компьютерная математика']]},
  'energy':{prompt:'Профили энергетики', opts:[['power','Электроэнергетика'],['renew','Возобновляемая энергия'],['heat','Теплотехника'],['power_e','Силовая электроника'],['eff','Энергоэффективность'] ]},
  'mech':{prompt:'Профили машиностроения', opts:[['design','Проектирование'],['production','Технологии производства'],['mechatronics','Мехатроника'],['materials','Материаловедение'],['robotics','Робототехника']]},
  'automation':{prompt:'Области автоматизации', opts:[['control','Системы управления'],['plc','ПЛК'],['iiot','IIoT'],['robot_auto','Промроботы'],['scada','SCADA']]},
  'electronics':{prompt:'Области электроники', opts:[['analog','Аналоговая'],['digital','Цифровая'],['micro','Микросхемы'],['opto','Оптоэлектроника'],['embedded_e','Встраиваемые']]},
  'economics':{prompt:'Что в экономике', opts:[['finance','Финансы'],['macro','Макро/микро'],['analytics','Аналитика'],['international','Мировая экономика'],['public','Госфинансы']]},
  'management':{prompt:'Что в менеджменте', opts:[['org','Управление организаций'],['hr','HR'],['marketing','Маркетинг'],['logistics','Логистика'],['entrepreneur','Предпринимательство']]},
  'law':{prompt:'Область права', opts:[['civil','Гражданское право'],['criminal','Уголовное право'],['international_l','Международное право'],['labor','Трудовое право'],['const','Конституционное']]},
  'sociology':{prompt:'Что в социологии', opts:[['research','Исследования'],['social_work','Социальная работа'],['stat','Статистика'],['culture','Культурология']]},
  'biology':{prompt:'Какая область биологии?', opts:[['molecular','Молекулярная'],['genetics','Генетика'],['eco','Экология'],['physio','Физиология'],['bioinfo','Биоинформатика']]},
  'medicine':{prompt:'Медицинские направления', opts:[['clinical','Клиническая'],['pediatrics','Педиатрия'],['surgery','Хирургия'],['diagnostic','Лабораторная диагностика'],['public_health','Общественное здоровье']]},
  'biotech':{prompt:'Профили биотехнологии', opts:[['industrial','Промышленные'],['gen_eng','Генная инженерия'],['agro','Агробиотехнологии'],['process','Биопроцессы'],['biomed','Биомедицина']]},
  'pharmacy':{prompt:'Направления в фармации', opts:[['tech','Технология лекарств'],['clinical_pharm','Клиническая фармация'],['rnd','R&D'],['quality','Контроль качества'],['regulatory','Регулирование']]}
};


const UNIVERSITIES = [
  // Искусственный интеллект 
  {name:'ТГУ', city:'Томск', program:'Искусственный интеллект', dir:'ai', budget:231, paid:115, price:'230 000 руб./год', dorm:'Есть', site:'https://tsu.ru', size:'big'},
  {name:'ТПУ', city:'Томск', program:'Машинное обучение', dir:'ai', budget:230, paid:110, price:'223 200 руб./год', dorm:'Есть', site:'https://tpu.ru', size:'big'},
  {name:'КУзГТу', city:'Кемерово', program:'Искусственный интеллект', dir:'ai', budget:175, paid:124, price:'от 180 000 руб./год', dorm:'Есть', site:'https://kuzstu.ru', size:'big'},
  
  // Прикладная информатика 
  {name:'КемГУ', city:'Кемерово', program:'Прикладная информатика', dir:'applied', budget:175, paid:118, price:'от 175 000 руб./год', dorm:'Есть', site:'https://kemsu.ru', size:'big'},
  {name:'СибГИУ', city:'Новокузнецк', program:'Информационные системы', dir:'applied', budget:181, paid:158, price:' от 148 000 руб./год', dorm:'Есть', site:'https://sibsiu.ru', size:'medium'},
  {name:'ТУСУР', city:'Томск', program:'Прикладная информатика', dir:'applied', budget:189, paid:151, price:'от 100 000 руб./год', dorm:'Есть', site:'https://tusur.ru', size:'big'},
  
  // Web-разработка 
  {name:'ТУСУР', city:'Томск', program:'Web-разработка', dir:'web', budget:74, paid:51, price:'60 000 руб./год', dorm:'Есть', site:'https://tusur.ru', size:'big'},
  {name:'КузГТУ', city:'Кемерово', program:'Информационные системы и технологии', dir:'web', budget:180, paid:138, price:'170 000 руб./год', dorm:'Есть', site:'https://kuzstu.ru', size:'big'},
  {name:'СибГИУ', city:'Новокузнецк', program:'Искусственный интеллект и машинное обучение', dir:'web', budget:174, paid:135, price:'180 000 руб./год', dorm:'Есть', site:'https://sibsiu.ru', size:'medium'},
  
  // Программная инженерия 
  {name:'КузГТУ', city:'Кемерово', program:'Программная инженерия', dir:'soft', budget:200, paid:135, price:'170 000 руб./год', dorm:'Есть', site:'https://kuzstu.ru', size:'big'},
  {name:'ТПУ', city:'Томск', program:'Программная инженерия', dir:'soft', budget:240, paid:170, price:'210 000 руб./год', dorm:'Есть', site:'https://tpu.ru', size:'big'},
  {name:'КемГУ', city:'Кемерово', program:'Программная инженерия', dir:'soft', budget:180, paid:150, price:'170 000 руб./год', dorm:'Есть', site:'https://kemsu.ru', size:'big'},
  
  // Математика и компьютерные науки 
  {name:'ТГУ', city:'Томск', program:'Математика и компьютерные науки', dir:'mathcs', budget:175, paid:129, price:'177 000 руб./год', dorm:'Есть', site:'https://tsu.ru', size:'big'},
  {name:'КемГУ', city:'Кемерово', program:'Компьютерные науки', dir:'mathcs', budget:187, paid:140, price:'163 000 руб./год', dorm:'Есть', site:'https://kemsu.ru', size:'big'},
  {name:'ТПУ', city:'Томск', program:'Прикладная математика', dir:'mathcs', budget:218, paid:150, price:'183 000 руб./год', dorm:'Есть', site:'https://tpu.ru', size:'big'},
  
  // Энергетика 
  {name:'КузГТУ', city:'Кемерово', program:'Энергетика', dir:'energy', budget:160, paid:120, price:'170 000 руб./год', dorm:'Есть', site:'https://kuzstu.ru', size:'big'},
  {name:'ТПУ', city:'Томск', program:'Энергетика', dir:'energy', budget:175, paid:140, price:'215 000 руб./год', dorm:'Есть', site:'https://tpu.ru', size:'big'},
  {name:'СибГИУ', city:'Новокузнецк', program:'Теплоэнергетика', dir:'energy', budget:165, paid:13, price:'155 000 руб./год', dorm:'Есть', site:'https://sibsiu.ru', size:'medium'},
  
  // Машиностроение 
  {name:'СибГИУ', city:'Новокузнецк', program:'Машиностроение', dir:'mech', budget:205, paid:150, price:'154 000 руб./год', dorm:'Есть', site:'https://sibsiu.ru', size:'medium'},
  {name:'ТПУ', city:'Томск', program:'Машиностроение', dir:'mech', budget:209, paid:142, price:'196 000 руб./год', dorm:'Есть', site:'https://tpu.ru', size:'big'},
  {name:'КузГТУ', city:'Кемерово', program:'Машиностроение', dir:'mech', budget:160, paid:130, price:'170 000 руб./год', dorm:'Есть', site:'https://kuzstu.ru', size:'big'},
  
  // Автоматизация 
  {name:'ТПУ', city:'Томск', program:'Автоматизация', dir:'automation', budget:207, paid:160, price:'208 000 руб./год', dorm:'Есть', site:'https://tpu.ru', size:'big'},
  {name:'КузГТУ', city:'Кемерово', program:'Автоматизация', dir:'automation', budget:176, paid:140, price:'120 000 руб./год', dorm:'Есть', site:'https://kuzstu.ru', size:'big'},
  {name:'СибГИУ', city:'Новокузнецк', program:'Автоматизация', dir:'automation', budget:165, paid:135, price:'115 000 руб./год', dorm:'Есть', site:'https://sibsiu.ru', size:'medium'},
  
  // Электроника 
  {name:'ТУСУР', city:'Томск', program:'Электроника', dir:'electronics', budget:202, paid:167, price:'198 500 руб./год', dorm:'Есть', site:'https://tusur.ru', size:'big'},
  {name:'ТПУ', city:'Томск', program:'Электроника', dir:'electronics', budget:210, paid:170, price:'215 600 руб./год', dorm:'Есть', site:'https://tpu.ru', size:'big'},
  {name:'КузГТУ', city:'Кемерово', program:'Электроника', dir:'electronics', budget:160, paid:110, price:'169 000 руб./год', dorm:'Есть', site:'https://kuzstu.ru', size:'big'},
  
  // Экономика
  {name:'КемГУ', city:'Кемерово', program:'Экономика', dir:'economics', budget:226, paid:118, price:'161 000 руб./год', dorm:'Есть', site:'https://kemsu.ru', size:'big'},
  {name:'ТГУ', city:'Томск', program:'Экономика', dir:'economics', budget:245, paid:165, price:'178 000 руб./год', dorm:'Есть', site:'https://tsu.ru', size:'big'},
  {name:'ТПУ', city:'Томск', program:'Экономика', dir:'economics', budget:242, paid:135, price:'181 500 руб./год', dorm:'Нет', site:'https://kemerovo.ranepa.ru', size:'medium'},
  
  // Менеджмент 
  {name:'ТГУ', city:'Томск', program:'Менеджмент', dir:'management', budget:244, paid:162, price:' от 177 000 руб./год', dorm:'Есть', site:'https://tsu.ru', size:'big'},
  {name:'КемГУ', city:'Кемерово', program:'Менеджмент', dir:'management', budget:215, paid:114, price:'161 000 руб./год', dorm:'Есть', site:'https://kemsu.ru', size:'big'},
  {name:'ТПУ', city:'Томск', program:'Менеджмент', dir:'management', budget:236, paid:155, price:'182 000 руб./год', dorm:'Нет', site:'https://kemerovo.ranepa.ru', size:'medium'},
  
  // Юриспруденция 
  {name:'КемГУ', city:'Кемерово', program:'Юриспруденция', dir:'law', budget:241, paid:165, price:'145 000 руб./год', dorm:'Есть', site:'https://kemsu.ru', size:'big'},

  // Социология 
  {name:'ТГУ', city:'Томск', program:'Социология', dir:'sociology', budget:233, paid:148, price:'128 000 руб./год', dorm:'Есть', site:'https://tsu.ru', size:'big'},
  {name:'КемГУ', city:'Кемерово', program:'Социология', dir:'sociology', budget:170, paid:140, price:'120 000 руб./год', dorm:'Есть', site:'https://kemsu.ru', size:'big'},
  
  // Биология 
  {name:'ТГУ', city:'Томск', program:'Биология', dir:'biology', budget:185, paid:155, price:'135 000 руб./год', dorm:'Есть', site:'https://tsu.ru', size:'big'},
  {name:'КемГУ', city:'Кемерово', program:'Биология', dir:'biology', budget:175, paid:145, price:'125 000 руб./год', dorm:'Есть', site:'https://kemsu.ru', size:'big'},
  {name:'ТГПУ', city:'Томск', program:'Биология', dir:'biology', budget:170, paid:140, price:'120 000 руб./год', dorm:'Есть', site:'https://tspu.edu.ru', size:'medium'},
  
  // Медицина 
  {name:'КемГМУ', city:'Кемерово', program:'Лечебное дело', dir:'medicine', budget:240, paid:190, price:'210 000 руб./год', dorm:'Есть', site:'https://kemsmu.ru', size:'big'},
  {name:'СибГМУ', city:'Томск', program:'Лечебное дело', dir:'medicine', budget:245, paid:195, price:'215 000 руб./год', dorm:'Есть', site:'https://ssmu.ru', size:'big'},
  {name:'КемГМУ', city:'Кемерово', program:'Педиатрия', dir:'medicine', budget:235, paid:185, price:'205 000 руб./год', dorm:'Есть', site:'https://kemsmu.ru', size:'big'},
  
  // Биотехнологии 
  {name:'КузГСХА', city:'Кемерово', program:'Биотехнологии', dir:'biotech', budget:172, paid:142, price:'122 000 руб./год', dorm:'Есть', site:'https://kgsha.ru', size:'medium'},
  {name:'ТГУ', city:'Томск', program:'Биотехнологии', dir:'biotech', budget:190, paid:160, price:'150 000 руб./год', dorm:'Есть', site:'https://tsu.ru', size:'big'},
  {name:'КемГУ', city:'Кемерово', program:'Биотехнологии', dir:'biotech', budget:175, paid:145, price:'135 000 руб./год', dorm:'Есть', site:'https://kemsu.ru', size:'big'},
  
  // Фармация 
  {name:'СибГМУ', city:'Томск', program:'Фармация', dir:'pharmacy', budget:195, paid:165, price:'145 000 руб./год', dorm:'Есть', site:'https://ssmu.ru', size:'big'},
  {name:'КемГМУ', city:'Кемерово', program:'Фармация', dir:'pharmacy', budget:190, paid:160, price:'140 000 руб./год', dorm:'Есть', site:'https://kemsmu.ru', size:'big'},
  {name:'ТГУ', city:'Томск', program:'Фармация', dir:'pharmacy', budget:200, paid:170, price:'160 000 руб./год', dorm:'Есть', site:'https://tsu.ru', size:'big'}
];


function scoreToNum(score){ 
  if(!score) return 0; 
  if(score==='240+') return 240; 
  if(score==='239-210') return 210; 
  if(score==='209-190') return 190; 
  if(score==='189-170') return 170; 
  if(score==='<170') return 0; 
  return 0; 
}


function loadDirections(){
  const profile = localStorage.getItem('profile');
  const container = document.getElementById('directions');
  container.innerHTML='';
  
  if(!profile){ 
    const btn=document.createElement('button'); 
    btn.className='pill'; 
    btn.innerText='Сначала выберите предметы'; 
    btn.onclick=()=>location.href='q1.html'; 
    container.appendChild(btn); 
    return; 
  }
  
  const directions = directionsMap[profile];
  if(!directions){ 
    const btn=document.createElement('button'); 
    btn.className='pill'; 
    btn.innerText='Ошибка загрузки направлений'; 
    btn.onclick=()=>location.href='q1.html'; 
    container.appendChild(btn); 
    return; 
  }
  
  directions.forEach(d=>{ 
    const b=document.createElement('button'); 
    b.className='pill'; 
    b.innerText=d.label; 
    b.onclick=()=>{ 
      localStorage.setItem('direction', d.code); 
      window.location.href='q3.html'; 
    }; 
    container.appendChild(b); 
  });
}


function loadSubDirections(){
  const dir = localStorage.getItem('direction');
  const container = document.getElementById('subdirs');
  const prompt = document.getElementById('q3prompt');
  container.innerHTML='';
  
  if(!dir){ 
    prompt.innerText='Сначала выберите направление (Вопрос 2)'; 
    const b=document.createElement('button'); 
    b.className='pill'; 
    b.innerText='К выбору направлений'; 
    b.onclick=()=>location.href='q2.html'; 
    container.appendChild(b); 
    return; 
  }
  
  const entry = subMap[dir];
  if(!entry){ 
    prompt.innerText='Направление не найдено'; 
    const b=document.createElement('button'); 
    b.className='pill'; 
    b.innerText='К выбору направлений'; 
    b.onclick=()=>location.href='q2.html'; 
    container.appendChild(b); 
    return; 
  }
  
  prompt.innerText = entry.prompt;
  entry.opts.forEach(o=>{ 
    const b=document.createElement('button'); 
    b.className='pill'; 
    b.innerText=o[1]; 
    b.onclick=()=>{ 
      localStorage.setItem('subdirection', o[0]); 
      window.location.href='q4.html'; 
    }; 
    container.appendChild(b); 
  });
}


function showResults(){
  const profile = localStorage.getItem('profile');
  const direction = localStorage.getItem('direction');
  const sizePref = localStorage.getItem('size');
  const score = localStorage.getItem('score');
  const thr = scoreToNum(score);
  const grid = document.getElementById('resultsGrid'); 
  grid.innerHTML='';

  let candidates = UNIVERSITIES.filter(u=>{ 
    // Направление
    if(direction && u.dir !== direction) return false;
    
    // Размер
    if(sizePref && sizePref !== 'any' && u.size !== sizePref) return false;
    
    return true;
  });

  // Если нет результатов, ослабляем фильтр по размеру
  if(candidates.length === 0){
    candidates = UNIVERSITIES.filter(u=>{ 
      return direction && u.dir === direction;
    });
  }

  
  candidates.sort((a,b)=> Math.abs(a.budget - thr) - Math.abs(b.budget - thr));

  
  let matched = candidates.slice(0, 3);

  
  matched.forEach(u=>{ 
    const card=document.createElement('div'); 
    card.className='card'; 
    
    let note = '';
    if(thr === 0) {
      note = 'Шанс на бюджет низкий — рассмотрите платное.';
    } else if(u.budget > thr) {
      note = `Шанс на бюджет снижен — возможен платный приём.`;
    } else {
      note = 'Хорошие шансы на бюджет.';
    }
    
    card.innerHTML=`
      <h3>${u.name}</h3>
      <p class="meta"><b>Город:</b> ${u.city}</p>
      <p class="meta"><b>Программа:</b> ${u.program}</p>
      <p class="meta"><b>Проходной балл (бюджет):</b> ${u.budget}</p>
      <p class="meta"><b>Минимум на платное:</b> ${u.paid}</p>
      <p class="meta"><b>Цена:</b> ${u.price}</p>
      <p class="meta"><b>Общежитие:</b> ${u.dorm}</p>
      <p class="note">${note}</p>
      <p style="margin-top:8px;"><a class="link" href="${u.site}" target="_blank">Сайт вуза</a></p>
    `; 
    grid.appendChild(card); 
  });
}