ServerEvents.recipes((event) => {
	let { thermal } = event.getRecipes()

	// 浮冰
	thermal.chiller("minecraft:packed_ice", [
		"minecraft:ice",
		Fluid.of("minecraft:water", 1000)
	]).energy(2000)

	// 浮冰
	thermal.chiller("64x minecraft:packed_ice", [
		"4x minecraft:ice",
		Fluid.of("neoecoae:cryotheum_solution", 100)
	]).energy(2000)

	// 蓝冰
	thermal.chiller("minecraft:blue_ice", [
		"minecraft:packed_ice",
		Fluid.of("minecraft:water", 1000)
	]).energy(2000)

	// 蓝冰
	thermal.chiller("64x minecraft:blue_ice", [
		"4x minecraft:packed_ice",
		Fluid.of("neoecoae:cryotheum_solution", 100)
	]).energy(2000)
})