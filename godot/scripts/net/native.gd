extends Node
## The Android app's native helper (android-plugin/, DotDuelNative): Google
## account picker, streak reminder, system font scale. Everything here is a
## no-op off Android, so callers only need `if Native.android():`.

## [ok: bool, id_token or error ("cancelled" when the player closed the picker)]
signal google_result(r: Array)

var plugin: Object


func _ready() -> void:
	if Engine.has_singleton("DotDuelNative"):
		plugin = Engine.get_singleton("DotDuelNative")
		plugin.google_signed_in.connect(func(token: String): google_result.emit([true, token]))
		plugin.google_failed.connect(func(msg: String): google_result.emit([false, msg]))


func android() -> bool:
	return plugin != null


## Android's text-size setting (1.0 normal, up to 2.0); 1.0 elsewhere.
func font_scale() -> float:
	return float(plugin.fontScale()) if plugin else 1.0


# ---------------------------------------------------------------- streak reminder
# Same rules as the React app (src/reminders.ts): from a 3-day streak on, keep
# exactly one reminder pending, at the chosen local time on the next UTC day the
# player still has to play. At reminder time the worker asks reminder_status(key)
# (a random per-player key, not the account id) and stays silent if the player
# already played that day anywhere.

const REMINDER_MIN_STREAK := 3
const NOTIF_PERMISSION := "android.permission.POST_NOTIFICATIONS"
var _reminder_key := {"sid": "", "key": ""}


## `ask`: may show Android's notification permission prompt (only when the
## player switches reminders on or reaches the streak, never at random).
func sync_reminder(ask := false) -> void:
	if not plugin:
		return
	plugin.cancelReminder()
	var n := Online.streak_alive() if Supa.signed_in() else 0
	if not bool(Store.settings.get("remindersOn", true)) or n < REMINDER_MIN_STREAK:
		return
	if not NOTIF_PERMISSION in OS.get_granted_permissions():
		if not ask:
			return
		OS.request_permission(NOTIF_PERMISSION)
		var r: Array = await _permission_result()
		if not r[1]:
			return
	var now := Time.get_unix_time_from_system()
	var last = Online.profile.get("streak_last_played_utc")
	var day := Online.utc_day(1) if last != null and str(last) == Online.utc_day() else Online.utc_day()
	var at := remind_at(day, str(Store.settings.get("reminderTime", "14:55")), now)
	if at < 0:
		return
	var key := await _key()
	var deadline := Time.get_unix_time_from_datetime_string(day) + 86400
	plugin.scheduleReminder(int(at * 1000.0), int(deadline) * 1000, day,
		Lang.a("streak.notifTitle", [n]), Lang.a("streak.notifBody"), key, Supa.URL, Supa.KEY)


## Unix time of `time` (HH:MM, local) on the UTC day `day`, or on the local date
## before/after when the timezone pushes it outside that UTC day; -1 if none is
## still ahead.
static func remind_at(day: String, time: String, now: float) -> float:
	var hm := time.split(":")
	if hm.size() != 2:
		return -1.0
	var start := float(Time.get_unix_time_from_datetime_string(day))
	var bias := float(Time.get_time_zone_from_system().get("bias", 0)) * 60.0
	for shift in [0, -1, 1]:
		# Local wall clock on (day + shift), converted to UTC.
		var t: float = start + shift * 86400 + int(hm[0]) * 3600 + int(hm[1]) * 60 - bias
		if t >= start and t < start + 86400 and t > now + 60:
			return t
	return -1.0


func _key() -> String:
	var sid := Supa.uid()
	if sid == "":
		return ""
	if _reminder_key.sid == sid:
		return _reminder_key.key
	var res := await Supa.call_rpc("my_reminder_key")
	if not res.ok or not res.data is String:
		return ""
	_reminder_key = {"sid": sid, "key": res.data}
	return res.data


func _permission_result() -> Array:
	var r: Array = await get_tree().on_request_permissions_result
	while r[0] != NOTIF_PERMISSION:
		r = await get_tree().on_request_permissions_result
	return r
