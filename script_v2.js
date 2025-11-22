
(function(){
  // CONFIG: set birthday month/day for countdown footer
  const bMonth = 12; // change to friend's month (1-12)
  const bDay = 25;   // change to friend's day

  // Typing message content (use the message user provided)
  const messageText = `Hii Shreya —\n
Tum sirf meri best friend hi nahi, tum meri ज़िंदगी ka ek hissa ho jiske bina sab kuch अधूरा lagta hai. Tumhari hasi mera din banati hai. Main bahut lucky hoon ki tum jaise caring aur samajhdar friend mili.\n
May your day be full of love, success and beautiful moments. Thank you for being you. 💖\n
Always stay special and irreplaceable. 🎉`;

  // Elements
  const overlay = document.getElementById('intro-overlay');
  const introCount = document.getElementById('intro-count');
  const mainCard = document.getElementById('main-card');
  const bgAudio = document.getElementById('bg-audio');
  const playBtn = document.getElementById('playBtn');
  const pauseBtn = document.getElementById('pauseBtn');
  const typingEl = document.getElementById('typing');
  const slides = document.getElementById('slides');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const shareBtn = document.getElementById('share-btn');

  // Countdown 5 seconds
  let seconds = 5;
  introCount.textContent = seconds;
  const countdownInterval = setInterval(()=>{
    seconds--;
    introCount.textContent = seconds;
    if(seconds<=0){
      clearInterval(countdownInterval);
      // hide overlay
      overlay.style.display = 'none';
      mainCard.classList.remove('hidden');
      mainCard.removeAttribute('aria-hidden');
      // after overlay hide, attempt to autoplay audio and start animations
      startExperience();
    }
  },1000);

  function startExperience(){
    // Try to autoplay HTML5 audio (requires browser policy). If can't play, show play button.
    let played = false;
    if(bgAudio && bgAudio.play){
      const p = bgAudio.play();
      if(p !== undefined){
        p.then(()=>{ // autoplay success
          playBtn.style.display='none';
          pauseBtn.style.display='inline-block';
          played = true;
        }).catch(()=>{ // autoplay blocked
          playBtn.style.display='inline-block';
          pauseBtn.style.display='none';
        });
      }
    }

    // Start carousel auto-animation subtle pan on current slide (no stop)
    // Start typing animation
    typeMessageSlow(messageText, typingEl, 20);
  }

  // Play / Pause controls
  playBtn.addEventListener('click', ()=>{
    if(bgAudio){
      bgAudio.play();
      playBtn.style.display='none';
      pauseBtn.style.display='inline-block';
    }
  });
  pauseBtn.addEventListener('click', ()=>{
    if(bgAudio){
      bgAudio.pause();
      pauseBtn.style.display='none';
      playBtn.style.display='inline-block';
    }
  });

  // Typewriter animation (slow) with simple line breaks
  function typeMessageSlow(text, el, speed){
    el.innerHTML = '';
    let i = 0;
    function step(){
      if(i < text.length){
        const ch = text.charAt(i);
        if(ch === '\n'){
          el.innerHTML += '<br/>';
        } else {
          el.innerHTML += ch.replace(/ /g, '&nbsp;');
        }
        i++;
        setTimeout(step, speed); // speed in ms per char
      } else {
        // done
      }
    }
    step();
  }

  // Carousel swipe + buttons
  let current = 0;
  const total = slides.children.length;
  function updateSlides(){
    slides.style.transform = `translateX(-${current*100}%)`;
  }
  prevBtn.addEventListener('click', ()=>{
    current = (current - 1 + total) % total;
    updateSlides();
  });
  nextBtn.addEventListener('click', ()=>{
    current = (current + 1) % total;
    updateSlides();
  });

  // Touch swipe
  let startX = 0;
  let deltaX = 0;
  slides.addEventListener('touchstart', function(e){
    startX = e.touches[0].clientX;
  }, {passive:true});
  slides.addEventListener('touchmove', function(e){
    deltaX = e.touches[0].clientX - startX;
  }, {passive:true});
  slides.addEventListener('touchend', function(e){
    if(Math.abs(deltaX) > 40){
      if(deltaX < 0){
        current = (current + 1) % total;
      } else {
        current = (current -1 + total) % total;
      }
      updateSlides();
    }
    deltaX = 0;
  });

  // Countdown footer (days to birthday)
  function nextBirthdayDate(month, day){
    const now = new Date();
    const year = now.getFullYear();
    let dt = new Date(year, month-1, day, 0, 0, 0);
    if(dt < now){
      dt = new Date(year+1, month-1, day, 0,0,0);
    }
    return dt;
  }
  const target = nextBirthdayDate(bMonth,bDay);
  const cdDays = document.getElementById('cd-days');
  function updateDays(){
    const now = new Date();
    const diff = target - now;
    const days = Math.floor(diff / (1000*60*60*24));
    cdDays.textContent = days >= 0 ? days : 0;
  }
  updateDays();
  setInterval(updateDays, 1000*60*60);

  // Share button
  shareBtn.addEventListener('click', function(){
    const url = window.location.href;
    if(navigator.share){
      navigator.share({title:'Happy Birthday Shreya!', text:'Open this surprise for Shreya', url});
    } else {
      prompt('Copy and send this link to someone:', url);
    }
  });

})();
