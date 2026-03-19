import re

with open('C:\\Users\\Admin\\Downloads\\hospital\\index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Remove the play overlay
content = re.sub(r'<div class="play-overlay">.*?</div>', '', content, flags=re.DOTALL)

# Map names to IDs
mapping = {
    'Telemedicine Software': 'telemedicine',
    'Appointment Booking with IVR': 'ivr',
    'Appointment Scheduling Software': 'scheduling',
    'Medical Billing Software': 'billing',
    'Electronic Medical Records': 'emr',
    'LIMS Software': 'lims',
    'Patient Appointment Reminders': 'reminders',
    'Hospital Stock And Inventory': 'inventory',
    'Pharmacy Management System': 'pharmacy',
    'Patient Management System': 'pms',
    'Vaccination Management': 'vaccination',
    'Doctor Appointment App': 'doctor_app'
}

for name, pid in mapping.items():
    content = content.replace(f"openVideoModal('{name}')", f"openProductPage('{pid}')")

# Also remove the whole video modal from index.html
content = re.sub(r'<!-- Video Modal -->.*?</div>\s*</div>', '', content, flags=re.DOTALL)

with open('C:\\Users\\Admin\\Downloads\\hospital\\index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("HTML cleanup complete.")
