import json

def update_lang(file, data_dict):
    with open(file, 'r') as f:
        data = json.load(f)
    data['contact'] = data_dict
    with open(file, 'w') as f:
        json.dump(data, f, indent=2)

update_lang('messages/en.json', {
  "errors": {
    "nameMin": "Name must be at least 2 characters",
    "invalidEmail": "Invalid email address",
    "invalidPhone": "Invalid phone number",
    "countryRequired": "Country is required",
    "projectTypeRequired": "Please select a project type",
    "messageMin": "Message must be at least 10 characters"
  },
  "form": {
    "name": "Full Name *",
    "company": "Company",
    "email": "Email *",
    "phone": "Phone *",
    "country": "Country *",
    "projectType": "Project Type *",
    "message": "Message *",
    "submit": "Send Message",
    "submitting": "Sending...",
    "successTitle": "Message Sent",
    "successMessage": "Thank you for your message. Our team will contact you shortly.",
    "selectPlaceholder": "Select...",
    "options": {
      "consulting": "Consulting",
      "market-study": "Market Study",
      "partner-search": "Partner Search",
      "commercial-rep": "Commercial Representation",
      "algeria-dev": "Development in Algeria",
      "other": "Other"
    }
  }
})

update_lang('messages/ar.json', {
  "errors": {
    "nameMin": "يجب أن يحتوي الاسم على حرفين على الأقل",
    "invalidEmail": "عنوان بريد إلكتروني غير صالح",
    "invalidPhone": "رقم هاتف غير صالح",
    "countryRequired": "البلد مطلوب",
    "projectTypeRequired": "يرجى تحديد نوع المشروع",
    "messageMin": "يجب أن تحتوي الرسالة على 10 أحرف على الأقل"
  },
  "form": {
    "name": "الاسم الكامل *",
    "company": "الشركة",
    "email": "البريد الإلكتروني *",
    "phone": "الهاتف *",
    "country": "البلد *",
    "projectType": "نوع المشروع *",
    "message": "الرسالة *",
    "submit": "إرسال الرسالة",
    "submitting": "جاري الإرسال...",
    "successTitle": "تم إرسال الرسالة",
    "successMessage": "شكرا لرسالتك. سيتصل بك فريقنا قريبا.",
    "selectPlaceholder": "اختر...",
    "options": {
      "consulting": "استشارات",
      "market-study": "دراسة السوق",
      "partner-search": "البحث عن شريك",
      "commercial-rep": "التمثيل التجاري",
      "algeria-dev": "التطوير في الجزائر",
      "other": "أخرى"
    }
  }
})
