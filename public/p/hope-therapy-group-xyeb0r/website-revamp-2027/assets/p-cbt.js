(function(){
var w=document.querySelector('[data-cbt]');if(!w)return;
var D=[
[['They must be upset with me.','Worried and tense','You check your phone again and again, or avoid them the next day.'],['They may be busy. I can ask tomorrow.','A little unsure, but steadier','You put the phone down and carry on with your evening.']],
[['I always mess things up.','Ashamed and discouraged','You put off the next task and avoid your manager.'],['I made a mistake, and I can fix this one.','Disappointed, but able to focus','You correct it and ask for help with the part you missed.']],
[["I won't know what to say, and people will notice.",'Nervous, with a tight chest','You cancel, and it feels even harder the next time.'],['It may be awkward at first. I can stay for half an hour.','Nervous, but willing','You go for a while and talk with one person.']]];
var s=0,t=0,S=[].slice.call(w.querySelectorAll('[data-s]')),T=[].slice.call(w.querySelectorAll('[data-t]')),O=w.querySelectorAll('dd');
function up(){S.forEach(function(b,i){b.setAttribute('aria-pressed',i===s);});T.forEach(function(b,i){b.setAttribute('aria-pressed',i===t);});D[s][t].forEach(function(x,i){O[i].textContent=x;});}
S.forEach(function(b,i){b.addEventListener('click',function(){s=i;t=0;up();});});
T.forEach(function(b,i){b.addEventListener('click',function(){t=i;up();});});
})();
