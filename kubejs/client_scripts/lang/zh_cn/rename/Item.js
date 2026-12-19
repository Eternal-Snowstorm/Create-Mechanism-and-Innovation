ClientEvents.lang("zh_cn", (event) => {
	renameItem("create:brass_hand", "橡胶手部零件")
	renameItem("ad_astra:steel_engine", "钨钢火箭引擎")
	renameItem("create:rare_up_package", "植物捆")
	renameItem("functionalstorage:copper_upgrade", "紫水晶青铜升级")
	renameItem("functionalstorage:diamond_upgrade", "钢升级")
	renameItem("functionalstorage:gold_upgrade", "玫瑰金升级")
	renameItem("functionalstorage:iron_downgrade", "生铁降级")
	renameItem("thermal_extra:chiller_plate_cast", "板青铜质铸模")
	renameItem("thermal:chiller_ball_cast", "球形青铜质铸模")
	renameItem("thermal:chiller_ingot_cast", "锭青铜质铸模")
	renameItem("thermal:chiller_rod_cast", "杆青铜质铸模")

	/**
	 * 
	 * @param {Internal.ItemStack_} item 
	 * @param {string} name 
	 */
	function renameItem(item, name) {
		event.renameItem(item, name)
	}
})