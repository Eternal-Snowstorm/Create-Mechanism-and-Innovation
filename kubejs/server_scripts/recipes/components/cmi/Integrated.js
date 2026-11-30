ServerEvents.recipes((event) => {
	let { neoecoae } = event.getRecipes()

	// 气密机壳
	neoecoae.integrated_working_station()
		.itemOutput("2x cmi:airtight_casing")
		.energy(2000)
		.inputFluid(Fluid.of("cmi:structural_plastic", 200))
		.inputItems([
			Casing.STAINLESS_STEEL,
			"4x #forge:plates/osmium",
			"4x cmi:carbon_nanotube"
		])

	// 碳聚合催化片
	neoecoae.integrated_working_station()
		.itemOutput("cmi:carbon_polymerization_catalytic_plate")
		.energy(2000)
		.inputFluid(Fluid.of("tconstruct:molten_chromium", 45))
		.inputItems([
			"cmi:titanium_alloy_mesh",
			"#forge:wires/aluminum"
		])

	// 钨钢板
	neoecoae.integrated_working_station()
		.itemOutput("cmi:incomplete_tungsten_steel_plate")
		.energy(2000)
		.inputFluid(Fluid.of("immersiveengineering:redstone_acid", 100))
		.inputItems([
			"#forge:plates/tungsten",
			"cmi:titanium_alloy_mesh",
			"#forge:plates/aluminum_alloy"
		])

	// 复合板
	neoecoae.integrated_working_station()
		.itemOutput("cmi:incomplete_composite_carbon_fiber_plate")
		.energy(2000)
		.inputFluid(Fluid.of("cmi:structural_plastic", 50))
		.inputItems([
			"cmi:composite_tungsten_steel_plate",
			"4x cmi:carbon_nanotube"
		])

	// 空燃料棒
	neoecoae.integrated_working_station()
		.itemOutput("cmi:empty_fuel_rod")
		.energy(2000)
		.inputFluid(Fluid.of("tconstruct:molten_lead", 90 * 8))
		.inputItems([
			"16x #forge:ingots/hop_graphite",
			"16x alexscaves:polymer_plate",
			"4x #forge:plates/lead",
		])

	// 裂变核心
	neoecoae.integrated_working_station()
		.itemOutput("alexscaves:fissile_core")
		.energy(16000)
		.inputFluid(Fluid.tag("tag", "forge:cements", 1000))
		.inputItems([
			"4x #forge:plates/lead",
			"2x alexscaves:cinder_brick",
			"4x mekanism:yellow_cake_uranium"
		])

	// 钛合金线圈
	neoecoae.integrated_working_station()
		.itemOutput("cmi:titanium_alloy_coil")
		.energy(2000)
		.inputItems([
			"#forge:gears/titanium_alloy",
			"8x #forge:wires/fluix"
		])

	// 雷达天线临时配方
	neoecoae.integrated_working_station()
		.itemOutput("cmi:power_supply")
		.energy(16000)
		.inputItems([
			"4x #forge:plates/osmium",
			"#cmi:batteries"
		])
	neoecoae.integrated_working_station()
		.itemOutput("cmi:transformer")
		.energy(16000)
		.inputItems([
			"4x #forge:plates/osmium",
			"#cmi:coils"
		])
	neoecoae.integrated_working_station()
		.itemOutput("cmi:tracking_array")
		.energy(16000)
		.inputItems([
			"4x #forge:plates/osmium",
			Mechanisms.AERO.COM
		])
	neoecoae.integrated_working_station()
		.itemOutput("cmi:modem")
		.energy(16000)
		.inputItems([
			"4x #forge:plates/osmium",
			Mechanisms.SMART.COM
		])
	neoecoae.integrated_working_station()
		.itemOutput("cmi:radar")
		.energy(16000)
		.inputItems([
			"4x #forge:plates/osmium",
			"ae2:wireless_receiver"
		])
	neoecoae.integrated_working_station()
		.itemOutput("cmi:radar_antenna")
		.energy(16000)
		.inputItems([
			"8x #forge:plates/stainless_steel",
			"8x cmi:optical_fiber",
			"4x cmi:ferrit_core",
			"ae2:terminal",
			Mechanisms.SMART.COM
		])
	
	// 营养注射器
	neoecoae.integrated_working_station()
		.itemOutput("cmi:nutrition_syringe")
		.inputItems([
			Mechanisms.PIG_IRON.COM,
			"thermal:jar",
			"#forge:rods/glass"
		])
		.energy(10000)
})