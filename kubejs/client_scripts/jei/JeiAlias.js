NebulaEvents.registerJeiAliases((event) => {
	// 集装箱 & (纸箱)
	event.addItemAlias("mekanism:cardboard_box", "alias.cmi.cardboard_box")

	// 流体传输器 & (流体溜槽, 铜溜槽)
	event.addItemAliases("fluidlogistics:fluid_transporter", [
		"alias.cmi.fluid_transporter.1",
		"alias.cmi.fluid_transporter.2"
	])

	// 植物胶乳 & (熔融橡胶)
	event.addFluidAlias("thermal:latex", "alias.cmi.latex")

	// 锯末 & (木屑)
	event.addIngredientAlias("#forge:dusts/wood", "alias.cmi.dustsWood")
	event.addIngredientAlias("#forge:sawdust", "alias.cmi.dustsWood")

	// 盐 & 盐巴
	event.addIngredientAlias("#forge:dusts/salt", "alias.cmi.salts")

	// 烧碱溶液 & (氢氧化钠, 烧碱溶液)
	event.addFluidAliases("cmi:caustic_soda_solution", [
		"alias.cmi.caustic_soda_solution.1",
		"alias.cmi.caustic_soda_solution.2"
	])

	// 机壳 & (机器外壳)
	let castingAliases = {
		"create:andesite_casing": "alias.cmi.andesite_casing",
		"create:brass_casing": "alias.cmi.brass_casing",
		"create:copper_casing": "alias.cmi.copper_casing",
		"create:railway_casing": "alias.cmi.railway_casing",
		"create:shadow_steel_casing": "alias.cmi.shadow_steel_casing",
		"create:refined_radiance_casing": "alias.cmi.refined_radiance_casing",
		"steam_letters:bronze_casing": "alias.cmi.bronze_casing",

		"cmi:iron_casing": "alias.cmi.iron_casing",
		"cmi:steel_casing": "alias.cmi.steel_casing",
		"cmi:smart_casing": "alias.cmi.smart_casing",
		"cmi:computing_casing": "alias.cmi.computing_casing",
		"cmi:airtight_casing": "alias.cmi.airtight_casing",
		"cmi:mechanium_casing": "alias.cmi.mechanium_casing",

		"mekanism:steel_casing": "alias.cmi.mekanism.steel_casing"
	}
	Object.keys(castingAliases).forEach((item) => {
		event.addItemAlias(item, castingAliases[item])
	})

	// 机器框架 & (殷钢机壳, 殷钢机器外壳)
	event.addItemAliases("thermal:machine_frame", [
		"alias.cmi.machine_frame.1",
		"alias.cmi.machine_frame.2"
	])
})