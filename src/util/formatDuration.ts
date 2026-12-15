const formatDuration = (recipe: any) => {
  if (typeof recipe.time === "string") return recipe.time;
  const total = (Number(recipe.prepTime) || 0) + (Number(recipe.cookTime) || 0);
  if (total > 0) return `${total}m`;
  if (recipe.duration) return String(recipe.duration);
  return "30m";
};

export default formatDuration
