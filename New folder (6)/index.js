const $ = id => document.getElementById(id);
const cv = $('fx'), x = cv.getContext('2d');
const cols = ['#ffd766', '#ff5c8d', '#8f5cf7', '#4fe0c4', '#fff'];
let parts = [], running = false;

function size() {
  const r = window.devicePixelRatio || 1;
  cv.width = innerWidth * r;
  cv.height = innerHeight * r;
  x.setTransform(r, 0, 0, r, 0, 0);
}
size();
addEventListener('resize', size);

for (let i = 0; i < 30; i++) {
  const s = document.createElement('span');
  s.className = 'star';
  s.textContent = '✦';
  s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;font-size:${8+Math.random()*10}px;animation-delay:${Math.random()*2}s;`;
  $('sky')?.append(s);
}

for (let i = 0; i < 7; i++) {
  const b = document.createElement('div');
  b.className = 'balloon';
  b.style.cssText = `left:${i*14+2}%;background:${cols[i%4]};animation-duration:${9+Math.random()*7}s;animation-delay:${Math.random()*6}s;`;
  $('sky')?.append(b);
}

function burst(px, py) {
  for (let i = 0; i < 100; i++) {
    const dir = Math.random() * Math.PI * 2;
    const spd = Math.random() * 9 + 2;
    parts.push({
      x: px, y: py,
      vx: Math.cos(dir) * spd,
      vy: Math.sin(dir) * spd - 3,
      r: Math.random() * 6 + 4,
      c: cols[i % cols.length],
      t: 120 + Math.random() * 60,
      rot: dir
    });
  }
  if (!running) { running = true; tick(); }
}

function tick() {
  x.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(p => p.t-- > 0);
  for (const p of parts) {
    p.vy += 0.14;
    p.vx *= 0.98;
    p.vy *= 0.98;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += 0.15;
    x.save();
    x.translate(p.x, p.y);
    x.rotate(p.rot);
    x.fillStyle = p.c;
    x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
    x.restore();
  }
  if (parts.length) requestAnimationFrame(tick);
  else running = false;
}

function fireworks() {
  [0, 300, 600].forEach(d =>
    setTimeout(() => burst(innerWidth * (0.2 + Math.random() * 0.6), innerHeight * (0.2 + Math.random() * 0.3)), d)
  );
}

$('open').onclick = () => {
  $('who').textContent = $('name').value.trim() || 'Aziz insonim';
  $('start').classList.add('hidden');
  $('main').classList.remove('hidden');
  scrollTo(0, 0);
  fireworks();
};
$('boom').onclick = fireworks;

document.querySelectorAll('.candle').forEach(c => {
  c.onclick = () => {
    c.classList.add('out');
    if (!document.querySelector('.candle:not(.out)')) {
      const msg = $('msg');
      if (msg) msg.textContent = 'Tilagingiz albatta ushalsin! ✨';
      fireworks();
    }
  };
});

let audio;
$('music').onclick = async () => {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  audio = audio || new AudioCtx();
  if (audio.state === 'suspended') await audio.resume();

  const notes = [
    [392,.75],[392,.25],[440,1],[392,1],[523,1],[494,2],[392,.75],[392,.25],[440,1],[392,1],[587,1],[523,2],
    [392,.75],[392,.25],[784,1],[659,1],[523,1],[494,1],[440,2],[698,.75],[698,.25],[659,1],[523,1],[587,1],[523,2]
  ];
  let t = audio.currentTime + 0.1;
  $('music').disabled = true;

  notes.forEach(([f, d]) => {
    const o = audio.createOscillator(), g = audio.createGain(), len = d * 0.45;
    o.type = 'triangle';
    o.frequency.value = f;
    g.gain.setValueAtTime(0.25, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + len);
    t += len;
  });

  setTimeout(() => { $('music').disabled = false; }, Math.max(0, (t - audio.currentTime) * 1000));
};

const wishes = [
  "Sog'lig'ingiz mustahkam bo'lsin! 💪",
  "Orzularingiz birma-bir ushalsin! 🌟",
  "Uyingizdan kulgi arimasin! 😄",
  "Yangi yoshingiz omad olib kelsin! 🍀",
  "Hayotingiz baxtga to'lsin! 💖"
];
let w = 0;
$('wish').onclick = () => {
  const msg = $('msg');
  if (msg) msg.textContent = wishes[w++ % wishes.length];
  burst(innerWidth / 2, innerHeight / 2);
};

$('save').onclick = async () => {
  try {
    await document.fonts.ready;
    await Promise.all([
      document.fonts.load('80px "Great Vibes"'),
      document.fonts.load('700 40px "Cormorant Garamond"')
    ]);
  } catch (e) {}

  const c = document.createElement('canvas');
  c.width = 2160;
  c.height = 2700;
  const g = c.getContext('2d');
  g.scale(2, 2);

  g.fillStyle = '#1f0f47';
  g.fillRect(0, 0, 1080, 1350);
  g.strokeStyle = '#ffd766';
  g.lineWidth = 18;
  g.strokeRect(34, 34, 1012, 1282);
  g.lineWidth = 4;
  g.strokeRect(64, 64, 952, 1222);

  g.textAlign = 'center';
  const serif = '"Cormorant Garamond",Georgia,serif', script = '"Great Vibes",cursive';
  const t = (s, y, font, col, px = 540, maxW = 900) => {
    g.font = font;
    g.fillStyle = col;
    g.fillText(s, px, y, maxW);
  };

  [[110,125],[970,125],[110,1250],[970,1250]].forEach(([px, y]) => t('✦', y, '50px serif', '#ffd766', px, 80));
  t('★ TABRIK SERTIFIKATI ★', 200, '700 42px ' + serif, '#ffd766');
  t('Happy Birthday!', 370, '140px ' + script, '#ffe89a');
  t($('who').textContent, 550, '115px ' + script, '#fff');

  g.fillStyle = '#ffd766';
  g.fillRect(220, 595, 640, 4);

  [
    'Ushbu muborak tabrik siz uchun',
    '30-dekabr kuni tayyorlandi.',
    "Sizga mustahkam sog'liq, cheksiz baxt,",
    'quvonch va orzularingiz ushalishini tilaymiz.',
    "Tug'ilgan kuningiz muborak!"
  ].forEach((s, i) => t(s, 700 + i * 70, '700 46px ' + serif, i < 2 ? '#ffd766' : '#fff8dc'));

  t('Hurmat bilan, Natashadan', 1025, '700 44px ' + serif, '#ffd766');

  g.beginPath();
  g.arc(540, 1145, 88, 0, Math.PI * 2);
  g.fillStyle = '#f0c14f';
  g.fill();
  t('100%', 1138, '700 42px ' + serif, '#2d1c02', 540, 150);
  t('BAXT', 1182, '700 38px ' + serif, '#2d1c02', 540, 150);

  $('pic').src = c.toDataURL('image/png');
  $('view').classList.remove('hidden');
};

$('close').onclick = () => $('view').classList.add('hidden');