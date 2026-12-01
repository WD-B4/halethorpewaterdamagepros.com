(function(){
var t=document.querySelector('.navtoggle'),n=document.getElementById('mainnav');
if(!t||!n)return;
t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');document.documentElement.style.overflow=o?'hidden':''});
var d=n.querySelectorAll('.hasdrop>.dropbtn');
for(var i=0;i<d.length;i++){d[i].addEventListener('click',function(e){var li=e.currentTarget.parentNode;var o=li.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o?'true':'false')})}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');t.setAttribute('aria-expanded','false');document.documentElement.style.overflow=''}});
})();
