/* ===================================================================
   IMAGE MEDIA — shared behaviour
   Injects nav + footer, runs animations, renders dynamic content.
   =================================================================== */
(function(){
"use strict";
var D=window.IM||{};
var CDN=D.CDN||"";
var $=function(s,c){return (c||document).querySelector(s);};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));};
var img=function(p,w){if(p&&p.indexOf("assets/images/sq-migration/")===0&&w&&w<=1000)return p.replace(/-2000w\./,"-900w.");if(p&&p.indexOf("assets/")===0)return p;return CDN+p+"?format="+(w||1200)+"w";};
var page=document.body.getAttribute("data-page")||"home";
var T=(window.I18N&&window.I18N.t)?window.I18N.t:function(k){return k;};

/* ---------------- NAV + FOOTER ---------------- */
var NAVLINKS=[
  ["events.html","nav.events","events"],
  ["portfolio.html","nav.portfolio","portfolio"],
  ["surf.html","nav.surf","surf"],
  ["motors/","nav.motors","motors"],
  ["organizers.html","nav.organizers","organizers"],
  ["academy.html","nav.academy","academy"],
  ["about.html","nav.about","about"]
];
function brand(href){
  return '<a class="brand" href="'+href+'" aria-label="Image Media home">'+
    '<img class="brand-logo" src="Logos/Imagemedia_Horizontal_Branca.png" alt="Image Media — Frame by Frame" />'+
    '</a>';
}
function buildNav(){
  var nav=$("#siteNav"); if(!nav)return;
  var links=NAVLINKS.map(function(l){
    var act=(l[2]===page||(page==="photographer"&&l[2]==="stock"))?" active":"";
    return '<a href="'+l[0]+'" class="'+act.trim()+'">'+T(l[1])+'</a>';
  }).join("");
  var switcher=(window.I18N&&window.I18N.switcherHTML)?window.I18N.switcherHTML():"";
  nav.innerHTML=brand("index.html")+
    '<div class="nav-links" id="navLinks">'+links+'</div>'+
    '<div class="nav-cta">'+
      switcher+
      '<a href="organizers.html#contact" class="btn btn-primary btn-sm">'+T("nav.partner")+'</a>'+
      '<button class="burger" id="burger" aria-label="Menu"><span></span><span></span><span></span></button>'+
    '</div>';
  if(window.I18N&&window.I18N.wireSwitcher)window.I18N.wireSwitcher(nav);
}
function buildFooter(){
  var f=$("#siteFoot"); if(!f)return;
  f.innerHTML='<div class="container">'+
    '<div class="foot-top">'+
      '<div class="foot-brand">'+brand("index.html")+
        '<p>'+T("footer.tagline")+'</p></div>'+
      '<div class="foot-col"><h5>'+T("footer.spacesHeading")+'</h5>'+
        '<a href="events.html">'+T("footer.spaces.events")+'</a>'+
        '<a href="surf.html">'+T("footer.spaces.surf")+'</a>'+
        '<a href="organizers.html">'+T("footer.spaces.organizers")+'</a>'+
        '<a href="academy.html">'+T("footer.spaces.academy")+'</a>'+
        '<a href="about.html">'+T("footer.spaces.about")+'</a></div>'+
      '<div class="foot-col"><h5>'+T("footer.contactHeading")+'</h5>'+
        '<a href="mailto:contact@imagemedia.one">contact@imagemedia.one</a>'+
        '<a href="tel:+34600680630">+34 600 68 06 30</a>'+
        '<a href="https://www.instagram.com/IMAGEMEDIA.ONE" target="_blank" rel="noopener">'+T("footer.instagram")+'</a>'+
        '<a href="https://fotop.com/?pais=es&lang=en" target="_blank" rel="noopener">'+T("footer.galleries")+'</a></div>'+
    '</div>'+
    '<div class="foot-bottom">'+
      '<p>'+T("footer.copyright")+'</p>'+
      '<span class="foot-badge">'+T("footer.badge")+'</span>'+
    '</div></div>';
}

