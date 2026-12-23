/* ===================================================================
   IMAGE MEDIA — shared data
   Photos are served as local, existing public website renditions.
   Stock Gallery photographers are placeholder concepts — swap freely.
   =================================================================== */
window.IM = {
  CDN: "",
  FOTOP: "https://imagemedia.fotop.com",

  SPORTS: ["Marathon","Trail Running","Road Cycling","Gravel","Triathlon","OCR",
           "Hyrox","CrossFit","Surf","Motocross","Jiu-Jitsu","Volleyball",
           "Beach Tennis","Equestrian","Athletics"],

  /* ---- events covered / upcoming ---- */
  EVENTS: [
    {n:"Cursa Ciutat de Vilanova",c:"Running",loc:"Vilanova i la Geltrú, Spain",d:"18 May 2026",iso:"2026-05-18",s:"ready",url:"https://www.imagemedia.one/events/cursa-ciutat-de-vilanova",img:"assets/images/sq-migration/91427b47-2f62-4580-a68e-67e5d546e93f-2000w.jpg"},
    {n:"Ganxet Gravel Reus",c:"Cycling",loc:"Reus, Spain",d:"17 May 2026",iso:"2026-05-17",s:"ready",url:"https://www.imagemedia.one/events/ganxet-gravel-reus",img:"assets/images/sq-migration/0800eee7-eb58-43d1-96fb-3c6bee142f54-2000w.jpg"},
    {n:"Trail Rota dos Piratas",c:"Trail",loc:"Portugal",d:"17 May 2026",iso:"2026-05-17",s:"ready",url:"https://www.imagemedia.one/events/trail-rota-dos-piratas",img:"assets/images/sq-migration/e768fc34-c32d-4ab2-a164-9730637ef3b3-2000w.jpg"},
    {n:"Delphi Half Marathon",c:"Running",loc:"Ireland",d:"16 May 2026",iso:"2026-05-16",s:"ready",url:"https://www.imagemedia.one/events/delphi-half-marathon",img:"assets/images/sq-migration/5562fa46-6ed7-4052-bfa9-f1e70477a885-2000w.jpg"},
    {n:"Gran Fondo València",c:"Cycling",loc:"València, Spain",d:"1–2 May 2026",iso:"2026-05-01",s:"ready",url:"https://www.imagemedia.one/events/gran-fondo-valencia",img:"assets/images/sq-migration/cc75a17b-4331-4076-bddb-e28075d93ab7-2000w.jpg"},
    {n:"Hurbax Valladolid",c:"OCR",loc:"Valladolid, Spain",d:"25 Apr 2026",iso:"2026-04-25",s:"ready",url:"https://www.imagemedia.one/events/hurbax-valladolid",img:"assets/images/sq-migration/f976ce78-6a49-4f14-a0eb-36ff3cd93c98-2000w.jpg"},
    {n:"Valencia Throwdown",c:"Functional",loc:"València, Spain",d:"22–24 May 2026",iso:"2026-05-22",s:"upcoming",url:"https://www.imagemedia.one/events/valencia-throwdown",img:"assets/images/sq-migration/b216261b-5833-4b05-a7d4-ac410d5f155b-2000w.jpg"},
    {n:"Tri 100 Llanes",c:"Triathlon",loc:"Llanes, Spain",d:"24 May 2026",iso:"2026-05-24",s:"upcoming",url:"https://www.imagemedia.one/events/tri10llanes",img:"assets/images/sq-migration/8182e9f1-3a74-4563-9a94-f02541c4063e-2000w.jpg"},
    {n:"OCR European Championships",c:"OCR",loc:"Europe",d:"28–31 May 2026",iso:"2026-05-28",s:"upcoming",url:"https://www.imagemedia.one/events/ocr-european-championships",img:"assets/images/sq-migration/e768fc34-c32d-4ab2-a164-9730637ef3b3-2000w.jpg"},
    {n:"Italian Showdown® 2026",c:"Functional",loc:"Italy",d:"29–31 May 2026",iso:"2026-05-29",s:"upcoming",url:"https://www.imagemedia.one/events/italian-showdown-2026-",img:"assets/images/sq-migration/50e75b22-f35d-4d46-aa12-57b807cc8a4d-2000w.jpg"},
    {n:"La Magia del Grial",c:"Trail",loc:"València, Spain",d:"30 May 2026",iso:"2026-05-30",s:"upcoming",url:"https://www.imagemedia.one/events/la-magia-del-grial",img:"assets/images/sq-migration/b6bcbe9e-60f8-434c-afdd-7c5d894a8dd1-2000w.jpg"},
    {n:"II Avynt Hyrox Simulation",c:"Functional",loc:"Spain",d:"30 May 2026",iso:"2026-05-30",s:"upcoming",url:"https://www.imagemedia.one/events/ihl2dbribk5pmo7egx2sw71cuf0igv",img:"assets/images/sq-migration/6ddec230-a7d4-4dc7-8384-a7e9fa2929e5-2000w.jpg"},
    {n:"Santyago 10K",c:"Running",loc:"Spain",d:"30 May 2026",iso:"2026-05-30",s:"upcoming",url:"https://www.imagemedia.one/events/la-magia-del-gria",img:"assets/images/sq-migration/e58f3214-e7a8-44d1-8d1f-78659770cf48-2000w.jpg"},
    {n:"Hurbax Oviedo",c:"OCR",loc:"Oviedo, Spain",d:"13 Jun 2026",iso:"2026-06-13",s:"upcoming",url:"https://www.imagemedia.one/events/hurbax-oviedo",img:"assets/images/sq-migration/6c74a584-3517-4053-8f35-dbc306c1daed-2000w.jpg"},
    {n:"10K Marín",c:"Running",loc:"Marín, Spain",d:"14 Jun 2026",iso:"2026-06-14",s:"upcoming",url:"https://www.imagemedia.one/events/10k-marn",img:"assets/images/sq-migration/5562fa46-6ed7-4052-bfa9-f1e70477a885-2000w.jpg"},
    {n:"Chandrexa Trail 2026",c:"Trail",loc:"Galicia, Spain",d:"21 Jun 2026",iso:"2026-06-21",s:"upcoming",url:"https://www.imagemedia.one/events/dw8zqog02m3pjahh8yg318hdy2vm6o",img:"assets/images/sq-migration/e768fc34-c32d-4ab2-a164-9730637ef3b3-2000w.jpg"}
  ],

  /* ---- surf schools (galleries on Fotop) ---- */
  SURF: [
    {n:"Fish School",sub:"Facial-recognition gallery",url:"https://fishsurfschool.fotop.com",img:"assets/images/sq-migration/08633583-b3b7-47e9-ad84-285423a3ccee-2000w.jpg"},
    {n:"Surf Training",sub:"Facial-recognition gallery",url:"https://surftrainingschool.fotop.com",img:"assets/images/sq-migration/842bfdac-888c-4fdb-9f63-f259b856ce16-2000w.jpg"},
    {n:"Flower Power",sub:"Facial-recognition gallery",url:"https://flowerpower.fotop.com",img:"assets/images/sq-migration/01d2c822-d85d-45ad-b037-c2b02b68ecc2-2000w.jpg"},
    {n:"Onda Pura",sub:"Facial-recognition gallery",url:"https://ondapura.fotop.com",img:"assets/images/sq-migration/0dac0cba-d902-4ca6-9357-a998b488a8cd-2000w.jpg"},
    {n:"Surfing Life",sub:"Facial-recognition gallery",url:"https://surfinglifeclub.fotop.com",img:"assets/images/sq-migration/621208a7-d585-4a04-bb95-08833f3c7ccf-2000w.jpg"},
    {n:"Matosinhos Beach",sub:"Facial-recognition gallery",url:"https://imagemedia.fotop.com/fotos/eventos/index/evento/254671",img:"assets/images/sq-migration/c5283ad5-5d2d-456a-a712-f01682f84318-2000w.jpg"},
    {n:"Surf Aventura",sub:"Facial-recognition gallery",url:"https://imagemedia.fotop.com/fotos/eventos/index/evento/271991",img:"assets/images/sq-migration/680d8ee6-911e-4874-8841-cb139cea96a5-2000w.png"},
    {n:"Kiber",sub:"Facial-recognition gallery",url:"https://imagemedia.fotop.com/fotos/eventos/index/evento/286833",img:"assets/images/sq-migration/8c582688-c456-4345-84c1-282446419da9-2000w.png"},
    {n:"Sitges Surf Club",sub:"Facial-recognition gallery",url:"https://imagemedia.fotop.com/fotos/eventos/index/evento/286855",img:"assets/images/sq-migration/900ec39f-3f40-4651-b0fd-cf1ba5e770d2-2000w.png"},
    {n:"Escola Catalana de Surf",sub:"Facial-recognition gallery",url:"https://imagemedia.fotop.com/fotos/eventos/index/evento/289453",img:"assets/images/sq-migration/986aa527-e02c-4e7c-8107-30d643bea00b-2000w.png"},
    {n:"Shaka Surf Castell Defels",sub:"Facial-recognition gallery",url:"https://imagemedia.fotop.com/fotos/eventos/index/evento/292487",img:"assets/images/sq-migration/659f80ac-e7cc-464f-a661-d92247994b89-2000w.jpg"}
  ],

  /* ---- STOCK GALLERY ---- */
  PHOTOGRAPHERS: [
    {id:"eduardo-castro",name:"Eduardo Castro",initials:"EC",tag:"Cycling & Triathlon",
     based:"Portugal / Spain",since:"2019",
     portrait:"assets/images/Eduardo-Castro.jpg",
     bio:"Eduardo chases speed on two wheels and in open water. From gran fondos winding through mountains to triathlon transitions at dawn, he finds the decisive frame inside the effort — raw, precise and full of movement.",
     photos:[
       "assets/images/Cycling/EDU19DSV00448.jpg",
       "assets/images/Cycling/educastrosports_dia03_1063_182533_859316_181917.jpg",
       "assets/images/triathon/AY1Q0368.jpg",
       "assets/images/Cycling/educastrosport_dia01_0755_182533_859316_181917.jpg",
       "assets/images/Cycling/educastrosports_dia02_7312_182533_859316_181917.jpg",
       "assets/images/triathon/AY1Q1854.jpg"
     ]},
    {id:"anderson-yamada",name:"Anderson Yamada",initials:"AY",tag:"Sports Photography",
     portrait:"assets/images/Anderson-Yamada.jpg",
     bio:"",photos:[]},
    {id:"luis-moreira",name:"Luis Moreira",initials:"LM",tag:"Sports Photography",
     portrait:"assets/images/Luis-Moreira.jpg",
     bio:"",photos:[]},
    {id:"michael-alexandre",name:"Michael Alexandre",initials:"MA",tag:"Sports Photography",
     portrait:"assets/images/Michael-Alexandre.jpg",
     bio:"",photos:[]},
    {id:"paulo-nomade",name:"Paulo Nomade",initials:"PN",tag:"Sports Photography",
     portrait:"assets/images/Paulo-Nomade.jpg",
     bio:"",photos:[]},
    {id:"sergio-mendes",name:"Sergio Mendes",initials:"SM",tag:"Sports Photography",
     portrait:"assets/images/Sergio-Mendes.jpg",
     bio:"",photos:[]},
    {id:"marco-rivera",name:"Marco Rivera",initials:"MR",tag:"Trail & Endurance",
     based:"Porto, Portugal",since:"2019",
     bio:"Marco lives where the trail gets steepest. He chases endurance athletes across mountain ridges and forest singletrack, hunting the one frame that holds an entire race — the breath, the grit, the summit light.",
     photos:["assets/images/sq-migration/e768fc34-c32d-4ab2-a164-9730637ef3b3-2000w.jpg","assets/images/sq-migration/b6bcbe9e-60f8-434c-afdd-7c5d894a8dd1-2000w.jpg","assets/images/sq-migration/5562fa46-6ed7-4052-bfa9-f1e70477a885-2000w.jpg","assets/images/sq-migration/91427b47-2f62-4580-a68e-67e5d546e93f-2000w.jpg","assets/images/sq-migration/e58f3214-e7a8-44d1-8d1f-78659770cf48-2000w.jpg","assets/images/sq-migration/93b41c73-1bc1-4bf4-80b1-af2313011a65-2000w.jpg"]},
    {id:"lucia-ferran",name:"Lucía Ferrán",initials:"LF",tag:"Road & Gravel Cycling",
     based:"València, Spain",since:"2020",
     bio:"Lucía reads a peloton like a sentence. From dawn gran fondos to dust-blown gravel stages, she captures speed with a painter's eye for colour, line and the quiet effort behind every pedal stroke.",
     photos:["assets/images/sq-migration/8182e9f1-3a74-4563-9a94-f02541c4063e-2000w.jpg","assets/images/sq-migration/0800eee7-eb58-43d1-96fb-3c6bee142f54-2000w.jpg","assets/images/sq-migration/4d091cc0-0447-4e63-b127-55bad54a9747-2000w.jpg","assets/images/sq-migration/cc75a17b-4331-4076-bddb-e28075d93ab7-2000w.jpg","assets/images/sq-migration/e545c006-1bf2-440c-9a3f-821f72217807-2000w.jpg","assets/images/sq-migration/4a563127-0b87-47bf-80d8-e7e7c3c02740-2000w.jpg"]},
    {id:"andre-costa",name:"André Costa",initials:"AC",tag:"Motorsport & MTB",
     based:"Braga, Portugal",since:"2017",
     bio:"André thrives on mud, motion and noise. A specialist in downhill and motocross, he gets impossibly close to the action to deliver frames that feel as loud and fast as the moment itself.",
     photos:["assets/images/sq-migration/f976ce78-6a49-4f14-a0eb-36ff3cd93c98-2000w.jpg","assets/images/sq-migration/6c74a584-3517-4053-8f35-dbc306c1daed-2000w.jpg","assets/images/sq-migration/4a563127-0b87-47bf-80d8-e7e7c3c02740-2000w.jpg","assets/images/sq-migration/e545c006-1bf2-440c-9a3f-821f72217807-2000w.jpg","assets/images/sq-migration/0800eee7-eb58-43d1-96fb-3c6bee142f54-2000w.jpg","assets/images/sq-migration/cc75a17b-4331-4076-bddb-e28075d93ab7-2000w.jpg"]},
    {id:"sofia-marcal",name:"Sofia Marçal",initials:"SM",tag:"Combat & Indoor Sports",
     based:"Lisbon, Portugal",since:"2021",
     bio:"Sofia works the indoor arenas — mats, courts and stages where light is hard and emotion is harder. She is drawn to the split second of decision: the grip, the leap, the held breath before the point.",
     photos:["assets/images/sq-migration/50e75b22-f35d-4d46-aa12-57b807cc8a4d-2000w.jpg","assets/images/sq-migration/6ddec230-a7d4-4dc7-8384-a7e9fa2929e5-2000w.jpg","assets/images/sq-migration/d88327f0-128e-46f2-9614-994663ce8332-2000w.jpg","assets/images/sq-migration/d219f74b-1d16-4f7e-a0b9-32bcc5cb5d1a-2000w.jpg","assets/images/sq-migration/b216261b-5833-4b05-a7d4-ac410d5f155b-2000w.jpg","assets/images/sq-migration/d458293e-4755-4389-8571-c7692c266b5f-2000w.jpg"]},
    {id:"daniel-okafor",name:"Daniel Okafor",initials:"DO",tag:"Surf & Water",
     based:"Matosinhos, Portugal",since:"2018",
     bio:"Daniel shoots from the water more than the sand. Patient with tide and light, he frames surfers inside the wave — the line, the spray and the pure joy that follows a clean ride.",
     photos:["assets/images/sq-migration/84e215c4-7800-464a-9ff6-c7949282e0f7-2000w.jpg","assets/images/sq-migration/b6bcbe9e-60f8-434c-afdd-7c5d894a8dd1-2000w.jpg","assets/images/sq-migration/5562fa46-6ed7-4052-bfa9-f1e70477a885-2000w.jpg","assets/images/sq-migration/e768fc34-c32d-4ab2-a164-9730637ef3b3-2000w.jpg","assets/images/sq-migration/91427b47-2f62-4580-a68e-67e5d546e93f-2000w.jpg","assets/images/sq-migration/d458293e-4755-4389-8571-c7692c266b5f-2000w.jpg"]},
    {id:"helena-reis",name:"Helena Reis",initials:"HR",tag:"Athletics & Movement",
     based:"Madrid, Spain",since:"2022",
     bio:"Helena is fascinated by the body in motion. On the track and beyond it, she isolates form, rhythm and tension — clean, graphic frames that turn raw athletic effort into something close to dance.",
     photos:["assets/images/sq-migration/b216261b-5833-4b05-a7d4-ac410d5f155b-2000w.jpg","assets/images/sq-migration/e58f3214-e7a8-44d1-8d1f-78659770cf48-2000w.jpg","assets/images/sq-migration/91427b47-2f62-4580-a68e-67e5d546e93f-2000w.jpg","assets/images/sq-migration/150e3670-9b8e-4a38-8642-7a214a5f172d-2000w.jpg","assets/images/sq-migration/d219f74b-1d16-4f7e-a0b9-32bcc5cb5d1a-2000w.jpg","assets/images/sq-migration/93b41c73-1bc1-4bf4-80b1-af2313011a65-2000w.jpg"]}
  ],

  /* ---- ambient portfolio strips ---- */
  STRIP_A: ["assets/images/sq-migration/e545c006-1bf2-440c-9a3f-821f72217807-2000w.jpg","assets/images/sq-migration/b216261b-5833-4b05-a7d4-ac410d5f155b-2000w.jpg","assets/images/sq-migration/8182e9f1-3a74-4563-9a94-f02541c4063e-2000w.jpg","assets/images/sq-migration/f976ce78-6a49-4f14-a0eb-36ff3cd93c98-2000w.jpg","assets/images/sq-migration/e768fc34-c32d-4ab2-a164-9730637ef3b3-2000w.jpg","assets/images/sq-migration/93b41c73-1bc1-4bf4-80b1-af2313011a65-2000w.jpg","assets/images/sq-migration/6ddec230-a7d4-4dc7-8384-a7e9fa2929e5-2000w.jpg","assets/images/sq-migration/4d091cc0-0447-4e63-b127-55bad54a9747-2000w.jpg"],
  STRIP_B: ["assets/images/sq-migration/50e75b22-f35d-4d46-aa12-57b807cc8a4d-2000w.jpg","assets/images/sq-migration/91427b47-2f62-4580-a68e-67e5d546e93f-2000w.jpg","assets/images/sq-migration/0800eee7-eb58-43d1-96fb-3c6bee142f54-2000w.jpg","assets/images/sq-migration/d458293e-4755-4389-8571-c7692c266b5f-2000w.jpg","assets/images/sq-migration/5562fa46-6ed7-4052-bfa9-f1e70477a885-2000w.jpg","assets/images/sq-migration/150e3670-9b8e-4a38-8642-7a214a5f172d-2000w.jpg","assets/images/sq-migration/cc75a17b-4331-4076-bddb-e28075d93ab7-2000w.jpg","assets/images/sq-migration/d219f74b-1d16-4f7e-a0b9-32bcc5cb5d1a-2000w.jpg"],

  /* ---- portfolio showcase (added) ---- */
  PORTFOLIO_CATS: [
    {slug:"cycling",key:"cycling"},
    {slug:"triathlon",key:"triathlon"},
    {slug:"trail",key:"trail"},
    {slug:"running",key:"running"},
    {slug:"track-and-field",key:"trackfield"},
    {slug:"crossfit-hyrox",key:"crossfit"},
    {slug:"ocr",key:"ocr"},
    {slug:"martial-arts",key:"martialarts"},
    {slug:"kart",key:"kart"},
    {slug:"motorsport",key:"motorsport"},
    {slug:"motocross",key:"motocross"},
    {slug:"football",key:"football"},
    {slug:"rugby",key:"rugby"},
    {slug:"tennis",key:"tennis"},
    {slug:"beach-volleyball",key:"beachvolley"},
    {slug:"swimming",key:"swimming"},
    {slug:"canoeing",key:"canoeing"},
    {slug:"surf",key:"surf"},
    {slug:"sailing",key:"sailing"},
    {slug:"gymnastics",key:"gymnastics"},
    {slug:"hockey",key:"hockey"},
    {slug:"equestrian",key:"equestrian"},
    {slug:"canicross",key:"canicross"}
  ],
  PORTFOLIO_IMAGES: {
    "cycling":["cycling-01.jpg", "cycling-02.jpg", "cycling-03.jpg", "cycling-04.jpg", "cycling-05.jpg", "cycling-06.jpg", "cycling-07.jpg", "cycling-08.jpg", "cycling-09.jpg", "cycling-10.jpg", "cycling-11.jpg", "cycling-12.jpg", "cycling-13.jpg", "cycling-14.jpg"],
    "triathlon":["triathlon-01.jpg", "triathlon-02.jpg", "triathlon-03.jpg", "triathlon-04.jpg", "triathlon-05.jpg", "triathlon-06.jpg", "triathlon-07.jpg", "triathlon-08.jpg", "triathlon-09.jpg", "triathlon-10.jpg", "triathlon-11.jpg", "triathlon-12.jpg", "triathlon-13.jpg", "triathlon-14.jpg"],
    "trail":["trail-01.jpg", "trail-02.jpg", "trail-03.jpg", "trail-04.jpg", "trail-05.jpg", "trail-06.jpg", "trail-07.jpg", "trail-08.jpg", "trail-09.jpg", "trail-10.jpg", "trail-11.jpg", "trail-12.jpg", "trail-13.jpg"],
    "running":["running-01.jpg", "running-02.jpg", "running-03.jpg", "running-04.jpg", "running-05.jpg", "running-06.jpg", "running-07.jpg", "running-08.jpg"],
    "track-and-field":["track-and-field-01.jpg", "track-and-field-02.jpg", "track-and-field-03.jpg", "track-and-field-04.jpg", "track-and-field-05.jpg", "track-and-field-06.jpg", "track-and-field-07.jpg", "track-and-field-08.jpg", "track-and-field-09.jpg", "track-and-field-10.jpg", "track-and-field-11.jpg", "track-and-field-12.jpg", "track-and-field-13.jpg", "track-and-field-14.jpg"],
    "crossfit-hyrox":["crossfit-hyrox-01.jpg", "crossfit-hyrox-02.jpg", "crossfit-hyrox-03.jpg", "crossfit-hyrox-04.jpg", "crossfit-hyrox-05.jpg", "crossfit-hyrox-06.jpg", "crossfit-hyrox-07.jpg", "crossfit-hyrox-08.jpg", "crossfit-hyrox-09.jpg", "crossfit-hyrox-10.jpg", "crossfit-hyrox-11.jpg", "crossfit-hyrox-12.jpg", "crossfit-hyrox-13.jpg", "crossfit-hyrox-14.jpg", "crossfit-hyrox-15.jpg", "crossfit-hyrox-16.jpg", "crossfit-hyrox-17.jpg", "crossfit-hyrox-18.jpg", "crossfit-hyrox-19.jpg", "crossfit-hyrox-20.jpg", "crossfit-hyrox-21.jpg", "crossfit-hyrox-22.jpg", "crossfit-hyrox-23.jpg", "crossfit-hyrox-24.jpg", "crossfit-hyrox-25.jpg", "crossfit-hyrox-26.jpg", "crossfit-hyrox-27.jpg", "crossfit-hyrox-28.jpg"],
    "ocr":["ocr-01.jpg", "ocr-02.jpg", "ocr-03.jpg", "ocr-04.jpg", "ocr-05.jpg", "ocr-06.jpg", "ocr-07.jpg", "ocr-08.jpg", "ocr-09.jpg"],
    "martial-arts":["martial-arts-01.jpg", "martial-arts-02.jpg", "martial-arts-03.jpg"],
    "kart":["kart-01.jpg", "kart-02.jpg", "kart-03.jpg", "kart-04.jpg", "kart-05.jpg", "kart-06.jpg", "kart-07.jpg", "kart-08.jpg", "kart-09.jpg", "kart-10.jpg", "kart-11.jpg", "kart-12.jpg", "kart-13.jpg", "kart-14.jpg"],
    "motorsport":["motorsport-01.jpg", "motorsport-02.jpg", "motorsport-03.jpg", "motorsport-04.jpg", "motorsport-05.jpg"],
    "motocross":["motocross-01.jpg", "motocross-02.jpg", "motocross-03.jpg", "motocross-04.jpg", "motocross-05.jpg"],
    "football":["football-01.jpg", "football-02.jpg", "football-03.jpg", "football-04.jpg", "football-05.jpg", "football-06.jpg", "football-07.jpg", "football-08.jpg", "football-09.jpg", "football-10.jpg", "football-11.jpg", "football-12.jpg", "football-13.jpg"],
    "rugby":["rugby-01.jpg", "rugby-02.jpg", "rugby-03.jpg", "rugby-04.jpg", "rugby-05.jpg", "rugby-06.jpg", "rugby-07.jpg", "rugby-08.jpg", "rugby-09.jpg"],
    "tennis":["tennis-01.jpg", "tennis-02.jpg", "tennis-03.jpg", "tennis-04.jpg", "tennis-05.jpg"],
    "beach-volleyball":["beach-volleyball-01.jpg", "beach-volleyball-02.jpg", "beach-volleyball-03.jpg", "beach-volleyball-04.jpg", "beach-volleyball-05.jpg"],
    "swimming":["swimming-01.jpg", "swimming-02.jpg", "swimming-03.jpg", "swimming-04.jpg", "swimming-05.jpg", "swimming-06.jpg"],
    "canoeing":["canoeing-01.jpg", "canoeing-02.jpg", "canoeing-03.jpg"],
    "surf":["surf-01.jpg", "surf-02.jpg", "surf-03.jpg"],
    "sailing":["sailing-01.jpg", "sailing-02.jpg", "sailing-03.jpg", "sailing-04.jpg", "sailing-05.jpg", "sailing-06.jpg", "sailing-07.jpg", "sailing-08.jpg"],
    "gymnastics":["gymnastics-01.jpg", "gymnastics-02.jpg"],
    "hockey":["hockey-01.jpg", "hockey-02.jpg", "hockey-03.jpg", "hockey-04.jpg", "hockey-05.jpg", "hockey-06.jpg", "hockey-07.jpg", "hockey-08.jpg", "hockey-09.jpg", "hockey-10.jpg", "hockey-11.jpg", "hockey-12.jpg", "hockey-13.jpg", "hockey-14.jpg"],
    "equestrian":["equestrian-01.jpg", "equestrian-02.jpg", "equestrian-03.jpg", "equestrian-04.jpg", "equestrian-05.jpg", "equestrian-06.jpg", "equestrian-07.jpg", "equestrian-08.jpg", "equestrian-09.jpg", "equestrian-10.jpg", "equestrian-11.jpg", "equestrian-12.jpg", "equestrian-13.jpg", "equestrian-14.jpg"],
    "canicross":["canicross-01.jpg", "canicross-02.jpg", "canicross-03.jpg", "canicross-04.jpg"]
  }

};
