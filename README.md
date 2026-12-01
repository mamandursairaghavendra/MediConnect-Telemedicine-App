# MediConnect — Faculty Review Demo

## Run it in your existing TELE MEDICINE APP folder
1. Back up your current folder.
2. Extract this ZIP.
3. Copy the contents inside `MediConnect_Faculty_Demo` into your `TELE MEDICINE APP` folder. Do not copy the outer ZIP folder itself as an extra nested level.
4. Confirm `package.json` is directly inside `TELE MEDICINE APP` and `app/page.tsx` exists.
5. Open `TELE MEDICINE APP` in VS Code.
6. Run:
   ```powershell
   npm.cmd install
   npm.cmd run dev
   ```
7. Open http://localhost:3000

If the server is already running, stop it with Ctrl+C before starting it again.

## Demo flow to show faculty
1. Login as Patient, enter a patient display name, choose English/Tamil/Hindi.
2. Find Doctors, search by name or specialty.
3. Book an appointment with one doctor and choose date/time.
4. Exit demo.
5. Choose Doctor role and select the SAME doctor account from the dropdown.
6. Open Appointments; the booked appointment should appear in that doctor's assigned list.
7. Demonstrate appointment cancellation from the patient account.
8. Upload a sample report file in Medical Reports (this demo stores file metadata only, not the actual file).
9. Switch to Doctor and create a sample prescription; download its PDF.
10. Open Video Visit and test local camera/microphone preview if browser permissions are available.
11. Change language to Tamil and Hindi to show translated navigation and main labels.

## Included working demo modules
- Patient/doctor role selection and role-specific navigation
- Doctor identity selection to match appointments reliably
- Doctor search and sample doctor profiles
- Patient appointment booking, listing and cancellation
- Doctor's assigned appointment list for selected doctor identity
- Medical report file selection, metadata list and remove
- Sample prescription creation and PDF export
- Local camera/microphone preview
- English, Tamil and Hindi main UI labels
- Dashboard counts

## Important limitations
This is a classroom prototype, not a production medical system.
- Demo role selection is not real authentication.
- Browser localStorage is used for demo data on the same browser/profile only.
- Medical report upload stores metadata only; the selected file is not uploaded to a server.
- Video Visit is a local camera/microphone preview, not a remote call.
- Prescriptions are sample PDFs and are not medically valid.
- Do not enter real patient information.
