extends SceneTree
## Engine parity: replays the games recorded by scripts/engine-fixtures.ts
## (TypeScript engine = what the server runs) through GState and compares
## every step. Run: Godot --headless --path godot -s res://tests/engine_parity.gd


func _init() -> void:
	var f := FileAccess.open("res://tests/engine_fixtures.json", FileAccess.READ)
	var data: Dictionary = JSON.parse_string(f.get_as_text())
	var fails := 0
	for shape in data.boards:
		var b := BoardDef.get_board(shape)
		var want: Dictionary = data.boards[shape].lines
		if b.pos.size() != int(data.boards[shape].dots) or b.lines.size() != want.size():
			print("BOARD %s: %d dots / %d lines, server has %d / %d" % [shape, b.pos.size(), b.lines.size(), int(data.boards[shape].dots), want.size()])
			fails += 1
		for id in want:
			var i: int = b.line_index.get(id, -1)
			var dots: Array = want[id].map(func(x): return int(x))
			if i < 0 or Array(b.lines[i]) != dots:
				print("BOARD %s: line %s differs" % [shape, id])
				fails += 1
	var steps_checked := 0
	for gi in data.games.size():
		var game: Dictionary = data.games[gi]
		var b := BoardDef.get_board(game.shape)
		var s := GState.create(b)
		for si in game.steps.size():
			var st: Dictionary = game.steps[si]
			var a: int = int(st.a) if (st.a is float or st.a is int) else GState.claim_action(b.line_index[st.a])
			s = s.apply(b, a)
			steps_checked += 1
			var pend := []
			for li in s.pending:
				pend.append(b.line_id[li])
			pend.sort()
			var got := {"scores": [s.scores[1], s.scores[2]], "pending": pend, "current": s.current, "finished": s.finished, "winner": s.winner if s.finished else 0}
			var exp := {"scores": st.scores.map(func(x): return int(x)), "pending": st.pending, "current": int(st.current), "finished": st.finished, "winner": int(st.winner)}
			if str(got) != str(exp):
				print("GAME %d (%s) step %d action %s\n  server: %s\n  godot:  %s" % [gi, game.shape, si, str(st.a), str(exp), str(got)])
				fails += 1
				break
	print("PARITY: %s (%d games, %d steps)" % ["OK" if fails == 0 else "FAIL %d" % fails, data.games.size(), steps_checked])
	quit(1 if fails else 0)
