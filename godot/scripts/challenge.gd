class_name Challenge
extends RefCounted
## Challenge links: a vs-bot result shared as https://www.dotduel.com/?c=<code>.
## The code carries only the board, the bot level, the score and the sharer's
## chosen name (no account ids). Opening it offers the same game to the friend.

const SHAPES := ["triangle", "square", "rectangle"]


static func encode(shape: String, level: int, mine: int, bot: int, name: String) -> String:
	var parts := ["1", str(SHAPES.find(shape)), str(level), str(mine), str(bot), _clean(name)]
	var b64 := Marshalls.utf8_to_base64("~".join(parts))
	return b64.replace("+", "-").replace("/", "_").replace("=", "")


## {shape, level, mine, bot, name} or {} if the code isn't a valid challenge.
static func decode(code: String) -> Dictionary:
	if code == "" or code.length() > 120 or not RegEx.create_from_string("^[A-Za-z0-9_-]+$").search(code):
		return {}
	var b64 := code.replace("-", "+").replace("_", "/")
	while b64.length() % 4 != 0:
		b64 += "="
	var p := Marshalls.base64_to_utf8(b64).split("~")
	if p.size() != 6 or p[0] != "1" or not (p[1].is_valid_int() and p[2].is_valid_int() and p[3].is_valid_int() and p[4].is_valid_int()):
		return {}
	var si := int(p[1])
	var lv := int(p[2])
	var mine := int(p[3])
	var bot := int(p[4])
	if si < 0 or si >= SHAPES.size() or lv < 1 or lv > 5 or mine < 0 or bot < 0 or mine > 400 or bot > 400:
		return {}
	return {"shape": SHAPES[si], "level": lv, "mine": mine, "bot": bot, "name": _clean(p[5])}


static func url(shape: String, level: int, mine: int, bot: int, name: String, ref: String) -> String:
	var u := "https://www.dotduel.com/?c=" + encode(shape, level, mine, bot, name)
	return u + ("&ref=" + ref.uri_encode() if ref != "" else "")


## The challenge in this page's address (web), removed from the address bar so
## a reload doesn't offer it again.
static func from_page() -> Dictionary:
	if not OS.has_feature("web"):
		return {}
	var raw = JavaScriptBridge.eval("(function(){try{var u=new URL(location.href);var c=u.searchParams.get('c')||'';if(c){u.searchParams.delete('c');history.replaceState(null,'',u.pathname+u.search+u.hash)}return c}catch(e){return ''}})()", true)
	return decode(str(raw) if raw != null else "")


## Did the friend beat it? Their margin over the bot must be bigger.
static func beaten(ch: Dictionary, mine: int, bot: int) -> bool:
	return mine - bot > int(ch.mine) - int(ch.bot)


static func _clean(name: String) -> String:
	var out := ""
	for ch in name.strip_edges():
		if ch != "~" and ch.unicode_at(0) >= 32:
			out += ch
	return out.left(24)
