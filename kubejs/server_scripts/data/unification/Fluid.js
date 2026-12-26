ServerEvents.highPriorityData((event) => {
	// 石油
	addUnification("crude_oil", [
		"ad_astra:oil",
		"thermal:crude_oil"
	], "createdieselgenerators:crude_oil")

	// 植物油
	addUnification("plant_oil", [
		"immersiveengineering:plantoil",
		"createaddition:seed_oil"
	], "createdieselgenerators:plant_oil")

	// 蒸汽
	addUnification("steam", [
		"steam_letters:steam"
	], "mekanism:steam")

	// 杂酚油
	addUnification("creosote", [
		"thermal:creosote"
	], "immersiveengineering:creosote")

	// 汽油
	addUnification("gasoline", [
		"thermal_extra:gasoline"
	], "createdieselgenerators:gasoline")

	// 生物柴油
	addUnification("biodiesel", [
		"createaddition:bioethanol",
		"immersiveengineering:biodiesel"
	], "createdieselgenerators:biodiesel")

	// 凛冰
	addUnification("cryo", [
		"ad_astra:cryo_fuel"
	], "cmi:hydrogen_oxygen_fuel")

	// 三氧化硫
	addUnification("sulfur_trioxide", [
		"vintageimprovements:sulfur_trioxide"
	], "mekanism:sulfur_trioxide")

	// 二氧化硫
	addUnification("sulfur_dioxide", [
		"vintageimprovements:sulfur_dioxide"
	], "mekanism:sulfur_dioxide")

	// 细雪
	addUnification("powder_snow", [
		"fluidlogistics:powder_snow"
	], "tconstruct:powdered_snow")

	// 熔融末影珍珠
	addUnification("ender_pearl", [
		"tconstruct:molten_ender"
	], "thermal:ender")

	// 蜂蜜
	addUnification("honey", [
		"cofh_core:honey",
		"tconstruct:honey"
	], "create:honey")

	/**
	 * 
	 * @param {string} name
	 * @param {(Special.Fluid | `#${Special.FluidTag}`)[]} from
	 * @param {Special.Fluid} to
	 */
	function addUnification(name, from, to) {
		if (from === null) {
			console.error(`Fluids ${from} cannot be null`)
			return
		}

		if (to === null) {
			console.error(`Result ${to} cannot be null`)
			return
		}

		let targetFluidBucket = Fluid.of(to).getFluid().getBucket().getId()

		/**
		 * @type {Special.Item[]}
		 */
		let replaceFluidBuckets = []

		from.forEach((fluidIngredient) => {
			if (fluidIngredient.startsWith("#")) {
				CreateFluidIngredient.ofTagId(fluidIngredient.replace("#", ""), 1)
					.getMatchingFluidStacks().forEach((fluid) => {
						let bucket = fluid.getFluid().getBucket()
						if (bucket.getId() !== "minecraft:air") {
							replaceFluidBuckets.push(bucket.getId())
						}
						
					})
			} else {
				let bucket = Fluid.of(fluidIngredient).getFluid().getBucket()
				if (bucket.getId() !== "minecraft:air") {
					replaceFluidBuckets.push(bucket.getId())
				}
			}
		})

		let itemUnification = [
			{
				matchItems: replaceFluidBuckets,
				resultItems: targetFluidBucket
			}
		]

		let fluidUnification = [
			{
				matchFluid: from,
				resultFluid: to
			}
		]

		event.addJson(`oef:replacements/${name}.json`, fluidUnification)
		event.addJson(`oei:replacements/${name}_bucket.json`, itemUnification)
	}
})