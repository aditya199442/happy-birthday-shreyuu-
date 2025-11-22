
// Simple countdown script: change month/day if you want fixed date
(function(){
  // EDIT this to your friend's birthday (month is 1-12)
  const bMonth = 12; // December example - change to actual month
  const bDay = 25;   // day of month - change to actual day

  function nextBirthdayDate(month, day){
    const now = new Date();
    const year = now.getFullYear();
    let dt = new Date(year, month-1, day, 0, 0, 0);
    if(dt < now){
      dt = new Date(year+1, month-1, day, 0,0,0);
    }
    return dt;
  }

  const target = nextBirthdayDate(bMonth, bDay);
  const cdDays = document.getElementById('cd-days');
  function update(){
    const now = new Date();
    const diff = target - now;
    const days = Math.floor(diff / (1000*60*60*24));
    cdDays.textContent = days >= 0 ? days : 0;
  }
  update();
  setInterval(update, 1000*60);
  // share button
  document.getElementById('share-btn').addEventListener('click', function(){
    const url = window.location.href;
    if(navigator.share){
      navigator.share({title:'Happy Birthday Shreya!', text:'Open this surprise for Shreya', url});
    } else {
      prompt('Copy and send this link to someone:', url);
    }
  });
})();
