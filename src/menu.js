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

    const addCard = (sectionName, cardName, cardPrice, cardDescription) => {
        const card = document.createElement("div");
        const cardNameElement = document.createElement("h3");
        const line = document.createElement("div");
        const cardPriceElement = document.createElement("span");
        const cardDescriptionElement = document.createElement("p");
        const cardInfo = document.createElement("div");
        const sectionToAddCard = document.querySelector(sectionName);

        cardNameElement.textContent = cardName;
        cardPriceElement.textContent = cardPrice;
        cardDescriptionElement.textContent = cardDescription;

        cardInfo.appendChild(cardNameElement);
        cardInfo.appendChild(line);
        cardInfo.appendChild(cardPriceElement);
        card.appendChild(cardInfo);
        card.appendChild(cardDescriptionElement);
        const sectionNameFormatted = sectionName.slice(1);
        card.classList.add(`${sectionNameFormatted}-cell`);
        card.classList.add("cell");
        sectionToAddCard.appendChild(card);
    };

    // DRINKS
    addCard(".drinks", "Lemonade", "4$", "Freshly squeezed lemonade with a hint of mint");
    addCard(".drinks", "Iced Coffee", "5$", "Cold brewed coffee served over ice");
    addCard(".drinks", "Orange Juice", "4$", "Freshly squeezed orange juice", "orangeJuice.jpg");
    addCard(".drinks", "Strawberry Smoothie", "6$", "Creamy smoothie blended with fresh strawberries");
    addCard(".drinks", "Iced Tea", "3$", "Refreshing black tea served chilled with lemon");

    // BREAKFAST
    addCard(".breakfast", "Pancakes", "8$", "Fluffy pancakes served with maple syrup and butter");
    addCard(".breakfast", "Avocado Toast", "9$", "Toasted sourdough topped with mashed avocado and cherry tomatoes");
    addCard(".breakfast", "French Toast", "8$", "Golden brioche dipped in cinnamon egg batter");
    addCard(".breakfast", "Breakfast Burrito", "10$", "Flour tortilla filled with scrambled eggs, bacon, cheese, and potatoes");
    addCard(".breakfast", "Eggs Benedict", "12$", "Poached eggs and ham on an English muffin with hollandaise sauce");

    // LUNCH
    addCard(".lunch", "Chicken Sandwich", "11$", "Grilled chicken breast with lettuce, tomato, and house sauce");
    addCard(".lunch", "Caesar Salad", "9$", "Crisp romaine lettuce with parmesan, croutons, and Caesar dressing");
    addCard(".lunch", "Cheeseburger", "13$", "Beef patty topped with cheddar cheese, lettuce, and pickles");
    addCard(".lunch", "Chicken Quesadilla", "10$", "Grilled tortilla filled with chicken, melted cheese, and peppers");
    addCard(".lunch", "Margherita Pizza", "12$", "Classic pizza topped with mozzarella, tomato sauce, and fresh basil");

    // DINNER
    addCard(".dinner", "Grilled Salmon", "18$", "Fresh salmon served with roasted vegetables and lemon butter");
    addCard(".dinner", "Ribeye Steak", "25$", "Juicy ribeye steak served with mashed potatoes");
    addCard(".dinner", "Spaghetti Bolognese", "15$", "Traditional spaghetti with rich beef and tomato sauce");
    addCard(".dinner", "Chicken Alfredo", "16$", "Creamy fettuccine pasta with grilled chicken and parmesan");
    addCard(".dinner", "BBQ Ribs", "22$", "Slow-cooked pork ribs coated in smoky barbecue sauce");

    // DESSERTS
    addCard(".desserts", "Chocolate Cake", "7$", "Rich chocolate cake topped with chocolate ganache");
    addCard(".desserts", "Cheesecake", "7$", "Creamy vanilla cheesecake with a buttery biscuit crust");
    addCard(".desserts", "Apple Pie", "6$", "Warm apple pie with cinnamon and a flaky golden crust",);
    addCard(".desserts", "Tiramisu", "8$", "Classic Italian dessert with coffee-soaked ladyfingers and mascarpone cream");
    addCard(".desserts", "Ice Cream Sundae", "6$", "Vanilla ice cream topped with chocolate sauce and sprinkles");
};

export { loadMenuPage };