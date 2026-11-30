document.addEventListener('DOMContentLoaded', () => {
  const doors = document.querySelectorAll('.door');
  
  // Current date check in 2026
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth(); // 0-indexed: 11 is December
  const currentDate = now.getDate();

  doors.forEach(door => {
    const day = parseInt(door.getAttribute('data-day'), 10);
    
    // Strict date check for December 2026:
    // Day N unlocks on 2026-12-N.
    // If year is 2026 and month is December (11): unlocked if currentDate >= day.
    // If year > 2026 or (year === 2026 && month > 11): all unlocked.
    // If year < 2026 or (year === 2026 && month < 11): all locked.
    
    let isUnlocked = false;

    if (currentYear > 2026 || (currentYear === 2026 && currentMonth > 11)) {
      isUnlocked = true;
    } else if (currentYear === 2026 && currentMonth === 11) {
      isUnlocked = currentDate >= day;
    } else {
      isUnlocked = false;
    }

    if (!isUnlocked) {
      door.classList.add('locked');
      door.setAttribute('aria-disabled', 'true');
      door.addEventListener('click', (e) => {
        e.preventDefault();
        alert(`🔒 Don't make me add you to the naughty list dude, check again on December ${day}, 2026.`);
      });
    } else {
      door.classList.remove('locked');
      door.removeAttribute('aria-disabled');
    }
  });
});
