ClientEvents.lang("zh_cn", (event) => {
	// CMI
	addCmiLang("blazing_blood_well", "烈焰血井")
	addCmiLang("lava_well", "熔岩井")
	addCmiLang("water_well", "水井")
	addCmiLang("eden_portal", "伊甸传送门")
	addCmiLang("_electrolyzer", "三相电解机")
	addCmiLang("_chemical_reactor", "化学反应釜")

	// IE
	addIELang("alloy_smelter", "合金窑")
	addIELang("arc_furnace", "电弧炉")
	addIELang("assembler", "装配机")
	addIELang("auto_workbench", "自动化工程师装配台")
	addIELang("blast_furnace", "高炉")
	addIELang("bottling_machine", "灌装机")
	addIELang("coke_oven", "焦炉")
	addIELang("diesel_generator", "柴油发电机")
	addIELang("excavator_full", "斗轮式挖掘机 (完整)")
	addIELang("fermenter", "工业发酵机")
	addIELang("improved_blast_furnace", "强化高炉")
	addIELang("lightning_rod", "避雷针")
	addIELang("metal_press", "金属冲压机")
	addIELang("mixer", "搅拌机")
	addIELang("refinery", "炼油厂")
	addIELang("sawmill", "锯木机")
	addIELang("tank", "流体储罐")
	addIELang("silo", "储物筒仓")
	addIELang("squeezer", "工业挤压机")

	// II
	addIILang("car_kiln", "车窑")
	addIILang("crucible", "炼钢坩埚")
	addIILang("industrial_electrolyzer", "工业电解槽")
	addIILang("_steam_turbine", "工业蒸汽轮机")

	// Mekanism
	addMekanismLang("boiler", "锅炉")
	addMekanismLang("evaporation_tower", "蒸馏塔")
	addMekanismLang("fission_reactor", "裂变反应堆")
	addMekanismLang("fusion_reactor", "聚变反应堆")
	addMekanismLang("sps", "超临界移相器")
	addMekanismLang("turbine", "工业涡轮")

	// TConstruct
	addTConLang("scorched_smeltery", "焦褐炉")
	addTConLang("seared_smeltery", "焦黑炉")

	/**
	 * 
	 * @param {string} key
	 * @param {"cmi" | "ie" | "ii" | "tcon" | "mek"} modid
	 * @param {string} name
	 */
	function addStructureLang(key, modid, name) {
		let modName = "未知"

		switch (modid) {
			case "cmi": {
				modName = "构件与革新"
				break
			}
			case "ie": {
				modName = "沉浸工程"
				break
			}
			case "ii": {
				modName = "沉浸工业"
				break
			}
			case "tcon": {
				modName = "匠魂"
				break
			}
			case "mek": {
				modName = "通用机械"
				break
			}
		}

		event.add(`mbtool.structure.${key}`, `${modName}: ${name}`)
	}

	/**
	 * 
	 * @param {string} key
	 * @param {string} name
	 */
	function addCmiLang(key, name) {
		addStructureLang(key, "cmi", name)
	}

	/**
	 * 
	 * @param {string} key
	 * @param {string} name
	 */
	function addIELang(key, name) {
		addStructureLang(key, "ie", name)
	}

	/**
	 * 
	 * @param {string} key
	 * @param {string} name
	 */
	function addIILang(key, name) {
		addStructureLang(key, "ii", name)
	}

	/**
	 * 
	 * @param {string} key
	 * @param {string} name
	 */
	function addTConLang(key, name) {
		addStructureLang(key, "tcon", name)
	}

	/**
	 * 
	 * @param {string} key
	 * @param {string} name
	 */
	function addMekanismLang(key, name) {
		addStructureLang(key, "mek", name)
	}
})