// En-tête avec fond au défilement
const entete = document.querySelector('.entete');

function verifierDefilement() {
  if (window.scrollY > 50) {
    entete.classList.add('colle');
  } else {
    entete.classList.remove('colle');
  }
}

window.addEventListener('scroll', verifierDefilement);
verifierDefilement();
