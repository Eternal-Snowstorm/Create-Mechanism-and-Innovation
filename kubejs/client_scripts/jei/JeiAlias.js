NebulaEvents.registerJeiAliases((event) => {
	// 集装箱 & 纸箱
	event.addItemAlias("mekanism:cardboard_box", "alias.cmi.cardboard_box")

	// 流体传输器 & (流体溜槽 & 铜溜槽)
	event.addItemAliases("fluidlogistics:fluid_transporter", [
		"alias.cmi.fluid_transporter.1",
		"alias.cmi.fluid_transporter.2"
	])

	// 盐 & 盐巴
	event.addIngredientAlias("#forge:dusts/salt", "alias.cmi.salts")

	// 烧碱溶液 & (氢氧化钠 & 氢氧化钠溶液)
	event.addFluidAliases("cmi:caustic_soda_solution", [
		"alias.cmi.caustic_soda_solution.1",
		"alias.cmi.caustic_soda_solution.2"
	])
})