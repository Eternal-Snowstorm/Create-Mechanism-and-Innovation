ServerEvents.recipes((event) => {
	let { create, cmi } = event.getRecipes()

	// Delta溶液
	cmi.chemical_reactor()
		.outputFluids(Fluid.of("cmi:delta_unstable_solution", 100))
		.inputFluids([
			Fluid.of("immersiveengineering:redstone_acid", 200),
			Fluid.of("cmi:bromine", 100)
		])
		.inputItems("2x #cmi:delta_blackstone_source")
		.inputFE(4000)

	// 电镀液
	create.mixing(Fluid.of("cmi:plating_solution", 1000), [
		"#forge:dusts/chromium",
		Fluid.of("mekanism:sulfuric_acid", 500)
	])
})