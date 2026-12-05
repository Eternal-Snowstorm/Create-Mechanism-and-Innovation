ServerEvents.recipes((event) => {
	let { thermal_extra, neoecoae } = event.getRecipes()

	// 数控压模机
	thermal_extra.component_assembly("mekmm:ultimate_stamping_factory",
		[Fluid.of("cmi:silicon_rubber", 200),
		Casing.STEEL,
			"2x #forge:plates/industrial_iron",
		Mechanisms.REINFORCED.COM,
			"4x cmi:hammer_head",
			"4x #forge:plates/plastic",
			"cmi:thermal_unit"
		]).id("mekmm:cnc_stamper")

	// 数控车床
	thermal_extra.component_assembly("mekmm:ultimate_lathing_factory",
		[Fluid.of("cmi:silicon_rubber", 200),
		Casing.STEEL,
			"2x #forge:plates/industrial_iron",
		Mechanisms.REINFORCED.COM,
			"4x #vintageimprovements:springs/iron",
			"4x #forge:plates/plastic",
			"cmi:thermal_unit"
		]).id("mekmm:cnc_lathe")

	// 数控轧机
	thermal_extra.component_assembly("mekmm:ultimate_rolling_mill_factory",
		[
			Fluid.of("cmi:silicon_rubber", 200),
			Casing.STEEL,
			"2x #forge:plates/industrial_iron",
			Mechanisms.REINFORCED.COM,
			"2x vintageimprovements:spring_coiling_machine_wheel",
			"4x #forge:plates/plastic",
			"cmi:thermal_unit"
		]).id("mekmm:cnc_rolling_mill")

	// 冶金灌注机
	thermal_extra.component_assembly("mekanism:ultimate_infusing_factory", [
		Mechanisms.IRON.COM,
		Casing.STEEL,
		"#forge:gears/chromeplated_steel",
		"4x #forge:plates/plastic",
		"cmi:blitz_unit"
	]).id("mekanism:metallurgic_infuser")

	// 集成工作站
	thermal_extra.component_assembly("neoecoae:integrated_working_station", [
		"thermal_extra:component_assembly",
		"ae2:molecular_assembler",
		Casing.STAINLESS_STEEL,
		"4x #forge:plates/plastic",
		"mekanism:basic_control_circuit",
		Fluid.of("cmi:molten_etrium", 90)
	])

	neoecoae.integrated_working_station()
		.itemOutput("neoecoae:integrated_working_station")
		.inputItems([
			"thermal_extra:component_assembly",
			"ae2:molecular_assembler",
			Casing.STAINLESS_STEEL,
			"4x #forge:plates/plastic",
			"mekanism:basic_control_circuit"
		])
		.inputFluid(Fluid.of("cmi:molten_etrium", 90))
		.energy(2000)
		.id("neoecoae:integrated_working_station")
})