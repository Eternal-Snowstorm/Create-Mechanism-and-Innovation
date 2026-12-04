ServerEvents.recipes((event) => {
	let { farmersdelight, create, tconstruct, thermal, thermal_extra, vintageimprovements } = event.getRecipes()

	// 橡胶粉
	vintageimprovements.vibrating(Item.of("cmi:rubber_dust").withChance(0.15), [
		"thermal:rubberwood_leaves"
	])
	vintageimprovements.vibrating(Item.of("cmi:rubber_dust").withChance(0.05), [
		"cmi:rubber_tree_bark"
	])

	// 橡胶
	create.compacting("thermal:rubber", [
		Fluid.of("thermal:latex", 200)
	])

	//橡胶板
	create.pressing("cmi:rubber_plate", [
		"thermal:rubber"
	])
	farmersdelight.cutting("2x cmi:rubber_plate", [
		"thermal:rubber"
	], "#forge:tools/knives")

	// 熔融硫化橡胶
	create.mixing(Fluid.of("cmi:cured_rubber", 200), [
		"#forge:plates/rubber",
		"#forge:dusts/sulfur",
		Fluid.of("cmi:vinegar", 200)
	]).heatRequirement(CmiHeatLevel.GRILLED)

	create.mixing(Fluid.of("cmi:cured_rubber", 200), [
		"#forge:dusts/rubber",
		"#forge:dusts/sulfur",
		Fluid.of("cmi:vinegar", 200)
	]).heatRequirement(CmiHeatLevel.GRILLED)

	// 硫化橡胶
	tconstruct.casting_table("thermal:cured_rubber")
		.fluid(Fluid.of("cmi:cured_rubber", 200))
		.cooling_time(20)

	tconstruct.casting_basin("thermal:cured_rubber_block")
		.fluid(Fluid.of("cmi:cured_rubber", 800))
		.cooling_time(80)

	vintageimprovements.pressurizing(Fluid.of("cmi:cured_rubber", 1000), [
		"#forge:dusts/sulfur",
		CreateFluidIngredient.ofTagId("forge:steam", 200),
		Fluid.of("thermal:latex", 500)
	]).secondaryFluidInput(0).heatRequirement(CmiHeatLevel.GRILLED)

	// ---------------------------黏液处理--------------------------- //

	let slimeType = [
		{
			type: "earth",
			material: "greenheart"
		},
		{
			type: "sky",
			material: "skyroot"
		},
		{
			type: "ichor",
			material: "bloodshroom"
		},
		{
			type: "ender",
			material: "enderbark"
		}
	]
	slimeType.forEach((entry) => {
		let { type, material } = entry

		let slimeSawdust = `cmi:${type}_slime_sawdust`
		let slimeLeaves = `tconstruct:${type}_slime_leaves`
		let slimeBall = Ingredient.getFirstItemId(`#forge:slimeball/${type}`)

		// 粉碎原木
		create.crushing([
			Item.of(slimeSawdust, 21),
			Item.of(slimeSawdust).withChance(0.5)
		], `#tconstruct:${material}_logs`)

		// 粉碎木板
		create.crushing([
			Item.of(slimeSawdust, 7),
			Item.of(slimeSawdust).withChance(0.5)
		], `tconstruct:${material}_planks`)

		// 离心
		thermal.centrifuge([
			slimeBall,
			"mekanism:sawdust"
		], [
			`8x ${slimeSawdust}`
		]).energy(4000)

		// 离心
		thermal.centrifuge([
			slimeBall,
			"mekanism:sawdust"
		], [
			`16x ${slimeLeaves}`
		]).energy(4000)

		// 离心
		thermal.centrifuge([
			slimeBall,
			"mekanism:sawdust"
		], [
			"16x tconstruct:blood_slime_leaves"
		]).energy(4000)

		// 压块塑形
		create.compacting([
			"mekanism:sawdust",
			Fluid.of("cmi:resin_slime", 125)
		], `8x ${slimeSawdust}`)

		// 压块塑形
		create.compacting([
			"mekanism:sawdust",
			Fluid.of("cmi:resin_slime", 125)
		], `16x ${slimeLeaves}`)

		// 压块塑形
		create.compacting([
			"mekanism:sawdust",
			Fluid.of("cmi:resin_slime", 125)
		], "16x tconstruct:blood_slime_leaves")
	})

	// 加热搅拌
	create.mixing(Fluid.of("thermal:latex", 250), [
		Fluid.of("cmi:resin_slime", 500),
		"cmi:plant_ash"
	]).heated()

	// 加压
	vintageimprovements.pressurizing(Fluid.of("cmi:pure_resin_slime", 500), [
		Fluid.of("cmi:resin_slime", 500),
		"cmi:plant_ash"
	]).heated()

	// 脱水
	thermal_extra.endothermic_dehydrator(Fluid.of("cmi:cured_rubber", 500), [
		Fluid.of("cmi:pure_resin_slime", 500),
		"#forge:dusts/sulfur"
	]).energy(4000)
})