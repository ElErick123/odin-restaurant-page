function loadMenuPage () {
    const container = document.getElementById("content");
    const title = document.createElement("h1");
    const menuContent = document.createElement("div");

    title.textContent = "Menu";

    menuContent.appendChild(title);
    menuContent.classList.add("menu-content");
    container.appendChild(menuContent);

    const addSection = (sectionName) => {
        const section = document.createElement("section");
        const sectionTitle = document.createElement("h2");
        const sectionContent = document.createElement("div");

        sectionTitle.textContent = sectionName.charAt(0).toUpperCase() + sectionName.slice(1);

        section.appendChild(sectionTitle);
        sectionContent.classList.add(sectionName);
        section.appendChild(sectionContent);
        section.classList.add(`${sectionName}-section`);
        menuContent.appendChild(section);
    };

    addSection("drinks");
    addSection("breakfast");
    addSection("lunch");
    addSection("dinner");
    addSection("desserts");

    const addCard = (sectionName, cardName, cardPrice, cardDescription, cardImg) => {
        const card = document.createElement("div");
        const cardNameElement = document.createElement("h3");
        const cardPriceElement = document.createElement("span");
        const cardDescriptionElement = document.createElement("p");
        const cardImgElement = document.createElement("img");
        const cardInfo = document.createElement("div");
        const sectionToAddCard = document.querySelector(sectionName);

        cardNameElement.textContent = cardName;
        cardPriceElement.textContent = cardPrice;
        cardDescriptionElement.textContent = cardDescription;
        cardImgElement.src = `./assets/${cardImg}`;
        cardImgElement.alt = cardImg;

        card.appendChild(cardImgElement);
        cardInfo.appendChild(cardNameElement);
        cardInfo.appendChild(cardPriceElement);
        card.appendChild(cardInfo);
        card.appendChild(cardDescriptionElement);
        sectionToAddCard.appendChild(card);
    };

    addCard(".drinks", "Water", "3$", "Just regular water", "Water");
};

export { loadMenuPage };