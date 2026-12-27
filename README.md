# Batch D-98

A static website for **Batch D-98, CSE Department, Dhaka International University**, bringing together course details, teacher information, group links, Google Classroom links, and a shared Google Drive link in one place.

## Courses & Links

| # | Course Name | Teacher | Designation | Email | Group Link | Google Classroom Link |
| - | ----------- | ------- | ----------- | ----- | ---------- | --------------------- |
| 1 | Computer Networking | Md. Maruf Bangabashi | Lecturer | `maruf.cse@diu.ac` | Not added yet (`Add group link`) | Not added yet (`Add Classroom Link`) |
| 2 | Markup and Scripting Languages | Dr. Engr. Mohammad Kamal Hossain Foraji | Assistant Professor | `kamal.cse@diu.ac` | Not added yet (`Add group link`) | Not added yet (`Add Classroom Link`) |
| 3 | Software Development Management | Md. Shariful Islam | Lecturer | `shariful.cse@diu.ac` | Not added yet (`Add group link`) | Not added yet (`Add Classroom Link`) |
| 4 | Computer and Cyber security | Prof. Mst. Jahanara Akhtar | Professor | `Jahanara.cse@diu.ac` | Not added yet (`Add group link`) | Not added yet (`Add Classroom Link`) |
| 5 | System Configuration and Performance Evaluation Lab | Md. Mashrur Alam | Lecturer | `mashruralam.cse@diu.ac` | Not added yet (`Add group link`) | Not added yet (`Add Classroom Link`) |
| 6 | Technical Writing and Presentation Lab | Mir Aminul Haque | Lecturer | `aminul.cse@diu.ac` | [Join Group](https://m.me/j/6l6IForMVZXMR6hP/) | Not added yet (`Add Classroom Link`) |
| 7 | Numerical Analysis | Md. Marufur Rahman | Lecturer | `marufrahman.cse@diu.ac` | Not added yet (`Add group link`) | Not added yet (`Add Classroom Link`) |

## Shared Drive

- **Google Drive:** Not added yet (`Add Drive Link`)

## Project Structure

```text
Batch-D-98/
├── index.html          # Main page with course cards, Drive button, and footer
├── style.css           # Dark theme styling and responsive layout
├── script.js           # Marquee animation and placeholder link alerts
└── .github/workflows/  # GitHub Pages deployment workflows
```

## Updating Links

All links are stored in `index.html`:

- **Group links:** Replace `href="Add group link"` on the matching course's `.btn-group` anchor.
- **Classroom links:** Replace `href="Add Classroom Link"` on the matching course's `.btn-google` anchor.
- **Drive link:** Replace `href="Add Drive Link"` on the `.btn-drive` anchor inside `.drive-section`.

Placeholder links automatically trigger an alert via `script.js` until replaced with real URLs.

## Running Locally

Open `index.html` directly in any web browser—no build step or dependencies are required.

## Contacts (CR)

- **Md.Samiul Hasan Siyam** (CR) — `+8801950797397`
- **Maria Hasan Chowdhury** (CR) — `+8801533685790`
