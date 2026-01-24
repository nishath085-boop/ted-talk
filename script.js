const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
console.log('menuBtn')
menuBtn.addEventListener('click', () => {
  nav.classList.toggle('active');
});


const cardsContainer = document.querySelector('.trending-section .cards');
const cards = document.querySelectorAll('.trending-section .card');

function updateActiveCard() {
  const containerRect = cardsContainer.getBoundingClientRect();
  const centerX = containerRect.left + containerRect.width / 2;

  let closestCard = null;
  let closestDistance = Infinity;

  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    const cardCenter = rect.left + rect.width / 2;
    const distance = Math.abs(centerX - cardCenter);

    if (distance < closestDistance) {
      closestDistance = distance;
      closestCard = card;
    }
  });

  cards.forEach(card => card.classList.remove('is-active'));
  if (closestCard) closestCard.classList.add('is-active');
}


cardsContainer.addEventListener('scroll', () => {
  window.requestAnimationFrame(updateActiveCard);
});

updateActiveCard();

if (window.innerWidth <= 768) {

  const heroTrack = document.querySelector('.hero-main');
  const trendingTrack = document.querySelector('.trending-section .cards');
  const dotsWrap = document.querySelector('.hero-dots');
  const leftArrow = document.querySelector('.hero-arrow.left');
  const rightArrow = document.querySelector('.hero-arrow.right');

  const slidesCount = trendingTrack.children.length + 1;
  let index = 0;

  for (let i = 0; i < slidesCount; i++) {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dotsWrap.appendChild(dot);
  }

  const dots = dotsWrap.querySelectorAll('span');

  function updateSlider() {
    heroTrack.style.transform = `translateX(-${index * 100}%)`;
    trendingTrack.style.transform = `translateX(-${index * 100}%)`;

    dots.forEach(d => d.classList.remove('active'));
    dots[index].classList.add('active');

    leftArrow.style.display = index === 0 ? 'none' : 'flex';
    rightArrow.style.display = index === slidesCount - 1 ? 'none' : 'flex';
  }

  rightArrow.onclick = () => {
    if (index < slidesCount - 1) {
      index++;
      updateSlider();
    }
  };

  leftArrow.onclick = () => {
    if (index > 0) {
      index--;
      updateSlider();
    }
  };

  let startX = 0;

  document.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
  });

  document.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;

    if (diff > 50 && index < slidesCount - 1) {
      index++;
      updateSlider();
    } else if (diff < -50 && index > 0) {
      index--;
      updateSlider();
    }
  });

  updateSlider();
}


  const navLinks = document.querySelectorAll('.nav a');

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
