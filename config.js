/*
  PERSONNALISATION FACILE
  - Pour déplacer une activité : change simplement son "day".
  - Pour changer un titre ou une consigne : modifie "title" et "prompt".
  - Pour ajouter tes photos : place-les dans le dossier photos/ et indique leur chemin.
  - Pour le jeu vidéo (case 24), colle ton lien dans "videoUrl".
  - Pour l'année : change calendarYear.
*/
window.CALENDAR_CONFIG = {
  calendarYear: 2026,
  title: "Doming' Christmas",
  intro: "25 cases, 25 surprises… pour le Domingo🐻",
  // À compléter après avoir créé ton Google Sheet et déployé le script :
  // laisse vide pour désactiver la sauvegarde en ligne.
  googleAppsScriptUrl: "https://script.google.com/macros/s/AKfycbw7NKn4LO0gPg7JBlIivmEL_JkZ2_AyvhMW8u_482xHIzslmvG7NRgc3j3g8x9OJUHp/exec",
  accessCode: "SarahTaBossLaQueen",sitePassword: "SarahTaboss",
  activities: [


  


    {day:1,type:"text",title:"Baguette magique🪄",prompt: "Rébus : mon premier est une note de musique. Mon deuxième est la première syllabe de minette. Mon troisième est le mâle de quelle. Mon tout fait des merveilles. Qui suis-je?  À toi de jouer : écris ta réponse ici."},


    {day:2,type:"text",title:"Domingvinette",prompt:"Tu m'utilises comme boîte de nuit. Je sers aussi pour pimenter tes ébats sauf quand 🎺. On a vécu les meilleurs voyages ensemble. Qui suis-je ?"},

   {day:3,type:"text",title:" Mitsuri x Obanai ",prompt:"Je veux que tu cites une chose positive sur moi, une sur toi et une sur notre relation (mais pas un truc bateau). Fairplay : je le fais aussi. Je suis une femme fantastique 😎 J'aime bien ton odeur corporel et j'aime trop qu'on puisse discuter et avoir des délires sur tout."},

    {day:4,type:"text",title:"Domingdrole",prompt:"Raconte-moi une anecdote drôle, tant que je suis pas satisfaite tu continues🤭"},

    {day:5,type:"text",title:"Grenoble",prompt:"Est-ce qu'on se rappelle du moment mémorable où je devais venir à Grenoble et j'ai pas pu😭La honte mdr mais c'est ok j'étais venue la semaine d'après pendant 5jours."},

    {day:6,type:"wheel",title:"Roulette de ton cadeau de Noël",prompt:"Tourne la roue, ce sera ton kdo de Noël 🎁",options:["Mon cul","10 coups de fouet","Ma bite","Un bisou","Moi 🥰"]},

    {day:7,type:"text",title:"Linkette sous piment🌶️",prompt:"Quelle est la Sarah passion Zelda qui rend fou le Domingo ?🦌 Ca n'a aucun rapport avec le titre 🤣 mais c'est quand tu te moquais parce qu'il était nu mon link"},

    {day:8,type:"choice",title:"Flipette?",prompt:"À ton avis, qu’est-ce qui me fait le plus hurler ?",options:["Axel au lit","Les koils"]},


    {day:9,type:"photo-answer",title:"Vice versa",prompt:"Remémore toi le problème sur cette photo 😭",image:"photos/vice-versa.jpg",caption:"L’image mystère"},


    {day:10,type:"draw",title:"Vroum Vroum : à quand le snap twerk sur 🚗",prompt:"Nomme notre enfant et dessine-le"},


    {day:11,type:"text",title:"DNB? Bruits de portes? Katy Perry?",prompt:"Celle-là est un peu hard. Tu dois te souvenir de la première musique que tu m’as dit d’écouter au WEI quand tu voulais me mettre à la tech. Indice : genre electro."},


    {day:12,type:"text",title:"Un souvenir à garder",prompt:"Remémore-toi un moment ou souvenir qu’on a passé ensemble et que tu as vraiment aimé. Perso, c'est soit le jour de la luge d'été ou la japan touch. Et hors acti, un bon repas into anime (pizza + demon slayer à Centrale) ou jouer à la switch avec de l'alcool."},


    {day:13,type:"choice",title:"Le Domingenté",prompt:"Quel est ton surnom préféré ? (Me tue pas stp)",options:["Bencher fou","Drifter fou","Cramimiche"]},


    {day:14,type:"memory",title:"Anime memory",prompt:"Retrouve les paires, c'est tous les animés qu'on a vu ensemble. Chaqun apparaît deux fois.",options:["Demon Slayer","jojo","JJK","DBZ","Yanineko","Saiki","COTE","OPM","Frieren","Spy × Family"]},



    {day:15,type:"slider",title:"DNB un jour, DNB toujours",prompt:"De la DNB dans une voiture, la nuit… À quel point c’est romantique ?",min:10,max:100,step:10},



    {day:16,type:"text",title:"trop Strr le Domingo?",prompt:"À quoi le Domingo n’a pas réussi à me battre. 😔 La réponse rien n’existe pas."},


    {day:17,type:"text",title:"Tout pour le Domingo",prompt:"Quelle est l’attention (ou le plat si c'est plus simple) que j’ai pu faire pour toi que tu as préféré ?"},

  {day:18,type:"text-photo",title:"Hachi michi michi",prompt:"Je veux voir un chat ! Tu dois prendre en photo un chat (tu as le droit d’être créatif 👀). Qu’est-ce qu’on définit comme un domingcat, après tout ? À réfléchir…",image:"photos/chat.jpg",caption:"Preuve officielle de l’existence du domingcat."},

    {day:19,type:"mission",title:"Un peu de bêtises aussi...",prompt:" Ta mission : me faire des enfants 👀 Tu as 2 h. En vrai, ta mission est de réussir à m’exciter aujourd'hui.👀"},



    {day:20,type:"text",title:"Gros bête 🤪",prompt:"Quelle est la chose la plus débile que j’ai pu faire dont tu te souviens ?"},


    {day:21,type:"text",title:"Un n'ours avec un grand coeur",prompt:"Un truc que tu as pu faire pour moi et qui tu penses m’a vraiment fait plaisir. (y en a beaucoup hihi)"},



    {day:22,type:"text",title:"Parfois tu as des qualités 🥸",prompt:"Qu’est-ce que tu penses que j’aime le plus chez toi ? (ton énorme queuque ? peutetre bien? Non...😩)"},


    {day:23,type:"two-photos",title:"Domingpee",prompt:"Quelle aventure est commune à ces deux instants? 💧",image1:"photos/toit-em.jpg",image2:"photos/balade-montagne.jpg",caption1:"Toit EM",caption2:"Balade dans les Vosges"},



    {day:24,type:"text",title:"Digne des meilleurs réalisateurs de film de Q",prompt:"Quelle est la meilleure vidéo et le meilleur endroit où on l’a fait 🤭 Qu'est ce que j'aime te chauffer dans le bus (ou dehors) c'est rigolo 😼"},


    {day:25,type:"love",title:"Joyeux Noël mon chat",prompt:"Le dernier cadeau 🥳🎄",message:"Je te souhaite un joyeux noël bouille d'ange. T'es tout mignon avec tout plein de qualités même si t'es un peu bêbête parfois :) Je peux pas t'offrir tes petits chocolats annuels mais j'espère que ça t'aura quand même fait un peu plaisir ! Va réclamer ta nude auprès de la mère Noël. Bisoussss"}
  ]
};
