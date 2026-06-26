//main students data is stored
let students = [
    {
        name: "Madan",
        id:111,
        marks: 95
    },
    {
        name: "Rahul",
        id:222,
        marks: 88
    }
];

//add students function
function addStudent(){
    let name = prompt("Enter name of student:");
    let id = parseInt(prompt("Enter id of student:"));
    let marks = parseInt(prompt("Enter marks of student:"));
    if(name == "" || id==null || marks==null){
        alert("invalid data entered :[")
        return;
    }
    if (isNaN(marks) || marks < 0 || marks > 100) {
        alert("Marks must be between 0 and 100.");
        
    }
    students.push({name :name, id:id, marks: marks});
}

//display students details
function displayStudent() {
    let output = "";
    
    for (let i = 0; i < students.length; i++) {
        output += `
        <div style="text-align: center;">
            <table border="5" cellpadding="25" cellspacing="0" style="margin: 0 auto; border-color: black;">
                <th colspan="2">Student - ${i+1}</th>
                <tr>
                    <td><b>Name</b></td>
                    <td>${students[i].name}</td>
                </tr>
                <tr>
                    <td><b>ID</b></td>
                    <td>${students[i].id}</td>
                </tr>
                <tr>
                    <td><b>Marks</b></td>
                    <td>${students[i].marks}</td>
                </tr>
            </table>
            <hr>
        </div>
        `;
    }

    document.getElementById("print").innerHTML = output;
}

// search student in records
function searchStudent(){
    let searchID = parseInt(prompt("Enter student ID to be searched: "));
    let output ="";
    for(let i=0; i<students.length; i++){
        if(searchID===students[i].id){
          output += `
            <div style="text-align: center;">
            <h3>Found! :)</h3>
            <table border="5" cellpadding="25" cellspacing="0" style="margin: 0 auto; border-color: black;">
                <tr>
                    <td><b>Name</b></td>
                    <td>${students[i].name}</td>
                </tr>
                <tr>
                    <td><b>ID</b></td>
                    <td>${students[i].id}</td>
                </tr>
                <tr>
                    <td><b>Marks</b></td>
                    <td>${students[i].marks}</td>
                </tr>
            </table>
            <hr>
            </div>
        `;  
        document.getElementById("print").innerHTML = output;
        return;
        }
    }
    document.getElementById("print").innerHTML = `<h3>Not Found :(</h3>`;
}

//deleting student from record
function deleteStudent(){
    let searchID = parseInt(prompt("Enter student ID to be Deleted❌: "));
    let output ="";
    for(let i=0; i<students.length; i++){
        if(searchID===students[i].id){
          output += `
            <center>
            <h3>Found! :)</h3>
            <table border="5" cellpadding="25" cellspacing="0" style="margin: 0 auto; border-color: black;">
                <tr>
                    <td><b>Name</b></td>
                    <td>${students[i].name}</td>
                </tr>
                <tr>
                    <td><b>ID</b></td>
                    <td>${students[i].id}</td>
                </tr>
                <tr>
                    <td><b>Marks</b></td>
                    <td>${students[i].marks}</td>
                </tr>
            </table>
            <hr>
            </center>
        `;  
        students.splice(i, 1);
        document.getElementById("print").innerHTML = output + `<p><center><b>Student Deleted Successfully ✓</b></center></p>`;
        return;
        }
    }
    
    document.getElementById("print").innerHTML = `<center><h3>Not Found :(</h3></center>`; 
}

function averageMarks(){
    let totalMarks=0;
    students.forEach((val)=>{
        totalMarks +=val.marks;
    });
    let averageMarks=totalMarks/students.length;

    document.getElementById("print").innerHTML = `<center><h3>Average marks of Student : <b>${averageMarks.toFixed(2)}</b></h3></center>`; 
}

function findTopper(){
    let topper = students[0];
    
    for(let i = 1; i < students.length; i++){
        if(students[i].marks > topper.marks){
            topper = students[i];
        }
    }
    
    let output = `
        <div style="text-align: center;">
        <h3>🏆 Topper</h3>
        <table border="5" cellpadding="25" cellspacing="0" style="margin: 0 auto; border-color: black;">
            <tr>
                <td><b>Name</b></td>
                <td>${topper.name}</td>
            </tr>
            <tr>
                <td><b>ID</b></td>
                <td>${topper.id}</td>
            </tr>
            <tr>
                <td><b>Marks</b></td>
                <td>${topper.marks}</td>
            </tr>
        </table>
        <hr>
        </div>
    `;
    
    document.getElementById("print").innerHTML = output;
}

function exit(){
    document.getElementById("print").innerHTML = `<center><h1>Thank you :)</h1></center>`;
}

function resetOutput(){
    document.getElementById("print").innerHTML = "";
}