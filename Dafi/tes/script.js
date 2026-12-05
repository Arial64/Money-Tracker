window.tampilkanInp = function() {
  const inp = document.getElementById('inp');
  if (inp) {
    inp.classList.remove('hidden');
  }
};
window.inputData = function() {
  const inp = document.getElementById('inp');
  
  if (inp) {
    inp.classList.add('hidden');
  }
}