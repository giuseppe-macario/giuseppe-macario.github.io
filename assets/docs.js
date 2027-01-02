/* Documentazione di CodecLab e TrainingDistribuito: barra laterale, lingua, tema, filtro (DocC) e ricerca (pdoc) */
(function(){
var root=document.documentElement,$=function(q){return document.querySelector(q)},
save=function(k,v){try{localStorage.setItem(k,v)}catch(e){}},
status=$("[role=status]"),
words=function(s){return s.toLowerCase().split(/\s+/).filter(Boolean)},
has=function(text,list){text=text.toLowerCase();return list.every(function(w){return text.indexOf(w)>=0})},
say=function(n){status.textContent=n===null?"":n===1?status.dataset.one:n+status.dataset.many};

/* Pulsante della barra laterale: su schermi stretti la apre, su quelli larghi (DocC) la nasconde */
var button=$("#nav-toggle"),docc=!!$(".tree"),narrow=matchMedia(docc?"(max-width:1023px)":"(max-width:769px)"),
covered=docc?document.querySelectorAll("main,body>footer,.layout>footer"):[],
expanded=function(){
/* DocC su schermi stretti: la barra aperta copre la pagina, che resta fuori dalla tastiera e dagli screen reader */
var over=narrow.matches&&root.classList.contains("open");
[].forEach.call(covered,function(e){e.inert=over});
button.setAttribute("aria-expanded",narrow.matches?root.classList.contains("open"):!root.classList.contains("collapsed"));
},
close=function(){root.classList.remove("open");expanded()};
expanded();
narrow.addEventListener("change",expanded);
button.addEventListener("click",function(){root.classList.toggle(narrow.matches?"open":"collapsed");expanded()});
$("#navigator").addEventListener("click",function(e){if(e.target.closest("a"))close()});
$(".skip").addEventListener("click",close);
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&root.classList.contains("open")){close();button.focus()}});

/* Lingua scelta dal menu: vale anche per la pagina principale e per gli indirizzi senza lingua */
$(".lang").addEventListener("click",function(e){var a=e.target.closest("a");if(a)save("site-lang",a.hreflang)});

/* Tema chiaro, scuro o automatico */
[].forEach.call(document.querySelectorAll("[name=scheme]"),function(r){
r.checked=r.value===(root.dataset.scheme||"auto");
r.addEventListener("change",function(){root.dataset.scheme=r.value;save("docs-scheme",r.value)});
});

/* I dati si scaricano solo quando si usa il campo */
var load=function(field,url,run){
var data=null,asked=false,ask=function(){
if(asked)return;asked=true;
fetch(url).then(function(r){return r.json()}).then(function(d){data=d;run(data)}).catch(function(){asked=false});
};
field.addEventListener("focus",ask);
field.addEventListener("input",function(){ask();run(data)});
};

var tree=$(".tree");
if(tree){
/* Porta in vista il tipo aperto */
var current=tree.querySelector("li>[aria-current]");
if(current&&current.offsetTop>tree.clientHeight/2)tree.scrollTop=current.offsetTop-tree.clientHeight/3;
/* Nelle dichiarazioni i tipi del progetto diventano link: nei blocchi di codice Markdown non si possono scrivere */
var types={};
[].forEach.call(tree.querySelectorAll(".group>ul>li>a:not([aria-current])"),function(a){types[a.textContent]=a.href});
[].forEach.call(document.querySelectorAll("main pre span"),function(s){
if(s.firstElementChild||!types.hasOwnProperty(s.textContent))return;
var a=document.createElement("a");a.href=types[s.textContent];a.textContent=s.textContent;s.replaceChildren(a);
});
/* DocC: il filtro mostra i tipi e i membri con quel nome */
var filter=$(".filter input"),full=tree.innerHTML;
load(filter,$("#navigator").dataset.index,function(index){
var list=words(filter.value),n=0;
tree.innerHTML=full;
if(!list.length)return say(null);
[].forEach.call(tree.querySelectorAll(".group"),function(s){
[].forEach.call(s.querySelectorAll(".group>ul>li"),function(li){
var a=li.firstElementChild,own=has(a.textContent,list),old=li.querySelector("ul"),ul=document.createElement("ul");
((index||{})[a.textContent]||[]).forEach(function(m){
if(!has(m[1],list))return;
var i=document.createElement("li"),l=document.createElement("a");
l.className=m[0];l.textContent=m[1];l.href=a.pathname+"#"+m[2];i.appendChild(l);ul.appendChild(i);n++;
});
if(old)old.remove();
if(ul.firstChild)li.appendChild(ul);
if(own)n++;else if(!ul.firstChild)li.remove();
});
if(!s.querySelector("li"))s.remove();
});
say(n);
});
return;
}

/* pdoc: i risultati della ricerca prendono il posto della pagina */
var search=$("#search"),main=$("main"),page=[].slice.call(main.childNodes),here=search.dataset.index.replace("search.json","");
load(search,search.dataset.index,function(index){
var list=words(search.value);
if(!list.length){main.replaceChildren.apply(main,page);return say(null)}
if(!index)return;
var text=document.createElement("div"),score=function(r){
text.innerHTML=r[3];
var name=r[1]||r[0];
return has(name,list)?2:has(r[0]+" "+name+" "+text.textContent,list)?1:0;
},found=index.map(function(r){return[score(r),r]}).filter(function(x){return x[0]}).sort(function(a,b){return b[0]-a[0]});
/* Il titolo della pagina, solo per gli screen reader: quello visibile è stato tolto insieme al resto */
var title=document.createElement("h1");title.className="hidden";title.textContent=search.dataset.title;
main.replaceChildren.apply(main,[title].concat(found.map(function(x){
var r=x[1],s=document.createElement("section");
s.innerHTML='<div class="attr"><h2><a></a></h2></div><div class="docstring">'+r[3]+"</div>";
var a=s.querySelector("a");a.href=here+r[0]+".html"+(r[1]?"#"+r[1]:"");a.textContent=r[0]+(r[1]?"."+r[1]:"");
return s;
})));
say(found.length);
});
main.addEventListener("click",function(e){if(search.value&&e.target.closest("a")){search.value="";main.replaceChildren.apply(main,page);say(null)}});
})();
