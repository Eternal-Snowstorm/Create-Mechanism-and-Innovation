ServerEvents.recipes((event) => {
	let { thermal_extra } = event.getRecipes()

	// 高密度聚乙烯丸
	thermal_extra.endothermic_dehydrator("mekanism:hdpe_pellet", [
		Fluid.of("cmi:hdpe", 1000)
	])
})