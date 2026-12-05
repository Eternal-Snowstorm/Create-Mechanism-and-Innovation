ServerEvents.recipes((event) => {
	let { neoecoae } = event.getRecipes()

	// 富集仓
	neoecoae.integrated_working_station()
		.itemOutput("mekanism:ultimate_enriching_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/industrial_iron",
			Mechanisms.BASIC.COM,
			Mechanisms.IRON.COM,
			"cmi:blizz_general_component",
			"4x #forge:plates/polyolefin"
		])
		.energy(2000)
		.id("mekanism:enrichment_chamber")

	// 锯木机
	neoecoae.integrated_working_station()
		.itemOutput("mekanism:ultimate_sawing_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/industrial_iron",
			Mechanisms.BASIC.COM,
			"3x thermal:saw_blade",
			"cmi:blizz_general_component",
			"4x #forge:plates/polyolefin"
		])
		.energy(2000)
		.id("mekanism:precision_sawmill")

	// 融合机
	neoecoae.integrated_working_station()
		.itemOutput("mekanism:ultimate_combining_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/industrial_iron",
			Mechanisms.BASIC.COM,
			Mechanisms.STONE.COM,
			"cmi:blitz_general_component",
			"4x #forge:plates/polyolefin"
		])
		.energy(2000)
		.id("mekanism:combiner")

	// 粉碎机
	neoecoae.integrated_working_station()
		.itemOutput("mekanism:ultimate_crushing_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/industrial_iron",
			Mechanisms.BASIC.COM,
			"2x #forge:gears/chromeplated_steel",
			"cmi:basalz_general_component",
			"4x #forge:plates/polyolefin"
		])
		.energy(2000)
		.id("mekanism:crusher")

	// 熔炼炉
	neoecoae.integrated_working_station()
		.itemOutput("mekanism:ultimate_smelting_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/industrial_iron",
			Mechanisms.BASIC.COM,
			Mechanisms.NETHER.COM,
			"cmi:blaze_general_component",
			"4x #forge:plates/polyolefin"
		])
		.energy(2000)
		.id("mekanism:energized_smelter")

	// 种植站
	neoecoae.integrated_working_station()
		.itemOutput("mekmm:ultimate_planting_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/industrial_iron",
			Mechanisms.BASIC.COM,
			Mechanisms.NATURE.COM,
			"cmi:blitz_general_component",
			"4x #forge:plates/polyolefin"
		])
		.energy(2000)
		.id("mekmm:planting_station")
})