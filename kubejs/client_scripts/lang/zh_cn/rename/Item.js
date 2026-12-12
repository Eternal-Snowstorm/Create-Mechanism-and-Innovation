ClientEvents.lang("zh_cn", (event) => {
	renameItem("create:brass_hand", "橡胶手部零件")
	renameItem("ad_astra:steel_engine", "钨钢火箭引擎")
	renameItem("create:rare_up_package", "植物捆")

	/**
	 * 
	 * @param {Internal.ItemStack_} item 
	 * @param {string} name 
	 */
	function renameItem(item, name) {
		event.renameItem(item, name)
	}
})