## Challenge links: code round-trip, bad codes rejected, the card fits and the
## accepted game starts on the friend's board and bot.
## Run: Godot --path godot res://tests/challenge_test.tscn -- --shots=<dir>
extends Node


func _ready() -> void:
	var fails := 0
	var code := Challenge.encode("square", 4, 120, 76, "Donce ~ Ž")
	var d := Challenge.decode(code)
	if d != {"shape": "square", "level": 4, "mine": 120, "bot": 76, "name": "Donce  Ž"}:
		print("FAIL round-trip ", d)
		fails += 1
	for bad in ["", "abc", "!!!", Challenge.encode("rhombus", 4, 1, 1, "x"), Marshalls.utf8_to_base64("1~0~9~1~1~x"), "x".repeat(200)]:
		if not Challenge.decode(bad).is_empty():
			print("FAIL accepted bad code ", bad)
			fails += 1
	if not Challenge.beaten(d, 100, 50) or Challenge.beaten(d, 100, 60) or Challenge.beaten(d, 120, 76):
		print("FAIL beaten()")
		fails += 1
	var dir := ""
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--shots="):
			dir = a.get_slice("=", 1)
	for lang in ["en", "lt", "hu"]:
		var main = load("res://scenes/main.tscn").instantiate()
		add_child(main)
		for i in 40:
			await get_tree().process_frame
		Lang.set_code(lang)
		main.show_challenge(d)
		for i in 30:
			await get_tree().process_frame
		if dir != "":
			await RenderingServer.frame_post_draw
			get_viewport().get_texture().get_image().save_png("%s/challenge-%s.png" % [dir, lang])
		main.close_overlay()
		main.start_game(false, {}, d)
		for i in 60:
			await get_tree().process_frame
		var g = main.screen
		if not (g is GameView and g.shape == "square" and g.level == 4 and g.challenge.mine == 120):
			print("FAIL game setup ", lang)
			fails += 1
		elif dir != "" and lang == "en":
			await RenderingServer.frame_post_draw
			get_viewport().get_texture().get_image().save_png("%s/challenge-game.png" % dir)
		main.queue_free()
		await get_tree().process_frame
	print("CHALLENGE: %d fails" % fails)
	get_tree().quit(1 if fails else 0)
