class UserAuth {
  API = "http://localhost:3000";

  async signup() {
    const username = document.getElementById("su-username").value;
    const email = document.getElementById("su-email").value;
    const password = document.getElementById("su-password").value;

    const res = await fetch(`${this.API}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password })
    });
    if (res.ok) {
      alert("Signup successful! Please log in.");
      window.location.href = "index.html";
    } else {
      alert("Signup failed.");
    }
  }

  async login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const res = await fetch(`${this.API}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    if (res.ok) {
      window.location.href = "profile.html";
    } else {
      alert("Invalid username or password.");
    }
  }

  async logout() {
    const profile = await this.getProfile();
    if (profile) {
      await fetch(`${this.API}/logout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: profile.id })
      });
    }
    window.location.href = "index.html";
  }

  async getProfile() {
    const res = await fetch(`${this.API}/profile`);
    if (res.ok) {
      const data = await res.json();
      if (document.getElementById("profile")) {
        document.getElementById("profile").innerHTML = `
          <p><strong>Username:</strong> ${data.username}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Created At:</strong> ${data.createdAt}</p>
          <p><strong>Logged In:</strong> ${data.loggedIn}</p>
        `;
      }
      return data;
    } else {
      window.location.href = "index.html"; // redirect if not logged in
    }
  }
}

const auth = new UserAuth();
if (window.location.pathname.endsWith("profile.html")) {
  auth.getProfile();
}
