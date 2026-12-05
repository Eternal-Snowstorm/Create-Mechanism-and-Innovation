ServerEvents.recipes((event) => {
	let { neoecoae } = event.getRecipes()

	// 中子活化器
	neoecoae.integrated_working_station()
		.itemOutput("mekanism:solar_neutron_activator")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/composite_carbon_fiber",
			Mechanisms.ELITE.COM,
			Mechanisms.AIR.COM,
			"ad_astra:photovoltaic_vesnium_cell",
			"8x alexscaves:polymer_plate",
			"cmi:blitz_general_component"
		])
		.energy(2000)
		.id("mekanism:solar_neutron_activator")

	neoecoae.large_integrated_working_station()
		.itemOutput("mekmm:large_solar_neutron_activator")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 20000))
		.inputItems([
			`8x ${Casing.STAINLESS_STEEL}`,
			"16x #forge:plates/energized_superconductive",
			"16x #forge:plates/composite_carbon_fiber",
			Mechanisms.ELITE.COM,
			Mechanisms.AIR.COM,
			"4x ad_astra:photovoltaic_vesnium_cell",
			"32x alexscaves:polymer_plate",
			"4x cmi:blitz_general_component"
		])
		.energy(2000)
		.id("mekmm:large_solar_neutron_activator")

	// 加压反应室
	neoecoae.integrated_working_station()
		.itemOutput("mekmm:ultimate_pressurised_reacting_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/composite_carbon_fiber",
			Mechanisms.ELITE.COM,
			Mechanisms.AIR.COM,
			"vintageimprovements:vacuum_chamber",
			"8x alexscaves:polymer_plate",
			"cmi:blitz_general_component"
		])
		.energy(2000)
		.id("mekanism:pressurized_reaction_chamber")

	// 化学溶解室
	neoecoae.integrated_working_station()
		.itemOutput("mekmm:ultimate_dissolving_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/composite_carbon_fiber",
			Mechanisms.ELITE.COM,
			Mechanisms.AIR.COM,
			"create:whisk",
			"8x alexscaves:polymer_plate",
			"cmi:basalz_general_component"
		])
		.energy(2000)
		.id("mekanism:chemical_dissolution_chamber")

	// 化学清洗室
	neoecoae.integrated_working_station()
		.itemOutput("mekmm:ultimate_washing_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/composite_carbon_fiber",
			Mechanisms.ELITE.COM,
			Mechanisms.AIR.COM,
			"create:whisk",
			"8x alexscaves:polymer_plate",
			"cmi:blitz_general_component"
		])
		.energy(2000)
		.id("mekanism:chemical_washer")

	// 化学结晶室
	neoecoae.integrated_working_station()
		.itemOutput("mekmm:ultimate_crystallizing_factory")
		.inputFluid(Fluid.of("cmi:silicon_rubber", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x #forge:plates/composite_carbon_fiber",
			Mechanisms.ELITE.COM,
			Mechanisms.AIR.COM,
			"create:whisk",
			"8x alexscaves:polymer_plate",
			"cmi:blizz_general_component"
		])
		.energy(2000)
		.id("mekanism:chemical_crystallizer")
})