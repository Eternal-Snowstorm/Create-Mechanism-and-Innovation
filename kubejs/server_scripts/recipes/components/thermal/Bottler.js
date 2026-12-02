ServerEvents.recipes((event) => {
	let { thermal } = event.getRecipes()

	// 工程塑胶块
	thermal.bottler("immersiveengineering:duroplast", [
		Fluid.of("immersiveengineering:phenolic_resin", 4000),
		"cmi:2x2_packing_mold"
	])
})