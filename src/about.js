function loadAboutPage () {
    const container = document.getElementById("content");
    const title = document.createElement("h1");
    const aboutContent = document.createElement("div");

    title.textContent = "About Us";

    aboutContent.appendChild(title);
    aboutContent.classList.add("about-content");
    container.appendChild(aboutContent);

    const addInfo = (title, name, email) => {
        const divElement = document.createElement("div");
        const titleElement = document.createElement("h2");
        const nameElement = document.createElement("span");
        const emailElement = document.createElement("span");

        titleElement.textContent = title;
        nameElement.textContent = name;
        emailElement.textContent = email;

        divElement.appendChild(titleElement);
        divElement.appendChild(nameElement);
        divElement.appendChild(emailElement);
        divElement.classList.add("about-cell");
        aboutContent.appendChild(divElement);
    };

    addInfo("Phone Number", "3587349276", "");
    addInfo("Owner", "Kechito", "kechito@gmail.com");
    addInfo("Manager", "Channel", "channel@gmail.com");
    addInfo("Chef", "Erick", "erick@gmail.com");
};

export { loadAboutPage };