const getChefBirthday = async (id) => {
  let recipe;
  try {
    const recipeRes = await fetch(`https://dummyjson.com/recipes/${id}`);
    recipe = await recipeRes.json();
  } catch (error) {
    console.error(error);
    throw new Error(`non è stata recuperata la ricetta ${id} `);
  }
  if (recipe.message) {
    throw new Error(recipe.message);
  }
  let chef;
  try {
    const chefRes = await fetch(`https://dummyjson.com/users/${recipe.userId}`);
    chef = await chefRes.json();
  } catch (error) {
    console.error(error);
    throw new Error(`non è stata recuperata la ricetta ${id} `);
  }

  if (chef.message) {
    throw new Error(chef.message);
  }
  return chef.birthDate;
};

(async () => {
  try {
    const chefBirthday = await getChefBirthday(1);
    console.log("Data di nascita dello chef:", chefBirthday);
  } catch (error) {
    console.error("Errore:", error.message);
  }
})();
