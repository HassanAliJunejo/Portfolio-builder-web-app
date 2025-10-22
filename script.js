document.getElementById("generateBtn").addEventListener("click", () => {
  const name = document.getElementById("name").value;
  const title = document.getElementById("title").value;
  const skills = document.getElementById("skills").value.split(",");
  const projects = document.getElementById("projects").value.split(",");
  const email = document.getElementById("email").value;

  if (!name || !title || !email) {
    alert("Please fill all required fields!");
    return;
  }

  const portfolioHTML = `
    <h2>${name}</h2>
    <h4>${title}</h4>
    <hr>
    <h3>Skills</h3>
    <ul>${skills.map(skill => `<li>${skill.trim()}</li>`).join("")}</ul>
    <h3>Projects</h3>
    <ul>${projects.map(p => `<li>${p.trim()}</li>`).join("")}</ul>
    <p>📧 <strong>Contact:</strong> ${email}</p>
  `;

  document.getElementById("portfolioCard").innerHTML = portfolioHTML;
});