/* ---------------- NAV behaviour ---------------- */
function navBehaviour(){
  var nav=$("#siteNav"); if(!nav)return;
  function onScroll(){nav.classList.toggle("scrolled",window.scrollY>40);}
  onScroll(); window.addEventListener("scroll",onScroll);
  var b=$("#burger");
  if(b)b.addEventListener("click",function(){nav.classList.toggle("open");});
  $$("#navLinks a").forEach(function(a){
    a.addEventListener("click",function(){nav.classList.remove("open");});
  });
}

/* ---------------- reveal on scroll ---------------- */
var revealIO=new IntersectionObserver(function(es){
  es.forEach(function(e){
    if(e.isIntersecting){e.target.classList.add("in");revealIO.unobserve(e.target);}
  });
},{threshold:.12});
function observeReveals(){
  $$(".reveal:not(.in)").forEach(function(el){revealIO.observe(el);});
}

/* ---------------- count up ---------------- */
var countIO=new IntersectionObserver(function(es){
  es.forEach(function(e){
    if(!e.isIntersecting)return;
    var el=e.target,target=+el.getAttribute("data-target"),dur=1400,t0=performance.now();
    (function tick(now){
      var p=Math.min((now-t0)/dur,1),eased=1-Math.pow(1-p,3);
      el.textContent=Math.round(target*eased);
      if(p<1)requestAnimationFrame(tick);
    })(t0);
    countIO.unobserve(el);
  });
},{threshold:.5});
function observeCounts(){$$("[data-target]").forEach(function(el){countIO.observe(el);});}

/* ---------------- marquee + photo strips ---------------- */
function fillMarquee(){
  var m=$("#marquee"); if(!m||!D.SPORTS)return;
  var one=D.SPORTS.map(function(s){return "<span>"+s+"</span>";}).join("");
  m.innerHTML=one+one;
}
function fillStrips(){
  $$(".pstrip").forEach(function(strip){
    var which=strip.getAttribute("data-strip")==="b"?D.STRIP_B:D.STRIP_A;
    var track=$(".pstrip-track",strip); if(!track||!which)return;
    var html=which.concat(which).map(function(p){
      return '<img src="'+img(p,520)+'" alt="" loading="lazy">';
    }).join("");
    track.innerHTML=html;
  });
}

/* ---------------- hero intro ---------------- */
function heroReady(){
  var h=$(".hero");
  if(h){window.addEventListener("load",function(){h.classList.add("ready");});
        setTimeout(function(){h.classList.add("ready");},650);}
}

/* ---------------- LIGHTBOX ---------------- */
var lbList=[],lbIndex=0,lbEl,lbImg;
function buildLightbox(){
  var d=document.createElement("div");
  d.className="lightbox";d.id="lightbox";d.setAttribute("aria-hidden","true");
  d.innerHTML='<button class="lb-close" aria-label="Close">&times;</button>'+
    '<button class="lb-nav lb-prev" aria-label="Previous">&#8249;</button>'+
    '<img alt="">'+
    '<button class="lb-nav lb-next" aria-label="Next">&#8250;</button>';
  document.body.appendChild(d);
  lbEl=d;lbImg=$("img",d);
  $(".lb-close",d).addEventListener("click",closeLb);
  $(".lb-prev",d).addEventListener("click",function(e){e.stopPropagation();moveLb(-1);});
  $(".lb-next",d).addEventListener("click",function(e){e.stopPropagation();moveLb(1);});
  d.addEventListener("click",function(e){if(e.target===d)closeLb();});
  window.addEventListener("keydown",function(e){
    if(!lbEl.classList.contains("open"))return;
    if(e.key==="Escape")closeLb();
    if(e.key==="ArrowLeft")moveLb(-1);
    if(e.key==="ArrowRight")moveLb(1);
  });
}
function openLb(list,i){lbList=list;lbIndex=i;lbImg.src=lbList[i];lbEl.classList.add("open");}
function moveLb(d){lbIndex=(lbIndex+d+lbList.length)%lbList.length;lbImg.src=lbList[lbIndex];}
function closeLb(){lbEl.classList.remove("open");}

