ServerEvents.recipes((event) => {
	let { neoecoae } = event.getRecipes()

	// 反质子核
	neoecoae.integrated_working_station()
		.itemOutput("mekanism:antiprotonic_nucleosynthesizer")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Mechanisms.ULTIMATE.COM,
			Mechanisms.ANTI.COM,
			"2x neoecoae:energized_superconductive_ingot",
			"2x #forge:plates/energized_superconductive",
			"mekanismgenerators:reactor_glass",
			"2x mekanism:hdpe_sheet",
			"2x neoecoae:cryotheum_crystal"
		])
		.energy(2000)
		.id("mekanism:antiprotonic_nucleosynthesizer")

	// 复制机
	neoecoae.integrated_working_station()
		.itemOutput("mekmm:ultimate_replicating_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Mechanisms.ULTIMATE.COM,
			Mechanisms.ANTI.COM,
			"2x neoecoae:energized_superconductive_ingot",
			"2x #forge:plates/superconducting_mercury",
			"mekanismgenerators:reactor_glass",
			"2x mekanism:hdpe_stick",
			"2x neoecoae:cryotheum_crystal"
		])
		.energy(2000)
		.id("mekmm:replicator")

	// 流体复制机
	neoecoae.integrated_working_station()
		.itemOutput("mekmm:fluid_replicator")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Mechanisms.ULTIMATE.COM,
			Mechanisms.ANTI.COM,
			"2x neoecoae:energized_superconductive_ingot",
			"2x #forge:plates/superconducting_mercury",
			"mekanismgenerators:reactor_glass",
			"2x mekanism:hdpe_sheet",
			"2x neoecoae:cryotheum_crystal"
		])
		.energy(2000)
		.id("mekmm:fluid_replicator")
})