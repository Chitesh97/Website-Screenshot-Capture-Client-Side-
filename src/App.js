import './App.css';
import React, { useState } from "react";

function App() {
  const [urls, setUrls] = useState("https://www.google.com, https://www.github.com");
  const [screenshots, setScreenshots] = useState(null);

  /* No server approach. Directly hitting API call */
  /* Non blob approach
  const takeScreenshots = async () => {
    const apiKey = "030f8df8f7424b488d85cede7d906fe0";
    const urlList = urls.split(",").map(u => u.trim());

    const results = urlList.map((url) => {
      const screenshotUrl = `https://api.apiflash.com/v1/urltoimage?access_key=${apiKey}&url=${encodeURIComponent(url)}&full_page=true&format=png`;

      return { url, screenshot: screenshotUrl };
    });

    console.log(results);
    setScreenshots(results);
  };*/

  /* Blob approach */
  const takeScreenshots = async () => {
    const apiKey = process.env.REACT_APP_SCREENSHOT_API_KEY;
    const urlList = urls.split(",").map(u => u.trim());
    const results = [];

    for (const url of urlList) {
      const apiUrl = `https://api.apiflash.com/v1/urltoimage?access_key=${apiKey}&url=${encodeURIComponent(
        url
      )}&full_page=true&format=png`;

      try {
        const response = await fetch(apiUrl);
        console.log(response);
        if (!response.ok) {
          throw new Error(`HTTP error!`);
        }

        const contentType = response.headers.get("content-type");
        if (!contentType.includes("image")) {
          const errorText = await response.text();
          throw new Error("Not an image response: " + errorText);
        }

        const blob = await response.blob();

        const base64 = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });

        results.push({ url, apiUrl: apiUrl, screenshot: base64 });
      } catch (err) {
        console.error("Error fetching screenshots:", err);
      }
    }

    setScreenshots(results);
    console.log(results);
  }

  return (
    <div className="App">
      <h1> Puppeteer example </h1>
      <textarea
        rows={8}
        cols={48}
        value={urls}
        onChange={(e) => setUrls(e.target.value)}
        placeholder="Enter comma separated values"
      />
      <button onClick={takeScreenshots}>Take Screenshots</button>
      <h2> Captured Screenshots: </h2>
      {screenshots &&
        screenshots.map((item, index) => (
          <div key={index} style={{ borderBottom: "1px solid", paddingBottom: "24px" }}>
            <h3>{index} - {item.url}</h3>
            <img
              src={item.screenshot}
              alt={`Screenshot of ${item.url}`}
              style={{ width: "100%", maxWidth: "800px", border: "1px solid #ccc" }}
            />
            <details>
              <summary>Base64 encoding</summary>
              <textarea
                readOnly
                rows={5}
                value={item.screenshot}
              />
            </details>
          </div>
        ))}
    </div>
  );
}

export default App;
