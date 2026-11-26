const originalImages = [
  // עוגות מעוצבות ובנטו
  ['cakes','עוגה צבעונית עם פרחים','https://files.cdn-files-a.com/uploads/12262818/800_6a560e7b68abb.png'],
  ['cakes','עוגה מעוצבת עם מספר 13','https://files.cdn-files-a.com/uploads/12262818/800_6a560e7b61a65.png'],
  ['cakes','עוגה ורודה עם זילופי קרם','https://files.cdn-files-a.com/uploads/12262818/800_6a5e11caa9d8f.png'],
  ['cakes','עוגת מיני ורודה ולבנה','https://files.cdn-files-a.com/uploads/12262818/800_6a560e7b644a6.png'],
  ['cakes','עוגת יום הולדת בעיצוב אישי','https://files.cdn-files-a.com/uploads/12262818/800_6a560e7b65d35.png'],
  ['cakes','עוגת יום הולדת עם שלט','https://files.cdn-files-a.com/uploads/12262818/800_6a560e7b6728b.png'],
  ['cakes','עוגת Happy Birthday עם סרטים','https://files.cdn-files-a.com/uploads/12262818/800_6a560e7b6a5a6.png'],
  ['cakes','עוגת מספרים לבנה וזהובה','https://files.cdn-files-a.com/uploads/12262818/800_6a560e7b6bc71.png'],
  ['cakes','עוגה ורודה עם קישוט סוכר','https://files.cdn-files-a.com/uploads/12262818/800_6a56102753a68.jpg'],
  ['cakes','עוגה צבעונית עם זילופי קרם','https://files.cdn-files-a.com/uploads/12262818/800_6a83837bf0fdb.png'],
  ['cakes','עוגה עם כתר וקישוטי זהב','https://files.cdn-files-a.com/uploads/12262818/800_6a83837bf2e2e.png'],
  ['cakes','עוגת יום הולדת לבנה','https://files.cdn-files-a.com/uploads/12262818/800_6ab3c858af958.png'],
  ['cakes','עוגת יום הולדת ורודה','https://files.cdn-files-a.com/uploads/12262818/800_6acbbdd64132b.png'],
  ['cakes','עוגת יום הולדת עם סרט שחור','https://files.cdn-files-a.com/uploads/12262818/800_6acbbdd645414.png'],
  ['cakes','עוגת בת מצווה','https://files.cdn-files-a.com/uploads/12262818/800_6acbbdd647ade.png'],
  ['cakes','עוגת המלכה עם כתר ופרחים צבעוניים','images/queen-cake.png','portrait-image'],
  // לב מתפוצץ
  ['heart','לב מתפוצץ במארז לבן','https://files.cdn-files-a.com/uploads/12262818/800_6a560f1eb1c73.png'],
  ['heart','לב מתפוצץ במארז כחול','https://files.cdn-files-a.com/uploads/12262818/800_6a560f1eb3bd5.png'],
  ['heart','לב מתפוצץ עם קישוטים ורודים','https://files.cdn-files-a.com/uploads/12262818/800_6a560f1eb50b7.png'],
  ['heart','לב מתפוצץ ורוד ולבן','https://files.cdn-files-a.com/uploads/12262818/800_6a560f1eb6952.png'],
  ['heart','לב מתפוצץ עם כיתוב אישי','https://files.cdn-files-a.com/uploads/12262818/800_6a560f1eb7fac.png'],
  ['heart','לב מתפוצץ במארז לבן וזהב','https://files.cdn-files-a.com/uploads/12262818/800_6a5f49e115b23.jpg'],
  ['heart','לב מתפוצץ עם פטישון','https://files.cdn-files-a.com/uploads/12262818/800_6ab3c87109fe9.png'],
  ['heart','לב מתפוצץ במארז זהוב','https://files.cdn-files-a.com/uploads/12262818/800_6ae7500a48b6b.png'],
  ['heart','לב מתפוצץ במארז זהב','https://files.cdn-files-a.com/uploads/12262818/800_6ae7500a4bc6a.png'],
  // עוגות מספרים
  ['numbers','עוגת מספרים 18','https://files.cdn-files-a.com/uploads/12262818/800_6a560fc1a4f06.png'],
  ['numbers','עוגת מספרים עם קצפת וקישוטים','https://files.cdn-files-a.com/uploads/12262818/800_6a560fc1a81e3.png'],
  ['numbers','עוגת מספרים צבעונית','https://files.cdn-files-a.com/uploads/12262818/800_6a560fc1aaa65.png'],
  ['numbers','עוגת מספרים בשני גוונים','https://files.cdn-files-a.com/uploads/12262818/800_6a560fc1acea8.png'],
  ['numbers','עוגות מספרים במגש זהב','https://files.cdn-files-a.com/uploads/12262818/800_6a560fc1aea85.png'],
  // קינוחים
  ['desserts','מארז קינוחים אישיים','https://files.cdn-files-a.com/uploads/12262818/800_6a5644f83a417.jpg'],
  ['desserts','עוגת מוס בשכבות בצורת לב','https://files.cdn-files-a.com/uploads/12262818/800_6a5644f83cc42.png'],
  ['desserts','קינוחי שוקולד אישיים','https://files.cdn-files-a.com/uploads/12262818/800_6a5644f83e9ba.png'],
  ['desserts','עוגת מוס ורודה','https://files.cdn-files-a.com/uploads/12262818/800_6a5647a25cd12.png'],
  ['desserts','מקרונים ורודים','https://files.cdn-files-a.com/uploads/12262818/800_6a5e111b38809.png'],
  ['desserts','מגדל מקרונים בקונוס','images/macaron-cone.png','portrait-image'],
  ['desserts','מיני פחזניות וקינוחים','https://files.cdn-files-a.com/uploads/12262818/800_6a8383e48fc1d.png'],
  ['desserts','מגש בראוניז ומאפים','https://files.cdn-files-a.com/uploads/12262818/800_6a8383e492a3f.png'],
  ['desserts','עוגת מוס שוקולד','https://files.cdn-files-a.com/uploads/12262818/800_6a9ac1e602e65.png'],
  ['desserts','כוסות קינוח אישיות','https://files.cdn-files-a.com/uploads/12262818/800_6ab3c890e10c9.png'],
  ['desserts','מיני פחזניות עם קצפת','https://files.cdn-files-a.com/uploads/12262818/800_6ae74fefdb5e9.png'],
  ['desserts','קינוחי ארטיק מצופים','https://files.cdn-files-a.com/uploads/12262818/800_6ae74fefdea80.png'],
  ['desserts','דונאטס ירוקים','https://files.cdn-files-a.com/uploads/12262818/800_6ae74fefe143e.png'],
  ['desserts','עוגת פס שוקולד','https://files.cdn-files-a.com/uploads/12262818/800_6acbbe14f2cb9.png'],
  ['desserts','עוגת שוקולד צבעונית','https://files.cdn-files-a.com/uploads/12262818/800_6acbbe1500b4c.png'],
  // יום הולדת וקאפקייקס
  ['birthday','קאפקייק יום הולדת','https://files.cdn-files-a.com/uploads/12262818/800_6a5645d539b47.png'],
  ['birthday','מגש מתוקים צבעוני','https://files.cdn-files-a.com/uploads/12262818/800_6a5645d53b879.png'],
  ['birthday','מארז מתוק לחגיגה','https://files.cdn-files-a.com/uploads/12262818/800_6a5645d53cd75.png'],
  ['birthday','קאפקייקס עם קרם תכלת','https://files.cdn-files-a.com/uploads/12262818/800_6a5645d53e0ea.png'],
  ['birthday','עוגת יום הולדת מעוצבת','https://files.cdn-files-a.com/uploads/12262818/800_6a560e7b65d35.png'],
  // מארזים מתוקים ומלוחים + התמונות שהמשתמשת שלחה
  ['boxes','מארז ארוחת בוקר מפנק','https://files.cdn-files-a.com/uploads/12262818/800_6a5e13af0d29a.jpg'],
  ['boxes','מארז ארוחת בוקר אישי','https://files.cdn-files-a.com/uploads/12262818/800_6a5e13af0fffa.jpg'],
  ['boxes','מארז מלוח עם מאפים','https://files.cdn-files-a.com/uploads/12262818/800_6a5e13af11f05.jpg'],
  ['boxes','מארז אירוח מגוון','https://files.cdn-files-a.com/uploads/12262818/800_6a5e13af13add.jpg'],
  ['boxes','מארז קינוחים עשיר','https://files.cdn-files-a.com/uploads/12262818/800_6adb43d620144.png'],
  ['boxes','מארז מתוקים אישי','https://files.cdn-files-a.com/uploads/12262818/800_6adb43e9c76ee.jpg'],
  ['boxes','מארז הקינוחים ששלחת','images/dessert-box-user.png'],
  ['desserts','מיני המאפים ששלחת','images/mini-desserts-user.png']
];
const grid = document.getElementById('galleryGrid');
const filterButtons = [...document.querySelectorAll('.filter')];
let visibleItems = [];
let currentIndex = 0;
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('p');
function renderGallery(filter='all') {
  visibleItems = originalImages.filter(item => filter === 'all' || item[0] === filter);
  grid.innerHTML = visibleItems.map((item,index) => `<figure class="gallery-item ${item[3] || ''} ${index === 0 ? 'featured' : ''}" data-index="${index}" tabindex="0"><img loading="lazy" src="${item[2]}" alt="${item[1]}"><figcaption>${item[1]}</figcaption></figure>`).join('');
  grid.querySelectorAll('.gallery-item').forEach(card => {
    card.addEventListener('click', () => openLightbox(Number(card.dataset.index)));
    card.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(Number(card.dataset.index)); }});
  });
}
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(b => b.classList.toggle('active', b === button));
  renderGallery(button.dataset.filter);
}));
document.querySelectorAll('[data-filter-link]').forEach(link => link.addEventListener('click', () => {
  const filter = link.dataset.filterLink;
  const button = filterButtons.find(b => b.dataset.filter === filter);
  if(button) button.click();
}));
function openLightbox(index) {
  currentIndex = index; const item = visibleItems[index];
  lightboxImage.src = item[2]; lightboxImage.alt = item[1]; lightboxCaption.textContent = item[1];
  lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
}
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');lightboxImage.src='';document.body.style.overflow='';}
function moveLightbox(step){currentIndex=(currentIndex+step+visibleItems.length)%visibleItems.length;openLightbox(currentIndex);}
lightbox.querySelector('.lightbox-close').addEventListener('click',closeLightbox);
lightbox.querySelector('.lightbox-prev').addEventListener('click',()=>moveLightbox(-1));
lightbox.querySelector('.lightbox-next').addEventListener('click',()=>moveLightbox(1));
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener('keydown',e=>{if(!lightbox.classList.contains('open'))return;if(e.key==='Escape')closeLightbox();if(e.key==='ArrowLeft')moveLightbox(1);if(e.key==='ArrowRight')moveLightbox(-1);});
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.navigation');
menuButton.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(opened));menuButton.textContent=opened?'×':'☰';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';}));
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});document.querySelectorAll('.reveal,.value,.collection-card,.review-grid blockquote').forEach(el=>{el.classList.add('reveal');observer.observe(el);});}
renderGallery();


// כפתור העתקת מספר הטלפון: עובד גם כשפותחים את האתר מקובץ מקומי במחשב.
document.querySelectorAll('[data-copy-phone]').forEach(button => {
  button.addEventListener('click', async () => {
    const phone = button.dataset.copyPhone || '0583255106';
    const originalText = button.textContent;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(phone);
      } else {
        const field = document.createElement('textarea');
        field.value = phone;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('Copy command unavailable');
      }
      button.textContent = '✓ המספר הועתק';
    } catch (error) {
      window.prompt('אפשר להעתיק מכאן את מספר הטלפון:', phone);
      button.textContent = originalText;
      return;
    }
    window.setTimeout(() => { button.textContent = originalText; }, 2200);
  });
});
