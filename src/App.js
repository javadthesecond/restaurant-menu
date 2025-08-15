import React, { useState } from "react";
import menuItem from "./data";
import Categories from "./Components/Categories";
import Menu from "./Components/Menu";

function App() {
  const [menu, setMenu] = useState(menuItem);
  const [categories, setCategories] = useState(() => {
    let allCategories = menuItem.map((menu) => menu.category);
    let setAllCategorize = ["all", ...new Set(allCategories)];
    return setAllCategorize;
  });

  const filterMenus = (category) => {
    if (category === "all") {
      setMenu(menuItem);
      return;
    }

    let filteredMenus = menuItem.filter((menu) => menu.category === category);
    setMenu(filteredMenus);
  };

  return (
    <main>
      <section className="menu section">
        <div className="title">
          <h2>our menu</h2>
          <div className="underline"></div>
        </div>
        <Categories filterMenus={filterMenus} categories={categories} />
        <Menu menu={menu} />
      </section>
    </main>
  );
}

export default App;
