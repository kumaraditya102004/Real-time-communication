
// Buttons
const joinMeeting = document.getElementById("joinMeeting");
const createMeeting = document.getElementById("createMeeting");

const cameraBtn = document.getElementById("cameraBtn");
const micBtn = document.getElementById("micBtn");
const screenBtn = document.getElementById("screenBtn");
const endCallBtn = document.getElementById("endCallBtn");

const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("messageInput");
const chatBox = document.getElementById("chatBox");

const meetingTime = document.getElementById("meetingTime");


// Join Meeting


joinMeeting.onclick = function () {

    alert("🎥 Joining Meeting...");

}



createMeeting.onclick = function () {

    alert("✅ Meeting Created Successfully");

}


let cameraOn = true;

cameraBtn.onclick = function () {

    cameraOn = !cameraOn;

    if (cameraOn) {

        cameraBtn.innerHTML =
        '<i class="fa-solid fa-camera"></i> Camera ON';

        cameraBtn.style.background = "#2563eb";

    } else {

        cameraBtn.innerHTML =
        '<i class="fa-solid fa-camera-slash"></i> Camera OFF';

        cameraBtn.style.background = "#ef4444";

    }

}


let micOn = true;

micBtn.onclick = function () {

    micOn = !micOn;

    if (micOn) {

        micBtn.innerHTML =
        '<i class="fa-solid fa-microphone"></i> Mic ON';

        micBtn.style.background = "#22c55e";

    } else {

        micBtn.innerHTML =
        '<i class="fa-solid fa-microphone-slash"></i> Mic OFF';

        micBtn.style.background = "#ef4444";

    }

}


let sharing = false;

screenBtn.onclick = function () {

    sharing = !sharing;

    if (sharing) {

        screenBtn.innerHTML =
        '<i class="fa-solid fa-display"></i> Stop Sharing';

        screenBtn.style.background = "#16a34a";

        alert("🖥️ Screen Sharing Started");

    } else {

        screenBtn.innerHTML =
        '<i class="fa-solid fa-display"></i> Share Screen';

        screenBtn.style.background = "#f59e0b";

        alert("❌ Screen Sharing Stopped");

    }

}


endCallBtn.onclick = function () {

    if (confirm("Do you want to end the meeting?")) {

        alert("📞 Meeting Ended");

    }

}


sendBtn.onclick = function () {

    const message = messageInput.value.trim();

    if (message === "") {
        alert("Please enter a message.");
        return;
    }

    const div = document.createElement("div");

    div.className = "message sent";

    div.innerHTML = `<strong>You:</strong> ${message}`;

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;

    messageInput.value = "";

}

// Send message with Enter key

messageInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        e.preventDefault();

        sendBtn.click();

    }

});



const fileUpload = document.getElementById("fileUpload");
const uploadBtn = document.getElementById("uploadBtn");
const fileList = document.getElementById("fileList");

uploadBtn.onclick = function(){

    if(fileUpload.files.length === 0){

        alert("Please select a file.");

        return;

    }

    const file = fileUpload.files[0];

    const p = document.createElement("p");

    p.innerHTML = "📄 " + file.name;

    fileList.appendChild(p);

    fileUpload.value = "";

}



let seconds = 0;

function startMeetingTimer(){

    setInterval(function(){

        seconds++;

        let hrs = Math.floor(seconds / 3600);

        let mins = Math.floor((seconds % 3600) / 60);

        let secs = seconds % 60;

        meetingTime.innerHTML =
            String(hrs).padStart(2,"0") + ":" +
            String(mins).padStart(2,"0") + ":" +
            String(secs).padStart(2,"0");

    },1000);

}

startMeetingTimer();

const canvas = document.getElementById("whiteboard");
const ctx = canvas.getContext("2d");

let drawing = false;

canvas.addEventListener("mousedown", () => {
    drawing = true;
});

canvas.addEventListener("mouseup", () => {
    drawing = false;
    ctx.beginPath();
});

canvas.addEventListener("mousemove", draw);

function draw(e) {

    if (!drawing) return;

    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#2563eb";

    const rect = canvas.getBoundingClientRect();

    ctx.lineTo(
        e.clientX - rect.left,
        e.clientY - rect.top
    );

    ctx.stroke();
    ctx.beginPath();

    ctx.moveTo(
        e.clientX - rect.left,
        e.clientY - rect.top
    );
}



const drawBtn = document.getElementById("drawBtn");
const eraseBtn = document.getElementById("eraseBtn");
const clearBoard = document.getElementById("clearBoard");

drawBtn.onclick = function () {

    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 3;

}

eraseBtn.onclick = function () {

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 20;

}

clearBoard.onclick = function () {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

}



const darkBtn = document.getElementById("themeBtn");

darkBtn.onclick = function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        darkBtn.innerHTML = "☀ Light";

    } else {

        darkBtn.innerHTML = "🌙 Dark";

    }

}



const menuBtn = document.getElementById("menuBtn");
const navMenu = document.querySelector("nav ul");

menuBtn.onclick = function () {

    if (
        navMenu.style.display === "flex"
    ) {

        navMenu.style.display = "none";

    } else {

        navMenu.style.display = "flex";
        navMenu.style.flexDirection = "column";

    }

}



function showToast(message){

    let toast = document.createElement("div");

    toast.className = "toast";

    toast.innerHTML = message;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    },100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        },500);

    },2500);

}



cameraBtn.addEventListener("click", async () => {

    try{

        await navigator.mediaDevices.getUserMedia({

            video:true

        });

        showToast("📷 Camera Access Granted");

    }

    catch{

        showToast("❌ Camera Permission Denied");

    }

});



micBtn.addEventListener("click", async () => {

    try{

        await navigator.mediaDevices.getUserMedia({

            audio:true

        });

        showToast("🎤 Microphone Access Granted");

    }

    catch{

        showToast("❌ Microphone Permission Denied");

    }

});



window.addEventListener("beforeunload",()=>{

    localStorage.setItem(

        "chatMessages",

        chatBox.innerHTML

    );

});

window.addEventListener("load",()=>{

    const savedChat = localStorage.getItem("chatMessages");

    if(savedChat){

        chatBox.innerHTML = savedChat;

    }

});


window.onload = function(){

    showToast("🚀 Welcome to MeetHub");

};


console.log("✅ MeetHub Loaded Successfully");