let $Integer =
	Java.loadClass("java.lang.Integer")

let $Byte =
	Java.loadClass("java.lang.Byte")

ServerEvents.recipes((event) => {
	let { thermal } = event.getRecipes()

	/**
	 * IE 园艺玻璃罩配方构造器
	 *
	 * @constructor
	 */
	function ClocheRecipeBuilder() {
		/** 
		 * @type {Internal.JsonObject}
		 */
		this.recipe = {
			type: "immersiveengineering:cloche"
		}

		/**
		 * @type {Internal.ItemStack_ | InputItem_}
		 */
		this.input = Item.getEmpty()

		/**
		 * @type {(Internal.ItemStack_ | OutputItem_)[]}
		 */
		this.outputs = [Item.getEmpty()]

		/**
		 * @type {Internal.ItemStack_ | Internal.Ingredient_}
		 */
		this.soil = Item.getEmpty()

		return this
	}

	/**
	 * 输入作物
	 *
	 * @param {Internal.Ingredient_} item
	 * @returns {ClocheRecipeBuilder}
	 */
	ClocheRecipeBuilder.prototype.item = function (item) {
		this.recipe.input = Ingredient.of(item).toJson()
		this.input = Ingredient.of(item)
		return this
	}

	/**
	 * 渲染配置
	 *
	 * @param {"crop" | "generic"} type
	 * @param {Special.Block} block
	 * @returns {ClocheRecipeBuilder}
	 */
	ClocheRecipeBuilder.prototype.render = function (type, block) {
		this.recipe.render = {
			type: type,
			block: block
		}
		return this
	}

	/**
	 * 设置输出数组
	 *
	 * @param {Internal.ItemStack[]} results
	 * @returns {ClocheRecipeBuilder}
	 */
	ClocheRecipeBuilder.prototype.results = function (results) {
		this.recipe.results = []

		results.forEach((result) => {
			this.recipe.results.push(result.toJson())
		})

		this.outputs = results

		return this
	}

	/**
	 * 土壤
	 *
	 * @param {Internal.Ingredient_} soil
	 * @returns {ClocheRecipeBuilder}
	 */
	ClocheRecipeBuilder.prototype.soils = function (soil) {
		this.recipe.soil = Ingredient.of(soil).toJson()
		this.soil = Ingredient.of(soil)
		return this
	}

	/**
	 * 生长时间(tick)
	 *
	 * @param {number} time
	 * @returns {ClocheRecipeBuilder}
	 */
	ClocheRecipeBuilder.prototype.time = function (time) {
		this.recipe.time = time
		return this
	}

	/**
	 * 构建配方
	 */
	ClocheRecipeBuilder.prototype.build = function () {
		return event.custom(this.recipe)
	}

	/**
	 * 
	 * @param {Special.Item} output 
	 * @param {number} [outputCount]
	 * @returns 
	 */
	function PlantingRecipeBuilder(output, outputCount) {
		/**
		 * @type {Internal.JsonObject}
		 */
		this.recipe = {
			type: "mekmm:planting",
			itemInput: { ingredient: {} },
			gasInput: MekType.Gas.of("mekmm:nutrient_solution"),
			mainOutput: {
				count: outputCount || 1,
				item: output
			}
		}

		/**
		 * @type {Internal.Ingredient_}
		 */
		this.input = Item.getEmpty()

		/**
		 * @type {(Internal.ItemStack_)[]}
		 */
		this.outputs = [Item.of(output, outputCount || 1)]

		return this
	}

	/**
	 * 
	 * @param {Special.Ingredient} id
	 * @returns
	 */
	PlantingRecipeBuilder.prototype.item = function (id) {
		this.recipe.itemInput.ingredient = Ingredient.of(id).toJson()
		this.input = Ingredient.of(id)
		return this
	}

	/**
	 * 
	 * @param {string} id 
	 * @param {number} [amount]
	 * @returns 
	 */
	PlantingRecipeBuilder.prototype.gas = function (id, amount) {
		this.recipe.gasInput = MekType.Gas.of(id, amount)
		return this
	}

	/**
	 * 
	 * @param {Internal.ItemStack} item
	 * @param {number} [chance]
	 * @returns
	 */
	PlantingRecipeBuilder.prototype.secondary = function (item, chance) {
		this.recipe.secondaryOutput = Item.of(item).toJson()
		this.recipe.secondaryChance = chance || 1
		this.outputs.push(Item.of(item).withChance(chance || 1))
		return this
	}

	/**
	 * 
	 * @returns
	 */
	PlantingRecipeBuilder.prototype.build = function () {
		let recipe = event.custom(this.recipe)

		return recipe
	}

	/**
	 * IE 肥料配方
	 *
	 * @param {Internal.Ingredient_ | Special.Ingredient} input 肥料物品
	 * @param {number} growthModifier 生长倍率
	 */
	function fertilizer(input, growthModifier) {
		event.custom({
			type: "immersiveengineering:fertilizer",
			growthModifier: growthModifier,
			input: Ingredient.of(input).toJson()
		})
	}

	/**
	 * 植物配方集成
	 * 
	 * @param {boolean} [ieCloche] - 是否不使用 IE 园艺玻璃罩 (可不写, 默认为 false)
	 * @param {boolean} [thermalInsolator] - 是否不使用热力有机灌注机 (可不写, 默认为 false)
	 * @param {boolean} [mekmmPlanting] - 是否不使用 MEKMM 种植站 (可不写, 默认为 false)
	 * 
	 * @constructor
	 */
	function PlantsRecipeIntegrationBuilder(ieCloche, thermalInsolator, mekmmPlanting) {
		/**
		 * 3种配方是否启用
		 * 
		 * @type {{ie: boolean, thermal: boolean, mekmm: boolean}}
		 */
		this.enable = {
			ie: !ieCloche,
			thermal: !thermalInsolator,
			mekmm: !mekmmPlanting
		}

		/**
		 * 
		 * @type {{ie: {type: "immersiveengineering:cloche", input: Internal.JsonObject, soil: Internal.JsonObject, results: Internal.JsonObject[], render: {type: "crop" | "generic", block: Special.Block}, time: number}, thermal: {results: (Internal.OutputFluid_ | OutputItem_)[], ingredients: (Internal.InputFluid_ | InputItem_)[], water: number, energy: number}, mekmm: {type: "mekmm:planting", itemInput: {ingredients: Internal.JsonObject, count: number}, gasInput: {gas: ResourceLocation_,  amount?: number}, mainOutput: Internal.JsonObject, secondaryOutput?: Internal.JsonObject, secondaryChance?: number}}}
		 */
		this.recipes = {
			ie: {
				type: "immersiveengineering:cloche",
				input: undefined,
				soil: undefined,
				results: undefined,
				render: {
					type: "generic",
					block: undefined
				},
				time: 20 * 60
			},
			thermal: {
				results: undefined,
				ingredients: undefined,
				water: 1000,
				energy: 2000
			},
			mekmm: {
				type: "mekmm:planting",
				itemInput: {
					ingredients: {
						item: undefined
					},
					count: 0
				},
				gasInput: MekType.Gas.of("mekmm:nutrient_solution")
			}
		}

		/**
		 * 
		 * @type {OutputItem_[]}
		 */
		this.outputs = []

		/**
		 * 
		 * @type {Internal.JsonObject[]}
		 */
		this.outputsJson = []

		/**
		 * 
		 * @type {{main: Internal.Ingredient, soil: Internal.Ingredient}}
		 */
		this.ingredients = {
			main: Item.getEmpty(),
			soil: Ingredient.none
		}

		/**
		 * 
		 * @type {number}
		 */
		this.time = 20 * 60

		return this
	}

	/**
	 * 从 ClocheRecipeBuilder 同步信息
	 * @param {ClocheRecipeBuilder} builder
	 * @returns
	 */
	PlantsRecipeIntegrationBuilder.prototype.fromClocheRecipeBuilder = function (builder) {
		this.recipes.ie = builder.recipe
		this.outputsJson = builder.recipe.results
		this.outputs = builder.outputs
		this.ingredients.main = builder.input
		this.ingredients.soil = builder.soil
		this.time = builder.recipe.time

		return this
	}

	/**
	 * 从 PlantingRecipeBuilder 同步信息
	 * @param {PlantingRecipeBuilder} builder
	 * @returns
	 */
	PlantsRecipeIntegrationBuilder.prototype.fromPlantingRecipeBuilder = function (builder) {
		this.recipes.mekmm = builder.recipe
		this.outputs = builder.outputs
		this.outputsJson = [builder.recipe.mainOutput]
		this.ingredients.main = builder.input

		if (builder.recipe.secondaryOutput) {
			let _secondary = builder.recipe.secondaryOutput.deepCopy()
			_secondary["addProperty(java.lang.String,java.lang.Number)"]("chance", builder.recipe.secondaryChance)
			this.outputsJson.push(_secondary)
		}

		return this
	}

	/**
	 * 同步输出
	 * @param {"plant_bundle" | "choose_two" | "choose_one" | "none"} [mekmm] 使用何种方式处理 mekmm 的输出? "plant_bundle": 使用植物捆, "choose_two": 选取前两个, "choose_one": 选取第一个, "none": "不处理". 默认为 "none"
	 * @returns 
	 */
	PlantsRecipeIntegrationBuilder.prototype.syncOutput = function (mekmm) {
		if (this.outputs.length > 0 && this.outputsJson.length > 0) {
			this.recipes.ie.results = this.outputsJson
			this.recipes.thermal.results = this.outputs
			if (mekmm === "plant_bundle") {
				/**
				 * 
				 * @param {1 | 2 | 3} index
				 * @returns 
				 */
				let _outputAt = (index) => {
					let _output = notUndefinedValue(this.outputs[index], Item.getEmpty())
					
					let _json = new JsonWrapper()
					_json.addNumberProperty("Slot", $Integer.valueOf
						(String(index - 1).replace(".0", "")))
					_json.addNumberProperty("Count", $Byte.valueOf
						(String(_output.getCount()).replace(".0", "")))
					_json.addStringProperty("id", _output.getId())

					return _json.toJson()
				}
				this.recipes.mekmm.mainOutput = this.outputsJson[0]
				this.recipes.mekmm.secondaryOutput = Item.of("create:rare_up_package").withNBT({
					Items: { Items: [_outputAt(1), _outputAt(2), _outputAt(3)], Size: $Integer.valueOf("3") }
				}).toJson()
				this.recipes.mekmm.secondaryChance = 1
			} else if (mekmm === "choose_two") {
				this.recipes.mekmm.mainOutput = this.outputsJson[0]
				this.recipes.mekmm.secondaryOutput = this.outputsJson[1]
				this.recipes.mekmm.secondaryChance = notUndefinedValue(this.outputsJson[1].chance, 1)
			} else if (mekmm === "choose_one") {
				this.recipes.mekmm.mainOutput = this.outputsJson[0]
			}
		} else {
			console.log("[PlantsRecipeIntegrationBuilder.syncOutput] Nothing in outputs or outputsJson!")
		}

		return this
	}

	/**
	 * 增加物品输出, 最多4个
	 * @param {Internal.ItemStack} item 
	 * @param {number} [count]
	 * @param {number} [chance]
	 * @returns
	 */
	PlantsRecipeIntegrationBuilder.prototype.addOutput = function (item, count, chance) {
		let stack = Item.of(item, count || 1)
		let json = stack.toJson()
		json["addProperty(java.lang.String,java.lang.Number)"]("chance", notUndefinedValue(chance, 1))

		this.outputsJson.push(json)

		if (chance) {
			stack = stack.withChance(chance)
		}
		this.outputs.push(stack)

		return this
	}

	/**
	 * 设置输入物品
	 * @param {Internal.Ingredient_} ingredient 
	 * @param {number} [count] 
	 * @returns 
	 */
	PlantsRecipeIntegrationBuilder.prototype.setInput = function (ingredient, count) {
		this.ingredients.main = Ingredient.of(ingredient)
		this.recipes.mekmm.itemInput.count = count || 1

		return this
	}

	/**
	 * 同步材料
	 * @returns 
	 */
	PlantsRecipeIntegrationBuilder.prototype.syncInput = function () {
		this.recipes.ie.soil = this.ingredients.soil.toJson()
		this.recipes.ie.input = this.ingredients.main.toJson()
		this.recipes.mekmm.itemInput.ingredient = this.ingredients.main.toJson()
		this.recipes.thermal.ingredients = [this.ingredients.main]

		return this
	}

	/**
	 * 同步生产时间
	 * @returns 
	 */
	PlantsRecipeIntegrationBuilder.prototype.syncTime = function () {
		this.recipes.ie.time = this.time
		return this
	}

	/**
	 * 生产时间 (tick)
	 * @param {number} time - 时间 
	 * @param {boolean} [sync=true] - 是否同步, 默认为 true
	 * @returns 
	 */
	PlantsRecipeIntegrationBuilder.prototype.setTime = function (time, sync) {
		this.time = time

		if (notUndefinedValue(sync, true)) {
			this.syncTime()
		}

		return this
	}

	/**
	 * 生产所需能量
	 * 只能改 thermal 的, mekmm 和 ie 的需要改配置
	 * @param {number} energy 
	 * @returns 
	 */
	PlantsRecipeIntegrationBuilder.prototype.setEnergy = function (energy) {
		this.recipes.thermal.energy = energy
		return this
	}

	/**
	 * 生产所需水量 (mB)
	 * @param {number} water 
	 * @returns 
	 */
	PlantsRecipeIntegrationBuilder.prototype.setWater = function (water) {
		this.recipes.thermal.water = water
		return this
	}

	/**
	 * mekmm 种植机所需气体
	 * @param {string} id 
	 * @param {number} [amount]
	 * @returns 
	 */
	PlantsRecipeIntegrationBuilder.prototype.setGas = function (id, amount) {
		this.recipes.mekmm.gasInput = MekType.Gas.of(id, amount || 1)
		return this
	}

	/**
	 * 设置 IE 种植需要的土壤
	 * @param {string} soil 
	 * @returns 
	 */
	PlantsRecipeIntegrationBuilder.prototype.setSoil = function (soil) {
		this.ingredients.soil = Ingredient.of(soil)
		return this
	}

	/**
	 * IE 渲染配置
	 *
	 * @param {"crop" | "generic"} type
	 * @param {Special.block} block
	 * @returns
	 */
	PlantsRecipeIntegrationBuilder.prototype.render = function (type, block) {
		this.recipes.ie.render = {
			type: type,
			block: block
		}
		return this
	}

	/**
	 * 
	 * @param {ResourceLocation_} [id]
	 * @returns {(Internal.RecipeJS | Special.Recipes.InsolatorThermal)[] | null} 启用的配方数组, 校验失败返回 null
	 */
	PlantsRecipeIntegrationBuilder.prototype.build = function (id) {
		// 校验输入
		if (this.ingredients.main.isEmpty()) {
			console.log("[PlantsRecipeIntegrationBuilder.build] input is empty!")
			return null
		}

		// 校验输出
		if (this.outputs.length === 0 || this.outputsJson.length === 0) {
			console.log("[PlantsRecipeIntegrationBuilder.build] outputs is empty!")
			return null
		}

		// 配方
		let result = []
		if (this.enable.ie) {
			let ieRecipe = event.custom(this.recipes.ie)
			result.push(id ? ieRecipe.id(`${id}/ie`) : ieRecipe)
		}
		if (this.enable.thermal) {
			let thermalRecipeJson = this.recipes.thermal
			let thermalRecipe = thermal.insolator(
				thermalRecipeJson.results, thermalRecipeJson.ingredients
			).water(thermalRecipeJson.water).energy(thermalRecipeJson.energy)
			result.push(id ? thermalRecipe.id(`${id}/thermal`) : thermalRecipe)
		}
		if (this.enable.mekmm) {
			let mekmmRecipe = event.custom(this.recipes.mekmm)
			result.push(id ? mekmmRecipe.id(`${id}/mekmm`) : mekmmRecipe)
		}

		return result
	}

	/**
	 * 
	 * @template V
	 * @template F
	 * @param {V} value 
	 * @param {F} fallBack 
	 * @returns {V | F}
	 */
	function notUndefinedValue(value, fallBack) {
		return ((typeof value) === "undefined") ? fallBack : value
	}

	// 橡树
	let oak_test = new ClocheRecipeBuilder()
		.item("minecraft:oak_sapling")
		.render("generic", "minecraft:oak_sapling")
		.results([
			Item.of("minecraft:oak_log"),
			Item.of("minecraft:oak_leaves"),
			Item.of("minecraft:oak_sapling"),
			Item.of("minecraft:apple")
		])
		.soils("#minecraft:dirt")
		.time(20 * 20)


	// Test
	new PlantsRecipeIntegrationBuilder()
		.fromClocheRecipeBuilder(oak_test)
		.syncOutput("plant_bundle")
		.syncInput()
		.build("cmi:popoppopopopopoppopp")

	// 小麦种子：主产物小麦种子，副产物小麦
	new PlantsRecipeIntegrationBuilder()
		.fromPlantingRecipeBuilder(
			new PlantingRecipeBuilder("minecraft:grass_block", 4)
				.item("minecraft:grass")
				.gas("mekanism:oxygen", 2)
				.secondary("minecraft:redstone", 0.95)
		)
		.render("crop", "minecraft:wheat")
		.setSoil("minecraft:farmland")
		.setGas("mekmm:nutrient_solution", 50)
		.syncInput()
		.syncOutput("choose_two")
		.build("cmi:wheat_seeds")

	// 红石：主产物红石粉，不要副产物
	new PlantsRecipeIntegrationBuilder()
		.setInput("minecraft:redstone")
		.addOutput("minecraft:redstone", 4)
		.addOutput("minecraft:redstone_block", 1, 0.1)
		.setSoil("minecraft:dirt")
		.render("crop", "minecraft:beetroots")
		.setTime(20 * 60 * 3)
		.setEnergy(4000)
		.setWater(2000)
		.setGas("mekmm:nutrient_solution", 3)
		.syncInput()
		.syncOutput("choose_one")
		.build("cmi:redstone")

	new PlantsRecipeIntegrationBuilder(false, true, false)  // thermalInsolator = true 表示不使用
		.setInput("minecraft:carrot")
		.addOutput("minecraft:carrot", 3)
		.setSoil("minecraft:farmland")
		.render("crop", "minecraft:carrots")
		.syncInput()
		.syncOutput("choose_one")
		.build("cmi:carrot")

	// 白桦
	new ClocheRecipeBuilder()
		.item("minecraft:birch_sapling")
		.render("generic", "minecraft:birch_sapling")
		.results([
			Item.of("minecraft:birch_log"),
			Item.of("minecraft:birch_leaves"),
			Item.of("minecraft:birch_sapling")
		])
		.soils("#minecraft:dirt")
		.time(20 * 20)
		.build()

	// 云杉
	new ClocheRecipeBuilder()
		.item("minecraft:spruce_sapling")
		.render("generic", "minecraft:spruce_sapling")
		.results([
			Item.of("minecraft:spruce_log"),
			Item.of("minecraft:spruce_leaves"),
			Item.of("minecraft:spruce_sapling")
		])
		.soils("#minecraft:dirt")
		.time(20 * 20)
		.build()

	// 金合欢
	new ClocheRecipeBuilder()
		.item("minecraft:acacia_sapling")
		.render("generic", "minecraft:acacia_sapling")
		.results([
			Item.of("minecraft:acacia_log"),
			Item.of("minecraft:acacia_leaves"),
			Item.of("minecraft:acacia_sapling")
		])
		.soils("#minecraft:dirt")
		.time(20 * 20)
		.build()

	// 深色橡木
	new ClocheRecipeBuilder()
		.item("minecraft:dark_oak_sapling")
		.render("generic", "minecraft:dark_oak_sapling")
		.results([
			Item.of("minecraft:dark_oak_log"),
			Item.of("minecraft:dark_oak_leaves"),
			Item.of("minecraft:dark_oak_sapling"),
			Item.of("minecraft:apple")
		])
		.soils("#minecraft:dirt")
		.time(20 * 20)
		.build()

	// 红树
	new ClocheRecipeBuilder()
		.item("minecraft:mangrove_propagule")
		.render("generic", "minecraft:mangrove_propagule")
		.results([
			Item.of("minecraft:mangrove_log"),
			Item.of("minecraft:mangrove_leaves"),
			Item.of("minecraft:mangrove_roots"),
			Item.of("minecraft:mangrove_propagule")
		])
		.soils("#minecraft:dirt")
		.time(20 * 20)
		.build()

	// 樱花
	new ClocheRecipeBuilder()
		.item("minecraft:cherry_sapling")
		.render("generic", "minecraft:cherry_sapling")
		.results([
			Item.of("minecraft:cherry_log"),
			Item.of("minecraft:cherry_leaves"),
			Item.of("minecraft:cherry_sapling")
		])
		.soils("#minecraft:dirt")
		.time(20 * 20)
		.build()

	// 杜鹃
	new ClocheRecipeBuilder()
		.item("minecraft:azalea")
		.render("generic", "minecraft:azalea")
		.results([
			Item.of("minecraft:oak_log"),
			Item.of("minecraft:azalea_leaves"),
			Item.of("minecraft:azalea")
		])
		.soils("#minecraft:dirt")
		.time(20 * 20)
		.build()

	// 开花杜鹃
	new ClocheRecipeBuilder()
		.item("minecraft:flowering_azalea")
		.render("generic", "minecraft:flowering_azalea")
		.results([
			Item.of("minecraft:oak_log"),
			Item.of("minecraft:flowering_azalea_leaves"),
			Item.of("minecraft:flowering_azalea")
		])
		.soils("#minecraft:dirt")
		.time(20 * 20)
		.build()

	// 南洋
	new ClocheRecipeBuilder()
		.item("alexscaves:pewen_sapling")
		.render("generic", "alexscaves:pewen_sapling")
		.results([
			Item.of("alexscaves:pewen_log"),
			Item.of("alexscaves:pine_nuts"),
			Item.of("alexscaves:pewen_sapling"),
			Item.of("alexscaves:pewen_sap")
		])
		.soils("#minecraft:dirt")
		.time(20 * 20)
		.build()

	// 远古
	new ClocheRecipeBuilder()
		.item("alexscaves:ancient_sapling")
		.render("generic", "alexscaves:ancient_sapling")
		.results([
			Item.of("minecraft:jungle_log"),
			Item.of("alexscaves:ancient_leaves"),
			Item.of("alexscaves:ancient_sapling"),
			Item.of("alexscaves:tree_star")
		])
		.soils("#minecraft:dirt")
		.time(20 * 20)
		.build()

	// 荆棘
	new ClocheRecipeBuilder()
		.item("alexscaves:thornwood_sapling")
		.render("generic", "alexscaves:thornwood_sapling")
		.results([
			Item.of("alexscaves:thornwood_log"),
			Item.of("alexscaves:thornwood_sapling"),
			Item.of("alexscaves:thornwood_branch")
		])
		.soils("#minecraft:dirt")
		.time(20 * 20)
		.build()

	// 橡胶
	new ClocheRecipeBuilder()
		.item("thermal:rubberwood_sapling")
		.render("generic", "thermal:rubberwood_sapling")
		.results([
			Item.of("thermal:rubberwood_log"),
			Item.of("thermal:rubberwood_leaves"),
			Item.of("thermal:rubberwood_sapling"),
			Item.of("thermal:rubber")
		])
		.soils("#minecraft:dirt")
		.time(20 * 20)
		.build()

	// 大地粘液
	new ClocheRecipeBuilder()
		.item("tconstruct:earth_slime_sapling")
		.render("generic", "tconstruct:earth_slime_sapling")
		.results([
			Item.of("tconstruct:greenheart_log"),
			Item.of("tconstruct:earth_slime_leaves"),
			Item.of("tconstruct:earth_slime_sapling"),
			Item.of("minecraft:slime_ball")
		])
		.soils("tconstruct:earth_slime_dirt")
		.time(20 * 20)
		.build()

	// 碧空粘液
	new ClocheRecipeBuilder()
		.item("tconstruct:sky_slime_sapling")
		.render("generic", "tconstruct:sky_slime_sapling")
		.results([
			Item.of("tconstruct:skyroot_log"),
			Item.of("tconstruct:sky_slime_leaves"),
			Item.of("tconstruct:sky_slime_sapling"),
			Item.of("tconstruct:sky_slime_ball")
		])
		.soils("tconstruct:sky_slime_dirt")
		.time(20 * 20)
		.build()

	// ender粘液
	new ClocheRecipeBuilder()
		.item("tconstruct:ender_slime_sapling")
		.render("generic", "tconstruct:ender_slime_sapling")
		.results([
			Item.of("tconstruct:enderbark_log"),
			Item.of("tconstruct:ender_slime_leaves"),
			Item.of("tconstruct:ender_slime_sapling"),
			Item.of("tconstruct:ender_slime_ball")
		])
		.soils("tconstruct:ender_slime_dirt")
		.time(20 * 20)
		.build()

	// 血菌
	new ClocheRecipeBuilder()
		.item("tconstruct:blood_slime_sapling")
		.render("generic", "tconstruct:blood_slime_sapling")
		.results([
			Item.of("tconstruct:bloodshroom_log"),
			Item.of("tconstruct:blood_slime_leaves"),
			Item.of("tconstruct:blood_slime_sapling"),
			Item.of("tconstruct:ichor_slime_ball")
		])
		.soils("tconstruct:ichor_slime_dirt")
		.time(20 * 20)
		.build()

	// 稻米
	new ClocheRecipeBuilder()
		.item("#forge:seeds/rice")
		.render("crop", "kaleidoscope_cookery:rice_crop")
		.results([
			Item.of("kaleidoscope_cookery:rice_panicle", 2)
		])
		.soils("minecraft:mud")
		.time(20 * 50)
		.build()

	// 番茄
	new ClocheRecipeBuilder()
		.item("#forge:seeds/tomato")
		.render("crop", "kaleidoscope_cookery:tomato_crop")
		.results([
			Item.of("kaleidoscope_cookery:tomato", 4)
		])
		.soils("minecraft:dirt")
		.time(20 * 50)
		.build()
		.id("farmersdelight:integration/immersiveengineering/cloche/tomato")

	// 辣椒
	new ClocheRecipeBuilder()
		.item("#forge:seeds/chilipepper")
		.render("crop", "kaleidoscope_cookery:chili_crop")
		.results([
			Item.of("kaleidoscope_cookery:red_chili", 2),
			Item.of("kaleidoscope_cookery:green_chili")
		])
		.soils("minecraft:dirt")
		.time(20 * 50)
		.build()

	// 生菜
	new ClocheRecipeBuilder()
		.item("#forge:seeds/lettuce")
		.render("crop", "kaleidoscope_cookery:lettuce_crop")
		.results([
			Item.of("kaleidoscope_cookery:lettuce", 2)
		])
		.soils("minecraft:dirt")
		.time(20 * 50)
		.build()

	fertilizer("#forge:plant_ash", 1.2)
	fertilizer("#forge:dusts/fertilizer", 2.5)
})