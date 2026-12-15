ServerEvents.recipes((event) => {
	let { kubejs, thermal_extra } = event.getRecipes()

	// 催生器
	kubejs.shaped("cmi:accelerator", [
		"ABA",
		"CDC",
		"AEA"
	], {
		A: "#forge:stone",
		B: "#create:mechanisms/gold",
		C: "#create:mechanisms/stone",
		D: "#forge:gems/charged_amethyst",
		E: Mechanisms.IRON.COM
	}).id("cmi:accelerator")

	// 水井
	kubejs.shaped("cmi:water_well", [
		"ABA",
		"ACA",
		"AAA"
	], {
		A: "#forge:treated_wood",
		B: "#forge:plates/iron",
		C: Mechanisms.COPPER.COM
	})

	// 熔岩井
	kubejs.shaped("cmi:lava_well", [
		"ABA",
		"ACA",
		"AAA"
	], {
		A: "tconstruct:nahuatl",
		B: "#forge:plates/iron",
		C: Mechanisms.NETHER.COM
	})

	// 烈焰血井
	kubejs.shaped("cmi:blazing_blood_well", [
		"ABA",
		"ACA",
		"AAA"
	], {
		A: "tconstruct:blazewood",
		B: "#forge:plates/iron",
		C: Mechanisms.NETHER.COM
	})

	// 钻井机冷却液端口
	kubejs.shapeless("cmi:driller_cooler_input_bus", [
		"cmi:airtight_casing",
		"cmi:nuke_cooler",
		"#forge:plates/industrial_iron"
	])

	kubejs.shapeless("cmi:driller_cooler_output_bus", [
		"cmi:airtight_casing",
		"cmi:nuke_cooler",
		"#forge:plates/industrial_iron"
	])

	// 地热发电机
	thermal_extra.component_assembly("cmi:geothermal_generator", [
		`4x ${Casing.STEEL}`,
		"2x minecraft:blaze_rod",
		`4x ${Mechanisms.COIL.COM.getId()}`,
		Mechanisms.NETHER.COM,
		"2x cmi:basalz_unit"
	])
})