StartupEvents.postInit(() => {
	let $MysteriousItemConversionCategory =
		Java.loadClass("com.simibubi.create.compat.jei.category.MysteriousItemConversionCategory")
	let $ConversionRecipe =
		Java.loadClass("com.simibubi.create.compat.jei.ConversionRecipe")

	/**
	 * 
	 * @param {Internal.ItemStack_} output 
	 * @param {Internal.ItemStack_} input 
	 * @returns 
	 */
	function addConversionRecipe(output, input) {
		let create = $ConversionRecipe.create(input, output)
		return $MysteriousItemConversionCategory.RECIPES.add(create)
	}

	// 光辉石
	addConversionRecipe("create:refined_radiance", "create:chromatic_compound")

	// 暗影钢
	addConversionRecipe("create:shadow_steel", "create:chromatic_compound")

	// 桶
	addConversionRecipe("cmi:bucket", "minecraft:bucket")

	// ???
	const TORCHERINO_BASE = [
		["torcherino", "minecraft:torch"],
		["lantern", "minecraft:lantern"],
		["lanterino", "minecraft:jack_o_lantern"]
	]
	
	const TORCHERINO_TIERS = [
		"", 
		"compressed_", 
		"double_compressed_"
	]
	
	TORCHERINO_BASE.forEach(([name, vanilla]) => {
		addConversionRecipe(`torcherino:${name}`, vanilla)

		for (let i = 1; i < TORCHERINO_TIERS.length; i++) {
			addConversionRecipe(
				`torcherino:${TORCHERINO_TIERS[i]}${name}`, 
				`torcherino:${TORCHERINO_TIERS[i-1]}${name}`
			)
		}
	})
})