/* ---------------- EVENTS page ---------------- */
var evStatus="all",evCat="all",evQuery="";
function eventCard(e){
  return '<article class="ev-card reveal">'+
    '<a href="'+e.url+'" target="_blank" rel="noopener" class="ev-thumb">'+
      '<img src="'+img(e.img,900)+'" alt="'+e.n+'" loading="lazy">'+
      '<span class="ev-status '+e.s+'">'+(e.s==="ready"?T("ev.ready"):T("ev.upcoming"))+'</span>'+
      '<span class="ev-cat">'+e.c+'</span></a>'+
    '<div class="ev-body">'+
      '<span class="ev-date">'+e.d+'</span>'+
      '<h3 class="ev-name">'+e.n+'</h3>'+
      '<span class="ev-loc">&#9678; '+e.loc+'</span>'+
      '<a href="'+e.url+'" target="_blank" rel="noopener" class="ev-link">'+
        (e.s==="ready"?T("ev.viewGallery"):T("ev.eventDetails"))+' <span class="arw">&rarr;</span></a>'+
    '</div></article>';
}
function renderEvents(){
  var grid=$("#evGrid"); if(!grid)return;
  var list=D.EVENTS.filter(function(e){
    var okS=evStatus==="all"||e.s===evStatus;
    var okC=evCat==="all"||e.c===evCat;
    var okQ=!evQuery||(e.n+" "+e.loc+" "+e.c).toLowerCase().indexOf(evQuery)>-1;
    return okS&&okC&&okQ;
  }).sort(function(a,b){
    if(a.s!==b.s)return a.s==="upcoming"?-1:1;
    return a.s==="upcoming"?a.iso.localeCompare(b.iso):b.iso.localeCompare(a.iso);
  });
  var c=$("#evCount");
  if(c)c.textContent=list.length+" "+(list.length===1?T("ev.countSingular"):T("ev.countPlural"));
  grid.innerHTML=list.length?list.map(eventCard).join(""):
    '<div class="ev-empty">'+T("ev.empty")+'</div>';
  observeReveals();
}
function initEvents(){
  if(!$("#evGrid"))return;
  renderEvents();
  var s=$("#evSearch");
  if(s)s.addEventListener("input",function(e){evQuery=e.target.value.toLowerCase().trim();renderEvents();});
  $$("#evStatus .chip").forEach(function(c){
    c.addEventListener("click",function(){
      $$("#evStatus .chip").forEach(function(x){x.classList.remove("active");});
      c.classList.add("active");evStatus=c.getAttribute("data-v");renderEvents();
    });
  });
  $$("#evCats .chip").forEach(function(c){
    c.addEventListener("click",function(){
      $$("#evCats .chip").forEach(function(x){x.classList.remove("active");});
      c.classList.add("active");evCat=c.getAttribute("data-v");renderEvents();
    });
  });
}

/* ---------------- SURF page ---------------- */
function renderSurf(){
  var grid=$("#surfGrid"); if(!grid)return;
  grid.innerHTML=D.SURF.map(function(s){
    return '<article class="ev-card reveal">'+
      '<a href="'+s.url+'" target="_blank" rel="noopener" class="ev-thumb">'+
        '<img src="'+img(s.img,900)+'" alt="'+s.n+'" loading="lazy">'+
        '<span class="ev-status ready">'+T("surf.galleryOpen")+'</span></a>'+
      '<div class="ev-body">'+
        '<span class="ev-date">'+T("surf.surfSchool")+'</span>'+
        '<h3 class="ev-name">'+s.n+'</h3>'+
        '<span class="ev-loc">&#9678; '+s.sub+'</span>'+
        '<a href="'+s.url+'" target="_blank" rel="noopener" class="ev-link">'+T("surf.findPhotos")+' <span class="arw">&rarr;</span></a>'+
      '</div></article>';
  }).join("");
  observeReveals();
}

