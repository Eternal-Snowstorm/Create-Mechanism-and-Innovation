ServerEvents.recipes((event) => {
	let { neoecoae } = event.getRecipes()

	// 提纯仓
	neoecoae.integrated_working_station()
		.itemOutput("mekanism:ultimate_purifying_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/composite_tungsten_steel",
			Mechanisms.ADVANCED.COM,
			Mechanisms.AIR.COM,
			"cmi:basalz_general_component"
		])
		.energy(2000)
		.id("mekanism:purification_chamber")

	// 化学氧化机
	neoecoae.integrated_working_station()
		.itemOutput("mekmm:ultimate_oxidizing_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/composite_tungsten_steel",
			Mechanisms.ADVANCED.COM,
			Mechanisms.AIR.COM,
			"cmi:blaze_general_component"
		])
		.energy(2000)
		.id("mekanism:chemical_oxidizer")

	// 化学压射室
	neoecoae.integrated_working_station()
		.itemOutput("mekanism:ultimate_injecting_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/composite_tungsten_steel",
			Mechanisms.ADVANCED.COM,
			Mechanisms.AIR.COM,
			"2x #forge:gears/chromeplated_steel",
			"cmi:basalz_general_component"
		])
		.energy(2000)
		.id("mekanism:chemical_injection_chamber")

	// 同位素离心机
	neoecoae.integrated_working_station()
		.itemOutput("mekmm:ultimate_centrifuging_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/composite_tungsten_steel",
			Mechanisms.ADVANCED.COM,
			Mechanisms.AIR.COM,
			Mechanisms.NUKE.COM,
			"cmi:blitz_general_component"
		])
		.energy(2000)
		.id("mekanism:isotopic_centrifuge")

	// 锇压缩仓
	neoecoae.integrated_working_station()
		.itemOutput("mekanism:ultimate_compressing_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/composite_tungsten_steel",
			Mechanisms.ADVANCED.COM,
			Mechanisms.AIR.COM,
			"cmi:blizz_general_component"
		])
		.energy(2000)
		.id("mekanism:osmium_compressor")

	// 化学灌注室
	neoecoae.integrated_working_station()
		.itemOutput("mekanism:chemical_infuser")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/composite_tungsten_steel",
			Mechanisms.ADVANCED.COM,
			Mechanisms.AIR.COM,
			"cmi:blitz_general_component"
		])
		.energy(2000)
		.id("mekanism:chemical_infuser")

	// 回收站
	neoecoae.integrated_working_station()
		.itemOutput("mekmm:ultimate_recycling_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/industrial_iron",
			Mechanisms.ADVANCED.COM,
			Mechanisms.NATURE.COM,
			"2x create:crushing_wheel",
			"cmi:basalt_general_component"
		])
		.energy(2000)
		.id("mekmm:recycler")
})