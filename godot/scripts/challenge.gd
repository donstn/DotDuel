class_name Challenge
extends RefCounted
## Challenge links for the daily puzzle: everyone gets the same board that day,
## so a score can be beaten fairly. https://www.dotduel.com/?c=<code> carries
## the puzzle's date, the score and the sharer's chosen name (no account ids).


static func encode(date: String, score: int, name: String) -> String:
	var b64 := Marshalls.utf8_to_base64("~".join(["2", date.replace("-", ""), str(score), _clean(name)]))
	return b64.replace("+", "-").replace("/", "_").replace("=", "")


## {date: "YYYY-MM-DD", score, name} or {} if the code isn't a valid challenge.
static func decode(code: String) -> Dictionary:
	if code == "" or code.length() > 120 or not RegEx.create_from_string("^[A-Za-z0-9_-]+$").search(code):
		return {}
	var b64 := code.replace("-", "+").replace("_", "/")
	while b64.length() % 4 != 0:
		b64 += "="
	var p := Marshalls.base64_to_utf8(b64).split("~")
	if p.size() != 4 or p[0] != "2" or p[1].length() != 8 or not p[1].is_valid_int() or not p[2].is_valid_int():
		return {}
	var date := "%s-%s-%s" % [p[1].substr(0, 4), p[1].substr(4, 2), p[1].substr(6, 2)]
	var score := int(p[2])
	if score < 0 or score > 400 or int(p[1].substr(4, 2)) > 12 or int(p[1].substr(6, 2)) > 31:
		return {}
	return {"date": date, "score": score, "name": _clean(p[3])}


static func url(date: String, score: int, name: String, ref: String) -> String:
	var u := "https://www.dotduel.com/?c=" + encode(date, score, name)
	return u + ("&ref=" + ref.uri_encode() if ref != "" else "")


## The challenge this page was opened with (web). web/shell.html saves ?c=
## before the engine starts (sign-in clears the address); used once.
static func from_page() -> Dictionary:
	if not OS.has_feature("web"):
		return {}
	var raw = JavaScriptBridge.eval("(function(){try{var c=sessionStorage.getItem('dotduel:challenge')||'';sessionStorage.removeItem('dotduel:challenge');return c}catch(e){return ''}})()", true)
	return decode(str(raw) if raw != null else "")


## Keep an accepted challenge through the web sign-in (it leaves the page and
## comes back): the card shows again, signed in.
static func remember(ch: Dictionary) -> void:
	if OS.has_feature("web"):
		JavaScriptBridge.eval("try{sessionStorage.setItem('dotduel:challenge',%s)}catch(e){}" % JSON.stringify(encode(ch.date, ch.score, ch.name)), true)


static func _clean(name: String) -> String:
	var out := ""
	for ch in name.strip_edges():
		if ch != "~" and ch.unicode_at(0) >= 32:
			out += ch
	return out.left(24)
