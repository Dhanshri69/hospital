import os
import shutil
import base64

encoded_path = "QzpcVXNlcnNcQWRtaW5cLmdlbWluaVxhbnRpZ3Jhdml0eVxicmFpblw3NWNmMGI1ZS1jMDQ2LTQ3OWItYjZkYy03OWU2N2JjNzljMzU="
src_dir = base64.b64decode(encoded_path).decode("utf-8")
dest_dir = "assets"

os.makedirs(dest_dir, exist_ok=True)

images = [
    ("hero_dashboard_ui_1773818446908.png", "hero_dashboard.png"),
    ("emr_patient_ui_1773818490924.png", "emr_dashboard.png"),
    ("finance_dashboard_ui_1773818514790.png", "finance_dashboard.png")
]

for src_name, dest_name in images:
    src_path = os.path.join(src_dir, src_name)
    dest_path = os.path.join(dest_dir, dest_name)
    if os.path.exists(src_path):
        print(f"Copying {src_name} to {dest_path}")
        shutil.copy(src_path, dest_path)
    else:
        print(f"File not found: {src_path}")
