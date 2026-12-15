ServerEvents.recipes((event) => {
	let { kubejs, create, neoecoae } = event.getRecipes()

	// 燧石锤子
	kubejs.shaped("cmi:flint_hammer", [
		"AAA",
		"ABA",
		" B "
	], {
		A: "minecraft:flint",
		B: "#forge:rods/wooden"
	})

	// 铁锤子
	kubejs.shaped("createdieselgenerators:hammer", [
		"AAA",
		"ABA",
		" B "
	], {
		A: "#forge:ingots/iron",
		B: "#forge:rods/wooden"
	}).id("createdieselgenerators:crafting/hammer")

	// 钻石锤子
	kubejs.shaped("cmi:diamond_hammer", [
		"AAA",
		"ABA",
		" B "
	], {
		A: "#forge:gems/diamond",
		B: "#forge:rods/wooden"
	})

	// 超级刀
	create.filling("cmi:super_knife", [
		"farmersdelight:netherite_knife",
		Fluid.of("cmi:hyper_experience", 1000)
	])

	// 数字定位仪
	kubejs.shaped("cmi:digital_locator", [
		"ABA",
		"CDC"
	], {
		A: "#forge:plates/stainless_steel",
		B: Mechanisms.ASTRO.COM,
		C: "cmi:optical_fiber",
		D: "#ae2:illuminated_panel"
	})

	// 货运火箭
	neoecoae.integrated_working_station()
		.itemOutput("cmi:cargo_rocket_tier1")
		.inputItems([
			"ad_astra:tier_1_rocket",
			`4x ${Mechanisms.WOODEN.COM.getId()}`,
			"16x #forge:plates/industrial_iron"
		])
		.inputFluid(Fluid.of("cmi:structural_plastic", 200))

	neoecoae.integrated_working_station()
		.itemOutput("cmi:cargo_rocket_tier2")
		.inputItems([
			"ad_astra:tier_2_rocket",
			`4x ${Mechanisms.WOODEN.COM.getId()}`,
			"16x #forge:plates/industrial_iron"
		])
		.inputFluid(Fluid.of("cmi:structural_plastic", 200))

	neoecoae.integrated_working_station()
		.itemOutput("cmi:cargo_rocket_tier3")
		.inputItems([
			"ad_astra:tier_3_rocket",
			`4x ${Mechanisms.WOODEN.COM.getId()}`,
			"16x #forge:plates/industrial_iron"
		])
		.inputFluid(Fluid.of("cmi:structural_plastic", 200))

	neoecoae.integrated_working_station()
		.itemOutput("cmi:cargo_rocket_tier4")
		.inputItems([
			"ad_astra:tier_4_rocket",
			`4x ${Mechanisms.WOODEN.COM.getId()}`,
			"16x #forge:plates/industrial_iron"
		])
		.inputFluid(Fluid.of("cmi:structural_plastic", 200))
})