/* ---------------- STOCK GALLERY ---------------- */
function avatar(p){
  var src=p.portrait||(p.photos&&p.photos.length?img(p.photos[0],600):null);
  return '<span class="ava">'+(src?
    '<img src="'+src+'" alt="'+p.name+'">':
    '<span class="mono">'+p.initials+'</span>')+'</span>';
}
function renderShooters(){
  var grid=$("#shooterGrid"); if(!grid)return;
  grid.innerHTML=D.PHOTOGRAPHERS.map(function(p){
    return '<a class="shooter reveal" href="photographer.html?id='+p.id+'">'+
      avatar(p)+
      '<span class="shooter-name">'+p.name+'</span>'+
      '<span class="shooter-tag">'+p.tag+'</span>'+
      '<span class="shooter-view">'+T("stock.viewPortfolio")+' <span class="arw">&rarr;</span></span>'+
    '</a>';
  }).join("");
  observeReveals();
}

/* ---------------- PHOTOGRAPHER PROFILE ---------------- */
function renderProfile(){
  var mount=$("#profileMount"); if(!mount)return;
  var qs=new URLSearchParams(window.location.search);
  var id=qs.get("id");
  var p=null,i;
  for(i=0;i<D.PHOTOGRAPHERS.length;i++){if(D.PHOTOGRAPHERS[i].id===id){p=D.PHOTOGRAPHERS[i];break;}}
  if(!p)p=D.PHOTOGRAPHERS[0];
  document.title=p.name+" — Stock Gallery — IMAGE MEDIA";
  var full=p.photos.map(function(ph){return img(ph,2000);});
  var shots=p.photos.map(function(ph,idx){
    return '<figure class="pf-shot" data-i="'+idx+'">'+
      '<img src="'+img(ph,1000)+'" alt="'+p.name+' photograph '+(idx+1)+'" loading="lazy"></figure>';
  }).join("");
  mount.innerHTML=
    '<a href="stock.html" class="backlink">'+T("profile.backlink")+'</a>'+
    '<div class="profile-head reveal">'+avatar(p)+
      '<div><div class="profile-tag">'+p.tag+'</div>'+
      '<h1 class="profile-name display">'+p.name+'</h1></div></div>'+
    '<p class="profile-bio reveal">'+p.bio+'</p>'+
    '<div class="profile-meta reveal">'+
      '<div><div class="k">'+T("profile.basedIn")+'</div><div class="v">'+p.based+'</div></div>'+
      '<div><div class="k">'+T("profile.since")+'</div><div class="v">'+p.since+'</div></div>'+
      '<div><div class="k">'+T("profile.specialty")+'</div><div class="v">'+p.tag+'</div></div>'+
    '</div>'+
    '<div class="profile-photos reveal" id="profilePhotos" style="margin-top:46px">'+shots+'</div>'+
    '<div class="profile-cta reveal">'+
      '<div><h3>'+T("profile.collectionHeading")+'</h3>'+
      '<p>'+T("profile.collectionDesc",{name:p.name.split(" ")[0]})+'</p></div>'+
      '<a href="'+(D.FOTOP)+'" target="_blank" rel="noopener" class="btn btn-primary">'+T("profile.viewAllBtn")+'</a>'+
    '</div>';
  $$("#profilePhotos .pf-shot").forEach(function(el){
    el.addEventListener("click",function(){openLb(full,+el.getAttribute("data-i"));});
  });
  observeReveals();
}


