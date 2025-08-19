# Website Screenshot Capture (Client-Side)

This project demonstrates how to capture website screenshots **directly from the client-side (React)** without setting up a backend server.  
We are currently using the **[ApiFlash](https://apiflash.com/)** service (free version) for development.  

Once the approach is finalized, we will switch to a more reliable paid service like **[ScreenshotAPI.net](https://screenshotapi.net/)** or similar providers to meet production requirements.

---

## 🚀 Features
- Accepts **one or multiple URLs** (comma-separated).
- Captures **full-page screenshots** (not limited to viewport).
- Converts screenshots to **Base64 encoding** for easy embedding or storage.
- Provides a **preview** and option to copy Base64.

---

## 🔑 API Usage

### Current Development
- **API Used**: [ApiFlash](https://apiflash.com/)  
- **Type**: Free Token  
- **Limitations**:  
  - Rate-limited requests  
  - Occasional watermarks or slower processing  
  - Not reliable for production workloads  

### Planned Production
- **API to be Used**: [ScreenshotAPI.net](https://screenshotapi.net/) (or equivalent)  
- **Type**: Paid Token  
- **Advantages**:  
  - Higher request limits  
  - Faster and more stable screenshot generation  
  - Full-page rendering support  
  - Priority uptime and SLA  

---

## ⚙️ Setup Instructions

### 1. Clone the repo
```bash
git clone <your_repo_url>
cd <your_repo_folder>
```

## Install dependencies
```bash
npm install
```

## Setup Environment Variables
Create a .env file in the project root:
```bash
REACT_APP_SCREENSHOT_API_KEY=your_api_key_here
```

## Run the app
```bash
npm start
```