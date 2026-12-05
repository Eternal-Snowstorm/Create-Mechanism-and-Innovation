ServerEvents.recipes((event) => {
	let { neoecoae } = event.getRecipes()

	// 气液转换
	neoecoae.integrated_working_station()
		.itemOutput("mekanism:rotary_condensentrator")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/composite_tungsten_steel",
			Mechanisms.ADVANCED.COM,
			Mechanisms.AIR.COM,
			Mechanisms.COPPER.COM,
			"8x mekanism:hdpe_sheet",
			"cmi:blitz_general_component"
		])
		.energy(2000)
		.id("mekanism:rotary_condensentrator")

	neoecoae.large_integrated_working_station()
		.itemOutput("mekmm:large_rotary_condensentrator")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 20000))
		.inputItems([
			`8x ${Casing.STAINLESS_STEEL}`,
			"16x #forge:plates/energized_superconductive",
			"16x #forge:plates/composite_tungsten_steel",
			Mechanisms.ADVANCED.COM,
			Mechanisms.AIR.COM,
			Mechanisms.COPPER.COM,
			"32x mekanism:hdpe_sheet",
			"4x cmi:blitz_general_component"
		])
		.energy(2000)
		.id("mekmm:large_rotary_condensentrator")

	// 提纯仓
	neoecoae.integrated_working_station()
		.itemOutput("mekanism:ultimate_purifying_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/composite_tungsten_steel",
			Mechanisms.ADVANCED.COM,
			Mechanisms.AIR.COM,
			"8x #forge:gears/iron",
			"8x mekanism:hdpe_sheet",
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
			"8x mekanism:hdpe_sheet",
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
			"8x mekanism:hdpe_sheet",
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
			"8x mekanism:hdpe_sheet",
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
			"8x mekanism:hdpe_sheet",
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
			"8x mekanism:hdpe_sheet",
			"cmi:blitz_general_component"
		])
		.energy(2000)
		.id("mekanism:chemical_infuser")

	neoecoae.large_integrated_working_station()
		.itemOutput("mekmm:large_chemical_infuser")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 20000))
		.inputItems([
			`8x ${Casing.STAINLESS_STEEL}`,
			"16x #forge:plates/energized_superconductive",
			"16x #forge:plates/composite_tungsten_steel",
			Mechanisms.ADVANCED.COM,
			Mechanisms.AIR.COM,
			"32x mekanism:hdpe_sheet",
			"4x cmi:blitz_general_component"
		])
		.energy(2000)
		.id("mekmm:large_chemical_infuser")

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
			"8x mekanism:hdpe_sheet",
			"cmi:basalz_general_component"
		])
		.energy(2000)
		.id("mekmm:recycler")
})