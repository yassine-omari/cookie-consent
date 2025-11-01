const acceptbtn = document.getElementById('accept-cookies');
const closebtn = document.getElementById('close-btn');
const cookieconsent = document.querySelector('.cookie-consent');

if (!localStorage.getItem('cookiesAccepted')) {

  setTimeout(() => {
    cookieconsent.style.display = 'flex';

    setTimeout(() => {
      cookieconsent.classList.add('show');
    }, 50);
  }, 1000);
} else {
  cookieconsent.style.display = 'none';
}
// if u accept the cookie and u  want to try the pop up again  just clear the localStorage


acceptbtn.addEventListener('click', () => {
  localStorage.setItem('cookiesAccepted', 'true');
  cookieconsent.classList.add('accepted');

  setTimeout(() => {
    cookieconsent.style.display = 'none';
  }, 500);
});

closebtn.addEventListener('click', () => {
  cookieconsent.classList.add('canceled');

  setTimeout(() => {
    cookieconsent.style.display = 'none';
  }, 500);
});





