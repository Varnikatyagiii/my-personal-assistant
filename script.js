const API_KEY = "AIzaSyCjt0e71DIrDTXfi46yoF2J-muPivH8UDo"

async function sendMessage() {

let input = document.getElementById("userInput").value;
let chatbox = document.getElementById("chatbox");

chatbox.innerHTML += "<p><b>You:</b> " + input + "</p>";

try{

let response = await fetch(
"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" + AIzaSyCjt0e71DIrDTXfi46yoF2J-muPivH8UDo,
{
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({
contents: [{
parts: [{text: input}]
}]
})
}
);

let data = await response.json();

console.log(data);

let aiReply = data.candidates[0].content.parts[0].text;

chatbox.innerHTML += "<p><b>AI:</b> " + aiReply + "</p>";
}catch(error){
    chatbox.innerHTML += "<p>Error occurred</p>";
    console.log(error);
}


}