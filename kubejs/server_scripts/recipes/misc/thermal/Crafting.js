ServerEvents.recipes((event) => {
	let { kubejs, thermal } = event.getRecipes()

	// 炸弹系列
	kubejs.shaped("4x thermal:explosive_grenade", [
		"ABA",
		"BAB",
		"ABA"
	], {
		A: "#forge:nuggets/iron",
		B: "cmi:trinitrotoluene"
	}).id("thermal:explosive_grenade_4")

	replaceBombRecipe("minecraft:ender_pearl", "ender")
	replaceBombRecipe("minecraft:glowstone_dust", "glowstone")
	replaceBombRecipe("minecraft:redstone", "redstone")
	replaceBombRecipe("#forge:slimeballs", "slime")
	replaceBombRecipe("minecraft:blaze_powder", "fire")
	replaceBombRecipe("thermal:blizz_powder", "ice")
	replaceBombRecipe("thermal:blitz_powder", "lightning")
	replaceBombRecipe("thermal:basalz_powder", "earth")
	replaceBombRecipe("thermal:phytogro", "phyto")

	/**
	 * 
	 * @param {Internal.Ingredient_} input 
	 * @param {string} bombname 
	 */
	function replaceBombRecipe(input, bombname) {
		kubejs.shaped(`thermal:${bombname}_tnt`, [
			" A ",
			"ABA",
			" A "
		], {
			A: input,
			B: "cmi:trinitrotoluene"
		}).id(`thermal:${bombname}_tnt`)

		kubejs.shaped(`4x thermal:${bombname}_grenade`, [
			"ABA",
			"BCB",
			"ABA"
		], {
			A: "#forge:nuggets/iron",
			B: input,
			C: "cmi:trinitrotoluene"
		}).id(`thermal:${bombname}_grenade_4`)
	}

	// 通量培育土
	kubejs.shaped("thermal:phytosoil", [
		"XXX",
		"POP",
		"PPP"
	], {
		O: "farmersdelight:rich_soil",
		P: "thermal:phytogro",
		X: "#forge:charcoal"
	}).id("thermal:phytosoil")

	// 生肉?!锭???!!!
	thermal.press([
		"thermal_extra:raw_meat_ingot",
		Fluid.of("cmi:blood", 100)
	], [
		"2x #forge:foods/meat/raw",
		"#tconstruct:casts/multi_use/ingot"
	]).id("thermal_extra:machine/press/raw_meat_ingot")
})