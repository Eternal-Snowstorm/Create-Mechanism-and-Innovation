ServerEvents.recipes((event) => {
	addRecyclerRecipe("#forge:slag", 0.9)

	/**
	 * 
	 * @param {Internal.Ingredient_} ingredient 
	 * @param {number} [outputChance] 
	 * @returns 
	 */
	function addRecyclerRecipe(ingredient, outputChance) {
		return event.custom({
			type: "mekmm:recycler",
			input: Ingredient.of(ingredient).withCount(1).toJson(),
			chance: outputChance || 0.8,
			output: {
				"item": "mekmm:scrap"
			}
		})
	}
})