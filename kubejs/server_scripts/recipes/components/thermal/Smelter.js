ServerEvents.recipes((event) => {
	let { thermal } = event.getRecipes()

	// 通透玻璃
	thermal.smelter("tconstruct:clear_glass", [
		"#forge:sand"
	]).energy(4000)
})