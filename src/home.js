function loadHomePage () {
    const container = document.getElementById("content");
    const title = document.createElement("h1");
    const description = document.createElement("p");
    const homeContent = document.createElement("div");

    title.textContent = "The Great Kechito's Restaurant";
    description.textContent = "Welcome to The Great Kechito's Restaurant! This is the restaurant founded by Kechito, get ready to have the best food you've ever had in your life!";    

    homeContent.appendChild(title);
    homeContent.appendChild(description);
    homeContent.classList.add("home-content");
    container.appendChild(homeContent);
};

export { loadHomePage };