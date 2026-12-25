ServerEvents.recipes((event) => {
	let { create, vintageimprovements, cmi } = event.getRecipes()

	/**
	 * 
	 * @param {{
	 *		RES: OutputItem_,
	 *		ING: InputItem_,
	 *  	TRANS: InputItem_
	 *  }} mechanism
	 * @returns 
	 */
	function SequencedAssemblyRecipe(mechanism) {
		let { COM, INC } = mechanism

		this.result = COM
		this.transit = INC
		this.ingredient = "#forge:plates/iron"
		this.$sequences = []
		this.loops = 1
		return this
	}
	/**
	 * 
	 * @param {Internal.Ingredient_} ingredient 
	 * @returns 
	 */
	SequencedAssemblyRecipe.prototype.input = function (ingredient) {
		this.ingredient = ingredient
		return this
	}
	SequencedAssemblyRecipe.prototype.cutting = function () {
		let sequence = create.cutting(this.transit, this.transit)

		this.$sequences.push(sequence)
		return this
	}
	SequencedAssemblyRecipe.prototype.pressing = function () {
		let sequence = create.pressing(this.transit, this.transit)

		this.$sequences.push(sequence)
		return this
	}
	SequencedAssemblyRecipe.prototype.grinding = function () {
		let sequence = cmi.grinding(this.transit, this.transit)

		this.$sequences.push(sequence)
		return this
	}
	SequencedAssemblyRecipe.prototype.vibrating = function () {
		let sequence = vintageimprovements.vibrating(this.transit, this.transit)

		this.$sequences.push(sequence)
		return this
	}
	SequencedAssemblyRecipe.prototype.pressurizing = function () {
		let sequence = vintageimprovements.pressurizing(this.transit, this.transit)

		this.$sequences.push(sequence)
		return this
	}
	SequencedAssemblyRecipe.prototype.vacuumizing = function () {
		let sequence = vintageimprovements.vacuumizing(this.transit, this.transit)

		this.$sequences.push(sequence)
		return this
	}
	/**
	 * 
	 * @param {number} energy
	 * @returns 
	 */
	SequencedAssemblyRecipe.prototype.laserCutting = function (energy) {
		let sequence = vintageimprovements.laser_cutting(this.transit, this.transit)
			.energy(energy).maxChargeRate(100)

		this.$sequences.push(sequence)
		return this
	}
	/**
	 * 
	 * @param {InputItem_} input 
	 * @returns 
	 */
	SequencedAssemblyRecipe.prototype.deploying = function (input) {
		let sequence = create.deploying(this.transit, [this.transit, input])

		this.$sequences.push(sequence)
		return this
	}
	/**
	 * 
	 * @param {InputItem_} itemAsHead
	 * @returns 
	 */
	SequencedAssemblyRecipe.prototype.curving = function (itemAsHead) {
		let sequence = vintageimprovements.curving(this.transit, this.transit)
			.itemAsHead(itemAsHead)

		this.$sequences.push(sequence)
		return this
	}
	/**
	 * 
	 * @param {Internal.Fluid_} fluid
	 * @returns 
	 */
	SequencedAssemblyRecipe.prototype.filling = function (fluid) {
		let sequence = create.filling(this.transit, [this.transit, fluid])

		this.$sequences.push(sequence)
		return this
	}
	/**
	 * 
	 * @param {number} loops 
	 */
	SequencedAssemblyRecipe.prototype.loop = function (loops) {
		this.loops = loops
		return this
	}
	SequencedAssemblyRecipe.prototype.build = function () {
		let sequences = this.$sequences
		let result = this.result
		let input = this.ingredient
		let loops = this.loops
		let transit = this.transit

		let builder = create.sequenced_assembly(result,
			input,
			sequences
		).loops(loops).transitionalItem(transit)

		return builder
	}

	// 木质
	new SequencedAssemblyRecipe(Mechanisms.WOODEN)
		.input("#minecraft:planks")
		.deploying("#forge:rods/wooden")
		.cutting()
		.deploying("#cmi:tree_barks")
		.deploying("#minecraft:logs")
		.deploying(Mechanisms.PART.BASIC)
		.build()

	// 石质
	new SequencedAssemblyRecipe(Mechanisms.STONE)
		.input("#forge:plates/stone")
		.deploying("tconstruct:seared_brick")
		.cutting()
		.deploying("#forge:clay")
		.deploying("#forge:stone")
		.deploying(Mechanisms.PART.BASIC)
		.build()

	// 红石
	new SequencedAssemblyRecipe(Mechanisms.REDSTONE)
		.input("#forge:plates/lead")
		.deploying("minecraft:redstone")
		.cutting()
		.deploying("create_rns:redstone_small_dust")
		.deploying("minecraft:redstone_torch")
		.deploying(Mechanisms.PART.BASIC)
		.build()
		.id("vintageimprovements:sequenced_assembly/redstone_module")

	// 铁质
	new SequencedAssemblyRecipe(Mechanisms.IRON)
		.input("#forge:plates/iron")
		.deploying("#forge:nuggets/iron")
		.cutting()
		.deploying("#vintageimprovements:springs/iron")
		.deploying("#forge:wires/iron")
		.deploying(Mechanisms.PART.BASIC)
		.build()

	// 安山
	new SequencedAssemblyRecipe(Mechanisms.ANDESITE)
		.input("#forge:plates/andesite")
		.curving("cmi:mechanism_mold")
		.filling(Fluid.of("cmi:molten_andesite_alloy", 90))
		.deploying("#create:incomplete_cogwheels")
		.deploying("#create:incomplete_large_cogwheels")
		.deploying(Mechanisms.PART.MECHA)
		.build()

	// 铜质
	new SequencedAssemblyRecipe(Mechanisms.COPPER)
		.input("#forge:plates/copper")
		.curving("cmi:mechanism_mold")
		.filling(Fluid.of("minecraft:water", 1000))
		.deploying(["#forge:glass/prism", "#forge:glass"])
		.deploying("thermal:cured_rubber")
		.deploying(Mechanisms.PART.MECHA)
		.build()

	// 铜质
	new SequencedAssemblyRecipe(Mechanisms.COPPER)
		.input("#forge:plates/copper")
		.curving("cmi:mechanism_mold")
		.filling(Fluid.of("minecraft:water", 1000))
		.filling(Fluid.of("tconstruct:molten_glass", 1000))
		.deploying("thermal:cured_rubber")
		.deploying(Mechanisms.PART.MECHA)
		.build()

	// 青铜
	new SequencedAssemblyRecipe(Mechanisms.STEAM)
		.input("#forge:plates/bronze")
		.curving("cmi:mechanism_mold")
		.filling(Fluid.of("tconstruct:molten_bronze", 90))
		.deploying("cmi:incomplete_bronze_cogwheel")
		.deploying("#forge:plates/bronze")
		.deploying(Mechanisms.PART.MECHA)
		.build()
		.id("steam_letters:sequenced_assembly/steam_mechanism")

	// 精密
	new SequencedAssemblyRecipe(Mechanisms.PRECISION)
		.input("#forge:plates/brass")
		.curving("cmi:mechanism_mold")
		.filling(Fluid.of("tconstruct:molten_brass", 90))
		.deploying("create:electron_tube")
		.deploying("#create:incomplete_cogwheels")
		.deploying(Mechanisms.PART.MECHA)
		.build()
		.id("create:sequenced_assembly/precision_mechanism")

	// 铁路
	new SequencedAssemblyRecipe(Mechanisms.RAILWAY)
		.input("#forge:plates/dense_obsidian")
		.curving("cmi:mechanism_mold")
		.filling(Fluid.of("cmi:molten_industrial_iron", 90))
		.deploying("#create:incomplete_cogwheels")
		.deploying("#forge:plates/brass")
		.deploying(Mechanisms.PART.MECHA)
		.build()

	// 自然
	new SequencedAssemblyRecipe(Mechanisms.NATURE)
		.input("minecraft:grass_block")
		.deploying("#minecraft:small_flowers")
		.cutting()
		.filling(Fluid.of("minecraft:water", 1000))
		.deploying("#forge:seeds")
		.deploying(Mechanisms.PART.MAGIC)
		.build()

	// 生铁
	new SequencedAssemblyRecipe(Mechanisms.PIG_IRON)
		.input("#forge:plates/pig_iron")
		.curving("cmi:mechanism_mold")
		.cutting()
		.filling(Fluid.of("tconstruct:molten_pig_iron", 810))
		.deploying("#forge:rods/pig_iron")
		.deploying(Mechanisms.PART.MAGIC)
		.build()

	// 秘药
	new SequencedAssemblyRecipe(Mechanisms.POTION)
		.input("#forge:glass")
		.curving("cmi:mechanism_mold")
		.deploying("minecraft:golden_apple")
		.deploying("minecraft:golden_carrot")
		.deploying("minecraft:glistering_melon_slice")
		.deploying(Mechanisms.PART.MAGIC)
		.build()

	// 下界
	new SequencedAssemblyRecipe(Mechanisms.NETHER)
		.input("create:cinder_flour")
		.curving("cmi:mechanism_mold")
		.deploying("minecraft:magma_cream")
		.filling(Fluid.of("tconstruct:liquid_soul", 250))
		.deploying("#forge:nuggets/gold")
		.deploying(Mechanisms.PART.MAGIC)
		.build()

	// 附魔
	new SequencedAssemblyRecipe(Mechanisms.ENCHANTED)
		.input("#forge:gems/lapis")
		.curving("cmi:mechanism_mold")
		.deploying("create:experience_nugget")
		.filling(Fluid.of("create_enchantment_industry:experience", 50))
		.grinding()
		.deploying(Mechanisms.PART.MAGIC)
		.build()

	// 末影
	new SequencedAssemblyRecipe(Mechanisms.ENDER)
		.input("cmi:ender_mechanism_basement")
		.deploying("minecraft:ender_pearl")
		.filling(Fluid.of("thermal:ender", 250))
		.deploying("#forge:gears/sapphire")
		.laserCutting(1000)
		.deploying(Mechanisms.PART.MAGIC)
		.build()

	// 幽匿
	new SequencedAssemblyRecipe(Mechanisms.SCULK)
		.input("minecraft:sculk_catalyst")
		.curving("cmi:mechanism_mold")
		.deploying("minecraft:echo_shard")
		.deploying("cmi:charged_amethyst")
		.grinding()
		.deploying(Mechanisms.PART.MAGIC)
		.build()

	// 多彩
	new SequencedAssemblyRecipe(Mechanisms.COLOR)
		.input("#minecraft:planks")
		.curving("cmi:mechanism_mold")
		.deploying("#forge:dyes/red")
		.deploying("#forge:dyes/green")
		.deploying("#forge:dyes/blue")
		.deploying(Mechanisms.PART.MAGIC)
		.build()

	// 金质
	new SequencedAssemblyRecipe(Mechanisms.GOLD)
		.input("#forge:plates/gold")
		.deploying(Mechanisms.GOLD.AUG)
		.vibrating()
		.deploying("#forge:nuggets/gold")
		.deploying("#forge:dusts/cinnabar")
		.grinding()
		.deploying(Mechanisms.PART.FLUX)
		.build()

	// 感光
	new SequencedAssemblyRecipe(Mechanisms.PHOTO)
		.input("#forge:prisms/polished_quartz")
		.deploying("cmi:resonant_tube")
		.vibrating()
		.deploying("#forge:prisms/pure_quartz")
		.deploying("#forge:dusts/amethyst")
		.grinding()
		.deploying(Mechanisms.PART.FLUX)
		.build()

	// 热力
	new SequencedAssemblyRecipe(Mechanisms.THERMAL)
		.input("#forge:plates/invar")
		.deploying(Mechanisms.THERMAL.AUG)
		.vibrating()
		.deploying("#forge:rods/nickel")
		.deploying("#forge:wires/copper")
		.grinding()
		.deploying(Mechanisms.PART.FLUX)
		.build()

	// 强化
	new SequencedAssemblyRecipe(Mechanisms.REINFORCED)
		.input("#forge:plates/electrum")
		.deploying(Mechanisms.REINFORCED.AUG)
		.vibrating()
		.deploying("#forge:rods/nickel")
		.deploying("#forge:wires/signalum")
		.grinding()
		.deploying(Mechanisms.PART.FLUX)
		.build()

	// 线圈
	new SequencedAssemblyRecipe(Mechanisms.COIL)
		.input("#forge:plates/iron")
		.curving("cmi:mechanism_mold")
		.deploying("cmi:motor_rotor")
		.filling(Fluid.of("immersiveengineering:redstone_acid", 200))
		.vacuumizing()
		.deploying("#forge:plates/electrum")
		.deploying(Mechanisms.PART.ENGIN)
		.build()

	// 钴质
	new SequencedAssemblyRecipe(Mechanisms.COBALT)
		.input("#forge:plates/cobalt")
		.curving("cmi:mechanism_mold")
		.deploying(Mechanisms.COBALT.AUG)
		.filling(Fluid.of("tconstruct:molten_cobalt", 90))
		.vacuumizing()
		.deploying("#forge:dusts/gold")
		.deploying(Mechanisms.PART.ENGIN)
		.build()

	// 智能
	new SequencedAssemblyRecipe(Mechanisms.SMART)
		.input("#forge:plates/silver")
		.curving("cmi:mechanism_mold")
		.deploying(Mechanisms.SMART.AUG)
		.filling(Fluid.of("immersiveengineering:redstone_acid", 100))
		.vacuumizing()
		.deploying("ae2:fluix_crystal")
		.deploying(Mechanisms.PART.ENGIN)
		.build()

	// 轻工
	new SequencedAssemblyRecipe(Mechanisms.LIGHT)
		.input("#forge:plates/industrial_iron")
		.curving("cmi:mechanism_mold")
		.deploying(Mechanisms.LIGHT.AUG)
		.filling(CreateFluidIngredient.ofTagId("forge:creosote", 100))
		.vacuumizing()
		.deploying("#forge:rods/constantan")
		.deploying(Mechanisms.PART.ENGIN)
		.build()

	// 重工
	new SequencedAssemblyRecipe(Mechanisms.HEAVY)
		.input("#forge:plates/steel")
		.curving("cmi:mechanism_mold")
		.deploying(Mechanisms.HEAVY.AUG)
		.filling(Fluid.of("thermal_extra:lubricant", 100))
		.vacuumizing()
		.deploying("#forge:rods/invar")
		.deploying(Mechanisms.PART.ENGIN)
		.build()

	// 气密
	new SequencedAssemblyRecipe(Mechanisms.AIR)
		.input(Mechanisms.AIR.BAS)
		.deploying("steam_letters:empty_steam_container")
		.deploying("#forge:plates/polyolefin")
		.laserCutting(1000)
		.filling(Fluid.of("cmi:silicon_rubber", 100))
		.deploying("ae2:quartz_glass")
		.deploying(Mechanisms.PART.GENERAL)
		.build()

	// 计算
	new SequencedAssemblyRecipe(Mechanisms.COMPUTE)
		.input(Mechanisms.COMPUTE.BAS)
		.deploying(Processor.CONCURRENT)
		.deploying(Processor.SUPERCONDUCTING)
		.laserCutting(1000)
		.filling(Fluid.of("cmi:structural_plastic", 200))
		.deploying("fluxnetworks:flux_core")
		.deploying(Mechanisms.PART.GENERAL)
		.build()

	// 基础通用
	new SequencedAssemblyRecipe(Mechanisms.BASIC)
		.input(Mechanisms.BASIC.BAS)
		.deploying("#forge:circuits/basic")
		.deploying("#forge:gears/chromeplated_steel")
		.laserCutting(1000)
		.filling(Fluid.of("immersiveengineering:redstone_acid", 200))
		.deploying("#forge:plates/silicon_rubber")
		.deploying(Mechanisms.PART.GENERAL)
		.build()

	// 高级通用
	new SequencedAssemblyRecipe(Mechanisms.ADVANCED)
		.input(Mechanisms.ADVANCED.BAS)
		.deploying("#forge:circuits/advanced")
		.deploying("#forge:gears/chromeplated_steel")
		.laserCutting(1000)
		.filling(Fluid.of("immersiveengineering:redstone_acid", 200))
		.deploying("#forge:plates/silicon_rubber")
		.deploying(Mechanisms.PART.GENERAL)
		.build()

	// 精英通用
	new SequencedAssemblyRecipe(Mechanisms.ELITE)
		.input(Mechanisms.ELITE.BAS)
		.deploying("#forge:circuits/elite")
		.deploying("#forge:gears/chromeplated_steel")
		.laserCutting(1000)
		.filling(Fluid.of("immersiveengineering:redstone_acid", 200))
		.deploying("#forge:plates/silicon_rubber")
		.deploying(Mechanisms.PART.GENERAL)
		.build()

	// 终极通用
	new SequencedAssemblyRecipe(Mechanisms.ULTIMATE)
		.input(Mechanisms.ULTIMATE.BAS)
		.deploying("#forge:circuits/ultimate")
		.deploying("#forge:gears/chromeplated_steel")
		.laserCutting(1000)
		.filling(Fluid.of("immersiveengineering:redstone_acid", 200))
		.deploying("#forge:plates/silicon_rubber")
		.deploying(Mechanisms.PART.GENERAL)
		.build()

	// 航空
	new SequencedAssemblyRecipe(Mechanisms.AERO)
		.input(Mechanisms.AERO.BAS)
		.deploying("ad_astra:oxygen_gear")
		.deploying("#forge:wires/fluix")
		.laserCutting(1000)
		.filling(Fluid.of("cmi:structural_plastic", 200))
		.deploying("#forge:plates/aluminum_alloy")
		.deploying(Mechanisms.PART.SPACE)
		.build()

	// 宇航
	new SequencedAssemblyRecipe(Mechanisms.ASTRO)
		.input(Mechanisms.ASTRO.BAS)
		.deploying("cmi:nuke_cooler")
		.deploying("#forge:wires/fluix")
		.laserCutting(1000)
		.filling(Fluid.of("cmi:structural_plastic", 200))
		.deploying("#forge:plates/titanium")
		.deploying(Mechanisms.PART.SPACE)
		.build()

	// 核能
	new SequencedAssemblyRecipe(Mechanisms.NUKE)
		.input(Mechanisms.NUKE.BAS)
		.deploying("#forge:plates/composite_tungsten_steel")
		.deploying("cmi:nuke_cooler")
		.laserCutting(1000)
		.filling(Fluid.of("cmi:silicon_rubber", 100))
		.deploying("alexscaves:fissile_core")
		.deploying(Mechanisms.PART.QUANTUM)
		.build()

	// 反物质
	new SequencedAssemblyRecipe(Mechanisms.ANTI)
		.input(Mechanisms.ANTI.BAS)
		.deploying("#forge:pellets/plutonium")
		.deploying("#forge:pellets/polonium")
		.laserCutting(1000)
		.filling(Fluid.of("cmi:ferrouslime", 250))
		.deploying("cmi:titanium_alloy_coil")
		.deploying(Mechanisms.PART.QUANTUM)
		.build()

	// 创造
	// UNCERTAIN_PLAN
	new SequencedAssemblyRecipe(Mechanisms.CREATIVE)
		.input("cmi:cmi_icon")
		.deploying("cmi:dtma_dreamcore_energy_core")
		.deploying("cmi:mechanium_casing")
		.laserCutting(10000)
		.filling(Fluid.of("cmi:creative_solution", 100))
		.deploying("cmi:dreamcore_coil")
		.deploying(Mechanisms.PART.FINAL)
		.build()
})