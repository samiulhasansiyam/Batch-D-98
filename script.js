// Initialize marquee animation
document.addEventListener('DOMContentLoaded', () => {
  const marquee = document.querySelector('.marquee-inner');
  if (marquee) {
    marquee.style.animationPlayState = 'running';
  }

  // Add click handlers for buttons
  const groupButtons = document.querySelectorAll('.btn-group');
  groupButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
      const href = button.getAttribute('href');
      if (!href || href === '#' || href === 'Add group link') {
        e.preventDefault();
        alert('Group link not added yet.');
      }
    });
  });

  const googleButtons = document.querySelectorAll('.btn-google');
  googleButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
      const href = button.getAttribute('href');
      if (!href || href === '#' || href === 'Add Classroom Link') {
        e.preventDefault();
        alert('Google Classroom link not added yet.');
      }
    });
  });

  const driveLinks = document.querySelectorAll('.btn-drive');
  driveLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#' || href === 'Add Drive Link') {
        e.preventDefault();
        alert('Google Drive link not added yet.');
      }
    });
  });
});
