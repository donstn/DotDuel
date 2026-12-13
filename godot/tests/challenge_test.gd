## Daily-puzzle challenge links: code round-trip, bad codes rejected, the
## cards (today / older day) fit.
## Run: Godot --path godot res://tests/challenge_test.tscn -- --shots=<dir>
extends Node


func _ready() -> void:
	var fails := 0
	var d := Challenge.decode(Challenge.encode("2026-12-13", 87, "Donce ~ Ž"))
	if d != {"date": "2026-12-13", "score": 87, "name": "Donce  Ž"}:
		print("FAIL round-trip ", d)
		fails += 1
	for bad in ["", "abc", "!!!", Marshalls.utf8_to_base64("2~20261340~5~x"), Marshalls.utf8_to_base64("1~0~2~60~40~x"), "x".repeat(200)]:
		if not Challenge.decode(bad).is_empty():
			print("FAIL accepted bad code ", bad)
			fails += 1
	var dir := ""
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--shots="):
			dir = a.get_slice("=", 1)
	var today := {"date": Daily.today_key(), "score": 87, "name": "Donce"}
	var old := {"date": "2026-01-02", "score": 87, "name": "Donce"}
	for c in [["en", today], ["lt", today], ["hu", today], ["lt", old]]:
		var main = load("res://scenes/main.tscn").instantiate()
		add_child(main)
		for i in 40:
			await get_tree().process_frame
		Lang.set_code(c[0])
		main.close_overlay()
		main.show_challenge(c[1])
		for i in 30:
			await get_tree().process_frame
		if dir != "":
			await RenderingServer.frame_post_draw
			get_viewport().get_texture().get_image().save_png("%s/challenge-%s-%s.png" % [dir, c[0], "today" if c[1] == today else "old"])
		main.queue_free()
		await get_tree().process_frame
	print("CHALLENGE: %d fails" % fails)
	get_tree().quit(1 if fails else 0)
