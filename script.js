let students = localStorage['students']
  ? JSON.parse(localStorage.getItem('students'))
  : [];

let pendingCaller = null;

// Create the ringtone once
const myMusic = new Audio("WhatsApp Audio 2025-10-10 at 01.02.41_29b577b3.mp3");
myMusic.loop = true;

function callAmbu() {
    const nameVal = document.getElementById('name').value;
    const addressVal = document.getElementById('address').value;
    const complainVal = document.getElementById('complaint').value;
    myMusic.currentTime = 0;
    myMusic.play();

    if (!nameVal || !addressVal || !complainVal) {
        alert("Please fill in all fields.");
        return;
    }

    pendingCaller = {
        name: nameVal,
        address: addressVal,
        complain: complainVal
    };

        myMusic.play()

    hide.style.display = 'block';
    hide.innerHTML = `
        <h3 class="emer mt-5">Incoming Call...</h3>
        <h3 class="emer">From: ${nameVal}</h3>
        <div class="options">
            <div class="Accept">
                <button id="call1" class="btn btn-success rounded-5 p-3" onclick="acceptCall()">📞</button>
                <p>Accept</p>
            </div>
            <div class="Reject">
                <button id="call2" class="btn btn-danger rounded-5 p-3" onclick="rejectCall()">📞</button>
                <p>Reject</p>
            </div>
        </div>
    `; 

    ongoing.innerHTML = `
          <h2 class="emer mt-5">Calling</h2>
          <h2 class="emer">Emergency</h2>
          <h2 class="emer">911</h2>

         <button id="callj" class="btn rounded-5 p-3" onclick="stopAm()">📞</button>
    `;
}

function stopAm() {
    myMusic.pause();
    myMusic.currentTime = 0;
    saveRecord("Stopped");
    location.reload();

    ongoing.innerHTML = `
    <h3 class="emer mt-5">Emergency Call</h3>
          <h3 class="emer">911</h3>

         <input type="text" class="mx-5 w-75 mt-5 p-2 rounded-3 border-0" placeholder="User Name">
         <input type="text" class="mx-5 w-75 mt-2 p-2 rounded-3 border-0" placeholder="User Address">
         <textarea name="" id="complaint" class="mx-5 mt-3 rounded-3 border-0 p-2 w-75" placeholder="Complain"></textarea>
  
         <button id="call" class="btn rounded-5 p-3" onclick="callAmbu()">📞</button>`

         hide.style.display = 'none'; 
}

function acceptCall() {
    myMusic.pause();
    myMusic.currentTime = 0;
    saveRecord("Answered");

    hide.innerHTML = `
    <h3 class="emer mt-5"> Connected</h3>
          <div class="Reject">
              <button id="call2" class="btn rounded-5 p-3" onclick="rejectCall()">📞</button>
           </div>
    `

    ongoing.innerHTML = `
    <h3 class="emer mt-5"> Connected</h3>
    <h2 class="emer">Emergency</h2>
    <h2 class="emer">911</h2>
    <div class="Reject">
              <button id="call2" class="btn rounded-5 p-3" onclick="rejectCall()">📞</button>
    </div>
    `
}

function rejectCall() {
    myMusic.pause();
    myMusic.currentTime = 0;

 if (pendingCaller) {
    saveRecord("Not Answered");
}

hide.style.display = 'none';

ongoing.innerHTML = `
<h3 class="emer mt-5"> Call ended</h3>
<h2 class="emer">Emergency</h2>
<h2 class="emer">911</h2>
`;
setTimeout(() => {
ongoing.innerHTML = `
        <h3 class="emer mt-5">Emergency Call</h3>
          <h3 class="emer">911</h3>

         <input type="text" class="mx-5 w-75 mt-5 p-2 rounded-3 border-0" placeholder="User Name" id="name">
         <input type="text" class="mx-5 w-75 mt-2 p-2 rounded-3 border-0" placeholder="User Address" id="address">
         <textarea name="" id="complaint" class="mx-5 mt-3 rounded-3 border-0 p-2 w-75" placeholder="Complain" itemid="complain"></textarea>
  
         <button id="call" class="btn rounded-5 p-3"onclick="callAmbu()">📞</button>`
},2000);

}

function saveRecord(status) {
    if (!pendingCaller) return;

    const newRecord = {
        name: pendingCaller.name,
        address: pendingCaller.address,
        complain: pendingCaller.complain,
        status: status 
    };

    students.push(newRecord);
    localStorage.setItem('students', JSON.stringify(students));
    pendingCaller = null; 
    renderTable();
}

function renderTable() {
    const tableBody = document.getElementById('studentTableBody');
    tableBody.innerHTML = ""; 

    students.forEach((student, index) => {
        const row = `
            <tr>
            <td><strong>${index + 1}</strong></td>
                <td>${student.name}</td>
                <td>${student.address}</td>
                <td>${student.complain}</td>
                <td>${student.status}</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

function deleteStudent(index) {
    if (confirm("Delete this record?")) {
        students.splice(index, 1);
        localStorage.setItem('students', JSON.stringify(students));
        renderTable();
    }
}
    