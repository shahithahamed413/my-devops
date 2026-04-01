async function getMessage() {
    const res = await fetch("http://backend:3000/api/message");
    const data = await res.json();
    document.getElementById("output").innerText = data.message;
}