ClientEvents.lang("zh_cn", (event) => {
	renameBlock("create:copper_backtank", "青铜背罐")
	renameBlock("create:netherite_backtank", "钢制背罐")
	renameBlock("create_jetpack:jetpack", "黄铜喷气背包")
	renameBlock("create_jetpack:netherite_jetpack", "钢制喷气背包")
	renameBlock("steam_letters:bronze_basin", "铜工作盆")
	renameBlock("createdieselgenerators:bulk_fermenter", "大型密封处理储罐")

	renameBlock("ad_astra:desh_fluid_pipe", "黄铜流体管道")
	renameBlock("ad_astra:ostrum_fluid_pipe", "铸铁流体管道")
	renameBlock("ad_astra:steel_cable", "铜电缆")
	renameBlock("ad_astra:desh_cable", "琥珀金电缆")

	renameBlock("mbd2:proxy_part_block", "多方块部件方块")

	renameBlock("edenring:parignum", "藻衣")
	renameBlock("edenring:eden_vine", "悬生藤")
	renameBlock("edenring:portal_block", "伊甸传送门")
	renameBlock("edenring:portal_center", "伊甸传送门中心")

	renameBlock("immersiveindustry:chemical_reactor", "反应釜")

	renameBlock("mekanism:basic_fluid_tank", "基础流体储罐")
	renameBlock("mekanism:cardboard_box", "集装箱")
	renameBlock("mekanism:steel_casing", "不锈钢机壳")

	/**
	 * 
	 * @param {Internal.Block_ | Internal.ItemStack_} block 
	 * @param {string} name 
	 */
	function renameBlock(block, name) {
		event.renameBlock(block, name)

		let item = Item.of(block)
		if (!item.isEmpty()) {
			event.renameItem(item, name)
		}
	}
})