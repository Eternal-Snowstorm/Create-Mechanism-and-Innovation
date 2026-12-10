ServerEvents.recipes((event) => {
	let { thermal_extra } = event.getRecipes()

	// 铂溶液
	event.custom({
		"type": "immersiveengineering:refinery",
		"catalyst": Ingredient.of("#forge:plates/silver").toJson(),
		"energy": 120,
		"input0": Fluid.tag("tag", "cmi:delta_unstable_solution", 100).toJson(),
		"result": Fluid.of("cmi:platinum_solution", 100).toJson()
	})

	// 脏铂粉
	thermal_extra.endothermic_dehydrator("cmi:dirty_platinum_dust", [
		Fluid.of("cmi:platinum_solution", 100)
	])
})
