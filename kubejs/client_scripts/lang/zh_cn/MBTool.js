ClientEvents.lang("zh_cn", (event) => {
	/**
	 * 
	 * @param {string} key 
	 * @param {"cmi" | "ie" | "ii" |  "tcon" | "mek"} modid
	 * @param {string} name 
	 */
	function addStructureLang(key, modid, name) {
		let modName = "未知"

		/**
		 * 
		 * @param {string} value 
		 */
		let setModName = (value) => {
			modName = value
		}

		switch (modid) {
			case ("cmi"): {
				setModName("构件与革新")
				break
			}
			case ("ie"): {
				setModName("沉浸工程")
				break
			}
			case ("ii"): {
				setModName("沉浸工业")
				break
			}
			case ("tcon"): {
				setModName("匠魂")
				break
			}
			case ("mek"): {
				setModName("通用机械")
				break
			}
		}

		event.add(`mbtool.structure.${key}`, `${modName}: ${name}`)
	}

	addStructureLang("blazing_blood_well", "cmi", "烈焰血井")
	addStructureLang("lava_well", "cmi", "熔岩井")
	addStructureLang("water_well", "cmi", "水井")
	addStructureLang("eden_portal", "cmi", "伊甸传送门")
	addStructureLang("_electrolyzer", "cmi", "三相电解机")

	addStructureLang("alloy_smelter", "ie", "合金窑")
	addStructureLang("arc_furnace", "ie", "电弧炉")
	addStructureLang("assembler", "ie", "装配机")
	addStructureLang("auto_workbench", "ie", "自动化工程师装配台")
	addStructureLang("blast_furnace", "ie", "高炉")
	addStructureLang("bottling_machine", "ie", "灌装机")
	addStructureLang("coke_oven", "ie", "焦炉")
	addStructureLang("diesel_generator", "ie", "柴油发电机")
	addStructureLang("excavator_full", "ie", "斗轮式挖掘机 (完整)")
	addStructureLang("fermenter", "ie", "工业发酵机")
	addStructureLang("improved_blast_furnace", "ie", "强化高炉")
	addStructureLang("lightning_rod", "ie", "避雷针")
	addStructureLang("metal_press", "ie", "金属冲压机")
	addStructureLang("mixer", "ie", "搅拌机")
	addStructureLang("refinery", "ie", "炼油厂")
	addStructureLang("sawmill", "ie", "锯木机")
	addStructureLang("tank", "ie", "流体储罐")
	addStructureLang("silo", "ie", "储物筒仓")
	addStructureLang("squeezer", "ie", "工业挤压机")
	
	addStructureLang("car_kiln", "ii", "车窑")
	addStructureLang("crucible", "ii", "炼钢坩埚")
	addStructureLang("industrial_electrolyzer", "ii", "工业电解槽")
	addStructureLang("_steam_turbine", "ii", "工业蒸汽轮机")

	addStructureLang("boiler", "mek", "锅炉")
	addStructureLang("evaporation_tower", "mek", "蒸馏塔")
	addStructureLang("fission_reactor", "mek", "裂变反应堆")
	addStructureLang("fusion_reactor", "mek", "聚变反应堆")
	addStructureLang("sps", "mek", "超临界移相器")
	addStructureLang("turbine", "mek", "工业涡轮")
	
	addStructureLang("scorched_smeltery", "tcon", "焦褐炉")
	addStructureLang("seared_smeltery", "tcon", "焦黑炉")
})