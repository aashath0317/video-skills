# Entry point for blender.mjs: loads the kit under its own name, so model scripts can say "from bl_kit import *"
import os, sys
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bl_kit
bl_kit._main()
