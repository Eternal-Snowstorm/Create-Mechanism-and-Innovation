ServerEvents.recipes((event) => {
	let { kubejs, thermal, neoecoae } = event.getRecipes()

	// 红石伺服器
	kubejs.shaped("thermal:redstone_servo", [
		"A A",
		" B ",
		"A A"
	], {
		A: "#forge:wires/signalum",
		B: "#forge:plates/iron"
	}).id("thermal:redstone_servo")

	// 机器框架
	kubejs.shaped("4x thermal:machine_frame", [
		"ABA",
		"BCB",
		"ABA"
	], {
		A: "#forge:plates/invar",
		B: Casing.INDUSTRY,
		C: "#forge:gears/tin"
	}).id("thermal:machine_frame")

	// 红石通量线圈
	kubejs.shaped("2x thermal:rf_coil", [
		"ABC",
		"B B",
		"CBA"
	], {
		A: "#forge:rods/gold",
		B: "#forge:wires/signalum",
		C: "#forge:plates/gold"
	}).id("thermal:rf_coil")

	// 锯片
	kubejs.shaped("thermal:saw_blade", [
		" A ",
		"ABA",
		" A "
	], {
		A: "#forge:plates/iron",
		B: "#forge:plates/andesite_alloy"
	}).id("thermal:saw_blade")

	// 钻头
	kubejs.shaped("thermal:drill_head", [
		"AA ",
		"A B",
		" BB"
	], {
		A: "#forge:plates/andesite_alloy",
		B: "#forge:plates/iron"
	}).id("thermal:drill_head")

	// 并行2 4
	kubejs.shaped("cmi:2_parallel_upgrade", [
		"AB",
		"CD"
	], {
		A: "#forge:gears/signalum",
		B: "#forge:plates/silver",
		C: "thermal:rf_coil",
		D: Mechanisms.GOLD.COM
	})

	kubejs.shaped("cmi:4_parallel_upgrade", [
		"ABC"
	], {
		A: "#forge:gears/rose_gold",
		B: "cmi:2_parallel_upgrade",
		C: "create:electron_tube"
	})

	// 红宝石齿轮
	thermal.press("thermal:ruby_gear", [
		"4x #forge:gems/ruby",
		"cmi:gear_mold"
	])

	// 蓝宝石齿轮
	thermal.press("thermal:sapphire_gear", [
		"4x #forge:gems/sapphire",
		"cmi:gear_mold"
	])

	// 单元
	thermal.bottler("cmi:blaze_unit", [
		"cmi:thermal_unit",
		Fluid.of("tconstruct:blazing_blood", 100)
	])

	thermal.bottler("cmi:basalz_unit", [
		"cmi:thermal_unit",
		Fluid.of("thermalconstruct:basalz_blood", 100)
	])

	thermal.bottler("cmi:blitz_unit", [
		"cmi:thermal_unit",
		Fluid.of("thermalconstruct:blitz_blood", 100)
	])

	thermal.bottler("cmi:blizz_unit", [
		"cmi:thermal_unit",
		Fluid.of("thermalconstruct:blizz_blood", 100)
	])
	
	// 大块废料
	thermal.press([
		"cmi:heavy_scrap",
		Fluid.of("tconstruct:molten_debris", 1)
	], [
		"64x mekmm:scrap",
		"64x mekmm:scrap"
	]).energy(10000)

	// 并行 64 128 256
	neoecoae.integrated_working_station()
		.itemOutput("cmi:64_parallel_upgrade")
		.inputItems([
			"#forge:gears/enderium",
			"cmi:32_parallel_upgrade",
			"cmi:advanced_electronic_components"
		])
		.energy(2000)

	neoecoae.integrated_working_station()
		.itemOutput("cmi:128_parallel_upgrade")
		.inputItems([
			"#forge:gears/shellite",
			"cmi:64_parallel_upgrade",
			"cmi:elite_electronic_components"
		])
		.energy(2000)

	neoecoae.integrated_working_station()
		.itemOutput("cmi:256_parallel_upgrade")
		.inputItems([
			"#forge:gears/abyssal",
			"cmi:128_parallel_upgrade",
			"cmi:ultimate_electronic_components"
		])
		.energy(2000)

	// 罐头.jar
	kubejs.shaped("thermal:jar", [
		"X",
		"O"
	], {
		X: "#minecraft:wooden_slabs",
		O: "#forge:glass"
	})

	// 齿轮
	thermal.press("thermal:quartz_gear", [
		"4x #forge:gems/quartz",
		"cmi:gear_mold"
	])
	thermal.press("thermal:emerald_gear", [
		"4x #forge:gems/emerald",
		"cmi:gear_mold"
	])
	thermal.press("thermal:diamond_gear", [
		"4x #forge:gems/diamond",
		"cmi:gear_mold"
	])
	thermal.press("thermal:lapis_gear", [
		"4x #forge:gems/lapis",
		"cmi:gear_mold"
	])

	// 槽锲
	kubejs.shaped("thermal:slot_seal", [
		"X X",
		" O ",
		"X X"
	], {
		O: [
			"#forge:plates/iron",
			"#forge:plates/andesite_alloy"
		],
		X: [
			"#forge:nuggets/iron",
			"#forge:nuggets/andesite_alloy"
		]
	}).id("thermal:slot_seal")

	// 粘性球
	thermal.chiller("thermal_extra:sticky_ball", [
		Fluid.of("thermal:resin"),
		"thermal:chiller_ball_cast"
	]).id("thermal_extra:machine/chiller/sticky_ball")
})