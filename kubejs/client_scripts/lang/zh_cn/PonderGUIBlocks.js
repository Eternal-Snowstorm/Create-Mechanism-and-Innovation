ClientEvents.lang("zh_cn", (event) => {
	/**
	 * 
	 * @param {string} key 
	 * @param {string} name 
	 */
	function addBlockLang(key, name) {
		event.add(`block.${Cmi.MODID}.${key}`, name)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name 
	 */
	function addPonderThermalBlockLang(key, name) {
		event.add(`block.${Cmi.MODID}.ponder_thermal_${key}`, `§aPonder 假方块 §c[热力]§8 - §r${name}`)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name 
	 * @param {0|1|2|3|4|5|6|7|8|9|"a"|"b"|"c"|"d"|"e"|"f"} color
	 */
	function addPonderThermalPanelBlockLang(key, name, color) {
		addPonderThermalBlockLang(`${key}_panel`, `侧面板 §${color}(${name})§r`)
		addPonderThermalBlockLang(`${key}_button`, `侧面板按钮 §${color}(${name})§r`)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name 
	 */
	function addPonderThermalMachineBlockLang(key, name) {
		addPonderThermalBlockLang(`machine_${key}`, `机器 §7(${name})§r`)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name 
	 */
	function addPonderThermalFluidTankBlockLang(key, name) {
		addPonderThermalBlockLang(`fluid_${key}`, `液体槽 ${name}§r`)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name 
	 */
	function addPonderThermalItemSlotBlockLang(key, name) {
		addPonderThermalBlockLang(`${key}_slot`, `${name}§r 物品格`)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name 
	 */
	function addPonderThermalEnergyBarBlockLang(key, name) {
		addPonderThermalBlockLang(`energy_${key}`, `能量条 §7(${name})§r`)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name 
	 */
	function addPonderThermalProgressBlockLang(key, name) {
		addPonderThermalBlockLang(`${key}_empty`, `${name} §8(0%)§r`)
		addPonderThermalBlockLang(`${key}_full`, `${name} §7(100%)§r`)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name
	 */
	function addPonderThermalButtonBlockLang(key, name) {
		addPonderThermalBlockLang(`${key}_button_off`, `${name}按钮 §7(关)§r`)
		addPonderThermalBlockLang(`${key}_button_on`, `${name}按钮 §7(开)§r`)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name 
	 */
	function addPonderAe2BlockLang(key, name) {
		event.add(`block.${Cmi.MODID}.ponder_ae2_${key}`, `§aPonder 假方块 §b[AE2]§8 - §r${name}`)
	}

	/**
	 * 
	 * @param {string} key 可为空字符串
	 * @param {string} name
	 */
	function addPonderAe2RightButtonBlockLang(key, name) {
		addPonderAe2BlockLang(`${key}${key ? "_" : ""}right_button_off`, `右侧栏 ${name}按钮 §7(关)§r`)
		addPonderAe2BlockLang(`${key}${key ? "_" : ""}right_button_on`, `右侧栏 ${name}按钮 §7(开)§r`)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name
	 */
	function addPonderAe2LightAndDarkBlockLang(key, name) {
		addPonderAe2BlockLang(`${key}_light`, `${name} §7(亮色)§r`)
		addPonderAe2BlockLang(`${key}_dark`, `${name} §8(暗色)§r`)
	}

	/**
	 * 
	 * @param {string} key 
	 * @param {string} name
	 */
	function addPonderAe2SlotBlockLang(key, name) {
		addPonderAe2LightAndDarkBlockLang(`${key}_slot`, `${name}§r 物品格`)
	}

	// 普通方块
	addBlockLang("gui_block", "GUI 方块")
	addBlockLang("green_screen", "绿幕")

	// Ponder: AE2
	addPonderAe2BlockLang("arrow", "箭头")
	addPonderAe2BlockLang("write_button", "写入按钮")

	addPonderAe2SlotBlockLang("empty", "§7空")
	addPonderAe2SlotBlockLang("empty_pattern", "§7空样板槽")
	addPonderAe2SlotBlockLang("blank_pattern", "§7空白样板")
	addPonderAe2SlotBlockLang("encoded_pattern", "§9编码样板")
	addPonderAe2SlotBlockLang("diamond", "§b钻石")
	addPonderAe2SlotBlockLang("stick", "木棍")
	addPonderAe2SlotBlockLang("diamond_pickaxe", "§b钻石镐")
	addPonderAe2SlotBlockLang("chicken", "§6生鸡肉")
	addPonderAe2SlotBlockLang("cooked_chicken", "§6熟鸡肉")
	addPonderAe2SlotBlockLang("coal", "§0煤炭")
	addPonderAe2SlotBlockLang("iron_ingot", "§7铁锭")
	addPonderAe2SlotBlockLang("iron_plate", "§7铁板")

	addPonderAe2RightButtonBlockLang("", "空")
	addPonderAe2RightButtonBlockLang("crafting", "合成")
	addPonderAe2RightButtonBlockLang("processing", "处理")
	addPonderAe2RightButtonBlockLang("smithing", "锻造")
	addPonderAe2RightButtonBlockLang("stonecutting", "切石")

	addPonderAe2LightAndDarkBlockLang("background", "背景")

	// Ponder: 热力
	addPonderThermalBlockLang("background", "背景")

	addPonderThermalPanelBlockLang("config", "配置", 3)
	addPonderThermalPanelBlockLang("augment", "增强", 2)
	addPonderThermalPanelBlockLang("redstone", "红石控制", 4)
	addPonderThermalPanelBlockLang("information", "信息", 8)
	addPonderThermalPanelBlockLang("energy", "RF", 9)

	addPonderThermalButtonBlockLang("auto_input", "自动输入")
	addPonderThermalButtonBlockLang("auto_output", "自动输出")
	addPonderThermalButtonBlockLang("redstone", "红石")
	addPonderThermalButtonBlockLang("low_rs_touch", "低红石电平")
	addPonderThermalButtonBlockLang("high_rs_touch", "高红石电平")

	addPonderThermalMachineBlockLang("front", "前")
	addPonderThermalMachineBlockLang("side", "侧")
	addPonderThermalMachineBlockLang("side_input", "侧-输入面")
	addPonderThermalMachineBlockLang("side_output", "侧-输出面")
	addPonderThermalMachineBlockLang("side_io", "侧-输入输出面")
	addPonderThermalMachineBlockLang("side_none", "侧-禁用面")
	addPonderThermalMachineBlockLang("top", "顶")
	addPonderThermalMachineBlockLang("bottom", "底")

	addPonderThermalProgressBlockLang("flame", "§6火焰")
	addPonderThermalProgressBlockLang("arrow", "箭头")

	addPonderThermalFluidTankBlockLang("water", "§b水")
	addPonderThermalFluidTankBlockLang("lava", "§6熔岩")
	addPonderThermalFluidTankBlockLang("empty", "§7空")
	addPonderThermalFluidTankBlockLang("input", "§3输入区")
	addPonderThermalFluidTankBlockLang("output", "§6输出区")

	addPonderThermalItemSlotBlockLang("empty", "§7空")
	addPonderThermalItemSlotBlockLang("input", "§3输入")
	addPonderThermalItemSlotBlockLang("output", "§6输出")
	addPonderThermalItemSlotBlockLang("energy", "§4能源")
	addPonderThermalItemSlotBlockLang("sand", "§e沙子")
	addPonderThermalItemSlotBlockLang("glass", "§b玻璃")

	addPonderThermalEnergyBarBlockLang("full", "满")
	addPonderThermalEnergyBarBlockLang("empty", "空")
})