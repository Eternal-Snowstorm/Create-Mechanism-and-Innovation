ClientEvents.lang("zh_cn", (event) => {
	/**
	 * 
	 * @param {string} key 
	 * @param {string} name 
	 */
	function addMekanismLang(key, name) {
		event.add(`gas.${Cmi.MODID}.${key}`, name)
		event.add(`infuse_type.${Cmi.MODID}.${key}`, name)
		event.add(`chemical.${Cmi.MODID}.${key}`, name)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} title 
	 * @param {string} author 
	 */
	function addPaintingLang(key, title, author) {
		event.add(`painting.${Cmi.MODID}.${key}.title`, title)
		event.add(`painting.${Cmi.MODID}.${key}.author`, author)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} title 
	 * @param {string} desc 
	 */
	function addAdvancementLang(key, title, desc) {
		event.add(`advancements.${Cmi.MODID}.${key}`, title)
		event.add(`advancements.${Cmi.MODID}.${key}.desc`, desc)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name 
	 * @param {string} author 
	 */
	function addMusicDiscLang(key, name, author) {
		event.add(`item.${Cmi.MODID}.${key}`, "音乐唱片")
		event.add(`item.${Cmi.MODID}.${key}.desc`, `${name} - ${author}`)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name 
	 */
	function addPlanetLang(key, name) {
		event.add(`planet.${Cmi.MODID}.${key}`, `${name}`)
		event.add(`planet.${Cmi.MODID}_orbit.${key}`, `${name}轨道`)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name 
	 */
	function addStructureLang(key, name) {
		event.add(`structure.${Cmi.MODID}.${key}`, name)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name 
	 */
	function addDepositLang(key, name) {
		event.add(`cmi.structure.ore_node/${key}_node`, `${name}矿藏节点`)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name 
	 */
	function addCreativeTabLang(key, name) {
		event.add(`itemGroup.${Cmi.MODID}.${key}`, name)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name 
	 */
	function addEntityLang(key, name) {
		event.add(`entity.${Cmi.MODID}.${key}`, name)
	}

	addCreativeTabLang("all", "机械动力: 构件与革新")
	addCreativeTabLang("io_block", "构件与革新: 配置面方块(调试用)")
	addCreativeTabLang("mechanisms", "构件与革新: 构件")
	addCreativeTabLang("materials", "材料")
	addCreativeTabLang("developers", "构件与革新: 开发者")
	addCreativeTabLang("buckets", "构件与革新: 流体桶")
	addCreativeTabLang("incompletes", "构件与革新: 半成品")

	addMekanismLang("nitroglycerine", "硝化甘油")
	addMekanismLang("radon", "氡气")
	addMekanismLang("refined_nuke_waste", "精炼核废料")
	addMekanismLang("mercury", "汞")
	addMekanismLang("radon_mixture", "氡混合气体")
	addMekanismLang("helium_3", "氦-3")
	addMekanismLang("silicon_gas_modulator", "硅基气相调节剂")
	addMekanismLang("fissile_uranium_compound", "裂变铀化合物")
	addMekanismLang("chaotic_void", "混沌虚空")
	addMekanismLang("infuse_osmium", "灌注锇")
	addMekanismLang("infuse_quantum", "灌注量子")
	addMekanismLang("etrium", "埃忒恩")
	addMekanismLang("helium", "氦")
	addMekanismLang("dense_oxide", "致密氧化物")
	addMekanismLang("cobalt_electrolyte", "钴电解质")
	addMekanismLang("titanium_oxide", "钛氧化物")
	addMekanismLang("radon_mixture", "氡混合物")
	addMekanismLang("mercury_mixture", "汞混合物")
	addMekanismLang("overheated_mercury_mixture", "过热汞混合物")
	addMekanismLang("high_energy_fission_fuel", "高能裂变燃料")
	addMekanismLang("neutralized_neodymium_slurry", "中和钕浆液")
	addMekanismLang("radioactive_mixture", "放射性混合物")
	addMekanismLang("plutonium_mixture", "钚混合物")
	addMekanismLang("hydrogen_oxygen_fuel", "氢氧燃料")
	addMekanismLang("natural_gas", "天然气")
	addMekanismLang("light_olefin", "轻烯烃")
	addMekanismLang("methane", "甲烷")
	addMekanismLang("nitrogen_oxide", "氮氧化物")

	addPlanetLang("dionysus", "迪奥尼索斯")
	addPlanetLang("hephaestus", "赫菲斯托斯")

	addAdvancementLang("start", "欢迎来到机械动力: 构件与革新", "感谢您的游玩!")
	addAdvancementLang("meet", "轨道共鸣", "两颗游离的恒星在一次无意的轨道扰动中彼此靠近\n无人知晓它们为何产生引力, 只知从那一刻起, 星系的背景噪声变得温柔\n(隐藏挑战!)")
	addAdvancementLang("north_star", "迷航", "轨迹从此断裂, 却像在等待另一侧的回声")
	addAdvancementLang("south_cross", "星港", "即便断裂, 它依旧把角度留给那道未曾抵达的回声")
	addAdvancementLang("academic_fraud", "学术造假", "在未获得高炉的情况下获得铁锭\n§c逃的课迟早也得补回来")
	addAdvancementLang("fraud", "十分甚至是九分的不对劲", "快点说你是自愿的!")

	addPaintingLang("bug_is_right", "有Bug是对的", "古镇天")
	addPaintingLang("it_must_be_optifine", "一定是OptiFine干的", "XeKr")
	addPaintingLang("random_mechanism_old", "随机构件(旧版)", "随机构件")
	addPaintingLang("random_mechanism", "随机构件", "随机构件")
	addPaintingLang("qi_month", "柒月", "柒月")
	addPaintingLang("sacabambaspis", "萨卡班甲鱼", "⑨Dropper_QWQ⑨")
	addPaintingLang("delta", "德尔塔", "德尔塔")

	addStructureLang("ore_node.coal_node", "煤炭矿物节点")
	addStructureLang("ore_node.copper_node", "铜矿物节点")
	addStructureLang("ore_node.gold_node", "金矿物节点")
	addStructureLang("ore_node.iron_node", "铁矿物节点")
	addStructureLang("ore_node.oil_shale_node", "油页岩矿物节点")
	addStructureLang("ore_node.platinum_node", "铂矿物节点")
	addStructureLang("ore_node.tin_node", "锡矿物节点")
	addStructureLang("ore_node.zinc_node", "锌矿物节点")
	addStructureLang("ore_node.quartz_node", "石英矿物节点")
	addStructureLang("ore_node.cobalt_node", "钴矿物节点")
	addStructureLang("ore_node.vanadium_node", "钒矿物节点")
	addStructureLang("ore_node.osmium_node", "锇矿物节点")

	addMusicDiscLang("mechanism", "Mechanism", "DontkillBelalus")

	addDepositLang("aluminum", "铝")
	addDepositLang("coal", "煤炭")
	addDepositLang("copper", "铜")
	addDepositLang("gold", "金")
	addDepositLang("iron", "铁")
	addDepositLang("lead", "铅")
	addDepositLang("nickel", "镍")
	addDepositLang("oil_shale", "油页岩")
	addDepositLang("redstone", "红石")
	addDepositLang("silver", "银")
	addDepositLang("tin", "锡")
	addDepositLang("zinc", "锌")
	addDepositLang("quartz", "石英")
	addDepositLang("cobalt", "钴")
	addDepositLang("vanadium", "钒")
	addDepositLang("osmium", "锇")
	addDepositLang("uranium", "铀")

	addEntityLang("plant_bundle", "植物捆")
})