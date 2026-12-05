ServerEvents.recipes((event) => {
	let { cmi } = event.getRecipes()

	// 钢齿轮镀铬
	cmi.electrolyzer()
		.inputItems("#forge:gears/steel")
		.inputFluids(MBDFluidIngredient.ofTagId("cmi:plating_solution", 1000))
		.outputItems("cmi:chromeplated_steel_gear")
		.outputFluids(Fluid.of("mekanism:sulfuric_acid", 500))
		.duration(20 * 5)
})