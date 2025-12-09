# SmartContractor
This project is a front-end web application designed for a complete service request and job assignment workflow, connected to n8n workflows and Supabase APIs.
Service Request & Assignment Portal
(Front-End + n8n Workflow + Supabase Integration)

This project is a front-end web application that allows customers to submit service requests, mechanics to accept jobs, and admins to manage operations. The system connects directly to n8n webhooks and Supabase APIs for a complete job lifecycle workflow.

📌 Features
👤 Customer Portal

Submit service request form

Upload images

Track request status

View assigned mechanic

Leave rating & feedback after completion

🔧 Mechanic Portal

Login

View job request

Accept / Decline

Submit completion form

Upload final images

🛠 Admin Portal

Dashboard analytics

Total requests

Completed jobs

All users & mechanics list

Status & category filters

Search & sorting

🏗 Technology Stack
Purpose	Technology
UI	React.js
Styling	Tailwind CSS
API calls	Axios
Authentication	Supabase Auth (optional)
Webhook processing	n8n
File Upload	HTML <input type="file">
Charts	any chart library
🚦 Workflow
flowchart LR
User-->Submit_Request
Submit_Request-->n8n_Webhook
n8n_Webhook-->Assign_Mechanic
Assign_Mechanic-->Mechanic_Portal
Mechanic_Portal-->Completion_Form
Completion_Form-->User_Review

📍 Form Structure (Important)

Each form includes:

Form state

Validation

Axios POST request

Loading spinner

Success message

Error message

Example:

axios.post("https://your-n8n-url", formData)

🔗 Integration
n8n Webhooks:

New request

Assign job

Accept job

Complete job

Submit review

Supabase:

Optional login

Admin roles

User management

🧰 Installation
Step 1 – Clone repo
git clone https://github.com/your/repo.git

Step 2 – Install dependencies
npm install

Step 3 – Run project
npm run dev

📂 Folder Structure
src/
 ├─ components/
 ├─ pages/
 ├─ utils/
 ├─ hooks/
 ├─ App.jsx
 └─ main.jsx

🧪 Testing Steps

Submit a service request

Check n8n execution

Mechanic accepts request

Mechanic completes job

User leaves rating

Verify database entries

Test all status changes

🎨 UI Guidelines
Colors

Blue (#2563eb)

Gray (#f1f5f9)

White (#ffffff)

Black (#111827)

Buttons

Blue background

White bold text

Rounded corners

📊 Admin Dashboard Widgets

Total requests

Pending requests

Completed jobs

Total users

Total mechanics

Average rating

Category Analysis

Mechanic performance chart

🎯 Purpose of this Project

This project helps students learn:

Real-life service applications

Front-end development

API integration

Workflow automation

Dashboards

Authentication

Status tracking

Service lifecycle flow

No advanced knowledge required!

📎 Future Improvements

Realtime status updates

Role based access

Payment integration

Push notifications

AI reply support

Service pricing module

🤝 Contribution

Fork repo

Make changes

Submit pull request
