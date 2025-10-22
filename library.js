// library data for three categories
const library = {
  movies: [
    {name:'Inception', lang:'English', where:'Netflix', img:'https://dummyimage.com/300x300/4f8cff/fff&text=Inception'},
    {name:'Interstellar', lang:'English', where:'Amazon', img:'https://dummyimage.com/300x300/6ee7b7/fff&text=Interstellar'},
    {name:'The Matrix', lang:'English', where:'HBO', img:'https://dummyimage.com/300x300/ff8aa3/fff&text=Matrix'},
    {name:'Kalki', lang:'Hindi', where:'YouTube', img:'https://dummyimage.com/300x300/ffd36e/333&text=Kalki'},
    {name:'Parasite', lang:'Korean', where:'Hulu', img:'https://dummyimage.com/300x300/9f7cff/fff&text=Parasite'}
  ],
  cartoons: [
    {name:'Tom & Jerry', lang:'English', where:'YouTube', img:'https://dummyimage.com/300x300/4f8cff/fff&text=Tom+%26+Jerry'},
    {name:'SpongeBob', lang:'English', where:'Nickelodeon', img:'https://dummyimage.com/300x300/6ee7b7/fff&text=SpongeBob'},
    {name:'Looney Tunes', lang:'English', where:'YouTube', img:'https://dummyimage.com/300x300/ff8aa3/fff&text=Looney'},
    {name:'Doraemon', lang:'Japanese', where:'Disney+', img:'https://dummyimage.com/300x300/ffd36e/333&text=Doraemon'},
    {name:'Mickey Mouse', lang:'English', where:'Disney+', img:'https://dummyimage.com/300x300/9f7cff/fff&text=Mickey'}
  ],
  anime: [
    {name:'Naruto', lang:'Japanese', where:'Crunchyroll', img:'https://dummyimage.com/300x300/4f8cff/fff&text=Naruto'},
    {name:'One Piece', lang:'Japanese', where:'Crunchyroll', img:'https://dummyimage.com/300x300/6ee7b7/fff&text=One+Piece'},
    {name:'Demon Slayer', lang:'Japanese', where:'Netflix', img:'https://dummyimage.com/300x300/ff8aa3/fff&text=Demon+Slayer'},
    {name:'Attack on Titan', lang:'Japanese', where:'Hulu', img:'https://dummyimage.com/300x300/ffd36e/333&text=AOT'},
    {name:'My Hero Academia', lang:'Japanese', where:'Crunchyroll', img:'https://dummyimage.com/300x300/9f7cff/fff&text=MHA'}
  ]
};

function renderList(category){
  const container = document.querySelector('.grid');
  container.innerHTML = '';
  const list = library[category] || [];
  list.forEach(item=>{
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<img src="${item.img}" alt="${item.name}">
      <div class="meta">
        <div class="name">${item.name}</div>
        <div class="sub">${item.lang} — ${item.where}</div>
      </div>`;
    container.appendChild(card);
  })
}

// read category from data attribute on body
const bodyCat = document.body.dataset.cat;
if(bodyCat){
  document.addEventListener('DOMContentLoaded', ()=> renderList(bodyCat));
}

// Page transition: fade out when clicking internal links to allow smooth transitions
document.addEventListener('click', (e)=>{
  const a = e.target.closest('a');
  if(!a) return;
  const href = a.getAttribute('href');
  if(!href) return;
  // only intercept local navigations
  if(href.startsWith('http') || href.startsWith('mailto:') || a.target === '_blank') return;
  e.preventDefault();
  document.documentElement.classList.add('page');
  document.body.classList.add('fade-out');
  setTimeout(()=>{
    window.location.href = href;
  }, 350);
});
