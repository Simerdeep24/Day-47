const users = [
    {
        fullName: "Aarav Mehta",
        image: "https://images.unsplash.com/photo-1503443207922-dff7d543fd0e",
        profession: "Full-Stack Developer",
        description:
            "Builds scalable web apps and focuses heavily on performance and clean architecture.",
        tags: ["JavaScript", "React", "Node.js", "MongoDB"],
    },

    {
        fullName: "Priya Sharma",
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
        profession: "UI/UX Designer",
        description:
            "Designs intuitive digital interfaces with a user-first approach and pixel-perfect attention.",
        tags: ["Figma", "Wireframing", "Prototyping", "Design Systems"],
    },

    {
        fullName: "Kabir Singh",
        image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
        profession: "Data Analyst",
        description:
            "Turns raw business data into decision-driving insights and visual reports.",
        tags: ["Python", "Power BI", "SQL", "Data Visualization"],
    },

    {
        fullName: "Simran Kaur",
        image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
        profession: "Digital Marketer",
        description:
            "Runs ROI-focused ad campaigns and grows brands with measurable strategies.",
        tags: ["SEO", "Google Ads", "Content Strategy", "Branding"],
    },

    {
        fullName: "Rahul Verma",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
        profession: "Mobile App Developer",
        description:
            "Creates smooth and efficient mobile apps with modern architecture and clean UI.",
        tags: ["Flutter", "Dart", "Android", "Firebase"],
    },
];

let main = document.querySelector("main");
let tags = document.getElementById("tags");
let sum = "";

users.forEach((elem) => {
    let t = "";
    elem.tags.forEach((tag) => {
            t = t + `<Button id= 'btn'> ${tag}`;
        })
    sum =
        sum +
        `<div class="card">
            <img src=${elem.image} alt="">
            <h3>${elem.fullName}</h3>
            <h4>${elem.profession}</h4>
            <p>${elem.description}</p>
            <div id="tags">
            ${t}
            </div>
        </div>`
});

main.innerHTML = sum;

