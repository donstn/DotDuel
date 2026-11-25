@tool
extends EditorExportPlugin
## Adds the DotDuelNative .aar (built from android-plugin/) and its Maven
## dependencies to Android exports. Keep the list in step with
## android-plugin/build.gradle.

const AAR := "dotduel_native/bin/dotduel-native-release.aar"
const DEPS := [
	"androidx.credentials:credentials:1.5.0",
	"androidx.credentials:credentials-play-services-auth:1.5.0",
	"com.google.android.libraries.identity.googleid:googleid:1.1.1",
	"androidx.work:work-runtime:2.10.5",
	"androidx.core:core:1.13.1",
]


func _get_name() -> String:
	return "DotDuelNative"


func _supports_platform(platform: EditorExportPlatform) -> bool:
	return platform is EditorExportPlatformAndroid


func _get_android_libraries(_platform: EditorExportPlatform, _debug: bool) -> PackedStringArray:
	return PackedStringArray([AAR])


func _get_android_dependencies(_platform: EditorExportPlatform, _debug: bool) -> PackedStringArray:
	return PackedStringArray(DEPS)
