const internships = [
{
title: "Frontend Developer Intern",
company: "Tech Solutions",
domain: "Web Development",
duration: "1 Month",
location: "Remote"
},
{
title: "Full Stack Developer Intern",
company: "Code Academy",
domain: "Web Development",
duration: "2 Months",
location: "Remote"
},
{
title: "AI Developer Intern",
company: "Future AI",
domain: "AI",
duration: "1 Month",
location: "Remote"
},
{
title: "Machine Learning Intern",
company: "Smart Tech",
domain: "AI",
duration: "2 Months",
location: "Online"
},
{
title: "Data Analyst Intern",
company: "Data World",
domain: "Data Science",
duration: "1 Month",
location: "Remote"
},
{
title: "Data Science Intern",
company: "Analytics Hub",
domain: "Data Science",
duration: "3 Months",
location: "Online"
}
];

const internshipList = document.getElementById("internshipList");
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");

function displayInternships() {

const searchText = searchInput.value.toLowerCase();
const selectedDomain = domainFilter.value;

const filteredInternships = internships.filter(internship => {

    const matchesSearch =
        internship.title.toLowerCase().includes(searchText) ||
        internship.company.toLowerCase().includes(searchText);

    const matchesDomain =
        selectedDomain === "all" ||
        internship.domain === selectedDomain;

    return matchesSearch && matchesDomain;
});

internshipList.innerHTML = "";

if (filteredInternships.length === 0) {
    internshipList.innerHTML =
        '<p class="empty-message">No internships found!</p>';
    return;
}

filteredInternships.forEach(internship => {

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <h2>${internship.title}</h2>
        <p><strong>Company:</strong> ${internship.company}</p>
        <p><strong>Domain:</strong> ${internship.domain}</p>
        <p><strong>Duration:</strong> ${internship.duration}</p>
        <p><strong>Location:</strong> ${internship.location}</p>
        <button type="button">View Details</button>
    `;

    internshipList.appendChild(card);
});

}

searchInput.addEventListener("input", displayInternships);
domainFilter.addEventListener("change", displayInternships);

displayInternships();