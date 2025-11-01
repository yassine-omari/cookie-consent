const acceptbtn = document.getElementById('accept-cookies');
const closebtn = document.getElementById('close-btn');
const cookieconsent = document.querySelector('.cookie-consent');

if (!localStorage.getItem('cookiesAccepted')) {
  cookieconsent.style.display = 'flex';
} 
// if u want the pop up once registered in the logcal storage to not show again then u should add a else statement like this
// else {
//   cookieconsent.style.display = 'none';
// }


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





