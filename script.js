function registerUser(event) {
  event.preventDefault(); 

  const name = document.getElementById('fullname').value;
  const email = document.getElementById('email').value;
  const mobile = document.getElementById('mobilenumber').value;
  const password = document.getElementById('password').value;

  fetch('http://localhost:5000/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name, email, mobile, password })
  })
  .then(async (res) => {
    const data = await res.json();

    console.log("STATUS:", res.status); // 👈 DEBUG

    // ✅ ONLY redirect if truly success
    if (res.status === 200 && data.message === 'User registered successfully') {
      alert(data.message);
      window.location.href = 'login.html';
    } else {
      alert(data.message); // ❌ stay on register page
    }
  })
  .catch(err => {
    console.error(err);
    alert('Registration failed');
  });
}



// ✅ LOGIN (ADD THIS)
function loginUser(event) {
  console.log("Login function called"); // 👈 DEBUG

  event.preventDefault(); 

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  fetch('http://localhost:5000/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  })
  .then(async (res) => {
    const data = await res.json();

    console.log("STATUS:", res.status); // 👈 DEBUG

    if (res.status === 200) {
      alert('Login successful');
      window.location.href = 'home.html';
    } else {
      alert(data.message);
    }
  })
  .catch(err => {
    console.error(err);
    alert('Login failed');
  });
}

