# Editable CV Sources (EN / FR)

Edit `cv_data.json` to update text, projects, skills, or contact details in English (`en`) and French (`fr`), then regenerate `../cv_en.pdf` and `../cv_fr.pdf` with ReportLab:

```powershell
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt
.\.venv\Scripts\python generate_cvs.py
```

The script writes `cv_en.pdf` and `cv_fr.pdf` directly to the portfolio root and verifies that each document fits on 1 A4 page.
