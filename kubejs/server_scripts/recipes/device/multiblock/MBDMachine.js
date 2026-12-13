ServerEvents.recipes((event) => {
	let { kubejs, thermal_extra, neoecoae } = event.getRecipes()

	// 高级焦炉
	kubejs.shaped("cmi:reinforced_coke_oven", [
		"AAA",
		"BCB",
		"DDD"
	], {
		A: "tconstruct:seared_bricks",
		B: "tconstruct:scorched_brick",
		C: Mechanisms.NETHER.COM,
		D: "tconstruct:scorched_bricks"
	})

	// 反应釜
	thermal_extra.component_assembly("cmi:chemical_reactor", [
		Casing.STEEL,
		Mechanisms.LIGHT.COM,
		"#forge:gears/invar",
		"create:whisk"
	])

	thermal_extra.component_assembly("cmi:reinforced_chemical_reactor", [
		"cmi:chemical_reactor",
		"16x cmi:heavy_engineering_mechanism",
		"4x cmi:basic_mekanism_mechanism",
		"8x create:blaze_burner",
		"8x cmi:motor_rotor",
		"4x cmi:driller_fluid_pump"
	])

	// 三相电解机
	thermal_extra.component_assembly("cmi:electrolyzer", [
		Mechanisms.HEAVY.COM,
		Casing.STEEL,
		"#forge:plates/aluminum",
		"immersiveengineering:component_electronic_adv"
	])

	// 电力高炉
	neoecoae.integrated_working_station()
		.itemOutput("cmi:electronic_blast_furnace")
		.inputItems([
			Casing.STAINLESS_STEEL,
			"ae2:semi_dark_monitor",
			"ad_astra:etrionic_capacitor",
			Mechanisms.NETHER.COM,
			Mechanisms.BASIC.COM
		])
		.energy(2000)
})