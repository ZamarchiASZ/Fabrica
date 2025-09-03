const form = document.getElementById('registerForm');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const password = form.password.value;
  const confirmPassword = form.confirmPassword.value;

  if(password !== confirmPassword) {
    alert('As senhas não conferem!');
    return;
  }

  alert('Cadastro realizado com sucesso!');
  form.reset();
});
