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
		 * @type {{ie: {type: "immersiveengineering:cloche", input: Internal.JsonObject, soil: Internal.JsonObject, results: Internal.JsonObject[], render: {type: "crop" | "generic", block: Special.Block}, time: number}, thermal: {results: (Internal.OutputFluid_ | OutputItem_)[], ingredients: (Internal.InputFluid_ | InputItem_)[], fluid: Internal.FluidStackJS_ | Special.Fluid, energy: number}, mekmm: {type: "mekmm:planting", itemInput: {ingredient: Internal.JsonObject, count: number}, gasInput: {gas: ResourceLocation_, amount?: number}, mainOutput: Internal.JsonObject, secondaryOutput?: Internal.JsonObject, secondaryChance?: number}}}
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
				fluid: Fluid.of("minecraft:water", 1000),
				energy: 2000
			},
			mekmm: {
				type: "mekmm:planting",
				itemInput: {
					ingredient: {
						item: undefined
					},
					count: 1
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
				let _secondaryItems = []
				let _secondarySize = this.outputsJson.length - 1
				for (let i = 1; i < this.outputsJson.length; i++) {
					_secondaryItems.push(_outputAt(i))
				}
				this.recipes.mekmm.secondaryOutput = Item.of("create:rare_up_package").withNBT({
					Items: { Items: _secondaryItems, Size: $Integer.valueOf(
						String(_secondarySize).replace(".0", "")
					)}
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
		this.recipes.mekmm.itemInput.count = notUndefinedValue(count, 1)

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
	 * 生产所需液体, 默认为 1000mB 水
	 * @param {Special.Fluid | Internal.FluidStackJS_} [fluid] - 液体
	 * @param {number} [amount=1000] - 数量 (mB), 默认 1000 mB
	 * @returns 
	 */
	PlantsRecipeIntegrationBuilder.prototype.setFluid = function (fluid, amount) {
		this.recipes.thermal.fluid = Fluid.of(
			notUndefinedValue(fluid, "minecraft:water"), notUndefinedValue(amount, 1000))
		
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
				thermalRecipeJson.results, thermalRecipeJson.ingredients.concat(thermalRecipeJson.fluid)
			).energy(thermalRecipeJson.energy)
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
	new PlantsRecipeIntegrationBuilder()
		.setInput("minecraft:oak_sapling")
		.addOutput("minecraft:oak_log")
		.addOutput("minecraft:oak_leaves")
		.addOutput("minecraft:oak_sapling")
		.addOutput("minecraft:apple")
		.setSoil("#minecraft:dirt")
		.render("generic", "minecraft:oak_sapling")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:oak_sapling")

	// 白桦
	new PlantsRecipeIntegrationBuilder()
		.setInput("minecraft:birch_sapling")
		.addOutput("minecraft:birch_log")
		.addOutput("minecraft:birch_leaves")
		.addOutput("minecraft:birch_sapling")
		.setSoil("#minecraft:dirt")
		.render("generic", "minecraft:birch_sapling")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:birch_sapling")

	// 云杉
	new PlantsRecipeIntegrationBuilder()
		.setInput("minecraft:spruce_sapling")
		.addOutput("minecraft:spruce_log")
		.addOutput("minecraft:spruce_leaves")
		.addOutput("minecraft:spruce_sapling")
		.setSoil("#minecraft:dirt")
		.render("generic", "minecraft:spruce_sapling")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:spruce_sapling")

	// 金合欢
	new PlantsRecipeIntegrationBuilder()
		.setInput("minecraft:acacia_sapling")
		.addOutput("minecraft:acacia_log")
		.addOutput("minecraft:acacia_leaves")
		.addOutput("minecraft:acacia_sapling")
		.setSoil("#minecraft:dirt")
		.render("generic", "minecraft:acacia_sapling")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:acacia_sapling")

	// 深色橡木
	new PlantsRecipeIntegrationBuilder()
		.setInput("minecraft:dark_oak_sapling")
		.addOutput("minecraft:dark_oak_log")
		.addOutput("minecraft:dark_oak_leaves")
		.addOutput("minecraft:dark_oak_sapling")
		.addOutput("minecraft:apple")
		.setSoil("#minecraft:dirt")
		.render("generic", "minecraft:dark_oak_sapling")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:dark_oak_sapling")

	// 红树
	new PlantsRecipeIntegrationBuilder()
		.setInput("minecraft:mangrove_propagule")
		.addOutput("minecraft:mangrove_log")
		.addOutput("minecraft:mangrove_leaves")
		.addOutput("minecraft:mangrove_roots")
		.addOutput("minecraft:mangrove_propagule")
		.setSoil("#minecraft:dirt")
		.render("generic", "minecraft:mangrove_propagule")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:mangrove_propagule")

	// 樱花
	new PlantsRecipeIntegrationBuilder()
		.setInput("minecraft:cherry_sapling")
		.addOutput("minecraft:cherry_log")
		.addOutput("minecraft:cherry_leaves")
		.addOutput("minecraft:cherry_sapling")
		.setSoil("#minecraft:dirt")
		.render("generic", "minecraft:cherry_sapling")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:cherry_sapling")

	// 杜鹃
	new PlantsRecipeIntegrationBuilder()
		.setInput("minecraft:azalea")
		.addOutput("minecraft:oak_log")
		.addOutput("minecraft:azalea_leaves")
		.addOutput("minecraft:azalea")
		.setSoil("#minecraft:dirt")
		.render("generic", "minecraft:azalea")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:azalea")

	// 开花杜鹃
	new PlantsRecipeIntegrationBuilder()
		.setInput("minecraft:flowering_azalea")
		.addOutput("minecraft:oak_log")
		.addOutput("minecraft:flowering_azalea_leaves")
		.addOutput("minecraft:flowering_azalea")
		.setSoil("#minecraft:dirt")
		.render("generic", "minecraft:flowering_azalea")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:flowering_azalea")

	// 南洋
	new PlantsRecipeIntegrationBuilder()
		.setInput("alexscaves:pewen_sapling")
		.addOutput("alexscaves:pewen_log")
		.addOutput("alexscaves:pine_nuts")
		.addOutput("alexscaves:pewen_sapling")
		.addOutput("alexscaves:pewen_sap")
		.setSoil("#minecraft:dirt")
		.render("generic", "alexscaves:pewen_sapling")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:pewen_sapling")

	// 远古
	new PlantsRecipeIntegrationBuilder()
		.setInput("alexscaves:ancient_sapling")
		.addOutput("minecraft:jungle_log")
		.addOutput("alexscaves:ancient_leaves")
		.addOutput("alexscaves:ancient_sapling")
		.addOutput("alexscaves:tree_star")
		.setSoil("#minecraft:dirt")
		.render("generic", "alexscaves:ancient_sapling")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:ancient_sapling")

	// 荆棘
	new PlantsRecipeIntegrationBuilder()
		.setInput("alexscaves:thornwood_sapling")
		.addOutput("alexscaves:thornwood_log")
		.addOutput("alexscaves:thornwood_sapling")
		.addOutput("alexscaves:thornwood_branch")
		.setSoil("#minecraft:dirt")
		.render("generic", "alexscaves:thornwood_sapling")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:thornwood_sapling")

	// 橡胶
	new PlantsRecipeIntegrationBuilder()
		.setInput("thermal:rubberwood_sapling")
		.addOutput("thermal:rubberwood_log")
		.addOutput("thermal:rubberwood_leaves")
		.addOutput("thermal:rubberwood_sapling")
		.addOutput("thermal:rubber")
		.setSoil("#minecraft:dirt")
		.render("generic", "thermal:rubberwood_sapling")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:rubberwood_sapling")

	// 大地粘液
	new PlantsRecipeIntegrationBuilder()
		.setInput("tconstruct:earth_slime_sapling")
		.addOutput("tconstruct:greenheart_log")
		.addOutput("tconstruct:earth_slime_leaves")
		.addOutput("tconstruct:earth_slime_sapling")
		.addOutput("minecraft:slime_ball")
		.setSoil("tconstruct:earth_slime_dirt")
		.render("generic", "tconstruct:earth_slime_sapling")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:earth_slime_sapling")

	// 碧空粘液
	new PlantsRecipeIntegrationBuilder()
		.setInput("tconstruct:sky_slime_sapling")
		.addOutput("tconstruct:skyroot_log")
		.addOutput("tconstruct:sky_slime_leaves")
		.addOutput("tconstruct:sky_slime_sapling")
		.addOutput("tconstruct:sky_slime_ball")
		.setSoil("tconstruct:sky_slime_dirt")
		.render("generic", "tconstruct:sky_slime_sapling")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:sky_slime_sapling")

	// ender粘液
	new PlantsRecipeIntegrationBuilder()
		.setInput("tconstruct:ender_slime_sapling")
		.addOutput("tconstruct:enderbark_log")
		.addOutput("tconstruct:ender_slime_leaves")
		.addOutput("tconstruct:ender_slime_sapling")
		.addOutput("tconstruct:ender_slime_ball")
		.setSoil("tconstruct:ender_slime_dirt")
		.render("generic", "tconstruct:ender_slime_sapling")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:ender_slime_sapling")

	// 血菌
	new PlantsRecipeIntegrationBuilder()
		.setInput("tconstruct:blood_slime_sapling")
		.addOutput("tconstruct:bloodshroom_log")
		.addOutput("tconstruct:blood_slime_leaves")
		.addOutput("tconstruct:blood_slime_sapling")
		.addOutput("tconstruct:ichor_slime_ball")
		.setSoil("tconstruct:ichor_slime_dirt")
		.render("generic", "tconstruct:blood_slime_sapling")
		.setTime(20 * 20)
		.syncInput()
		.syncOutput("plant_bundle")
		.build("cmi:blood_slime_sapling")

	// 稻米
	new PlantsRecipeIntegrationBuilder()
		.setInput("#forge:seeds/rice")
		.addOutput("kaleidoscope_cookery:rice_panicle", 2)
		.setSoil("minecraft:mud")
		.render("crop", "kaleidoscope_cookery:rice_crop")
		.setTime(20 * 50)
		.syncInput()
		.syncOutput("choose_one")
		.build("cmi:rice")

	// 番茄
	new PlantsRecipeIntegrationBuilder()
		.setInput("#forge:seeds/tomato")
		.addOutput("kaleidoscope_cookery:tomato", 4)
		.setSoil("minecraft:dirt")
		.render("crop", "kaleidoscope_cookery:tomato_crop")
		.setTime(20 * 50)
		.syncInput()
		.syncOutput("choose_one")
		.build("cmi:tomato")

	// 辣椒
	new PlantsRecipeIntegrationBuilder()
		.setInput("#forge:seeds/chilipepper")
		.addOutput("kaleidoscope_cookery:red_chili", 2)
		.addOutput("kaleidoscope_cookery:green_chili")
		.setSoil("minecraft:dirt")
		.render("crop", "kaleidoscope_cookery:chili_crop")
		.setTime(20 * 50)
		.syncInput()
		.syncOutput("choose_two")
		.build("cmi:chilipepper")

	// 生菜
	new PlantsRecipeIntegrationBuilder()
		.setInput("#forge:seeds/lettuce")
		.addOutput("kaleidoscope_cookery:lettuce", 2)
		.setSoil("minecraft:dirt")
		.render("crop", "kaleidoscope_cookery:lettuce_crop")
		.setTime(20 * 50)
		.syncInput()
		.syncOutput("choose_one")
		.build("cmi:lettuce")

	fertilizer("#forge:plant_ash", 1.2)
	fertilizer("#forge:dusts/fertilizer", 2.5)
})