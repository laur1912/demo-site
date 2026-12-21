(function(){document.querySelectorAll('.ws').forEach(function(w){var off=[];
function clean(){off.forEach(function(e){e.classList.remove('ws-off');});off=[];}
w.querySelector('[data-print]').addEventListener('click',function(){clean();for(var n=w;n!==document.body;n=n.parentElement)[].forEach.call(n.parentElement.children,function(s){if(s!==n&&!/^(SCRIPT|STYLE)$/.test(s.tagName)){s.classList.add('ws-off');off.push(s);}});print();});
addEventListener('afterprint',clean);
w.querySelector('[data-clear]').addEventListener('click',function(){w.querySelectorAll('textarea').forEach(function(t){t.value='';});});});})();
