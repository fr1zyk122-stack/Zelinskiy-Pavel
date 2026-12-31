(function(){
'use strict';

/* ===== Переключение темы ===== */
var themeBtn = document.getElementById('themeBtn');
if (themeBtn){
  var apply = function(light){
    document.body.classList.toggle('light', light);
    themeBtn.textContent = light ? '🌙' : '☀️';
    try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch(e){}
  };
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch(e){}
  if (saved === 'light') { document.body.classList.add('light'); themeBtn.textContent = '🌙'; }
  themeBtn.addEventListener('click', function(){
    apply(!document.body.classList.contains('light'));
  });
}

/* ===== Фильтры ===== */
var btns = document.querySelectorAll('.filters button');
var cats = document.querySelectorAll('.cat');
btns.forEach(function(b){
  b.addEventListener('click', function(){
    btns.forEach(function(x){ x.classList.remove('on'); });
    b.classList.add('on');
    var id = b.dataset.target;
    cats.forEach(function(c){ c.classList.toggle('hidden', id !== 'all' && c.id !== id); });
  });
});

/* ===== Лайтбокс ===== */
var lb = document.getElementById('lb'),
    lbImg = document.getElementById('lbImg'),
    lbCap = document.getElementById('lbCap');
if (lb){
  var vis = [], idx = 0;
  function refresh(){
    vis = Array.prototype.filter.call(document.querySelectorAll('.cat'), function(c){
      return !c.classList.contains('hidden');
    }).reduce(function(a, c){ return a.concat(Array.prototype.slice.call(c.querySelectorAll('.card'))); }, []);
  }
  function show(k){
    if (!vis.length) return;
    idx = (k + vis.length) % vis.length;
    var c = vis[idx];
    lbImg.src = c.dataset.src;
    lbCap.textContent = c.closest('.cat').dataset.cat + ' · кадр ' + c.dataset.num;
    lb.classList.add('open');
  }
  document.addEventListener('click', function(e){
    var card = e.target.closest('.card');
    if (card){ refresh(); show(vis.indexOf(card)); }
  });
  document.getElementById('lbClose').addEventListener('click', function(){ lb.classList.remove('open'); });
  lb.addEventListener('click', function(e){ if (e.target === lb) lb.classList.remove('open'); });
  document.getElementById('lbPrev').addEventListener('click', function(e){ e.stopPropagation(); show(idx - 1); });
  document.getElementById('lbNext').addEventListener('click', function(e){ e.stopPropagation(); show(idx + 1); });
  document.addEventListener('keydown', function(e){
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') lb.classList.remove('open');
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
}
})();