/* ---------------- PORTFOLIO ---------------- */
function renderPortfolio(){
  var grid=$("#portfolioGrid"); if(!grid)return;
  var panel=$("#portfolioFilters");
  var cats=D.PORTFOLIO_CATS||[];
  var imgs=D.PORTFOLIO_IMAGES||{};

  function thumbSrc(slug,file){
    return img("assets/images/portfolio/"+slug+"/"+file.replace(/\.jpg$/,"-thumb.jpg"));
  }
  function fullSrc(slug,file){
    return img("assets/images/portfolio/"+slug+"/"+file);
  }
  function countLabel(n){
    return T("portfolio.photoCount").replace("{n}",n);
  }

  function renderAlbums(){
    grid.className="pf-albums";
    if(panel) panel.innerHTML="";
    grid.innerHTML = cats.map(function(c){
      var list=imgs[c.slug]||[];
      var cover=list[0]||"";
      return '<div class="pf-album" data-slug="'+c.slug+'">'+
        '<img src="'+thumbSrc(c.slug,cover)+'" alt="Image Media '+c.slug.replace(/-/g," ")+' coverage" loading="lazy">'+
        '<span class="pf-album-count">'+countLabel(list.length)+'</span>'+
        '<span class="pf-album-name">'+T("portfolio.cat."+c.key)+'</span>'+
        '<span class="pf-album-view">'+T("portfolio.gallery.eyebrow")+' <span class="arw">&rarr;</span></span>'+
      '</div>';
    }).join("");
    $$(".pf-album",grid).forEach(function(el){
      el.addEventListener("click",function(){
        location.hash="gallery="+el.getAttribute("data-slug");
      });
    });
  }

  function renderDetail(slug){
    var cat=null;
    for(var i=0;i<cats.length;i++){ if(cats[i].slug===slug){ cat=cats[i]; break; } }
    if(!cat){ location.hash="gallery"; return; }
    var list=imgs[slug]||[];
    var full=list.map(function(f){return fullSrc(slug,f);});

    if(panel){
      panel.innerHTML =
        '<button class="pf-back" id="pfBack">&larr; '+T("portfolio.back")+'</button>'+
        '<div class="pf-detail-head"><h3>'+T("portfolio.cat."+cat.key)+'</h3><span>'+countLabel(list.length)+'</span></div>';
      $("#pfBack",panel).addEventListener("click",function(){ location.hash="gallery"; });
    }
    grid.className="profile-photos";
    grid.innerHTML = list.map(function(f,idx){
      return '<figure class="pf-shot" data-i="'+idx+'">'+
        '<img src="'+thumbSrc(slug,f)+'" alt="Image Media '+slug.replace(/-/g," ")+' coverage" loading="lazy"></figure>';
    }).join("");
    $$(".pf-shot",grid).forEach(function(el){
      el.addEventListener("click",function(){openLb(full,+el.getAttribute("data-i"));});
    });
  }

  function route(){
    var h=location.hash.replace(/^#/,"");
    if(h.indexOf("gallery=")===0){
      renderDetail(h.slice("gallery=".length));
    } else {
      renderAlbums();
    }
  }
  window.addEventListener("hashchange",route);
  route();
}

/* ---------------- INIT ---------------- */
buildNav();
buildFooter();
buildLightbox();
navBehaviour();
fillMarquee();
fillStrips();
heroReady();
initEvents();
renderSurf();
renderShooters();
renderProfile();
renderPortfolio();
observeReveals();
observeCounts();

/* contact forms (any page) */
$$("form[data-contact]").forEach(function(f){
  f.addEventListener("submit",function(e){
    e.preventDefault();
    var el=f.elements,g=function(n){return el[n]?(""+el[n].value).trim():"";};
    var subject=encodeURIComponent("Event coverage enquiry — "+(g("org")||"New enquiry"));
    var body=encodeURIComponent(
      "Name: "+g("name")+"\nOrganisation / event: "+g("org")+"\nEmail: "+g("email")+
      "\nEvent type: "+g("etype")+"\n\nMessage:\n"+g("msg"));
    window.location.href="mailto:contact@imagemedia.one?subject="+subject+"&body="+body;
  });
});
})();

/* ===================================================================
   IMAGE MEDIA — Premium micro-interactions
   Custom cursor · scroll progress · film grain · magnetic buttons
   =================================================================== */
