
// Information about the band members
const members = [
    {
        name: "Takaaki Shingyoji",
        role: "Vocals",
        image: "./takaaki.jpg",
        description: "The vocalist of BRADIO."
    },

    {
        name: "Soichi Ohyama",
        role: "Guitar",
        image: "./soichi.jpg",
        description: "The guitarist of BRADIO."
    },

    {
        name: "Ryosuke Sakai",
        role: "Bass",
        image: "./ryosuke.jpg",
        description: "The bassist of BRADIO."
    }
];

let currentMember = 0;

// Find the carousel elements
const slide = document.getElementById("member-slide");
const dots = document.getElementById("carousel-dots");

const nextButton = document.querySelector(".next");
const prevButton = document.querySelector(".prev");

// Display the selected member
function showMember(index) {
    // Fade out the current member
    slide.classList.add("fade-out");

    setTimeout(() => {
        const member = members[index];

        // Update the member information
        slide.innerHTML = `
            <img src="${member.image}" alt="${member.name}">
            <h3>${member.name}</h3>
            <p class="role">${member.role}</p>
            <p>${member.description}</p>
        `;

        // Update the carousel dots
        dots.innerHTML = members.map((item, i) => `
            <button class="dot ${i === index ? "active" : ""}"
                data-index="${i}"
                aria-label="Show ${item.name}"
                aria-current="${i === index ? "true" : "false"}">
            </button>
        `).join("");

        // Fade the new member in
        slide.classList.remove("fade-out");

    }, 400);
}

// Next member
nextButton.addEventListener("click", () => {
    currentMember = (currentMember + 1) % members.length;
    showMember(currentMember);
});

// Previous member
prevButton.addEventListener("click", () => {
    currentMember =
        (currentMember - 1 + members.length) % members.length;

    showMember(currentMember);
});

// Click on navigation dots
dots.addEventListener("click", (event) => {
    const button = event.target.closest(".dot");

    if (button) {
        currentMember = Number(button.dataset.index);
        showMember(currentMember);
    }
});

// Show the first member when the page loads
showMember(currentMember);
