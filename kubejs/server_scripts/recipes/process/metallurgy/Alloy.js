ServerEvents.recipes((event) => {
	let { tconstruct, create } = event.getRecipes()

	/**
	 * 
	 * @param {string} material 
	 * @param {number} count
	 */
	function AlloyingRecipe(material, count) {
		this.material = material
		this.resultItem = Ingredient.of(`#forge:ingots/${material}`)
		this.resultFluid = Fluid.of(resolveMoltenFluid(material), 90 * count)
		this.meltingPoint = CmiMetal.getMetal(material).getMeltingPoint()
		this.alloyInput = []

		return this
	}

	/**
	 * 
	 * @param {number} temperature
	 */
	AlloyingRecipe.prototype.temperature = function (temperature) {
		this.meltingPoint = temperature
		return this
	}

	/**
	 * 
	 * @param {Internal.InputFluid[]} input 
	 */
	AlloyingRecipe.prototype.input = function (input) {
		this.alloyInput = input
		return this
	}

	/**
	 * 
	 * @param {ResourceLocation_} [id] 
	 * @returns 
	 */
	AlloyingRecipe.prototype.alloy = function (id) {
		let tconBuilder = tconstruct.alloy(this.resultFluid)
			.temperature(this.meltingPoint)
			.inputs(this.alloyInput)


		if (id != null) {
			tconBuilder.id(id)
		}

		return this
	}

	/**
	 * 
	 * @param {ResourceLocation_} [id] 
	 * @returns 
	 */
	AlloyingRecipe.prototype.mixing = function (id) {
		let createBuilder = create.mixing(
			this.resultFluid,
			this.alloyInput
		)

		if (this.meltingPoint <= 1132) {
			createBuilder.heatRequirement(CmiHeatLevel.GRILLED)
		} else if (this.meltingPoint <= 1814) {
			createBuilder.heated()
		} else {
			createBuilder.superheated()
		}

		if (id != null) {
			createBuilder.id(id)
		}
		return this
	}

	// 生铁
	new AlloyingRecipe("pig_iron", 2)
		.input([
			Fluid.of("tconstruct:molten_iron", 90),
			Fluid.of("cmi:blood", 500),
			Fluid.of("tconstruct:molten_clay", 250)
		])
		.mixing("createaddition:compat/tconstruct/pig_iron")

	// 生铁
	new AlloyingRecipe("pig_iron", 2)
		.input([
			Fluid.of("tconstruct:molten_iron", 90),
			Fluid.tag("tag", "cmi:pig_iron_material", 500),
			Fluid.of("tconstruct:molten_clay", 250)
		])
		.alloy("tconstruct:smeltery/alloys/molten_pig_iron")

	// 黄铜
	new AlloyingRecipe("brass", 4)
		.input([
			Fluid.of("tconstruct:molten_copper", 270),
			Fluid.of("tconstruct:molten_zinc", 90)
		])
		.alloy("tconstruct:smeltery/alloys/molten_brass")
		.mixing("create:mixing/brass_ingot")

	// 青铜
	new AlloyingRecipe("bronze", 4)
		.input([
			Fluid.of("tconstruct:molten_copper", 270),
			Fluid.of("tconstruct:molten_tin", 90)
		])
		.alloy("tconstruct:smeltery/alloys/molten_bronze")
		.mixing()

	// 玫瑰金
	new AlloyingRecipe("rose_gold", 4)
		.input([
			Fluid.of("tconstruct:molten_gold", 270),
			Fluid.of("tconstruct:molten_copper", 90)
		])
		.alloy("tconstruct:smeltery/alloys/molten_rose_gold")
		.mixing("createaddition:compat/tconstruct/rose_gold")

	// 琥珀金
	new AlloyingRecipe("electrum", 4)
		.input([
			Fluid.of("tconstruct:molten_gold", 270),
			Fluid.of("tconstruct:molten_silver", 90)
		])
		.alloy("tconstruct:smeltery/alloys/molten_electrum")
		.mixing("createaddition:mixing/electrum")

	// 殷钢
	new AlloyingRecipe("invar", 3)
		.input([
			Fluid.of("tconstruct:molten_iron", 180),
			Fluid.of("tconstruct:molten_nickel", 90)
		])
		.alloy("tconstruct:smeltery/alloys/molten_invar")
		.mixing()

	// 康铜
	new AlloyingRecipe("constantan", 2)
		.input([
			Fluid.of("tconstruct:molten_copper", 90),
			Fluid.of("tconstruct:molten_nickel", 90)
		])
		.alloy("tconstruct:smeltery/alloys/molten_constantan")
		.mixing()

	// 信素
	new AlloyingRecipe("signalum", 4)
		.input([
			Fluid.of("tconstruct:molten_lead", 90),
			Fluid.of("tconstruct:molten_copper", 270),
			Fluid.of("thermal:redstone", 400)
		])
		.alloy("tconstruct:smeltery/alloys/molten_signalum")
		.mixing()

	// 流明
	new AlloyingRecipe("lumium", 4)
		.temperature(1564)
		.input([
			Fluid.of("tconstruct:molten_gold", 90),
			Fluid.of("tconstruct:molten_tin", 270),
			Fluid.of("thermal:glowstone", 500),
			Fluid.of("cmi:liquid_crystal_dreamcore", 100)
		])
		.alloy("tconstruct:smeltery/alloys/molten_lumium")
		.mixing()

	// 紫水晶青铜
	new AlloyingRecipe("amethyst_bronze", 1)
		.input([
			Fluid.of("tconstruct:molten_copper", 90),
			Fluid.of("tconstruct:molten_amethyst", 100)
		])
		.alloy("tconstruct:smeltery/alloys/molten_amethyst_bronze")
		.mixing("createaddition:compat/tconstruct/amethyst_bronze")

	// 黑色科林斯青铜
	new AlloyingRecipe("hepatizon", 2)
		.input([
			Fluid.of("tconstruct:molten_obsidian", 1000),
			Fluid.of("tconstruct:molten_cobalt", 90),
			Fluid.of("tconstruct:molten_copper", 180)
		])
		.alloy("tconstruct:smeltery/alloys/molten_hepatizon")
		.mixing("createaddition:compat/tconstruct/hepatizon")

	// 玛玉灵
	new AlloyingRecipe("manyullyn", 4)
		.input([
			Fluid.of("tconstruct:molten_cobalt", 270),
			Fluid.of("tconstruct:molten_debris", 90)
		])
		.alloy("tconstruct:smeltery/alloys/molten_manyullyn")
		.mixing("createaddition:compat/tconstruct/manyullyn")

	// 黏钢
	new AlloyingRecipe("slimesteel", 2)
		.input([
			Fluid.of("tconstruct:molten_iron", 90),
			Fluid.of("tconstruct:sky_slime", 250),
			Fluid.of("tconstruct:seared_stone", 250)
		])
		.alloy("tconstruct:smeltery/alloys/molten_slimesteel")
		.mixing("createaddition:compat/tconstruct/slimesteel")

	// 皇后史莱姆
	new AlloyingRecipe("queens_slime", 2)
		.input([
			Fluid.of("tconstruct:molten_cobalt", 90),
			Fluid.of("tconstruct:molten_gold", 90),
			Fluid.of("tconstruct:magma", 250)
		])
		.alloy("tconstruct:smeltery/alloys/molten_queens_slime")
		.mixing("createaddition:compat/tconstruct/queens_slime")

	// 余烬黏液
	new AlloyingRecipe("cinderslime", 2)
		.input([
			Fluid.of("tconstruct:molten_gold", 90),
			Fluid.of("tconstruct:ichor", 250),
			Fluid.of("tconstruct:scorched_stone", 250)
		])
		.alloy("tconstruct:smeltery/alloys/molten_cinderslime")
		.mixing()

	// 骑士史莱姆
	new AlloyingRecipe("knightslime", 2)
		.input([
			Fluid.of("tconstruct:molten_cobalt", 90),
			Fluid.of("tconstruct:ender_slime", 250),
			Fluid.of("tconstruct:molten_obsidian", 250)
		])
		.alloy("tconstruct:smeltery/alloys/molten_knightslime")
		.mixing()

	new AlloyingRecipe("soul_infused", 2)
		.temperature(2011)
		.input([
			Fluid.of("tconstruct:liquid_soul", 500),
			Fluid.of("tconstruct:molten_iron", 90),
			Fluid.of("tconstruct:molten_copper", 90),
			Fluid.of("cmi:liquid_crystal_dreamcore", 100)
		])
		.alloy("tconstruct:smeltery/alloys/molten_soul_infused")
		.mixing()

	new AlloyingRecipe("twinite", 2)
		.temperature(1952)
		.input([
			Fluid.of("tconstruct:molten_tin", 180),
			Fluid.of("tconstruct:molten_obsidian", 250),
			Fluid.of("tconstruct:blazing_blood", 100),
			Fluid.of("cmi:liquid_crystal_dreamcore", 100)
		])
		.alloy("tconstruct:smeltery/alloys/molten_twinte")
		.mixing()

	new AlloyingRecipe("shellite", 2)
		.temperature(2004)
		.input([
			Fluid.of("tconstruct:molten_lead", 90),
			Fluid.of("tconstruct:molten_nickel", 90),
			Fluid.of("tconstruct:ender_slime", 250),
			Fluid.of("cmi:liquid_crystal_dreamcore", 100)
		])

	new AlloyingRecipe("dragonsteel", 2)
		.temperature(2115)
		.input([
			Fluid.of("thermal:ender", 250),
			Fluid.of("thermal:redstone", 100),
			Fluid.of("create_dragons_plus:dragon_breath", 250),
			Fluid.of("thermal:glowstone", 250),
			Fluid.of("cmi:liquid_crystal_dreamcore", 100)
		])

	new AlloyingRecipe("abyssal", 2)
		.temperature(2017)
		.input([
			Fluid.of("create_dragons_plus:dragon_breath", 250),
			Fluid.of("thermal:glowstone", 250),
			Fluid.of("tconstruct:molten_netherite", 90),
			Fluid.of("tconstruct:molten_amethyst", 100),
			Fluid.of("cmi:liquid_crystal_dreamcore", 100)
		])
})