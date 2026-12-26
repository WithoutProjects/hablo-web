/* Hablo level test: 8 levels x 4 questions; stops at the first level you don't pass and points to the unit to start at in the app. */
(function(){
'use strict';
var LEVELS=[{"n":1,"cefr":"A0–A1","name":"Arranque","units":[[1,"El presente","The present tense"],[2,"Todos juntos","All together"],[3,"Ser y estar","Two ways to be"],[4,"Tener e ir","To have and to go"],[5,"Me gusta","I like it"],[6,"Mi día","My day"]]},{"n":2,"cefr":"A1–A2","name":"Motor","units":[[7,"Verbos que cambian","Verbs that change"],[8,"Yo irregular","Irregular I"],[9,"Mi rutina completa","My full routine"],[10,"Planes","Plans"],[11,"La ciudad","The city"],[12,"De compras","Shopping"],[13,"Comer fuera","Eating out"]]},{"n":3,"cefr":"A2","name":"Memoria","units":[[14,"Hoy he...","Today I have..."],[15,"Ayer","Yesterday"],[16,"Los irregulares","The irregulars"],[17,"¿Perfecto o indefinido?","Which past?"],[18,"Por y para","Por and para"],[19,"Mi vida","My life"],[20,"Salud","Health"]]},{"n":4,"cefr":"A2–B1","name":"Historia","units":[[21,"Cuando era niño","When I was a child"],[22,"La escena y la acción","Scene and action"],[23,"Pronombres","Pronouns"],[24,"Contar historias","Telling stories"],[25,"Opiniones","Opinions"],[26,"Trabajo y estudios","Work and study"],[27,"Problemas de viaje","Travel trouble"],[28,"Fiestas y costumbres","Festivals and customs"]]},{"n":5,"cefr":"B1–B2","name":"Fluidez","units":[[29,"El futuro","The future"],[30,"Imperativo","Imperative"],[31,"Deseos","Wishes"],[32,"Emociones y dudas","Feelings and doubts"],[33,"Para que","So that"],[34,"Condicional","Conditional"],[35,"Argumentar","Arguing a point"],[36,"Al teléfono","On the phone"]]},{"n":6,"cefr":"B2","name":"Matiz","units":[[37,"Si tuviera","If I had"],[38,"Estilo indirecto","Reported speech"],[39,"Relativos","Relative clauses"],[40,"Pasiva y se","Passive and se"],[41,"Perífrasis","Verb phrases"],[42,"Conectores avanzados","Advanced connectors"],[43,"Hipótesis en el pasado","Past hypotheses"]]},{"n":7,"cefr":"C1","name":"Dominio","units":[[44,"Registro","Register"],[45,"Marcadores","Discourse markers"],[46,"Expresiones","Idioms"],[47,"Subjuntivo fino","Fine-tuned subjunctive"],[48,"Variedades del español","Varieties of Spanish"],[49,"Escribir bien","Writing well"],[50,"Español profesional","Professional Spanish"]]},{"n":8,"cefr":"C2","name":"Maestría","units":[[51,"Humor e ironía","Humour and irony"],[52,"Literatura","Literature"],[53,"Medios y debate","Media and debate"],[54,"Precisión","Precision"],[55,"Espontaneidad","Spontaneity"],[56,"Proyecto final","Final project"]]}];

// Each question: u = the unit that teaches it, s = the Spanish sentence (___ = gap),
// t = English meaning or task, a = answers (first one is right), why = the short rule.
var QUESTIONS = {
  1: [
    {u:1, s:'Yo ___ español en casa.', t:'I speak Spanish at home.', a:['hablo','habla','hablas','hablan'], why:'With yo, -ar verbs end in -o: hablo.'},
    {u:2, s:'Nosotros ___ en Madrid.', t:'We live in Madrid.', a:['vivimos','viven','vive','vivís'], why:'With nosotros, -ir verbs end in -imos: vivimos.'},
    {u:3, s:'Mi hermana ___ muy cansada hoy.', t:'My sister is very tired today.', a:['está','es','hay','tiene'], why:'A state of the moment (tired today) uses estar.'},
    {u:5, s:'A mí me ___ los perros.', t:'I like dogs.', a:['gustan','gusta','gusto','gustas'], why:'Gustar agrees with what is liked: los perros is plural, so gustan.'}
  ],
  2: [
    {u:7, s:'¿A qué hora ___ la clase?', t:'What time does the class start?', a:['empieza','empeza','empiezo','empiecen'], why:'Empezar changes e > ie when stressed: empieza.'},
    {u:8, s:'Yo no ___ dónde está la estación.', t:'I don’t know where the station is.', a:['sé','sabo','conozco','sabe'], why:'Knowing a fact is saber, and its yo form is irregular: sé.'},
    {u:9, s:'Normalmente ___ a las siete.', t:'I usually get up at seven.', a:['me levanto','levanto','me levanta','se levanto'], why:'Levantarse is reflexive: me levanto.'},
    {u:13, s:'Este café es ___ caro que el otro.', t:'This coffee is more expensive than the other one.', a:['más','muy','mucho','tan'], why:'Comparisons use más … que.'}
  ],
  3: [
    {u:14, s:'¿Has ___ la ventana?', t:'Have you opened the window?', a:['abierto','abrido','abrió','abriendo'], why:'Abrir has an irregular past participle: abierto.'},
    {u:15, s:'Ayer ___ un libro en el centro.', t:'Yesterday I bought a book in town.', a:['compré','compro','compraré','comprado'], why:'A finished action yesterday uses the preterite: compré.'},
    {u:16, s:'El sábado pasado ___ a la playa.', t:'Last Saturday we went to the beach.', a:['fuimos','fuemos','vamos','fueron'], why:'Ir is irregular in the preterite: fui, fuiste, fue, fuimos…'},
    {u:18, s:'Gracias ___ tu ayuda.', t:'Thanks for your help.', a:['por','para','de','a'], why:'Gracias por: por gives the reason.'}
  ],
  4: [
    {u:21, s:'Cuando era pequeña, ___ en la calle todos los días.', t:'When I was little, I played in the street every day.', a:['jugaba','jugué','juego','jugaré'], why:'Habits in the past use the imperfect: jugaba.'},
    {u:22, s:'Estaba leyendo cuando ___ el teléfono.', t:'I was reading when the phone rang.', a:['sonó','sonaba','suena','sonará'], why:'The scene is imperfect (estaba leyendo); the action that interrupts it is preterite: sonó.'},
    {u:23, s:'¿El libro? Ya ___ di a Ana.', t:'The book? I already gave it to Ana.', a:['se lo','le lo','lo le','se la'], why:'Le becomes se before lo: se lo (lo = el libro).'},
    {u:27, s:'Cuando llegamos, el tren ya ___.', t:'When we arrived, the train had already left.', a:['había salido','ha salido','salía','sale'], why:'Something that happened before another past action uses the pluperfect: había salido.'}
  ],
  5: [
    {u:29, s:'No sé dónde está Luis. ___ en casa.', t:'I don’t know where Luis is. He’s probably at home.', a:['Estará','Estaría','Esté','Estuvo'], why:'The future can guess about the present: estará = he’s probably.'},
    {u:30, s:'No ___ la ventana, hace frío.', t:'Don’t open the window, it’s cold.', a:['abras','abres','abre','abrir'], why:'Negative commands use the subjunctive: no abras.'},
    {u:31, s:'Espero que ___ un buen viaje.', t:'I hope you have a good trip.', a:['tengas','tienes','tendrás','tener'], why:'Espero que + a wish takes the subjunctive: tengas.'},
    {u:34, s:'Yo, en tu lugar, ___ con ella.', t:'If I were you, I would talk to her.', a:['hablaría','hablaré','hable','hablo'], why:'Advice (“in your place”) uses the conditional: hablaría.'}
  ],
  6: [
    {u:37, s:'Si ___ más tiempo, aprendería a tocar el piano.', t:'If I had more time, I would learn to play the piano.', a:['tuviera','tengo','tendría','tenga'], why:'An unlikely condition: si + imperfect subjunctive (tuviera) + conditional.'},
    {u:38, s:'Ana dijo: «Vendré mañana». → Ana dijo que ___ al día siguiente.', t:'Report what Ana said.', a:['vendría','vendrá','venga','vino'], why:'In reported speech, a future said in the past becomes the conditional: vendría.'},
    {u:39, s:'Es la chica ___ hermano trabaja conmigo.', t:'She’s the girl whose brother works with me.', a:['cuyo','cuya','quien','la que'], why:'Cuyo means whose and agrees with what is owned: hermano, so cuyo.'},
    {u:42, s:'___ estaba cansado, siguió trabajando.', t:'Although he was tired, he kept working.', a:['Aunque','Porque','Así que','Sin embargo'], why:'Aunque introduces a contrast inside one sentence.'}
  ],
  7: [
    {u:44, s:'You ask a stranger in the street for the time. Which is the most polite?', t:'', a:['¿Podría decirme la hora, por favor?','Dime la hora.','¿Me dices la hora o qué?','La hora, ya.'], why:'Usted plus the conditional (podría) softens a request.', plain:true, ol:'es'},
    {u:45, s:'Ella es muy organizada; él, ___, es un desastre.', t:'She is very organised; he, on the other hand, is a mess.', a:['en cambio','por lo tanto','es decir','además'], why:'En cambio marks a contrast between two people or ideas.'},
    {u:46, s:'«Este móvil me costó un ojo de la cara.» What does it mean?', t:'', a:['It was very expensive.','It hurt my eye.','I lost it.','It was a gift.'], why:'Costar un ojo de la cara = to cost a fortune.', plain:true},
    {u:48, s:'In Argentina someone says «Vos tenés razón». Who has a point?', t:'', a:['You (informal)','I','They','We'], why:'Vos is the informal “you” in much of Latin America, with its own forms: vos tenés = tú tienes.', plain:true}
  ],
  8: [
    {u:51, s:'Your friend sighs and says «¡Qué bien, otra vez lunes!». What do they mean?', t:'', a:['They are not happy it’s Monday.','They love Mondays.','They forgot what day it is.','They have a day off.'], why:'Irony says the opposite of what is meant; the sigh gives it away.', plain:true},
    {u:52, s:'In the saying «Adonde fueres, haz lo que vieres», what is fueres?', t:'', a:['The future subjunctive, now only in old texts and law','A spelling mistake for fueras','The preterite','The conditional'], why:'Fueres and vieres are future subjunctive forms; today the present subjunctive (vayas, veas) is used instead.', plain:true},
    {u:53, s:'El ministro ___ las acusaciones en una rueda de prensa.', t:'The minister denied the accusations at a press conference.', a:['desmintió','mintió','desmentió','negoció'], why:'Desmentir (e > i in the preterite: desmintió) = to deny that something reported is true.'},
    {u:54, s:'Which one sounds natural in Spanish?', t:'', a:['tomar una decisión','hacer una decisión','poner una decisión','dar una decisión'], why:'Decisión goes with tomar. Hacer una decisión is a calque of English.', plain:true, ol:'es'}
  ]
};

var PASS = 3; // right answers out of 4 to pass a level and go on
var APP = 'https://apps.apple.com/app/id6826839729';

var $ = function(s){ return document.querySelector(s); };
var stage = $('#lt-stage');
var bar = $('#lt-bar');
var state;

function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function el(tag, cls, text){ var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function unitInfo(n){ for (var i = 0; i < LEVELS.length; i++){ var L = LEVELS[i]; for (var k = 0; k < L.units.length; k++){ if (L.units[k][0] === n) return {level:L, unit:L.units[k]}; } } return null; }
function tone(n){ return ['sage','blue-t','terracotta','plum','ochre','teal','rose','slate'][(n - 1) % 8]; }
function setTone(n){ document.documentElement.style.setProperty('--tone', 'var(--' + tone(n) + ')'); }

function start(){
  state = {level:1, index:0, right:0, missed:[], answered:0, wrongs:[]};
  showQuestion();
}

function showQuestion(){
  var L = LEVELS[state.level - 1];
  var q = QUESTIONS[state.level][state.index];
  setTone(state.level);
  bar.style.transform = 'scaleX(' + ((state.level - 1) * 4 + state.index) / 32 + ')';
  stage.innerHTML = '';
  var card = el('div', 'lt-card');
  var head = el('p', 'lt-meta mono');
  head.appendChild(el('span', null, 'Level ' + L.n + ' · ' + L.cefr));
  head.appendChild(el('span', null, 'Question ' + (state.index + 1) + ' of 4'));
  card.appendChild(head);
  var sentence = el('h2', 'lt-q' + (q.plain ? ' plain' : ''));
  if (!q.plain) sentence.lang = 'es';
  var parts = q.s.split('___');
  sentence.appendChild(document.createTextNode(parts[0]));
  if (parts.length > 1){ var gap = el('span', 'lt-gap', ''); gap.setAttribute('aria-label', 'blank'); sentence.appendChild(gap); sentence.appendChild(document.createTextNode(parts[1])); }
  card.appendChild(sentence);
  if (q.t) card.appendChild(el('p', 'lt-t', q.t));
  var opts = el('div', 'lt-opts');
  shuffle(q.a).forEach(function(text){
    var b = el('button', 'lt-opt', text);
    b.type = 'button';
    b.lang = q.plain ? (q.ol || 'en') : 'es';
    b.addEventListener('click', function(){ answer(text === q.a[0], b, q); });
    opts.appendChild(b);
  });
  card.appendChild(opts);
  var idk = el('button', 'lt-idk', 'I don’t know yet');
  idk.type = 'button';
  idk.addEventListener('click', function(){ answer(false, null, q); });
  card.appendChild(idk);
  stage.appendChild(card);
  var first = opts.querySelector('button'); if (first && state.answered > 0) first.focus({preventScroll:true});
}

function answer(ok, btn, q){
  stage.querySelectorAll('button').forEach(function(b){ b.disabled = true; });
  if (btn) btn.classList.add('picked');
  state.answered++;
  if (ok) state.right++; else { state.missed.push(q.u); state.wrongs.push(q); }
  setTimeout(next, btn ? 260 : 120);
}

function next(){
  state.index++;
  if (state.index < 4) return showQuestion();
  // End of a level.
  if (state.right >= PASS && state.level < 8){
    state.level++; state.index = 0; state.right = 0; state.missed = [];
    return showQuestion();
  }
  finish(state.right >= PASS);
}

function finish(passedAll){
  var startUnit;
  if (passedAll) startUnit = 51;
  else startUnit = Math.min.apply(null, state.missed);
  // Start no earlier than the first unit of the level you stopped at.
  var stopLevel = LEVELS[state.level - 1];
  if (!passedAll) startUnit = Math.max(startUnit, stopLevel.units[0][0]);
  var info = unitInfo(startUnit);
  var known = passedAll ? LEVELS[7] : (state.level > 1 ? LEVELS[state.level - 2] : null);
  bar.style.transform = 'scaleX(1)';
  setTone(info.level.n);
  try { localStorage.setItem('hablo-level-test', JSON.stringify({unit:startUnit, at:Date.now()})); } catch (e) {}
  render(startUnit, info, known, passedAll);
}

function render(startUnit, info, known, passedAll){
  stage.innerHTML = '';
  var card = el('div', 'lt-card lt-result');
  card.appendChild(el('p', 'lt-meta mono', 'Your result'));
  var big = el('h2', 'lt-level');
  big.textContent = known ? known.cefr : 'A0';
  card.appendChild(big);
  card.appendChild(el('p', 'lt-lead', passedAll
    ? 'You got through all eight levels. Your Spanish is very strong.'
    : known ? 'You already handle everything up to Level ' + known.n + ' (' + known.name + ').'
            : 'You’re new to Spanish, or close to it. That’s the best place to start: from the first word.'));

  var where = el('div', 'lt-where');
  where.appendChild(el('p', 'mono', 'Start in the app at'));
  var u = el('p', 'lt-unit');
  u.appendChild(el('b', null, 'Unit ' + startUnit));
  var title = el('span', null, ' ' + info.unit[1]); title.lang = 'es'; u.appendChild(title);
  where.appendChild(u);
  where.appendChild(el('p', 'lt-sub', info.unit[2] + ' · Level ' + info.level.n + ', ' + info.level.name + ' · ' + info.level.cefr));
  card.appendChild(where);

  var how = el('div', 'lt-how');
  how.appendChild(el('h3', null, 'How to get there in Hablo'));
  var ol = el('ol');
  var steps = ['Download Hablo, free, and choose Spanish as your course.'];
  if (startUnit === 1){
    steps.push('Start with the first lesson. Every word is shown before you use it.');
  } else {
    steps.push('On your road of units, tap Unit ' + (startUnit - 1) + ', the last one you already know.');
    steps.push('Tap “Already know this?” and pass its 10-question test (8 right). Hablo marks everything up to there as done.');
    if (unitInfo(startUnit - 1).level.n !== info.level.n) steps.push('If a level check appears next, pass it too, and Unit ' + startUnit + ' opens.');
    else steps.push('Unit ' + startUnit + ' opens. You can test out of more units the same way.');
  }
  steps.forEach(function(s){ ol.appendChild(el('li', null, s)); });
  how.appendChild(ol);
  card.appendChild(how);

  var ctas = el('div', 'lt-ctas');
  var a = el('a', 'btn btn-primary'); a.href = APP; a.textContent = 'Get Hablo on the App Store ';
  var arr = el('span', null, '→'); arr.setAttribute('aria-hidden', 'true'); a.appendChild(arr);
  ctas.appendChild(a);
  var again = el('button', 'btn btn-ghost', 'Take it again'); again.type = 'button';
  again.addEventListener('click', function(){ start(); window.scrollTo({top:0, behavior:'smooth'}); });
  ctas.appendChild(again);
  card.appendChild(ctas);
  card.appendChild(el('p', 'lt-small', 'Android: Hablo is coming to Google Play soon.'));

  if (state.wrongs.length){
    var rev = el('details', 'lt-review');
    rev.appendChild(el('summary', null, 'See the answers you missed (' + state.wrongs.length + ')'));
    var ul = el('ul');
    state.wrongs.forEach(function(q){
      var li = el('li');
      var s = el('p', 'lt-rs'); if (!q.plain) s.lang = 'es';
      s.textContent = q.plain ? q.s : q.s.replace('___', q.a[0]);
      li.appendChild(s);
      if (q.plain){ var r = el('p', 'lt-ra'); r.appendChild(el('b', null, q.a[0])); li.appendChild(r); }
      li.appendChild(el('p', 'lt-rw', q.why + ' (Unit ' + q.u + ')'));
      ul.appendChild(li);
    });
    rev.appendChild(ul);
    card.appendChild(rev);
  }
  stage.appendChild(card);
  stage.scrollIntoView({behavior:'smooth', block:'start'});
}

$('#lt-start').addEventListener('click', start);
})();
