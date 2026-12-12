ClientEvents.lang("zh_cn", (event) => {
	if (FestivalUtils.isAprilFoolsDay()) {
		event.add("ponder.ui.hold_to_ponder", "按住 [%1$s] 开始Wagggggh")
		event.add("ponder.ui.pondering", "Wagggggh...")
		event.add("ponder.ui.pondering_tag", "Wagggggh...")
		event.add("ponder.ui.identify_mode", "显示方块名称已启用\n按 [%1$s] 继续Wagggggh")
		event.add("ponder.ui.welcome", "欢迎来到Wagggggh界面")
		event.add("ponder.ui.index_title", "Wagggggh索引")
		event.add("key.ponder.ponder", "Wagggggh")
	}

	/**
	 * 
	 * @param {Special.EntityType} entity 
	 * @param {string} name 
	 */
	function renameEntity(entity, name) {
		event.renameEntity(entity, name)
	}
})