ServerEvents.recipes((event) => {
	let { cmi, thermal_extra } = event.getRecipes()

	// 钨反应物
	thermal_extra.endothermic_dehydrator("cmi:tungsten_reactant", [
		Fluid.of("cmi:activated_graphite", 100),
		"cmi:raw_tungsten_dust"
	])

	// 钨溶液
	cmi.chemical_reactor()
		.inputItems("10x cmi:tungsten_reactant")
		.inputFluids(Fluid.of("cmi:hydrochloric_acid", 1000))
		.outputFluids(Fluid.of("cmi:tungsten_solution", 2000))
		.inputFE(32 * (20 * 10))
		.duration(20 * 10)

	// 钨混合物
	cmi.chemical_reactor()
		.inputItems("10x #forge:dusts/aluminum")
		.inputFluids(Fluid.of("cmi:tungsten_solution", 1000))
		.outputItems("10x cmi:tungsten_mixture")
		.inputFE(32 * (20 * 10))
		.duration(20 * 10)

	// 钨锭
	cmi.electronic_blast_furnace()
		.inputItems("cmi:tungsten_mixture")
		.outputItems("cmi:tungsten_ingot")
		.duration(20 * 3)
})
