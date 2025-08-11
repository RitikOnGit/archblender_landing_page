
  const carousel = document.getElementById('carousel');
  const cardWidth = document.querySelector('.model-card').offsetWidth;

  let isScrolling = false;

  const intervalId = setInterval(() => {
    if (isScrolling) return;
    isScrolling = true;

    // Step 1: slide left by 1 card
    carousel.style.transition = 'transform 0.5s ease-in-out';
    carousel.style.transform = `translateX(-${cardWidth}px)`;

    // Step 2: after transition, move first card to end
    setTimeout(() => {
      carousel.style.transition = 'none'; // turn off animation
      carousel.appendChild(carousel.children[0]); // move first to end
      carousel.style.transform = 'translateX(0)'; // reset scroll position
      isScrolling = false;
    }, 500); // match CSS transition
  }, 3000); // every 3 seconds

