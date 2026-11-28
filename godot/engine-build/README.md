# Slim Android engine (Godot 4.7.1, 2D only)

The Android release uses a custom export template built from the Godot 4.7.1-stable
source with `custom.py` (no 3D, Vulkan, XR, navigation, unused modules). The engine
library is about half the size of the stock one (arm64: 37 MB vs 71 MB).

Build (Godot source dir, `custom.py` copied in, ANDROID_HOME set, NDK 29, Swappy installed
via `misc/scripts/install_swappy_android.py`):

    python -m SCons platform=android arch=arm64 target=template_release swappy=yes lto=thin
    python -m SCons platform=android arch=arm32 target=template_release swappy=yes lto=thin
    python -m SCons platform=android arch=x86_64 target=template_release swappy=yes lto=thin

`target=template_release` must be on the command line (the platform default wins over
custom.py). Output: `platform/android/java/lib/libs/release/<abi>/`. Strip `libc++_shared.so`
with the NDK `llvm-strip --strip-unneeded`, put both libs in `<libs>/<abi>/`, then swap them
into the project's build template:

    python patch_aar.py godot/android/build/libs/release/godot-lib.template_release.aar <libs> arm64-v8a armeabi-v7a x86_64

The original AAR is kept as `.aar.orig`. Reinstalling the Android build template undoes the patch.
