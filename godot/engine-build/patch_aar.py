"""Swap the slim engine libraries into the Godot Android build template's AAR.

usage: python patch_aar.py <aar> <libs_dir> <arch> [<arch> ...]
libs_dir holds <arch>/libgodot_android.so and <arch>/libc++_shared.so.
Architectures not listed are removed from the AAR. A .orig backup is kept.
"""
import os, shutil, sys, zipfile

aar, libs, archs = sys.argv[1], sys.argv[2], sys.argv[3:]
orig = aar + ".orig"
if not os.path.exists(orig):
    shutil.copy2(aar, orig)
tmp = aar + ".tmp"
with zipfile.ZipFile(orig) as src, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as dst:
    for item in src.infolist():
        if item.filename.startswith("jni/"):
            continue
        dst.writestr(item, src.read(item.filename))
    for arch in archs:
        for lib in ("libgodot_android.so", "libc++_shared.so"):
            path = os.path.join(libs, arch, lib)
            dst.write(path, f"jni/{arch}/{lib}")
            print(f"jni/{arch}/{lib}: {os.path.getsize(path) // 1024} KB")
os.replace(tmp, aar)
print("patched", aar)
