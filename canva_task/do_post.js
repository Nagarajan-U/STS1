const API_URL = "https://script.google.com/macros/s/AKfycbze3Oupcj546o5GqFZdbVk7E0ZiB5pOTWoEDTNmLRALdNSbHdio-730zZ4K3bGcU0Ll/exec"; // Must end in /exec

// async function getSheetData() {
//   try {
//     const response = await fetch(API_URL);
//     if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    
//     const data = await response.json();
//     console.log("Data from Sheet:", data);
//     return data;
//   } catch (error) {
//     console.error("Failed to fetch data:", error);
//   }
// }

// async function addRowToSheet(name, role, status) {
//   // Test Case 1: Formulating the correct data structure
//   const payload = {
//     "Name": name,
//     "Role": role,
//     "Status": status
//   };

//   try {
//     // Test Case 2: Executing the asynchronous POST request
//     const response = await fetch(API_URL, {
//       method: "POST",
//       mode: "no-cors", // Crucial: Diverts CORS blocking during Google redirects
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(payload)
//     });

//     console.log("POST Success: Row queued for insertion.");
//     return true;
//   } catch (error) {
//     console.error("POST Failed:", error);
//     return false;
//   }
// }

// addRowToSheet("Nagarajan", "Developer", "Active");

async function addRowToSheetFromInput() {
  // 1. Dynamically read the current text inside the HTML input elements
  const inputName   = document.getElementById("userName").value;
  const inputRole   = document.getElementById("userRole").value;
  const inputStatus = document.getElementById("userStatus").value;

  // Validation: Prevent submitting blank rows if fields are empty
  if (!inputName || !inputRole) {
    alert("Please fill out all required fields before submitting.");
    return false;
  }

  // Test Case 1: Formulating the dynamic data structure from user input
  const payload = {
    "Name": inputName,
    "Role": inputRole,
    "Status": inputStatus
  };

  try {
    // Test Case 2: Executing the asynchronous POST request
    const response = await fetch(API_URL, {
      method: "POST",
      mode: "no-cors", // Crucial: Diverts CORS blocking during Google redirects
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload)
    });

    console.log("POST Success: User input row queued for insertion.", payload);
    
    // Optional UI Feedback: Clear the text fields after a successful post
    document.getElementById("userName").value = "";
    document.getElementById("userRole").value = "";
    
    alert("Data added successfully!");
    return true;
  } catch (error) {
    console.error("POST Failed:", error);
    alert("Submission failed. Check console log for details.");
    return false;
  }
}

async function getSheetData() {
  try {
    // Test Case 3: Executing the asynchronous GET request
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // Test Case 4: Parsing and validating the returned JSON array
    const data = await response.json();
    console.log("GET Success! Retrieved Data:", data);
    
    // This will print an array of objects: [{Name: "...", Role: "...", Status: "... "}]
    return data;
  } catch (error) {
    console.error("GET Failed:", error);
    return null;
  }
}
console.log(getSheetData())

// async function addRowToSheet(name, role, status) {
//   // Test Case 1: Formulating the correct data structure
//   const payload = {
//     "Name": name,
//     "Role": role,
//     "Status": status
//   };

//   try {
//     // Test Case 2: Executing the asynchronous POST request
//     const response = await fetch(API_URL, {
//       method: "POST",
//       mode: "no-cors", // Crucial: Diverts CORS blocking during Google redirects
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(payload)
//     });

//     console.log("POST Success: Row queued for insertion.");
//     return true;
//   } catch (error) {
//     console.error("POST Failed:", error);
//     return false;
//   }
// }

// async function getSheetData() {
//   try {
//     // Test Case 3: Executing the asynchronous GET request
//     const response = await fetch(API_URL);
    
//     if (!response.ok) {
//       throw new Error(`HTTP error! Status: ${response.status}`);
//     }

//     // Test Case 4: Parsing and validating the returned JSON array
//     const data = await response.json();
//     console.log("GET Success! Retrieved Data:", data);
    
//     // This will print an array of objects: [{Name: "...", Role: "...", Status: "... "}]
//     return data;
//   } catch (error) {
//     console.error("GET Failed:", error);
//     return null;
//   }
// }

// // Execute Test:
// // getSheetData();