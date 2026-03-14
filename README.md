# Upload & View Images using Oracle Cloud Object Storage

This is a simple Node.js + Express application to upload images to Oracle Cloud Infrastructure (OCI) Object Storage and view them from the front-end.

---

## 🌟 Features

- Upload images (JPEG, PNG, WEBP)
- Save them in OCI Object Storage bucket
- Auto-generate image filenames as `ID-Name.ext`
- List and view uploaded images in a responsive card layout
- Uses OCI SDK, Express, Multer, and Vanilla JS

---

## 📁 Project Structure

```
SnapS3/
├── oci-conf/
│   ├── config               # OCI SDK configuration file
│   └── oci_api_key.pem      # Private API key
├── public/                  # Frontend
├── uploads/                 # Temporary local uploads
├── server.js                # Backend server code
├── package.json
└── README.md
```

---

## 🔧 Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Prepare OCI config

In `oci-conf/config`:

```ini
[DEFAULT]
user=ocid1.user.oc1..your_user_ocid
fingerprint=your_public_key_fingerprint
tenancy=ocid1.tenancy.oc1..your_tenancy_ocid
region=your-region-id
key_file=./oci_api_key.pem
```

> ⚠️ Make sure `oci_api_key.pem` exists and is a valid private key for your API key pair.

### 5. Run the app

```bash
npm start
# or during development
npm run dev
```

Server will run at:  
📍 `http://localhost:3000`

---

## 🖼️ Front-End Preview

- **Upload Tab**: Enter ID, Name and select an image to upload
- **View Tab**: Fetches and displays uploaded images from the bucket

---

## 📦 Tech Stack

- **Backend**: Node.js, Express, Multer
- **Frontend**: HTML, Bootstrap 5
- **Cloud**: Oracle Cloud Infrastructure (OCI)

---

## 🛡️ Security Notes

- Ensure your `oci_api_key.pem` is **not committed** to Git