async function submitForm(form, endpoint) {
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  try {
    const response = await fetch(`/api/auth/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'same-origin'
    });

    const result = await response.json();

    if (!response.ok) {
      return;
    }

    if (endpoint === 'register') {
      window.location.href = '/api/auth/login';
    } else {
      window.location.href = '/api/auth/dashboard';
    }
  } catch (error) {
    message.textContent = 'Could not connect to the server.';
  }
}

document.getElementById('register-form')?.addEventListener('submit', event => {
  event.preventDefault();
  submitForm(event.currentTarget, 'register');
});

document.getElementById('login-form')?.addEventListener('submit', event => {
  event.preventDefault();
  submitForm(event.currentTarget, 'login');
});