(function(){
"use strict";

/* ---- only on pointer (non-touch) devices ---- */
var isFine=(window.matchMedia&&window.matchMedia("(pointer:fine)").matches);
var prefersReduced=(window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce)").matches);

/* ---- scroll progress bar ---- */
var prog=document.createElement("div");
prog.id="im-progress";
document.body.appendChild(prog);
function updateProgress(){
  var s=document.documentElement,h=s.scrollHeight-s.clientHeight;
  prog.style.width=(h>0?(s.scrollTop/h*100):0)+"%";
}
window.addEventListener("scroll",updateProgress,{passive:true});

/* ---- custom cursor ---- */
if(isFine&&!prefersReduced){
  var dot=document.createElement("div");dot.id="im-dot";document.body.appendChild(dot);
  var ring=document.createElement("div");ring.id="im-ring";document.body.appendChild(ring);

  var mx=window.innerWidth/2,my=window.innerHeight/2;
  var rx=mx,ry=my;
  var hoverable="a,button,.btn,label,input,select,textarea,[role=button],.shooter,.pf-shot,.ev-thumb";

  document.addEventListener("mousemove",function(e){
    mx=e.clientX;my=e.clientY;
    dot.style.left=mx+"px";dot.style.top=my+"px";
  });
  document.addEventListener("mousedown",function(){document.body.classList.add("cursor-down");});
  document.addEventListener("mouseup",function(){document.body.classList.remove("cursor-down");});
  document.addEventListener("mouseover",function(e){
    if(e.target.closest(hoverable))document.body.classList.add("cursor-hover");
  });
  document.addEventListener("mouseout",function(e){
    if(e.target.closest(hoverable))document.body.classList.remove("cursor-hover");
  });

  /* lerp ring */
  var raf;
  function lerpRing(){
    rx+=(mx-rx)*.14;
    ry+=(my-ry)*.14;
    ring.style.left=rx+"px";ring.style.top=ry+"px";
    raf=requestAnimationFrame(lerpRing);
  }
  lerpRing();

  /* hide when mouse leaves window */
  document.addEventListener("mouseleave",function(){dot.style.opacity="0";ring.style.opacity="0";});
  document.addEventListener("mouseenter",function(){dot.style.opacity="1";ring.style.opacity="1";});
}

/* ---- film grain (canvas, very subtle) ---- */
if(!prefersReduced){
  var grainDiv=document.createElement("div");grainDiv.id="im-grain";
  var gc=document.createElement("canvas");gc.width=256;gc.height=256;
  grainDiv.appendChild(gc);document.body.appendChild(grainDiv);
  var ctx=gc.getContext("2d");
  var frame=0;
  function drawGrain(){
    frame++;
    if(frame%3===0){/* update every 3 frames ~20fps */
      var id=ctx.createImageData(256,256);
      var d=id.data;
      for(var i=0;i<d.length;i+=4){
        var v=Math.random()*255|0;
        d[i]=v;d[i+1]=v;d[i+2]=v;d[i+3]=38;
      }
      ctx.putImageData(id,0,0);
      gc.style.transform="translate("+(Math.random()*8-4|0)+"px,"+(Math.random()*8-4|0)+"px)";
    }
    requestAnimationFrame(drawGrain);
  }
  drawGrain();
}

/* ---- magnetic buttons ---- */
if(isFine&&!prefersReduced){
  document.querySelectorAll(".btn-primary").forEach(function(btn){
    btn.addEventListener("mousemove",function(e){
      var r=btn.getBoundingClientRect();
      var dx=e.clientX-(r.left+r.width/2);
      var dy=e.clientY-(r.top+r.height/2);
      btn.style.transform="translateY(-2px) translate("+(dx*.12)+"px,"+(dy*.12)+"px)";
      btn.style.boxShadow="0 8px 28px rgba(230,71,13,.35),0 2px 8px rgba(230,71,13,.2)";
    });
    btn.addEventListener("mouseleave",function(){
      btn.style.transform="";btn.style.boxShadow="";
    });
  });
}

/* ---- stat number pop on count finish ---- */
/* Observe counts and add a visual pop when the number lands */
document.querySelectorAll("[data-target]").forEach(function(el){
  var io=new IntersectionObserver(function(es){
    if(!es[0].isIntersecting)return;
    var dur=1400;
    setTimeout(function(){el.classList.add("popped");setTimeout(function(){el.classList.remove("popped");},400);},dur);
    io.unobserve(el);
  },{threshold:.5});
  io.observe(el);
});

})();
