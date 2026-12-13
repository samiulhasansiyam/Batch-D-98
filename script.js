// Initialize marquee animation
document.addEventListener('DOMContentLoaded', () => {
  const marquee = document.querySelector('.marquee-inner');
  if (marquee) {
    marquee.style.animationPlayState = 'running';
  }

  // Add click handlers for buttons
  const groupButtons = document.querySelectorAll('.btn-group');
  groupButtons.forEach((button) => {
    button.addEventListener('click', () => {
      alert('Group link copied to clipboard!');
    });
  });

  const googleButtons = document.querySelectorAll('.btn-google');
  googleButtons.forEach((button) => {
    button.addEventListener('click', () => {
      alert('Opening Google Classroom...');
    });
  });

  const driveLinks = document.querySelectorAll('.btn-drive');
  driveLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Opening Google Drive...');
    });
  });
});
