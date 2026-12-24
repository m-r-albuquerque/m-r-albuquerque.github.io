// Ano do rodapé (progressivo: sem JS, fica o ano escrito no HTML)
document.getElementById('ano').textContent = new Date().getFullYear();
// Filtro do caderno (progressivo: sem JS, todas as frentes aparecem)
var buttons = document.querySelectorAll('.filters button');
buttons.forEach(function(btn){
  btn.addEventListener('click', function(){
    buttons.forEach(function(b){ b.setAttribute('aria-pressed','false'); });
    btn.setAttribute('aria-pressed','true');
    var f = btn.getAttribute('data-filter');
    document.querySelectorAll('#fronts .front').forEach(function(card){
      card.hidden = (f !== 'all' && card.getAttribute('data-group') !== f);
    });
  });
});
// Item de navegação da seção visível
var links = {};
document.querySelectorAll('nav.main a').forEach(function(a){ var h=a.getAttribute('href'); links[h.slice(h.indexOf('#')+1)] = a; });
var obs = new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(e.isIntersecting && links[e.target.id]){
      Object.values(links).forEach(function(a){ a.removeAttribute('aria-current'); });
      links[e.target.id].setAttribute('aria-current','true');
    }
  });
},{rootMargin:'-40% 0px -55% 0px'});
['inicio','trajetoria','cases','escritos','curriculo','contato'].forEach(function(id){
  var el = document.getElementById(id); if(el) obs.observe(el);
});
