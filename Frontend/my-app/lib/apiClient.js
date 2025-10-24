export const API_BASE = "http://127.0.0.1:5000/api";

export async function postData(endpoint, payload, isFile = false) {
  const options = {
    method: "POST",
    body: isFile ? payload : JSON.stringify(payload),
    headers: isFile ? {} : { "Content-Type": "application/json" }
  };

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, options);

    if (!res.ok) {
      let errMsg = `API Error: ${res.status}`;
      try {
        const errorBody = await res.json();
        errMsg += ` | ${errorBody.message || JSON.stringify(errorBody)}`;
      } catch {
        const errorText = await res.text();
        errMsg += ` | ${errorText}`;
      }
      throw new Error(errMsg);
    }

    return await res.json();
    
  } catch (err) {
    console.error("Fetch failed:", err.message || err);
    throw err;
  }
}


