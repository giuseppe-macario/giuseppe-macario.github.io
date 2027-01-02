
/* Statistiche: carica StatCounter una volta sola, al primo segno di un visitatore vero, cioè un'interazione
   oppure SECONDS secondi di pagina visibile. sc_project e sc_security sono nella pagina.
   Chi non ha JavaScript è contato dall'immagine in <noscript>. */
(function(){
var SECONDS=2,URL="https://www.statcounter.com/counter/counter.js",
signs=["pointermove","pointerdown","wheel","keydown"],ticks=0,from=null,
/* Cubot è una marca di telefoni, non un bot */
agent=navigator.userAgent.replace(/cubot/ig,"");
if(navigator.webdriver||/bot|crawl|spider|headless|lighthouse/i.test(agent))return;

/* Scarica subito il file senza eseguirlo: così la visita è registrata anche se chi interagisce esce subito dopo */
var l=document.createElement("link");l.rel="preload";l.as="script";l.href=URL;document.head.appendChild(l);

var count=function(){
clearInterval(timer);
signs.forEach(function(n){removeEventListener(n,sign,true)});
var s=document.createElement("script");s.src=URL;document.body.appendChild(s);
},
/* Il browser può emettere un pointermove al caricamento, a mouse fermo: conta solo se la posizione cambia */
sign=function(e){
if(document.visibilityState!=="visible")return;
if(e.type==="pointermove"){
var at=e.screenX+","+e.screenY;
if(from===null)from=at;
if(from===at)return;
}
count();
},
/* Le schede in background non avanzano: il tempo parte quando la pagina è visibile */
timer=setInterval(function(){if(document.visibilityState==="visible"&&++ticks>=SECONDS*4)count()},250);
signs.forEach(function(n){addEventListener(n,sign,{capture:true,passive:true})});
})();
