## Streak popup with the Android reminder line must fit the screen (it once
## grew to full height with the title off-screen).
## Run: Godot --headless --path godot res://tests/streak_test.tscn
extends Node


func _ready() -> void:
	var fails := 0
	for sz in [Vector2i(720, 1560), Vector2i(720, 1280), Vector2i(1280, 720)]:
		for lang in ["lt", "en", "es"]:
			get_window().size = sz
			var main = load("res://scenes/main.tscn").instantiate()
			add_child(main)
			for i in 60:
				await get_tree().process_frame
			main.close_overlay()
			Native.plugin = Node.new()
			Store.settings.remindersOn = true
			Lang.set_code(lang)
			main._show_streak(17)
			for i in 30:
				await get_tree().process_frame
			var panel: Control = null
			for c in main.overlay.get_child(1).get_children():
				if c is PanelContainer and panel == null:
					panel = c
			var ok: bool = panel.position.y >= 0 and panel.position.y + panel.size.y <= main.size.y
			print("%s %s %s panel %s %s %s" % [sz, lang, "OK" if ok else "FAIL", panel.position, panel.size, ""])
			if not ok:
				fails += 1
			Native.plugin.free()
			Native.plugin = null
			main.queue_free()
			await get_tree().process_frame
	print("STREAK: %d fails" % fails)
	get_tree().quit(1 if fails else 0)
